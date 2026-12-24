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
  "seconds": 14.6,
  "detail": "run by the remote factory executor at 20ee02a0698d842403edfbfb8eaebe507c23b270"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 20ee02a0698d842403edfbfb8eaebe507c23b270"
 }
]
```

## lk-1e726090-8493-47b8-870d-a33168998cd6

- inputSha256: `e2a3738b13cc2df0965f22e486a2787fa81921849246d54e32df5ed7f365bede`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-0125dda8517bef7f5eef1e8c (context), social-security-act-1969/p-7a7969b3388c3f41a8071180 (cited), social-security-act-1969/p-c83819a373acc29f363b15a8 (context), mobility-greening-act-2021-11-25/p-018485cf419ac2523ea4167c (context), mobility-greening-act-2021-11-25/p-de5a66fa3c69a475fe8e2525 (cited), mobility-greening-act-2021-11-25/p-e55712f5b967297c1dacfa0d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e726090-8493-47b8-870d-a33168998cd6","kind":"prohibition","title":"Voluntary extra benefits may not distinguish between employees of the same category; regulation with staff representatives above 20 employees (art. 45)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"Ieder werkgever die aan zijn personeel vrijwillig bijkomstige, buiten het bestek van deze wet vallende voordelen toekent, mag generlei onderscheid maken tussen de tot een zelfde categorie behorende werknemers van zijn onderneming."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"In de ondernemingen die meer dan twintig werknemers in dienst hebben, moeten deze voordelen verleend worden volgens een reglement dat is opgesteld met medewerking van vertegenwoordigers van het personeel"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"Dit artikel is niet van toepassing op de aanvullende pensioenen"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"Dit artikel is niet van toepassing op de mobiliteitsvergoeding toegekend overeenkomstig de bepalingen van de wet van 30 maart 2018"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"Dit artikel is niet van toepassing op het mobiliteitsbudget"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"<W 2019-03-17/05, art. 20, 073; Inwerkingtreding : 01-03-2019>"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-7a7969b3388c3f41a8071180","quote":"(2)<W 2018-03-30/32, art. 20, 069; Inwerkingtreding : 01-01-2018>"},{"id":"e8","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-de5a66fa3c69a475fe8e2525","quote":"laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof"}],"actor":{"text":"Every employer granting its staff voluntary additional benefits outside the scope of the Act.","evidenceIds":["e1"]},"action":{"text":"May make no distinction between employees of the same category in its undertaking.","evidenceIds":["e1"]},"conditions":[{"text":"In undertakings with more than twenty employees, the benefits must be granted under a regulation drawn up with staff representatives designated by royal-decree procedure.","evidenceIds":["e2"]}],"exceptions":[{"text":"Not applicable to supplementary pensions (Act of 28 April 2003) or the mobility budget (2019 Act).","evidenceIds":["e3","e5"]},{"text":"The consolidated text still prints an exception for the mobility allowance under the Act of 30 March 2018 ('cash for car'); it must not be relied on for current periods, because the Constitutional Court annulled that Act by judgment no. 11/2020 (its extent and effect in time are in the limitations).","evidenceIds":["e4","e7","e8"]}],"quantities":[{"text":"More than twenty employees triggers the regulation requirement.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","What counts as a 'category' of employees and the royal decree on designating representatives were not verified.","Judgment no. 11/2020 of the Constitutional Court of 23 January 2020 is not archived. As read on the Court's website on 24 December 2026, it annuls the Act of 30 March 2018 introducing a mobility allowance as a whole, so also its art. 20, which inserted the fourth paragraph of art. 45, and keeps the effects of the annulled Act until new provisions enter into force and at the latest until 31 December 2020. The archived Act of 25 November 2021 (art. 7) confirms the annulment only in its reference to art. 32 of the 2018 Act; Justel's text of art. 45 does not mark it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-03-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 45. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-22741d4b-a464-4839-a0a4-c3f626ea8cab

- inputSha256: `baf5e142c02830e39d59e532f60a0619fddb6f3d8b49ddee2213372f82a5dd53`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-5-1978/p-1701321579b8bfee4dbd8c17 (context), social-documents-royal-decree-5-1978/p-b766be45c2b4e56bcf23d7ee (cited), social-documents-royal-decree-5-1978/p-cb6a4bd79e910ba3b9198a62 (cited), social-documents-royal-decree-5-1978/p-dd17952e04340ed04357a556 (cited), social-documents-royal-decree-5-1978/p-2721b2268f7c34ea0c131f7d (cited), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (context), attendance-register-royal-decree-1994-06-17/p-5403bf92584c83ca6c9cf84d (context), attendance-register-royal-decree-1994-06-17/p-9d65c8e787b0f079b1eb346d (cited), attendance-register-royal-decree-1994-06-17/p-942f632877a9707e65ac6446 (context), attendance-register-royal-decree-1994-06-17/p-f2de119f01bb711163968fc3 (context), attendance-register-royal-decree-1994-06-17/p-654f9b3e6a3a0026546fc33d (cited), attendance-register-royal-decree-1994-06-17/p-77220fe918b34446d0e94e89 (context), attendance-register-royal-decree-1994-06-17/p-35007805349a4f5305501076 (context), attendance-register-royal-decree-1994-06-17/p-6fc41a9168dc14fd0401e571 (cited), attendance-register-royal-decree-1994-06-17/p-d078d7c829a9310731d57052 (context), attendance-register-royal-decree-1994-06-17/p-f0a15e222acb903a90c75d03 (cited), attendance-register-royal-decree-1994-06-17/p-9df45a1f9217d7667eb4471e (context), social-documents-royal-decree-1980/p-388e6db5c1e7c363f5c8f432 (context), social-documents-royal-decree-1980/p-340cfeac7f1cf70fba35bcbd (cited), social-documents-royal-decree-1980/p-8631a1a65a67b0d5fd88dff9 (context), social-documents-royal-decree-1980/p-2daae62c908d993830b406c7 (context), social-documents-royal-decree-1980/p-8ec18c7969b3c96608f8d7e6 (cited), social-documents-royal-decree-1980/p-768a1d2a66f7d93d15ba96b3 (context), mobility-greening-act-2021-11-25/p-018485cf419ac2523ea4167c (context), mobility-greening-act-2021-11-25/p-de5a66fa3c69a475fe8e2525 (cited), mobility-greening-act-2021-11-25/p-e55712f5b967297c1dacfa0d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-22741d4b-a464-4839-a0a4-c3f626ea8cab","kind":"definition","title":"Royal decree No. 5 of 23 October 1978, articles 4 to 6bis: the list of social documents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"De sociale documenten waarvan het bijhouden door dit besluit is opgelegd, zijn de volgende:"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"het algemeen personeelsregister en het speciaal personeelsregister;"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"de individuele rekening (, hetzij in papieren vorm, hetzij in elektronische vorm"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"het aanwezigheidsregister dat moet worden bijgehouden in de bedrijfstakken of de categorie"},{"id":"e5","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"het register voor werktijdregeling dat moet worden bijgehouden in de bedrijfstakken of de categorie"},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"vrijstellen van de verplichting om een algemeen personeelsregister bij te houden voor de werknemers wier gegevens medegedeeld worden."},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-cb6a4bd79e910ba3b9198a62","quote":"De Koning bepaalt de inhoud van de sociale documenten, hun vorm, het tijdstip waarop zij moeten worden opgemaakt en aangevuld, het tijdperk gedurende hetwelk zij dienen te worden bewaard"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-cb6a4bd79e910ba3b9198a62","quote":"Hij bepaalt ook de documenten waarvan een afschrift aan de werknemers dient te worden bezorgd"},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-dd17952e04340ed04357a556","quote":"Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het geschrift bedoeld in artikel 123 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-dd17952e04340ed04357a556","quote":"Dit geschrift moet worden opgesteld overeenkomstig de artikelen 123 en 124 van voornoemde wet van 3 juli 1978."},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"de overeenkomst bedoeld in artikel 7 van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding;"},{"id":"e12","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-9d65c8e787b0f079b1eb346d","quote":"Gelet op het koninklijk besluit nr. 5 van 23 oktober 1978, betreffende het bijhouden van sociale documenten, inzonderheid op de artikelen 4, "},{"id":"e13","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-654f9b3e6a3a0026546fc33d","quote":"Artikel 1. De werkgever moet een aanwezigheidsregister bijhouden overeenkomstig de bepalingen van dit besluit."},{"id":"e14","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-6fc41a9168dc14fd0401e571","quote":"Art. 15. Dit besluit treedt in werking op 1 juli 1994 voor de ondernemingen die onder het Paritair Comit"},{"id":"e15","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-6fc41a9168dc14fd0401e571","quote":"n van ondernemingen zal de datum van inwerkingtreding door Ons worden bepaald."},{"id":"e16","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-f0a15e222acb903a90c75d03","quote":"tekstbijwerking tot 07-03-2001"},{"id":"e17","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b766be45c2b4e56bcf23d7ee","quote":"De Koning bepaalt de sociale documenten die moeten worden bijgehouden in het kader van de tewerkstelling van werknemers die verbonden zijn door een PWA-arbeidsovereenkomst alsook de persoon die deze documenten zal moeten bijhouden."},{"id":"e18","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"het geschrift bedoeld in artikel 119.4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en opgesteld overeenkomstig de bepalingen van artikel 119.4;"},{"id":"e19","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"het geschrift dat de (beroepsinleverings-overeenkomst) vaststelt bedoeld in artikel 105 van de wet van... en opgesteld overeenkomstig artikel 106 van dezelfde wet."},{"id":"e20","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4."},{"id":"e21","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"de overeenkomst bedoeld in artikel 7 van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget."},{"id":"e22","sourceId":"attendance-register-royal-decree-1994-06-17","passageId":"p-f0a15e222acb903a90c75d03","quote":"20 uitvoeringbesluiten"},{"id":"e23","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"De werkgever die de verplichting heeft om een onmiddellijke aangifte van tewerkstelling te verrichten krachtens het koninklijk besluit van 5 november 2002"},{"id":"e24","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"moet enkel een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II."},{"id":"e25","sourceId":"social-documents-royal-decree-1980","passageId":"p-340cfeac7f1cf70fba35bcbd","quote":"Inwerkingtreding : 01-01-2003"},{"id":"e26","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"Worden vrijgesteld van de verplichting een speciaal personeelsregister bij te houden :"},{"id":"e27","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"de werkgever die zijn werknemers tewerkstelt aan werken opgesomd in artikel 1 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken;"},{"id":"e28","sourceId":"social-documents-royal-decree-1980","passageId":"p-8ec18c7969b3c96608f8d7e6","quote":"de werkgever die zijn werknemers gewoonlijk minder dan vijf achtereenvolgende arbeidsdagen op"},{"id":"e29","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"(1)<W 2018-03-30/32, art. 16, 017; Inwerkingtreding : 01-01-2018>"},{"id":"e30","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-de5a66fa3c69a475fe8e2525","quote":"laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof"}],"actor":{"text":"Employers within the scope of royal decree No. 5.","evidenceIds":["e1"]},"action":{"text":"Article 4 lists the social documents whose keeping royal decree No. 5 imposes, subject to its implementing decrees and exemptions: the general and special personnel registers, the individual account (on paper or electronically), and an attendance register and a working-time register in branches or categories designated for them. The list does not by itself mean that every employer keeps every document (see the exceptions).","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The King may exempt employers that communicate the data set under article 38 of the Act of 26 July 1996 to the social-security collecting institution from the general personnel register for the workers whose data are communicated (article 4, § 1bis); the royal decree of 8 August 1980 uses this power (see the exceptions).","evidenceIds":["e6"]},{"text":"The King sets the content, form, timing and retention period of the social documents and which copies go to workers.","evidenceIds":["e7","e8"]},{"text":"The writing referred to in article 123 of the Act of 3 July 1978 (drafted under articles 123 and 124) is also a social document (article 6), as are the documents listed in article 6bis: a) the writing referred to in article 119.4 of the Act of 3 July 1978 on employment contracts; b) the writing establishing the agreement referred to in article 105 of an Act whose date the saved text leaves blank ('de wet van...'), drafted under its article 106; c) the writing referred to in article 4 of the Act of 24 July 1987 on temporary work, temp-agency work and the placing of workers at users' disposal; e) the agreement under article 7 of the Act of 17 March 2019 on the mobility budget. Item d), the agreement under article 7 of the Act of 30 March 2018 on the mobility allowance ('cash for car'), is still printed in the consolidated text but must not be relied on for current periods, because the Constitutional Court annulled that Act by judgment no. 11/2020 (its extent and effect in time are in the limitations).","evidenceIds":["e9","e10","e18","e19","e20","e11","e21","e29","e30"]},{"text":"The attendance register of article 4, § 2 is worked out in the royal decree of 17 June 1994 on keeping an attendance register, whose preamble cites article 4, § 2 of royal decree No. 5. Its article 15 brings it into force on 1 July 1994 only for undertakings under the Joint Committee for horticulture; for other branches or categories of undertakings the King is to set the date. The saved consolidated text (updated to 7 March 2001) sets no such date for construction. Its Justel title block lists 20 implementing decrees, which were not read.","evidenceIds":["e12","e13","e14","e15","e16","e22"]},{"text":"Under article 4, § 4, the King determines the social documents to be kept for the employment of workers bound by a PWA employment contract and the person who must keep them; those documents are not listed in royal decree No. 5 itself.","evidenceIds":["e17"]}],"exceptions":[{"text":"Royal decree of 8 August 1980, article 3, § 1 (in force 1 January 2003): an employer bound to make the immediate declaration of employment (Dimona) under the royal decree of 5 November 2002 keeps only a special personnel register, and only in the cases of subsection 2 of chapter II, so no general personnel register. Stated in record lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3.","evidenceIds":["e23","e24","e25"]},{"text":"Royal decree of 8 August 1980, article 11, § 1, third paragraph: exempted from the special personnel register are, among others, the employer that employs its workers on works listed in article 1 of the Act of 6 April 1960 on construction works, and the employer that usually employs its workers for fewer than five consecutive working days at one and the same place. Stated in record lk-738f8d47-b135-4a65-ba46-42fbef72f6c0.","evidenceIds":["e26","e27","e28"]}],"limitations":["Research package rq-b0c18e728742a4cc86f09533901e19bb (p-b766be45c2b4e56bcf23d7ee, p-cb6a4bd79e910ba3b9198a62, p-dd17952e04340ed04357a556). Context passages outside the package: p-2721b2268f7c34ea0c131f7d.","9 December 2026, archived texts: the royal decree of 17 June 1994 on the attendance register (attendance-register-royal-decree-1994-06-17) was read: under its article 15 it applies to the horticulture joint committee only, and the saved text designates no other sector, so construction is not designated by it. Not settled: a royal decree of 14 October 2005 on an attendance register in certain sectors (numac 2005012500), named in docs/texts-to-download.md, is not saved, and no decree designating sectors for the working-time register of article 4, § 3 was read. This proposition does not establish that Flie records are such registers.","Flie relevance: names the categories of documents to which Flie data might contribute.","9 December 2026, archived texts: Justel's page of royal decree No. 5 as retrieved on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 11 July 2022; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of royal decree No. 5 of 23 October 1978 on keeping social documents (Gazette 2 December 1978, text update to 11 July 2022); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","LR5 improvement 2026-12-11: the condition on articles 6 and 6bis now names all items a) to e) of article 6bis (item d) only as a printed item that no longer applies), and a condition records article 4, § 4 (PWA employment contracts), so the list matches articles 4 to 6bis as saved. Which documents the King set for PWA employment under article 4, § 4 was not read and remains unknown. The Justel title block of the royal decree of 17 June 1994 lists '20 uitvoeringbesluiten' (implementing decrees); none of them was read, so whether any of them designates construction (or any other branch) for the attendance register of article 4, § 2 remains unknown; the decree of 14 October 2005 named above is one such unread text.","LR5 improvement 2026-12-12: the action now presents article 4 as the list of documents royal decree No. 5 imposes, and two exceptions from the royal decree of 8 August 1980 were added (article 3, § 1: Dimona employers keep no general personnel register; article 11, § 1: employers on construction works listed in article 1 of the Act of 6 April 1960 are exempt from the special personnel register), linked by ID to records lk-511c9f9b-fa1f-4f64-9ea3-56ad446234f3 and lk-738f8d47-b135-4a65-ba46-42fbef72f6c0. The EXCEPTION_TO edges belong on those records, which were not assigned to this session, so none was added here. Articles 6quater to 6sexies of royal decree No. 5 also exempt employers that made the Limosa declaration (posted workers) for a period set by the King; they are stated in records lk-c4b16ab1-699a-455c-933d-455f0c233db2, lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b and lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d and not repeated here. Whether a given construction company meets the conditions of these exceptions is not established by this record.","Judgment no. 11/2020 of the Constitutional Court of 23 January 2020 is not archived. As read on the Court's website on 24 December 2026, it annuls the Act of 30 March 2018 introducing a mobility allowance as a whole, so also its art. 16, which inserted item d) of article 6bis, and keeps the effects of the annulled Act until new provisions enter into force and at the latest until 31 December 2020. The archived Act of 25 November 2021 (art. 7) confirms the annulment only in its reference to art. 32 of the 2018 Act; Justel's text of article 6bis does not mark it.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-36750a22-4e33-4d3a-8128-0ffda935fb4e

- inputSha256: `efb0ee9c13b6527489407522a71efe94045cc820a6f69f26d4e0144888ba183c`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-610d034184b72993fd6f7d7c (context), royal-decree-2007-12-27-gazette/p-514910cc79aa186a6d9341a2 (cited), royal-decree-2007-12-27-gazette/p-c07df1fff3a73a15b3d22cde (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), royal-decree-2019-12-20/p-4de17cb490e0127e42e9d742 (context), royal-decree-2019-12-20/p-af8bff68b67868049df102cc (cited), royal-decree-2019-12-20/p-65560a534edf8d1cedc2ab6d (context), royal-decree-2019-12-20/p-527b6e3115979ecdcfa1eef4 (context), royal-decree-2019-12-20/p-f7c3a3bb004328cfc277118c (cited), royal-decree-2019-12-20/p-44a91f0fc1ef827b9c0f6dc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36750a22-4e33-4d3a-8128-0ffda935fb4e","kind":"financial","title":"Historical (repealed from 1 January 2020): royal decree 27 December 2007 art. 22 (art. 209 §1 KB/WIB 92): refund of the excess of tax withholding","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-514910cc79aa186a6d9341a2","quote":"« Art. 209. § 1. De persoon op wiens schuldvordering het gestorte"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-514910cc79aa186a6d9341a2","quote":"bedrag werd ingehouden kan, wanneer zijn achterstallige belastingen"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-514910cc79aa186a6d9341a2","quote":"volledig zijn aangezuiverd, bij de in artikel 207 bedoelde ontvanger een"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-514910cc79aa186a6d9341a2","quote":"De aanvraag dient inzonderheid te vermelden de naam, het adres en"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-514910cc79aa186a6d9341a2","quote":"De aanvraag om teruggaaf geschiedt door middel van een formulier"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Dit besluit treedt in werking op 1 januari 2008 met"},{"id":"e7","sourceId":"royal-decree-2019-12-20","passageId":"p-af8bff68b67868049df102cc","quote":"De artikelen 207 tot 209 van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 worden opgeheven."},{"id":"e8","sourceId":"royal-decree-2019-12-20","passageId":"p-f7c3a3bb004328cfc277118c","quote":"Dit besluit treedt in werking op 1 januari 2020."}],"actor":{"text":"Contractor on whose claim the paid amount was withheld.","evidenceIds":["e1"]},"action":{"text":"Under art. 209 KB/WIB 92, until its repeal: could request a refund of the excess of the payments from the designated receiver, on the prescribed form, stating the withholder's identity, payment date and invoice date, number and amount excluding VAT.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Only once the contractor's tax arrears have been fully settled.","evidenceIds":["e2","e3"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The repeal of art. 209 KB/WIB 92 is taken from the archived royal decree of 20 December 2019 (royal-decree-2019-12-20, arts. 18 and 22). The archived consolidated text of the 2007 decree (royal-decree-2007-12-27, amendments published to 12 February 2026) still prints art. 22, because that article only replaced art. 209 KB/WIB 92.","Historical: arts. 400 to 408 of the Income Tax Code 1992 are recorded in the project's register as replaced by arts. 53 to 59 of the Recovery Code from 1 January 2020, and the archived royal decree of 20 December 2019 (art. 18) repeals arts. 207 to 209 KB/WIB 92 (its arts. 4 and 6 now hold the payment and refund rules). Do not apply this wording to current payments.","Art. 209 §§2–3 (refund within two months of a regular request; notice of amounts applied to debts) follow in the next passage and are not cited here. Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: art. 22 of the consolidated text royal-decree-2007-12-27 is covered by lk-4954f3a4-6923-4429-90c3-ab96391da3b5 (historical; KB/WIB 92 art. 209 repealed from 1 January 2020 by royal decree 20 December 2019, art. 18). The current tax-withholding refund rule is royal-decree-2019-12-20 art. 6 (lk-b0ce378a)."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e6"],"note":"Art. 43 of the decree as published: in force on 1 January 2008 (the exclusions listed there do not concern art. 22)."},"applicationUntil":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e7","e8"],"note":"Exclusive: art. 209 KB/WIB 92 was repealed by the royal decree of 20 December 2019, art. 18, in force on 1 January 2020 (art. 22); the last day is 31 December 2019."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"HISTORICAL","reason":"Art. 209 KB/WIB 92, which this article replaced, was repealed by the royal decree of 20 December 2019, art. 18, from 1 January 2020. The refund of excess tax withholding is now governed by art. 6 of that decree (lk-b0ce378a-fcee-42ec-80e2-80a47157d01c)."}}
```

## lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc

- inputSha256: `133e43327b10f59d8835638309aedae55478b694cd548812ae548305ad7a77c3`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-6393a50b6bff817441c78085 (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (cited), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), welfare-act-1996/p-08e7192b9c52777d0f568d10 (cited), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), presence-registration-act-2013-12-08/p-2d48060660ea96eb7bf9df23 (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (cited), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc","kind":"obligation","title":"Responsibility for delivery, placement and proper functioning of the registration device on the site (Programme Act 2026, art. 125)","actor":{"text":"The persons referred to in art. 31quater, § 1, of the Welfare Act of 4 August 1996: the project supervision in charge of the execution (with which the contractor who must make the declaration of art. 30bis of the Act of 27 June 1969 is equated, art. 31bis § 1, last paragraph), each contractor it engages and every subcontractor further down the chain.","evidenceIds":["e1","e7","e8","e9","e16","e17"]},"action":{"text":"Are responsible for the delivery, the placement and the proper functioning of the registration device on the temporary or mobile construction site; art. 125 replaces the first paragraph of § 2 and repeals its second paragraph. The earlier first paragraph applied only where registration took place through a registration device on the site; the new text no longer states that condition.","evidenceIds":["e1","e10"]},"conditions":[{"text":"Scope of the section: it applies to temporary or mobile construction sites where works are carried out whose total amount excluding VAT is equal to or higher than EUR 500,000 (Welfare Act art. 31bis § 2).","evidenceIds":["e6"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e11","e12","e13","e14","e15"]}],"timing":[{"text":"Art. 125 applies from 1 January 2027: the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act into force on that date, within the Act's limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ guidance (not law) says the registration obligation takes effect only on 1 April 2027.","evidenceIds":["e3","e4","e2","e5"]}],"quantities":[{"text":"EUR 500,000 excluding VAT, boundary included ('gelijk is aan of hoger is dan').","evidenceIds":["e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows the amending wording only, not the consolidated Welfare Act of 4 August 1996 or Social Penal Code; read the consolidated articles before relying on the resulting text.","Art. 129 (and art. 131 for the Social Penal Code) leaves commencement to a date set by the King and at the latest 1 January 2027. Cross-check 2026-12-08: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0, Belgian Official Gazette of 25 September 2026) puts chapter 1 of title 6 of the Programme Act of 30 May 2026 and that royal decree in force on 1 January 2027, which matches the 'at the latest 1 January 2027' of arts. 129 and 131; the archived consolidated welfare-act-1996 (arts. 31ter to 31septies annotations) and the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) also show 1 January 2027. The welfare-act-1996 Justel text is updated only to 1 June 2026 (passage p-39fcd8bccb18fe1c8f5a7e0f), before the royal decree of 16 September 2026, so its 'Inwerkingtreding : 01-01-2027' annotations can only reflect the long-stop date 'uiterlijk op 1 januari 2027' of Programme Act 2026 arts. 129 and 131 (passages p-47597634d45b168bbc6e784a, p-06a50aa47a73d628a4081a40) and are not independent confirmation; the legal basis for 1 January 2027 is royal-decree-2026-09-16 art. 8 together with those long-stop dates. The same royal decree (arts. 2 to 7, e.g. passages p-6300bf80eed500424e7432b0 and p-c60d4822b09911c814937dc7) removes anticipatory registration from royal-decree-2014-02-11 and makes the RSZ receipt timestamp the registration time. Cross-check 2026-12-08: RSZ's service date is now archived as rsz-checkinatwork-portal (passage p-acdc708404197f2bf4df9764, news item dated 30 July 2026; guidance, not law): citing Programme Act of 30 May 2026 arts. 124 to 131, it says the registration obligation will only take effect on 1 April 2027 and that from that date presence registration for works in immovable property can no longer be made in Check in at work. Contradiction: this RSZ guidance date (1 April 2027) differs from the legal commencement of 1 January 2027 in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131; guidance does not change a commencement set by law, and no archived legal text sets 1 April 2027. Treat the gap as unresolved between guidance and law. Current force not certified.","Who the persons of art. 31quater § 1 are is set by the Welfare Act, quoted here from the archived consolidation, not by the Programme Act. Cross-check 2026-12-08: welfare-act-1996 art. 31quater (passage p-08e7192b9c52777d0f568d10, Justel text updated to 1 June 2026): § 1 places the duty on the execution directorate, each contractor it engages and every subsequent subcontractor; § 2, as replaced by the Programme Act of 30 May 2026, art. 125 (annotated in force 1 January 2027), makes those persons responsible for delivery, placement and proper functioning of the device and repeals the second paragraph. Current force not certified.","Whether this duty applies where only the social security online application is used (see art. 127) is not settled by this source.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD; quotes keep the extracted characters.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act art. 125; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance, not law): the RSZ leaflet rsz-ciao-leaflet-construction (passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) lists two ways to register: by smartphone, through the employer's own app, through a QR code or web link from the employer leading to the 'Check in and out at work' online service, or directly in that service (sign-in with itsme or the MyGov app, for non-Belgians eIDAS or e-mail TOTP, with geolocation switched on); or automatically with a badge or another means chosen by the employer. hrpbw-advice-281-check-out-construction (passage p-d84646e9001b33a9e79f8fb3; opinion, not law) notes that, without advance registration, foreign workers may be unable to register when no registration device is on site because the mobile app was then technically not usable for them, and asks for formally fixed solutions. Whether each listed means meets the legal 'own means' and equivalent-method rules is not settled by these texts.","Cross-check 2026-12-08 (round J; parliamentary procedure page, not law): chamber-dossier-56k1378-programme-act-2026 (passage p-906b1be9578167fef9fab092) records bill 56K1378 (Constitution art. 74, unicameral procedure) filed on 23 February 2026, adopted by the Chamber on 28 May 2026 (adopted text, document 042 of 28 May 2026, passage p-19a2df14c5e5976405af3aaf), an Act dated 30 May 2026 and a Belgian Official Gazette date of 1 June 2026 (no. 119). This matches the Justel header of programme-act-2026 (passage p-5769e094b53bee7945bbdfe1: published 1 June 2026, number 2026003986, page 29687). The social affairs committee handled bill arts. 52 to 84 and 97 to 137 (passages p-9aa7146a99408c269974a09f and p-385192dfefd72be062971740: report 56K1378025 of 20 March 2026 and supplementary report 56K1378039 of 27 May 2026), but the page does not say which bill articles became Programme Act arts. 124 to 131 and shows no sanction date; the numbering follows from the archived Chamber documents (see the lines of 9 and 10 December 2026). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d; the page carries news items dated 30 July and 23 October 2026) and rsz-ciao-who (passage p-ca7a5fa56c2b3d01fc9fceec) say that IN and OUT registration for works in immovable property (except cleaning activities) and deliveries of ready-mix concrete applies from 1 April 2027 at places with works of at least EUR 500,000 excluding VAT, citing the Programme Act of 30 May 2026, title 6, chapter 1, arts. 124 to 131; the employer page adds that an IN is registered on arrival and an OUT on leaving, that rest breaks need not be registered, and (passage p-0641e6d451465f0caf204963) that registration cannot be made in advance. rsz-catena-chain-declaration-faq (passage p-1955a1c739da6f80118266e8) also says the 'Catena' chain declaration and 'Check in and out at work' services are used for these works from 1 April 2027. Contradiction: the employer page still gives 1 April 2027 in a version that also carries a news item of 23 October 2026, after royal-decree-2026-09-16 was published (Belgian Official Gazette of 25 September 2026), and does not cite that decree, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Ready-mix concrete is not named in welfare-act-1996, programme-act-2026 or vat-royal-decree-1-art-20 (search for 'stortklaar beton' and 'beton'); welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476) defines the site by reference to the works of art. 30bis § 1, 1°, a) of the Act of 27 June 1969. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-f4204a25ab33f47b40264dd8) tells employers, contractors and undertakings with a contract with a client to make a registration system available to the subcontractors they engage, or agree by mutual consent that the contractor and any subcontractors apply an alternative registration method; to ensure that the data for their undertaking are actually and correctly registered and sent to the database; to give their workers a registration means compatible with the registration device at the workplace; and to inform their staff of the procedure. Passage p-1a5c618601d342f94901b74c adds that self-employed persons who engage subcontractors are bound by the same rules as employers. This restates the chain, transmission and compatible-means duties of welfare-act-1996 arts. 31quater to 31sexies and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-09 (bill and committee report, not law; chamber-doc-56-1378-001-programme-act-bill passages p-a8a14273babcb505c25b2b92 to p-2581362294fd5a9cb9698cb4, chamber-doc-56-1378-024-report-social-affairs-arts-116-129 passage p-c12e24d6e0c8322a89a29c04): Programme Act arts. 124 to 131 were bill arts. 116 to 123 (arts. 120 to 127 in the committee text, document 028, according to council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-47238a5ef17df6a6de24514b). The Dutch bill wording equals the adopted wording and the committee adopted the articles in first reading without amendment.","Cross-check 2026-12-09 (Council of State advice and Justel annotation, not law; council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-4507aefd9b2661495eef0229, programme-act-2026-05-30-justel passage p-be6a3e9112b235e881d88834): the draft decree left its own commencement to the King 'at the latest 1 January 2027'; the Council advised that the decree should itself bring title 6, chapter 1 into force if that was intended, which royal-decree-2026-09-16 art. 8 does, and Justel lists that decree as bringing arts. 124 to 131 into force. This confirms the 1 January 2027 chain only: rsz-checkinatwork-citizen-page (passage p-52ae50679d4e47da7d307aef) repeats 1 April 2027, no archived legal text sets that date, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-09 (bill memorandum, not law; chamber-doc-56-1378-001-programme-act-bill passages p-57fe24a02968b59a674e9171, p-b44acee27e44d941da2e6c1a and p-5a2801dc268be09cbf4422a3): the memorandum says the persons responsible for the device are unchanged, that the wording is technology-neutral (badge system or QR code) and that sanctions stay as they were ('level 3 or 4', Social Penal Code art. 132). It does not say whether the duty applies where only the social security online application is used; that stays unsettled.","Cross-check 2026-12-10 (Chamber documents, not law): documents 028, 037 and 042 are archived. The committees' text of 24 March 2026 numbers these articles 120 to 127, e.g. 'Art. 120 (vroeger art. 116)' and 'Art. 127 (vroeger art. 123)' (chamber-doc-56-1378-028-programme-act passages p-ba78e2352a76c81c55d616b5, p-cb44ecb4c44de587c634eb50). The articles adopted by the plenary on 13 May 2026 number them 124 to 131, with art. 127 amending art. 31sexies and art. 131 'uiterlijk op 1 januari 2027' (chamber-doc-56-1378-037-programme-act passages p-914fac6da5567091655ebe45, p-bd0c073cea51febdf0b6e8d7, p-f887ed027998d82e15101e1b). The text adopted by the plenary on 28 May 2026 is declared the same as document 037 (chamber-doc-56-1378-042-programme-act passages p-e091353a0742cc48be5c0d4f, p-40b6675f27f00833f4424f83). These documents show the chain from bill to Act; they change no rule."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-53b2450c31c8663d5ce8efed","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e3","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e4","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e5","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet"},{"id":"e10","sourceId":"presence-registration-act-2013-12-08","passageId":"p-bd136e3cdc14d2d1361e6f8d","quote":"Indien de registratie gebeurt via een registratieapparaat op de bouwplaats"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3","e4","e2","e5"],"note":"Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Programme Act or royal decree; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3fbb504f-2837-42d4-8073-9408f80591ed

- inputSha256: `135f4970516d10877412aedfed520a5da49ace6b8d1dca24e34588adbd245e96`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-0ee8f8fe8b4a72f2e0ae8f5e (context), royal-decree-2007-12-27-gazette/p-980b873d7d4f8c2766538543 (cited), royal-decree-2007-12-27-gazette/p-610d034184b72993fd6f7d7c (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), royal-decree-2019-12-20/p-4de17cb490e0127e42e9d742 (context), royal-decree-2019-12-20/p-af8bff68b67868049df102cc (cited), royal-decree-2019-12-20/p-65560a534edf8d1cedc2ab6d (context), royal-decree-2019-12-20/p-527b6e3115979ecdcfa1eef4 (context), royal-decree-2019-12-20/p-f7c3a3bb004328cfc277118c (cited), royal-decree-2019-12-20/p-44a91f0fc1ef827b9c0f6dc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fbb504f-2837-42d4-8073-9408f80591ed","kind":"obligation","title":"Historical (repealed from 1 January 2020): royal decree 27 December 2007 art. 20 (art. 207 KB/WIB 92): paying the tax withholding on a contractor invoice","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-980b873d7d4f8c2766538543","quote":"« Art. 207. Het krachtens artikel 403, van hetzelfde Wetboek"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-980b873d7d4f8c2766538543","quote":"hetzelfde tijdstip als de betaling aan de aannemer en uitsluitend door"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-980b873d7d4f8c2766538543","quote":"aannemer, de vermelding ″Art. 403 WIB 92″, voorkomen, zomede de"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-980b873d7d4f8c2766538543","quote":"die de storting moet verrichten, aan de ontvanger een afschrift van de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-980b873d7d4f8c2766538543","quote":"ingehouden bedrag moet worden gestort bij de ontvanger die door de"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-980b873d7d4f8c2766538543","quote":"adres en het ondernemingsnummer van de in het vorig lid bedoelde"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Dit besluit treedt in werking op 1 januari 2008 met"},{"id":"e8","sourceId":"royal-decree-2019-12-20","passageId":"p-af8bff68b67868049df102cc","quote":"De artikelen 207 tot 209 van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 worden opgeheven."},{"id":"e9","sourceId":"royal-decree-2019-12-20","passageId":"p-f7c3a3bb004328cfc277118c","quote":"Dit besluit treedt in werking op 1 januari 2020."}],"actor":{"text":"Person who withheld an amount under art. 403 of the Income Tax Code 1992 on a payment to a contractor.","evidenceIds":["e1"]},"action":{"text":"Under art. 207 KB/WIB 92, until its repeal: had to pay the withheld amount to the receiver designated by the tax collection administration, only by deposit or transfer to that receiver's postal account, had to state the contractor's name, address and enterprise number, the mention \"Art. 403 WIB 92\" and the invoice date and number, and had to send the receiver a copy of the invoices concerned.","evidenceIds":["e5","e2","e3","e6","e4"]},"timing":[{"text":"At the same time as the payment to the contractor; the invoice copy is sent simultaneously with the deposit or transfer.","evidenceIds":["e2","e4"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The repeal of art. 207 KB/WIB 92 is taken from the archived royal decree of 20 December 2019 (royal-decree-2019-12-20, arts. 18 and 22). The archived consolidated text of the 2007 decree (royal-decree-2007-12-27, amendments published to 12 February 2026) still prints art. 20, because that article only replaced art. 207 KB/WIB 92.","Historical: arts. 400 to 408 of the Income Tax Code 1992 are recorded in the project's register as replaced by arts. 53 to 59 of the Recovery Code from 1 January 2020, and the archived royal decree of 20 December 2019 (art. 18) repeals arts. 207 to 209 KB/WIB 92 (its arts. 4 and 6 now hold the payment and refund rules). Do not apply this wording to current payments.","The withholding rate and trigger are in the Code, not in this passage. Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: art. 20 of the consolidated text royal-decree-2007-12-27 is covered by lk-4954f3a4-6923-4429-90c3-ab96391da3b5 (historical; KB/WIB 92 art. 207 repealed from 1 January 2020). The current tax-withholding payment rules are in royal-decree-2019-12-20 (lk-c72a7d90) and recovery-code art. 55 (lk-9de34325)."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e7"],"note":"Art. 43 of the decree as published: in force on 1 January 2008 (the exclusions listed there do not concern art. 20)."},"applicationUntil":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e8","e9"],"note":"Exclusive: art. 207 KB/WIB 92 was repealed by the royal decree of 20 December 2019, art. 18, in force on 1 January 2020 (art. 22); the last day is 31 December 2019."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"HISTORICAL","reason":"Art. 207 KB/WIB 92, which this article replaced, was repealed by the royal decree of 20 December 2019, art. 18, from 1 January 2020. The payment of the tax withholding is now governed by art. 4 of that decree (lk-c72a7d90-6745-4c83-a9c3-2003abb2a8d7) and the withholding itself by art. 55 of the Recovery Code (lk-9de34325-7eaf-4a0b-8af3-506b18cb2e9f)."}}
```

## lk-47f4364c-db3f-4846-b262-8988321a843c

- inputSha256: `432759e67732a6d844a5395a3467c97a5a889f10491efdd81c2450a0be159e2f`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (context), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (cited), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47f4364c-db3f-4846-b262-8988321a843c","kind":"obligation","title":"Registration on construction sites at each arrival and departure, with own means when the social security online application is used (Programme Act 2026, art. 127)","actor":{"text":"Each person listed in art. 31bis § 1, first paragraph, of the Welfare Act of 4 August 1996 who presents himself on a temporary or mobile construction site: employers and assimilated persons acting as contractor or subcontractor, their workers and assimilated persons, self-employed persons acting as contractor or subcontractor, the project supervision in charge of the design, of the execution and of the control of the execution, and the safety and health coordinators for the design and the execution stage.","evidenceIds":["e2","e7","e9","e10","e11","e12"]},"action":{"text":"Registers his presence on the site immediately, at each arrival and departure. Art. 127 amends art. 31sexies: in § 1 only the words 'en dagelijks' (and daily) are deleted, so 'onmiddellijk' (immediately) and 'op de bouwplaats' (on the site) stay, and § 1 is completed with 'bij elke aankomst en vertrek' (at each arrival and departure). Art. 127, 4° also repeals § 3 of art. 31sexies, which disapplied § 1 where registration took place elsewhere than on the site; that exception ends.","evidenceIds":["e1","e7","e8","e15","e14"]},"conditions":[{"text":"Scope of the section: it applies to temporary or mobile construction sites where works are carried out whose total amount excluding VAT is equal to or higher than EUR 500,000 (Welfare Act art. 31bis § 2).","evidenceIds":["e13"]},{"text":"Where the registration means used on the site is the social security online application, each person presenting himself on the site must, by derogation from the preceding paragraphs of § 2, have a registration means himself.","evidenceIds":["e2"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"Art. 127 applies from 1 January 2027: the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act into force on that date, within the Act's limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ guidance (not law) says the registration obligation takes effect only on 1 April 2027.","evidenceIds":["e4","e5","e3","e6"]}],"quantities":[{"text":"EUR 500,000 excluding VAT, boundary included ('gelijk is aan of hoger is dan').","evidenceIds":["e13"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows the amending wording only, not the consolidated Welfare Act of 4 August 1996 or Social Penal Code; read the consolidated articles before relying on the resulting text.","Art. 129 (and art. 131 for the Social Penal Code) leaves commencement to a date set by the King and at the latest 1 January 2027. Cross-check 2026-12-08: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0, Belgian Official Gazette of 25 September 2026) puts chapter 1 of title 6 of the Programme Act of 30 May 2026 and that royal decree in force on 1 January 2027, which matches the 'at the latest 1 January 2027' of arts. 129 and 131; the archived consolidated welfare-act-1996 (arts. 31ter to 31septies annotations) and the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) also show 1 January 2027. The welfare-act-1996 Justel text is updated only to 1 June 2026 (passage p-39fcd8bccb18fe1c8f5a7e0f), before the royal decree of 16 September 2026, so its 'Inwerkingtreding : 01-01-2027' annotations can only reflect the long-stop date 'uiterlijk op 1 januari 2027' of Programme Act 2026 arts. 129 and 131 (passages p-47597634d45b168bbc6e784a, p-06a50aa47a73d628a4081a40) and are not independent confirmation; the legal basis for 1 January 2027 is royal-decree-2026-09-16 art. 8 together with those long-stop dates. The same royal decree (arts. 2 to 7, e.g. passages p-6300bf80eed500424e7432b0 and p-c60d4822b09911c814937dc7) removes anticipatory registration from royal-decree-2014-02-11 and makes the RSZ receipt timestamp the registration time. Cross-check 2026-12-08: RSZ's service date is now archived as rsz-checkinatwork-portal (passage p-acdc708404197f2bf4df9764, news item dated 30 July 2026; guidance, not law): citing Programme Act of 30 May 2026 arts. 124 to 131, it says the registration obligation will only take effect on 1 April 2027 and that from that date presence registration for works in immovable property can no longer be made in Check in at work. Contradiction: this RSZ guidance date (1 April 2027) differs from the legal commencement of 1 January 2027 in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131; guidance does not change a commencement set by law, and no archived legal text sets 1 April 2027. Treat the gap as unresolved between guidance and law. Current force not certified.","Who must register and the site threshold are set by art. 31bis of the Welfare Act, quoted here from the archived consolidation, not by the Programme Act. Cross-check 2026-12-08: welfare-act-1996 art. 31bis (passage p-d03fc06e3dd6188a0260f476, Justel text updated to 1 June 2026) lists the eight categories of persons and the EUR 500,000 excluding VAT threshold (threshold-royal-decree-2016-02-15, in force 1 March 2016). Current force not certified.","Whether a registration made through an employer's own automated means satisfies the 'own means' wording, and how RSZ treats registrations during any transition, are not answered by this source.","Note: the archived consolidated welfare-act-1996 art. 31sexies § 1 (passage p-8e9bd7ac6be1801242e271d9) shows the deletion of 'en dagelijks' and the new own-means paragraph but not the words 'bij elke aankomst en vertrek' added by art. 127, 2°. Read the official consolidation before relying on the resulting wording.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act art. 127; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: the Justel copy checkinatwork-amendment-royal-decree-2026-09-16 (art. 2, passage p-c603c4996ac6e7824e269587; art. 4, passage p-f546d0b63c25d6d5a5e07ee9; art. 8, passage p-58a882a36626cf89fd8e3060; Justel gives entry into force on 1 January 2027) has the same wording as the Gazette copy royal-decree-2026-09-16 (passages p-6300bf80eed500424e7432b0 to p-234af3c95525b1b18e73b4d0). From 1 January 2027 it deletes anticipatory registration from royal-decree-2014-02-11 art. 4, repeals art. 10 (advance registration for up to 31 calendar days, cancellable until the end of the day), the last sentence of art. 7, 4° (days of actual presence for an advance registration) and art. 11, 5°, limits art. 9 to immediate registration, and replaces art. 8, 6° by one registration time: the moment the sent data are recorded in the database, timestamped by the RSZ on receipt. The archived royal-decree-2014-02-11 lists this decree among its amendments (passage p-5c8b0733cd9f1733d8c4d5b7, articles 1, 4 and 7 to 11) but its text, updated to 19 December 2022, still shows the pre-2027 wording (e.g. art. 10, passage p-0b0c73c734c4188d398d4119). Current force not certified.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round I; guidance, not law): the RSZ leaflet rsz-ciao-leaflet-construction (passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) lists two ways to register: by smartphone, through the employer's own app, through a QR code or web link from the employer leading to the 'Check in and out at work' online service, or directly in that service (sign-in with itsme or the MyGov app, for non-Belgians eIDAS or e-mail TOTP, with geolocation switched on); or automatically with a badge or another means chosen by the employer. hrpbw-advice-281-check-out-construction (passage p-d84646e9001b33a9e79f8fb3; opinion, not law) notes that, without advance registration, foreign workers may be unable to register when no registration device is on site because the mobile app was then technically not usable for them, and asks for formally fixed solutions. Whether each listed means meets the legal 'own means' and equivalent-method rules is not settled by these texts.","Cross-check 2026-12-08 (round I; advisory opinion, not law): nar-advice-2465-attendance-registration (passage p-8945046442ec80d69e8d90cc) reports the minister's representative explaining that IN and OUT registration must be in real time and that the measure is a presence-registration system, 'in no case' a working-time registration system. This supports keeping official attendance separate from Flie's internal time records; it is not law.","Cross-check 2026-12-08 (round J; parliamentary procedure page, not law): chamber-dossier-56k1378-programme-act-2026 (passage p-906b1be9578167fef9fab092) records bill 56K1378 (Constitution art. 74, unicameral procedure) filed on 23 February 2026, adopted by the Chamber on 28 May 2026 (adopted text, document 042 of 28 May 2026, passage p-19a2df14c5e5976405af3aaf), an Act dated 30 May 2026 and a Belgian Official Gazette date of 1 June 2026 (no. 119). This matches the Justel header of programme-act-2026 (passage p-5769e094b53bee7945bbdfe1: published 1 June 2026, number 2026003986, page 29687). The social affairs committee handled bill arts. 52 to 84 and 97 to 137 (passages p-9aa7146a99408c269974a09f and p-385192dfefd72be062971740: report 56K1378025 of 20 March 2026 and supplementary report 56K1378039 of 27 May 2026), but the page does not say which bill articles became Programme Act arts. 124 to 131 and shows no sanction date; the numbering follows from the archived Chamber documents (see the lines of 9 and 10 December 2026). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d; the page carries news items dated 30 July and 23 October 2026) and rsz-ciao-who (passage p-ca7a5fa56c2b3d01fc9fceec) say that IN and OUT registration for works in immovable property (except cleaning activities) and deliveries of ready-mix concrete applies from 1 April 2027 at places with works of at least EUR 500,000 excluding VAT, citing the Programme Act of 30 May 2026, title 6, chapter 1, arts. 124 to 131; the employer page adds that an IN is registered on arrival and an OUT on leaving, that rest breaks need not be registered, and (passage p-0641e6d451465f0caf204963) that registration cannot be made in advance. rsz-catena-chain-declaration-faq (passage p-1955a1c739da6f80118266e8) also says the 'Catena' chain declaration and 'Check in and out at work' services are used for these works from 1 April 2027. Contradiction: the employer page still gives 1 April 2027 in a version that also carries a news item of 23 October 2026, after royal-decree-2026-09-16 was published (Belgian Official Gazette of 25 September 2026), and does not cite that decree, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Ready-mix concrete is not named in welfare-act-1996, programme-act-2026 or vat-royal-decree-1-art-20 (search for 'stortklaar beton' and 'beton'); welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476) defines the site by reference to the works of art. 30bis § 1, 1°, a) of the Act of 27 June 1969. Current force not certified.","Cross-check 2026-12-09 (bill and committee report, not law; chamber-doc-56-1378-001-programme-act-bill passages p-a8a14273babcb505c25b2b92 to p-2581362294fd5a9cb9698cb4, chamber-doc-56-1378-024-report-social-affairs-arts-116-129 passage p-c12e24d6e0c8322a89a29c04): Programme Act arts. 124 to 131 were bill arts. 116 to 123 (arts. 120 to 127 in the committee text, document 028, according to council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-47238a5ef17df6a6de24514b). The Dutch bill wording equals the adopted wording and the committee adopted the articles in first reading without amendment.","Cross-check 2026-12-09 (Council of State advice and Justel annotation, not law; council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-4507aefd9b2661495eef0229, programme-act-2026-05-30-justel passage p-be6a3e9112b235e881d88834): the draft decree left its own commencement to the King 'at the latest 1 January 2027'; the Council advised that the decree should itself bring title 6, chapter 1 into force if that was intended, which royal-decree-2026-09-16 art. 8 does, and Justel lists that decree as bringing arts. 124 to 131 into force. This confirms the 1 January 2027 chain only: rsz-checkinatwork-citizen-page (passage p-52ae50679d4e47da7d307aef) repeats 1 April 2027, no archived legal text sets that date, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-09 (bill memorandum, not law; chamber-doc-56-1378-001-programme-act-bill passages p-cc1ac5656cb7c8a297212a25 and p-976cc57040869f2d6e6edf55): the memorandum says the repealed § 3 of art. 31sexies is the possibility to register from a place other than the site, which answers the exception line as to intent. On 'own means' it says the worker registers himself with means supplied by the employer 'such as a QR code or another method', that an employer who met his duties is not answerable for a worker's forgetting, error or refusal, and that no smartphone need be supplied. Unsettled: this is intent; no archived legal text decides whether an employer's own automated system satisfies the last paragraph of § 2.","Cross-check 2026-12-10 (Chamber documents, not law): documents 028, 037 and 042 are archived. The committees' text of 24 March 2026 numbers these articles 120 to 127, e.g. 'Art. 120 (vroeger art. 116)' and 'Art. 127 (vroeger art. 123)' (chamber-doc-56-1378-028-programme-act passages p-ba78e2352a76c81c55d616b5, p-cb44ecb4c44de587c634eb50). The articles adopted by the plenary on 13 May 2026 number them 124 to 131, with art. 127 amending art. 31sexies and art. 131 'uiterlijk op 1 januari 2027' (chamber-doc-56-1378-037-programme-act passages p-914fac6da5567091655ebe45, p-bd0c073cea51febdf0b6e8d7, p-f887ed027998d82e15101e1b). The text adopted by the plenary on 28 May 2026 is declared the same as document 037 (chamber-doc-56-1378-042-programme-act passages p-e091353a0742cc48be5c0d4f, p-40b6675f27f00833f4424f83). These documents show the chain from bill to Act; they change no rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"1° in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;\n2° paragraaf 1 wordt aangevuld met de woorden \"bij elke aankomst en vertrek\";"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e4","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e5","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e6","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"zijn aanwezigheid op de bouwplaats te registreren"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro"},{"id":"e14","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is § 1 niet van toepassing."},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"paragraaf 3 wordt opgeheven"},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e17","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e18","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e19","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e20","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5","e3","e6"],"note":"Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Programme Act or royal decree; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-501f9038-4525-4a22-a716-02922e6dda1b

- inputSha256: `fcf8d389d65f4cd4df450783a6448f6b7c959304ac77ae1f28e65bca92bc5787`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-a2c384e0d588b4b090f12f96 (context), royal-decree-2007-12-27-gazette/p-36f7e321922ce8b07ca271f3 (cited), royal-decree-2007-12-27-gazette/p-b6c670d025bef6268a6f6ee6 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), royal-decree-2007-12-27/p-81f50f6e86ef4be7f3769694 (context), royal-decree-2007-12-27/p-f9936ac6c2a6ecebe4cc5d1d (cited), royal-decree-2007-12-27/p-4475fe7d9a39995da86ba468 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-501f9038-4525-4a22-a716-02922e6dda1b","kind":"deadline","title":"Historical (repealed from 1 September 2012): royal decree 27 December 2007 art. 6 §1: registered contractor had to notify changes within fifteen days","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36f7e321922ce8b07ca271f3","quote":"tout entrepreneur enregistré est tenu de communiquer, dans les"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36f7e321922ce8b07ca271f3","quote":"inrichting gelegen is, of de centrale registratiecommissie, binnen vijftien"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36f7e321922ce8b07ca271f3","quote":"3° de gehele of gedeeltelijke stopzetting van zijn werkzaamheden;"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36f7e321922ce8b07ca271f3","quote":"2° de wijziging in de benaming waaronder hij zijn werkzaamheden"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36f7e321922ce8b07ca271f3","quote":"1° de wijziging van zijn woonplaats, zijn maatschappelijke zetel of"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36f7e321922ce8b07ca271f3","quote":"werkelijke bestuursbevoegdheid van de onderneming in andere han-"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-36f7e321922ce8b07ca271f3","quote":"Art. 6. § 1. Voorzover de hierna vermelde inlichtingen niet reeds zijn"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Dit besluit treedt in werking op 1 januari 2008 met"},{"id":"e9","sourceId":"royal-decree-2007-12-27","passageId":"p-f9936ac6c2a6ecebe4cc5d1d","quote":"<Opgeheven bij KB 2012-08-03/08, art. 1, 004; Inwerkingtreding : 01-09-2012>"},{"id":"e10","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007"},{"id":"e11","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Art. 2. Treden in werking op 1 september 2012 :"}],"actor":{"text":"Registered contractor.","evidenceIds":["e1"]},"action":{"text":"Under art. 6 § 1, until its repeal: had to notify the competent provincial or central registration commission of listed changes, including change of domicile or seat, trade name, total or partial cessation of activities and, for a legal person, transfer of effective management.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Only insofar as the data are not already in the Crossroads Bank for Enterprises or another public database accessible to the commissions.","evidenceIds":["e7"]}],"timing":[{"text":"Within fifteen days.","evidenceIds":["e2"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The repeal is taken from the archived royal decree of 3 August 2012 (withholding-registration-royal-decree-2012-08-03, arts. 1 and 2) and the archived consolidated text (royal-decree-2007-12-27).","Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012; that decree repealed arts. 1 to 18, and arts. 1 to 3 were later restored with another content. Historical context only; do not build a registration check on it.","The passage ends at item 4°; items 5° to 10° and the rule that items 4° and 10° count as a new application were read in the layout text of the following lines, which are outside this passage. Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Art. 6 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). The claims describe the first publication only.","Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-f9936ac6c2a6ecebe4cc5d1d); there is no current registration rule in this decree, so no proposition states one."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e8"],"note":"Art. 43 of the decree as published: in force on 1 January 2008 (the exclusions listed there do not concern art. 6)."},"applicationUntil":{"status":"KNOWN","value":"2012-09-01","evidenceIds":["e9","e10","e11"],"note":"Exclusive: art. 6 was repealed by the royal decree of 3 August 2012, art. 1, in force on 1 September 2012 (art. 2); the last day is 31 August 2012."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"HISTORICAL","reason":"Art. 6 was repealed by the royal decree of 3 August 2012, art. 1, from 1 September 2012, together with the other articles on the registration of contractors; no article of the decree replaces it."}}
```

## lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab

- inputSha256: `cbd259c5c8ec33fbb5ea4fc50493d1516183c6728342b0cac05bf0dcd9b7ed52`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (context), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (cited), rsz-royal-decree-1969/p-bc2c13f68cc4a54755c32192 (cited), rsz-royal-decree-1969/p-507ce632e278c8bd3e3a9d41 (context), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (context), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (cited), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (context), income-tax-code-art-178-income-2026/p-29ce69903a2d0c7516f60a93 (context), income-tax-code-art-178-income-2026/p-25a8179ba551549e9cd8cd68 (cited), income-tax-code-art-178-income-2026/p-fd51554872b45db48da56b40 (context), fisconet-automatic-indexation-aj-2026/p-0199aad19163c6614d95807b (cited), fisconet-automatic-indexation-aj-2026/p-5794288d503f8f3ac665604d (context), fisconet-automatic-indexation-aj-2026/p-4591ba88d07092af0e49ed14 (context), fisconet-automatic-indexation-aj-2026/p-8a29e578759fe9b9f38cadd1 (cited), fisconet-automatic-indexation-aj-2026/p-d2db1b50ed3d7f50825df1ca (context), fisconet-automatic-indexation-aj-2027/p-3beb6097257dd149d3c9ea06 (cited), fisconet-automatic-indexation-aj-2027/p-85728979ba2f46c1af71b3eb (context), fisconet-automatic-indexation-aj-2027/p-909059acb16fef56bcf922da (context), fisconet-automatic-indexation-aj-2027/p-12bb1b8457a9f93db05595e8 (cited), fisconet-automatic-indexation-aj-2027/p-a4902f63c0f6fbe86f680de8 (context), mobility-greening-act-2021-11-25/p-018485cf419ac2523ea4167c (context), mobility-greening-act-2021-11-25/p-de5a66fa3c69a475fe8e2525 (cited), mobility-greening-act-2021-11-25/p-e55712f5b967297c1dacfa0d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab","kind":"threshold","title":"RSZ royal decree 1969 art. 19 para. 2, 16deg and 23deg: a kilometre allowance for home-to-work trips with a vehicle referred to in Income Tax Code art. 38 para. 1, 14deg a) is not wage up to a base amount of EUR 0.178 per km and the part above a base amount of EUR 1,795 a year (from 1 January 2024) is wage, both base amounts being indexed with the Income Tax Code art. 178 para. 3 coefficient; a company bicycle benefit is not wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"de kilometervergoeding toegekend door de werkgever aan de werknemer voor verplaatsingen"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"tussen de woonplaats en de plaats van tewerkstelling, voor een bedrag van maximaal [28 0,178 euro]28. Dit bedrag wordt aan het indexcijfer van de consumptieprijzen van het Rijk aangepast."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"1.795 euro]28 per kalenderjaar vanaf 1 januari 2024 overschrijdt, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"indien ze werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-bc2c13f68cc4a54755c32192","quote":"23"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-bc2c13f68cc4a54755c32192","quote":"het voordeel bedoeld in artikel 38, "},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(27)<KB 2024-01-31/06, art. 1, 246; Inwerkingtreding : 01-01-2024>"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(28)<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"Dit bedrag wordt ook aan het indexcijfer van de consumptieprijzen van het Rijk aangepast met behulp van de co"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"afgerond tot het hogere of lagere veelvoud van 10 euro"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"met behulp van een vervoermiddel bedoeld in artikel 38,"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-7c6c2126877ad1e46e68d0f9","quote":"De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3,"},{"id":"e14","sourceId":"income-tax-code-art-178-income-2026","passageId":"p-25a8179ba551549e9cd8cd68","quote":"2° voor de aanslagjaren 2000 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat"},{"id":"e15","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-0199aad19163c6614d95807b","quote":"De coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 2,0096"},{"id":"e16","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-8a29e578759fe9b9f38cadd1","quote":"14° Maximumbedrag vrijstelling fietsvergoeding (rijwiel, gemotoriseerd rijwiel of speed pedelec)"},{"id":"e17","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-8a29e578759fe9b9f38cadd1","quote":"- per kilometer: 0,177 0,36"},{"id":"e18","sourceId":"fisconet-automatic-indexation-aj-2026","passageId":"p-8a29e578759fe9b9f38cadd1","quote":"- per belastbaar tijdperk: 1.795 3.610"},{"id":"e19","sourceId":"fisconet-automatic-indexation-aj-2027","passageId":"p-3beb6097257dd149d3c9ea06","quote":"bedraagt voor het aanslagjaar 2027 2,0592"},{"id":"e20","sourceId":"fisconet-automatic-indexation-aj-2027","passageId":"p-12bb1b8457a9f93db05595e8","quote":"- per kilometer (cf. artikel 19/1, KB/WIB 92): 0,178 0,37"},{"id":"e21","sourceId":"fisconet-automatic-indexation-aj-2027","passageId":"p-12bb1b8457a9f93db05595e8","quote":"- per belastbaar tijdperk: 1.795 3.700"},{"id":"e22","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-de5a66fa3c69a475fe8e2525","quote":"laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof"},{"id":"e23","sourceId":"rsz-royal-decree-1969","passageId":"p-bc2c13f68cc4a54755c32192","quote":"dat wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2"},{"id":"e24","sourceId":"rsz-royal-decree-1969","passageId":"p-bc2c13f68cc4a54755c32192","quote":"dat wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, "}],"actor":{"text":"Employer that pays a bicycle allowance for home-to-work trips or provides a company bicycle.","evidenceIds":["e1","e6"]},"action":{"text":"Does not count the kilometre allowance as wage up to the indexed per-km amount (base EUR 0.178) and the indexed annual amount (base EUR 1,795); declares the excess as wage.","evidenceIds":["e2","e3","e9"]},"conditions":[{"text":"The trips are between home and workplace with a means of transport referred to in Income Tax Code art. 38 para. 1, first paragraph, 14deg a) (the FPS Finance notices describe the matching tax exemption as covering a bicycle, motorised bicycle or speed pedelec; the Code's own text is not archived).","evidenceIds":["e1","e11","e16"]}],"exceptions":[{"text":"The allowance is wage when granted to replace or convert wage, premiums, benefits in kind or any other advantage.","evidenceIds":["e4"]},{"text":"23deg (company bicycle benefit under the Income Tax Code art. 38 para. 1, first paragraph, 14deg b) is also not wage; granted to a worker with a mobility budget (Act of 17 March 2019) it is wage, except in the case of art. 10 para. 3 of that Act.","evidenceIds":["e5","e6","e24"]},{"text":"16deg: the kilometre allowance paid to a worker with a mobility budget (Act of 17 March 2019) is wage, except in the case of art. 10 para. 3 of that Act.","evidenceIds":["e13"]},{"text":"16deg and 23deg still print the same carve-out for a worker with a mobility allowance under the Act of 30 March 2018 ('cash for car': wage, except in the case of art. 9 para. 3 of that Act); it must not be relied on for current periods, because the Constitutional Court annulled that Act by judgment no. 11/2020 (its extent and effect in time are in the limitations).","evidenceIds":["e12","e23","e22"]}],"timing":[{"text":"Annual cap applies from 1 January 2024 (royal decrees of 31 January 2024 and 21 March 2024, in force 1 January 2024).","evidenceIds":["e3","e7","e8"]}],"quantities":[{"text":"Base amounts: EUR 0.178 per km, indexed with the coefficient of Income Tax Code art. 178 para. 3, first paragraph, 2deg and rounded to the cent; EUR 1,795 per calendar year, indexed with the same coefficient and rounded to EUR 10. No archived RSZ source states the indexed amounts that apply for social-security contributions, nor which assessment year's coefficient applies to a given calendar year: unknown.","evidenceIds":["e2","e3","e9","e10","e14"]},{"text":"Context only (FPS Finance tax guidance, not an RSZ amount): the coefficient of art. 178 para. 3, first paragraph, 2deg is 2.0096 for assessment year 2026 and 2.0592 for assessment year 2027; the indexed income-tax exemption for the bicycle allowance is EUR 0.36 per km (base 0.177) and EUR 3,610 a year for assessment year 2026, and EUR 0.37 per km (base 0.178) and EUR 3,700 a year for assessment year 2027.","evidenceIds":["e15","e17","e18","e19","e20","e21"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035 (16deg) and rq-b1d9200b9f5cc1461b1c30b99479f34b (23deg). Passage p-7c6c2126877ad1e46e68d0f9 holds 16deg; p-bc2c13f68cc4a54755c32192 holds 23deg; footnotes 27 and 28 are in p-99e3eef37f1c437e07ceb8fe (context). The quotes '23' and 'het voordeel bedoeld in artikel 38, ' are kept short because the paragraph sign is U+FFFD.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Existing propositions on CAO 164 and the PC 124 bicycle allowance (lk-05d3cb71-2149-4869-a045-a379854792ff, lk-1983b488-67dc-458e-af80-61a4e74a59df) set the sector rate: from 1 September 2023 the amount per km of art. 6 of CAO 164, and from 1 October 2026 EUR 0.32 per km or the CAO 164 amount where that is higher (agreement of 5 February 2026, 198496/CO/124; no royal decree making it generally binding is archived). Whether that rate stays within the indexed RSZ amount is not stated by any archived RSZ source; the indexed income-tax amounts in the FPS Finance notices (EUR 0.36 and 0.37 per km) are higher, but they are tax guidance, and the indexed RSZ amount remains unknown here.","For Flie: payroll-export context only.","LR5 improvement 2026-12-11: EUR 0.178/km and EUR 1,795 are base amounts that 16deg itself indexes, so the PC 124 rate of EUR 0.32/km cannot be compared with the unindexed base; the indexed FPS Finance tax amounts are recorded as context only (e15-e21), and the social-security indexed amount stays unknown. Income Tax Code art. 38 is not archived; art. 178 para. 3 is (e14).","Judgment no. 11/2020 of the Constitutional Court of 23 January 2020 is not archived. As read on the Court's website on 24 December 2026, it annuls the Act of 30 March 2018 introducing a mobility allowance as a whole and keeps the effects of the annulled Act until new provisions enter into force and at the latest until 31 December 2020. The archived Act of 25 November 2021 (arts. 7 and 9) confirms the annulment only in its references to arts. 32 and 34 of the 2018 Act; Justel's text of art. 19 does not mark it.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8d0d007c-fcb1-432b-9199-299fdf755dfe

- inputSha256: `2710524d97d51ac1d67e74b78a33a67ef19ae3051382f37056c60b5bfd219f26`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-53b2450c31c8663d5ce8efed (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (cited), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-47634b600e5998c07f35c260 (cited), welfare-act-1996/p-759e811ed8ffedaf490a8bdf (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d0d007c-fcb1-432b-9199-299fdf755dfe","kind":"obligation","title":"Contractors and subcontractors must enable registration before entering or leaving the site; data transmitted immediately (Programme Act 2026, art. 126)","actor":{"text":"Each contractor and each subcontractor: for each person who enters the temporary or mobile construction site on its instructions (enabling registration), and for the data that relate to its own undertaking (correct registration and immediate transmission).","evidenceIds":["e2","e4","e5"]},"action":{"text":"Takes the necessary measures so that each person who enters the temporary or mobile construction site on its instructions can register before entering or leaving the site (third paragraph of art. 31quinquies). Art. 126 also inserts 'onmiddellijk worden' in the first paragraph, under which each contractor and each subcontractor ensures that the data of art. 31ter § 2, first paragraph, that relate to its own undertaking are actually and correctly registered and immediately forwarded to the database.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"Scope of the section: it applies to temporary or mobile construction sites where works are carried out whose total amount excluding VAT is equal to or higher than EUR 500,000 (Welfare Act art. 31bis § 2).","evidenceIds":["e6"]},{"text":"A temporary or mobile construction site is, for this section, each place where the works of art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 are carried out (Welfare Act art. 31bis § 2, second paragraph).","evidenceIds":["e12"]},{"text":"For temporary agency workers, the presence-registration duties that this section places on the employer are borne by the user (Welfare Act art. 31octies).","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e13","e14","e15","e16","e17"]}],"timing":[{"text":"Registration must be possible before entering and before leaving the site. Art. 126 applies from 1 January 2027: the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act into force on that date, within the Act's limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ guidance (not law) says the registration obligation takes effect only on 1 April 2027.","evidenceIds":["e2","e7","e8","e3","e9"]}],"quantities":[{"text":"EUR 500,000 excluding VAT, boundary included ('gelijk is aan of hoger is dan').","evidenceIds":["e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows the amending wording only, not the consolidated Welfare Act of 4 August 1996 or Social Penal Code; read the consolidated articles before relying on the resulting text.","Art. 129 (and art. 131 for the Social Penal Code) leaves commencement to a date set by the King and at the latest 1 January 2027. Cross-check 2026-12-08: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0, Belgian Official Gazette of 25 September 2026) puts chapter 1 of title 6 of the Programme Act of 30 May 2026 and that royal decree in force on 1 January 2027, which matches the 'at the latest 1 January 2027' of arts. 129 and 131; the archived consolidated welfare-act-1996 (arts. 31ter to 31septies annotations) and the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) also show 1 January 2027. The welfare-act-1996 Justel text is updated only to 1 June 2026 (passage p-39fcd8bccb18fe1c8f5a7e0f), before the royal decree of 16 September 2026, so its 'Inwerkingtreding : 01-01-2027' annotations can only reflect the long-stop date 'uiterlijk op 1 januari 2027' of Programme Act 2026 arts. 129 and 131 (passages p-47597634d45b168bbc6e784a, p-06a50aa47a73d628a4081a40) and are not independent confirmation; the legal basis for 1 January 2027 is royal-decree-2026-09-16 art. 8 together with those long-stop dates. The same royal decree (arts. 2 to 7, e.g. passages p-6300bf80eed500424e7432b0 and p-c60d4822b09911c814937dc7) removes anticipatory registration from royal-decree-2014-02-11 and makes the RSZ receipt timestamp the registration time. Cross-check 2026-12-08: RSZ's service date is now archived as rsz-checkinatwork-portal (passage p-acdc708404197f2bf4df9764, news item dated 30 July 2026; guidance, not law): citing Programme Act of 30 May 2026 arts. 124 to 131, it says the registration obligation will only take effect on 1 April 2027 and that from that date presence registration for works in immovable property can no longer be made in Check in at work. Contradiction: this RSZ guidance date (1 April 2027) differs from the legal commencement of 1 January 2027 in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131; guidance does not change a commencement set by law, and no archived legal text sets 1 April 2027. Treat the gap as unresolved between guidance and law. Current force not certified.","The full article is not in this source. Cross-check 2026-12-08: welfare-act-1996 art. 31quinquies (passage p-d8919dc1c0c81555db9cadb4) shows the first paragraph (data of art. 31ter § 2 actually and correctly registered and immediately transmitted to the database) and the new third paragraph. Current force not certified.","'Immediately' is not defined here. Cross-check 2026-12-08: royal-decree-2026-09-16 arts. 2 to 7 (e.g. passages p-6300bf80eed500424e7432b0, p-b90ddd7a25bc1dc89bc84294, p-c60d4822b09911c814937dc7) remove anticipatory registration and keep the RSZ receipt timestamp as registration time, in force 1 January 2027 (art. 8). Current force not certified.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD; quotes keep the extracted characters.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act art. 126; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: the Justel copy checkinatwork-amendment-royal-decree-2026-09-16 (art. 2, passage p-c603c4996ac6e7824e269587; art. 4, passage p-f546d0b63c25d6d5a5e07ee9; art. 8, passage p-58a882a36626cf89fd8e3060; Justel gives entry into force on 1 January 2027) has the same wording as the Gazette copy royal-decree-2026-09-16 (passages p-6300bf80eed500424e7432b0 to p-234af3c95525b1b18e73b4d0). From 1 January 2027 it deletes anticipatory registration from royal-decree-2014-02-11 art. 4, repeals art. 10 (advance registration for up to 31 calendar days, cancellable until the end of the day), the last sentence of art. 7, 4° (days of actual presence for an advance registration) and art. 11, 5°, limits art. 9 to immediate registration, and replaces art. 8, 6° by one registration time: the moment the sent data are recorded in the database, timestamped by the RSZ on receipt. The archived royal-decree-2014-02-11 lists this decree among its amendments (passage p-5c8b0733cd9f1733d8c4d5b7, articles 1, 4 and 7 to 11) but its text, updated to 19 December 2022, still shows the pre-2027 wording (e.g. art. 10, passage p-0b0c73c734c4188d398d4119). Current force not certified.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified. The Liantis article (passage p-21f732a0a8e2cc773b8ef4da) also describes the Programme Act of 30 May 2026 regime as registration at arrival and at departure on temporary or mobile sites with works of at least EUR 500,000 excluding VAT, excluding cleaning activities, with no prior registration, for workers, self-employed persons and subcontractors; this matches the archived law texts cited above.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-08 (round J; parliamentary procedure page, not law): chamber-dossier-56k1378-programme-act-2026 (passage p-906b1be9578167fef9fab092) records bill 56K1378 (Constitution art. 74, unicameral procedure) filed on 23 February 2026, adopted by the Chamber on 28 May 2026 (adopted text, document 042 of 28 May 2026, passage p-19a2df14c5e5976405af3aaf), an Act dated 30 May 2026 and a Belgian Official Gazette date of 1 June 2026 (no. 119). This matches the Justel header of programme-act-2026 (passage p-5769e094b53bee7945bbdfe1: published 1 June 2026, number 2026003986, page 29687). The social affairs committee handled bill arts. 52 to 84 and 97 to 137 (passages p-9aa7146a99408c269974a09f and p-385192dfefd72be062971740: report 56K1378025 of 20 March 2026 and supplementary report 56K1378039 of 27 May 2026), but the page does not say which bill articles became Programme Act arts. 124 to 131 and shows no sanction date; the numbering follows from the archived Chamber documents (see the lines of 9 and 10 December 2026). Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d; the page carries news items dated 30 July and 23 October 2026) and rsz-ciao-who (passage p-ca7a5fa56c2b3d01fc9fceec) say that IN and OUT registration for works in immovable property (except cleaning activities) and deliveries of ready-mix concrete applies from 1 April 2027 at places with works of at least EUR 500,000 excluding VAT, citing the Programme Act of 30 May 2026, title 6, chapter 1, arts. 124 to 131; the employer page adds that an IN is registered on arrival and an OUT on leaving, that rest breaks need not be registered, and (passage p-0641e6d451465f0caf204963) that registration cannot be made in advance. rsz-catena-chain-declaration-faq (passage p-1955a1c739da6f80118266e8) also says the 'Catena' chain declaration and 'Check in and out at work' services are used for these works from 1 April 2027. Contradiction: the employer page still gives 1 April 2027 in a version that also carries a news item of 23 October 2026, after royal-decree-2026-09-16 was published (Belgian Official Gazette of 25 September 2026), and does not cite that decree, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131 give 1 January 2027; guidance does not move a commencement set by law, no archived legal text sets 1 April 2027, and the gap stays unresolved. Ready-mix concrete is not named in welfare-act-1996, programme-act-2026 or vat-royal-decree-1-art-20 (search for 'stortklaar beton' and 'beton'); welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476) defines the site by reference to the works of art. 30bis § 1, 1°, a) of the Act of 27 June 1969. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-f4204a25ab33f47b40264dd8) tells employers, contractors and undertakings with a contract with a client to make a registration system available to the subcontractors they engage, or agree by mutual consent that the contractor and any subcontractors apply an alternative registration method; to ensure that the data for their undertaking are actually and correctly registered and sent to the database; to give their workers a registration means compatible with the registration device at the workplace; and to inform their staff of the procedure. Passage p-1a5c618601d342f94901b74c adds that self-employed persons who engage subcontractors are bound by the same rules as employers. This restates the chain, transmission and compatible-means duties of welfare-act-1996 arts. 31quater to 31sexies and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-09 (bill and committee report, not law; chamber-doc-56-1378-001-programme-act-bill passages p-a8a14273babcb505c25b2b92 to p-2581362294fd5a9cb9698cb4, chamber-doc-56-1378-024-report-social-affairs-arts-116-129 passage p-c12e24d6e0c8322a89a29c04): Programme Act arts. 124 to 131 were bill arts. 116 to 123 (arts. 120 to 127 in the committee text, document 028, according to council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-47238a5ef17df6a6de24514b). The Dutch bill wording equals the adopted wording and the committee adopted the articles in first reading without amendment.","Cross-check 2026-12-09 (Council of State advice and Justel annotation, not law; council-of-state-advice-79084-checkinatwork-2026-04-15 passage p-4507aefd9b2661495eef0229, programme-act-2026-05-30-justel passage p-be6a3e9112b235e881d88834): the draft decree left its own commencement to the King 'at the latest 1 January 2027'; the Council advised that the decree should itself bring title 6, chapter 1 into force if that was intended, which royal-decree-2026-09-16 art. 8 does, and Justel lists that decree as bringing arts. 124 to 131 into force. This confirms the 1 January 2027 chain only: rsz-checkinatwork-citizen-page (passage p-52ae50679d4e47da7d307aef) repeats 1 April 2027, no archived legal text sets that date, and the gap stays unresolved. Current force not certified.","Cross-check 2026-12-09 (RSZ technical guidance, not law; rsz-checkinatwork-rest-user-guide-1-4 passages p-1926ae2ebd268f41dcf50512 and p-8570e9f1a7a71062027cf3ef, rsz-checkinatwork-procedures-v5 passage p-6477781f8cea0e9b59b4024c): for the 'Check in and out at work' REST webservice RSZ says registrations must be made in real time and that registrations sent more than 10 minutes late 'are not accepted'; elsewhere the same texts treat an exceeded time limit as a remark (CIAO_32), which does not fully agree. The guide (version 1.4 of 3 September 2026) does not say the 10-minute limit will apply to works in immovable property. 'Immediately' in art. 31quinquies is still not defined by law.","Cross-check 2026-12-10 (Chamber documents, not law): documents 028, 037 and 042 are archived. The committees' text of 24 March 2026 numbers these articles 120 to 127, e.g. 'Art. 120 (vroeger art. 116)' and 'Art. 127 (vroeger art. 123)' (chamber-doc-56-1378-028-programme-act passages p-ba78e2352a76c81c55d616b5, p-cb44ecb4c44de587c634eb50). The articles adopted by the plenary on 13 May 2026 number them 124 to 131, with art. 127 amending art. 31sexies and art. 131 'uiterlijk op 1 januari 2027' (chamber-doc-56-1378-037-programme-act passages p-914fac6da5567091655ebe45, p-bd0c073cea51febdf0b6e8d7, p-f887ed027998d82e15101e1b). The text adopted by the plenary on 28 May 2026 is declared the same as document 037 (chamber-doc-56-1378-042-programme-act passages p-e091353a0742cc48be5c0d4f, p-40b6675f27f00833f4424f83). These documents show the chain from bill to Act; they change no rule."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"in het eerste lid worden de woorden \"onmiddellijk worden\" ingevoegd tussen de woorden \"geregistreerd en\" en de woorden \"doorgestuurd naar\";"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter"},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-d8919dc1c0c81555db9cadb4","quote":"die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro"},{"id":"e7","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e8","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e9","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"ten laste van de gebruiker"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e17","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7","e8","e3","e9"],"note":"Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit (art. 129) of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Programme Act or royal decree; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc

- inputSha256: `311e5c59f80755e7dc12c438ec8d1778b403d0973d60ba1b68cc8183e6197d61`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-63490c14082e0a2dd21008eb (context), royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (cited), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (context), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), rsz-ciao-who/p-f4204a25ab33f47b40264dd8 (context), rsz-ciao-who/p-487602b358727ca124d4c4dc (cited), rsz-ciao-who/p-1a5c618601d342f94901b74c (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-27f47c25ea1f28fe65969d35 (context), rsz-checkinatwork-rest-user-guide-1-4/p-fe5cfbc7a705de0acfefcb73 (context), rsz-checkinatwork-rest-user-guide-1-4/p-8a6aff4bdc33da07b55825d1 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-149c2db62b2dcc9bdbad8088 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-82ecc5194e6d4e8682a57b67 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-49fb52ccdb1b96151cf17087 (context), rsz-checkinatwork-rest-user-guide-1-4/p-963066add3c6fc45e4516cf0 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-a6fa78d031cc1e93c81e98a8 (context), rsz-checkinatwork-rest-user-guide-1-4/p-72d2900149a602f020d34ae8 (context), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-employer-management-guide/p-57d2e169f9a9f57df615304c (context), rsz-checkinatwork-employer-management-guide/p-06c0791c2bea35da128390bb (cited), rsz-checkinatwork-employer-management-guide/p-2b458b21a664c2ec736d8024 (context), rsz-checkinatwork-employer-management-guide/p-61d8dc52a7a42d62326094d6 (context), rsz-checkinatwork-employer-management-guide/p-7a6651e43bf44eb723ac8a33 (cited), rsz-checkinatwork-employer-management-guide/p-22a7fc9a1fe8fc55b1ac4e79 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc","kind":"definition","title":"Royal decree 11 February 2014 art. 7, 4°: registration time is RSZ's receipt timestamp","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige aanwezigheidsregistratie."},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld."},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden."},{"id":"e4","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"Art. 3. In artikel 7, 4"},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"wordt de laatste zin, die aanvangt met de woorden \"Wanneer een registratie\" en eindigt met de woorden \"te worden meegedeeld.\", opgeheven."},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt."},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e10","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse."},{"id":"e11","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"(in ‘real time’) registreren."},{"id":"e12","sourceId":"rsz-ciao-who","passageId":"p-487602b358727ca124d4c4dc","quote":"Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren."},{"id":"e13","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8f50e2c9980143797eee9e2d","quote":"De datum waarop de IN of OUT heeft"},{"id":"e14","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8a6aff4bdc33da07b55825d1","quote":"\"registrationDate\": \"2019-08-28T14:15:22Z\","},{"id":"e15","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-149c2db62b2dcc9bdbad8088","quote":"\"registrationDate\": \"2019-08-28T15:15:22+02:00\","},{"id":"e16","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-963066add3c6fc45e4516cf0","quote":"De status van de aanwezigheid. Dit object heeft 2 eigenschappen:"},{"id":"e17","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-82ecc5194e6d4e8682a57b67","quote":"\"date\": \"2024-02-27T07:00:33.460412229+01:00\""},{"id":"e18","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e19","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-06c0791c2bea35da128390bb","quote":"Registratie-uur: tijdstip waarop de registratie werd gedaan in CIaO"},{"id":"e20","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e21","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e22","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de\nschoonmaaksector."},{"id":"e23","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:"},{"id":"e24","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"\"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.\"."}],"actor":{"text":"RSZ, timestamping registrations.","evidenceIds":["e1"]},"action":{"text":"The registration time equals the timestamp RSZ places on receipt of a formally valid presence registration; other required data are derived by comparison with authentic sources.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Until 31 December 2026 only: where registration is made one or more days before the presence day(s), the day(s) of actual presence must be stated.","evidenceIds":["e2"]}],"timing":[{"text":"From 1 January 2027 the last sentence of art. 7, 4° (days of actual presence for a registration made in advance) is repealed (royal decree of 16 September 2026, arts. 3 and 8). The sentence making RSZ's receipt timestamp the registration time is not amended and stays in force; art. 8, 6°, as replaced from the same date (art. 4 of the 2026 decree), likewise makes the time of registration the time at which the sent data are recorded in the database, for which RSZ places a timestamp on receipt.","evidenceIds":["e1","e4","e5","e6","e7","e23","e24"]},{"text":"RSZ guidance (Checkinatwork portal notice of 30 July 2026, INSTRUCTION, not law) names Check in and out at work as RSZ's online service for the IN and OUT registrations and announces their start on 1 April 2027; it does not say how arrival or departure times are timestamped.","evidenceIds":["e8","e9"]},{"text":"RSZ guidance for Check in and out at work (employer page, leaflet and 'who' page, INSTRUCTION, not law): the person registers immediately and on site ('in real time'); an employer asks RSZ for changes to its own staff's registrations within 30 days of the registration date, with supporting evidence. The guidance does not say which time RSZ records for an arrival or a departure.","evidenceIds":["e10","e11","e12"]},{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4) and CIaO Management guide (technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; the CIaO Management guide itself still describes it as the service for the cleaning sector; INSTRUCTION, not law): the sender supplies registrationDate, the date and time the IN or OUT took place (ISO 8601 with time zone); in the guide's example the request has registrationDate 2019-08-28T14:15:22Z and the answer 2019-08-28T15:15:22+02:00, which is one hour later on the clock but, read with its offset, one hour earlier (13:15:22Z), so the example is not consistent and does not show whether RSZ returns the sender's time unchanged; the answer also has a separate status object carrying its own date; registrations more than 10 minutes late are not accepted; the management application shows the 'registration hour' as the time the registration was made in CIaO.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20","e21","e22"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8. In the decree RSZ's receipt timestamp is the time of the registration (arts. 7, 4° and 8, 6°), without a separate rule for arrivals and departures; no guidance read says which time RSZ treats as official for them in Check in and out at work, so that stays open.","Flie must not present a device-side or queued time as the official registration time. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 124, b), replaces art. 31ter, § 2, first paragraph, 6°: the data now include 'het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek'. The Act names the time of registration of each arrival and departure but not who sets it; it does not contradict the decree's RSZ receipt timestamp.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 describes registrationDate as the date on which the IN or OUT took place, supplied by the sender, and its example answer returns a registrationDate (not the same instant as in the example request, see the fourth timing entry) plus a status date. Possible conflict between law and guidance, not resolved: arts. 7, 4° and 8, 6° (legislation) make the time recorded in the database with RSZ's receipt timestamp the registration time, while the webservice (guidance) records the time of the IN or OUT as sent, up to 10 minutes earlier. Which time an inspector treats as official is not stated. Committee report 024 says nothing on the timestamp.","In the REST user guide the example request has 2019-08-28T14:15:22Z and the example answer 2019-08-28T15:15:22+02:00, which are different instants, not the same moment in another time-zone notation. The conflict between art. 7, 4° (RSZ's receipt timestamp) and the guide (time supplied by the sender, at most 10 minutes earlier) is row 53 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d and is not resolved."]}
```

## lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f

- inputSha256: `d160ca58d6a705b512909fd67fae70bd066594c8d2abbca5fe6304776a6a6d41`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-6af628efe49e0bbd53dfb359 (context), rsz-royal-decree-1969/p-52573a8ddf3aefc1ef19bf42 (cited), rsz-royal-decree-1969/p-4df1edfe35f129b667a03ebb (cited), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (context), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (cited), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (context), rsz-royal-decree-1969/p-7c6c2126877ad1e46e68d0f9 (context), mobility-greening-act-2021-11-25/p-018485cf419ac2523ea4167c (context), mobility-greening-act-2021-11-25/p-de5a66fa3c69a475fe8e2525 (cited), mobility-greening-act-2021-11-25/p-e55712f5b967297c1dacfa0d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f","kind":"exception","title":"RSZ royal decree 1969 art. 19 para. 2, 4deg: home-to-work travel reimbursements are not wage; a sector mobility allowance where the workplace is not fixed is treated as reimbursement when set by a generally binding collective agreement and capped at EUR 0.1929 per km of the round-trip distance","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"de bedragen die gelden als terugbetaling van de kosten die de werknemer heeft verricht om zich van zijn woonplaats naar zijn werkplaats te begeven"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"in gebruik in bedrijfstakken waar de werkplaats niet vast bepaald is, in zoverre volgende voorwaarden vervuld zijn :"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"het arrest nr. 103.050, uitgesproken door de Raad van State op 31 januari 2002"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"moeten worden omschreven bij collectieve arbeidsovereenkomsten, gesloten in de schoot van een paritair orgaan en algemeen verbindend verklaard bij koninklijk besluit."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"0,1929 euro]30 per kilometer afstand tussen de woonplaats en de werkplaats, te berekenen op de afstand heen en terug, niet overschrijden"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, "},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>"},{"id":"e10","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-de5a66fa3c69a475fe8e2525","quote":"laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-52573a8ddf3aefc1ef19bf42","quote":"Indien de werkgever niet valt onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeids-overeenkomsten, dan moet de toekenning geregeld worden, naargelang het geval, door een protocolakkoord afgesloten op het niveau van het bevoegde Onderhandelingscomit"},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, "},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-4df1edfe35f129b667a03ebb","quote":"die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2"}],"actor":{"text":"Employer that reimburses home-to-work travel or pays a sector mobility allowance (for example in construction, where the workplace is not fixed).","evidenceIds":["e1","e2"]},"action":{"text":"Does not count travel reimbursements as wage for contributions, and treats a sector mobility allowance as a reimbursement within the per-km cap.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The flat-rate scheme and its allowances must be laid down in collective agreements of a joint body made generally binding by royal decree. For employers outside the Act of 5 December 1968 on collective agreements, a protocol agreement of the competent negotiating committee or a scheme of a joint committee under the Act of 21 March 1991 takes that place.","evidenceIds":["e4","e11"]},{"text":"Condition a) (scheme in use without interruption since before 1 January 1980) was annulled by the Council of State on 31 January 2002.","evidenceIds":["e3"]}],"exceptions":[{"text":"Travel allowances paid to a worker with a mobility budget (Act of 17 March 2019) are wage, except in the case of art. 10 para. 3 of that Act.","evidenceIds":["e8","e12"]},{"text":"4deg still prints the same carve-out for a worker with a mobility allowance under the Act of 30 March 2018 ('cash for car': wage, except in the case of art. 9 para. 3 of that Act); it must not be relied on for current periods, because the Constitutional Court annulled that Act by judgment no. 11/2020 (its extent and effect in time are in the limitations).","evidenceIds":["e7","e13","e10"]}],"timing":[{"text":"The EUR 0.1929 cap was set by royal decree of 18 May 2024, in force 1 July 2024.","evidenceIds":["e6"]}],"quantities":[{"text":"At most EUR 0.1929 per km of the home-workplace distance, counted there and back.","evidenceIds":["e5"]}],"limitations":["Research package rq-7f12a7f9624eb6ee9adeaa0cf34ec035. Passage p-52573a8ddf3aefc1ef19bf42 holds art. 19 para. 2, 1deg-4deg; p-4df1edfe35f129b667a03ebb continues 4deg (mobility allowance and budget exceptions); footnote 30 is in p-99e3eef37f1c437e07ceb8fe (outside the package, context).","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Existing propositions on the PC 124 mobility allowance (for example lk-4c0758e1-a6d5-407f-b86e-24cff272902b on the RSZ ceiling for the driver allowance, lk-21f41c43-76ff-4ee5-8a24-c0c1b420383d on rates) set the sector amounts; this proposition gives only the social-security ceiling.","The mobility allowance of the Act of 30 March 2018 ('cash for car') is not the PC 124 sector mobility allowance treated in this record. Judgment no. 11/2020 of the Constitutional Court of 23 January 2020 is not archived. As read on the Court's website on 24 December 2026, it annuls the Act of 30 March 2018 introducing a mobility allowance as a whole and keeps the effects of the annulled Act until new provisions enter into force and at the latest until 31 December 2020. The archived Act of 25 November 2021 (arts. 7 and 9) confirms the annulment only in its references to arts. 32 and 34 of the 2018 Act; Justel's text of art. 19 does not mark it.","For Flie: relevant to the mobility allowance shown in exports; any check that a sector rate stays under the ceiling would be an office warning, never a block.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 19. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-af846e3c-81c1-4ff1-96ce-6b2820d44329

- inputSha256: `ee2ee70ee4e9f4df7f4fb14c0389c5ff18a83d4b5ebcb1a88784c3950a43e964`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-who-registers/p-1cdf2b07963c5b506ef38db4 (context), rsz-checkinatwork-who-registers/p-5ae4797c472da929137286c8 (cited), rsz-checkinatwork-who-registers/p-38872d2e908bcb3b8ed23e19 (context), rsz-ciao-who/p-487602b358727ca124d4c4dc (context), rsz-ciao-who/p-1a5c618601d342f94901b74c (cited), rsz-ciao-who/p-bfa84f645166527572e18812 (cited), rsz-ciao-who/p-c9c319f46a54253e2f99066f (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (cited), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), chamber-doc-56-1378-001-programme-act-bill/p-57fe24a02968b59a674e9171 (context), chamber-doc-56-1378-001-programme-act-bill/p-b44acee27e44d941da2e6c1a (cited), chamber-doc-56-1378-001-programme-act-bill/p-5a2801dc268be09cbf4422a3 (context), chamber-doc-56-1378-001-programme-act-bill/p-0eec6baacefd0a3f7f8bf0aa (context), chamber-doc-56-1378-001-programme-act-bill/p-cc1ac5656cb7c8a297212a25 (cited), chamber-doc-56-1378-001-programme-act-bill/p-976cc57040869f2d6e6edf55 (context), rsz-checkinatwork-procedures-v5/p-b76043a35b1691c05c290d6d (cited), rsz-checkinatwork-procedures-v5/p-247a43fafc1c1c262ba9acf9 (cited), rsz-checkinatwork-procedures-v5/p-7844157eba2b4cd8fa7607ba (context), rsz-checkinatwork-procedures-v5/p-9261597446c6e84e22dc01ae (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (cited), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), rsz-checkinatwork-faq-2025-10-15/p-cd559f01fa9d5c7e196f115a (context), rsz-checkinatwork-faq-2025-10-15/p-9e9fda5b5d508c7a3bbcfb43 (cited), rsz-checkinatwork-faq-2025-10-15/p-9428cb19d07149c099fce6e5 (context), rsz-checkinatwork-faq-2025-10-15/p-704ad14f90013fc9041292c9 (cited), rsz-checkinatwork-faq-2025-10-15/p-4df8753d33f184739255ac32 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af846e3c-81c1-4ff1-96ce-6b2820d44329","kind":"obligation","title":"RSZ guidance (not law): Checkinatwork: employees must make sure their presence is registered","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-5ae4797c472da929137286c8","quote":"Werknemers moeten zich ervan verzekeren dat hun aanwezigheid op de werkplaats geregistreerd is."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-5ae4797c472da929137286c8","quote":"zichzelf registreren, als dat zo afgesproken is met de werkgever, of\nde registratie door hun werkgever consulteren en nakijken."},{"id":"e3","sourceId":"rsz-ciao-who","passageId":"p-1a5c618601d342f94901b74c","quote":"zichzelf onmiddellijk en ter plaatse te registreren, en"},{"id":"e4","sourceId":"rsz-ciao-who","passageId":"p-1a5c618601d342f94901b74c","quote":"hun eigen registraties te raadplegen."},{"id":"e5","sourceId":"rsz-ciao-who","passageId":"p-bfa84f645166527572e18812","quote":"Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden."},{"id":"e6","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"Vanaf 1 april 2027 wijzigt de registratie Hoe doe je dat?"},{"id":"e7","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"(in ‘real time’) registreren."},{"id":"e8","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"door de werkgever worden gedaan in de plaats van de"},{"id":"e9","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"worden uitgevoerd door de werknemer zelf."},{"id":"e10","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"werknemer zelf is verantwoordelijk voor de registratie"},{"id":"e11","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet"},{"id":"e12","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"betrokken persoon riskeert een sanctie bij een"},{"id":"e13","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren."},{"id":"e14","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)"},{"id":"e15","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"Probeer om uw medewerkers de registratie via een ander kanaal in orde te laten brengen"},{"id":"e16","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e17","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan"},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"500.000"},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-8e9bd7ac6be1801242e271d9","quote":"die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk"},{"id":"e21","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9e9fda5b5d508c7a3bbcfb43","quote":"Als een werker vergeten is om een IN te registreren bij de start van de activiteiten, moet hij dat doen\nzodra hij zich dat realiseert, als de activiteiten nog bezig zijn. Als de activiteiten echter al zijn voltooid,\nmoet hij de IN niet meer registreren."},{"id":"e22","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-9e9fda5b5d508c7a3bbcfb43","quote":"Een werknemer die vergeet om zich uit te checken (OUT) bij het beëindigen van de activiteiten of\nrustpauze moet dit later niet meer doen."},{"id":"e23","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze"},{"id":"e24","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e25","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"Check In and Out at Work: Procedures bij technisch defect, nalatigheid"},{"id":"e26","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"De dienst Check In and Out at Work is niet U hoeft niets te doen en de medewerker hoeft"},{"id":"e27","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"beschikbaar. geen aanwezigheidsregistratie meer uit te\nvoeren voor de duur van de niet-\nbeschikbaarheid. Die moet wel verifieerbaar\nzijn."},{"id":"e28","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e29","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e30","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e31","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e32","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"}],"actor":{"text":"Employees working at the workplace.","evidenceIds":["e1"]},"action":{"text":"Make sure their presence at the workplace is registered, by self-registering where agreed with the employer or by consulting and checking the employer's registration.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope (legislation): the Welfare Act duty to register presence at the site (art. 31sexies, § 1) applies to persons present on a temporary or mobile construction site, and the section containing it applies only to sites where works with a total amount of at least EUR 500,000 excluding VAT are carried out (art. 31bis, § 2). That section does not apply to the cleaning and maintenance activities named in the exceptions. The RSZ guidance restating the duty for employees describes the same registration regime; this record does not establish a duty at sites below that threshold.","evidenceIds":["e18","e19","e20"]},{"text":"Current Checkinatwork regime only (RSZ Checkinatwork page): self-registration only where agreed with the employer. The Check in and out at work regime described in the timing entries has no such condition: the option of relying on the employer's registration is not described for it.","evidenceIds":["e2","e3"]},{"text":"Consequences outside the outage relief (RSZ procedures v5.0, for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law; not exceptions): a forgotten registration cannot be put right; RSZ's FAQ of 15 October 2025 (written for cleaning activities) says that a worker who forgot an IN must still register it as soon as this is noticed while the activities are going on, and no longer once they are over, and that a forgotten OUT is not registered later; a worker who forgot the smartphone or whose battery is flat cannot register and risks a sanction at a possible inspection.","evidenceIds":["e11","e12","e21","e22","e23","e24","e25"]}],"exceptions":[{"text":"Check in and out at work regime only (RSZ procedures v5.0, INSTRUCTION, not law): if registration fails through no channel and the cause is infrastructure outside the undertaking and the means it provides (for example a power cut or an internet outage), workers are exempted from registering for as long as the unavailability lasts, which the competent services may verify; once the defect is fixed they must register at the next registration moment (start or end of work). Before relying on this, the undertaking first contacts its software supplier and tries another channel (online service on desktop or mobile). When the Check in and out at work service itself is unavailable, no registration is needed for as long as that lasts, provided the unavailability is verifiable.","evidenceIds":["e13","e14","e15","e26","e27"]},{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e28","e29","e30","e31","e32"]}],"timing":[{"text":"End of the current Checkinatwork regime, two readings (open-question register Q-e694eb3e, conflict 1; neither is settled for the company by Flie): the royal decree of 16 September 2026, art. 8 (legislation) brings title 6, chapter 1 of the Programme Act of 30 May 2026 into force on 1 January 2027, the default under the register's rule; RSZ guidance (INSTRUCTION, not law) gives 1 April 2027. Until the company's administrator sets the value, the end date is the legal 1 January 2027, shown beside RSZ's 1 April 2027.","evidenceIds":["e16","e17","e6"]},{"text":"RSZ guidance for works in immovable property from 1 April 2027 (the legal date is 1 January 2027, see the first timing entry) (Check in and out at work 'who' page and leaflet, INSTRUCTION, not law): workers use Check in and out at work to register themselves immediately and on site ('in real time') and to consult their own registrations; a worker who sees an error in a registration must report it to the employer within 30 days of the registration date. The option of relying on the employer's registration is not described for that regime.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"Explanatory memorandum to the Programme Act bill (doc 56-1378/001, not law): registration can no longer be made in advance by the employer in place of the worker; the worker himself is responsible for registering his presence, and registration must be made by the worker himself.","evidenceIds":["e8","e9","e10"]}],"limitations":["Source is an archived RSZ Checkinatwork web page (INSTRUCTION), not law. The Welfare at Work Act is archived as welfare-act-1996: art. 31sexies, § 1 (passage p-8e9bd7ac6be1801242e271d9) itself obliges every person of art. 31bis, § 1, first paragraph, who presents at a temporary or mobile construction site to register presence immediately, so the guidance restates a legal duty. Until 31 December 2026 the duty is to register immediately and daily, and it does not apply where the registration is made elsewhere than on the site (§§ 1 and 3 as inserted in 2013, lk-6c92090c-6c28-48df-b379-c858c73b7630); from 1 January 2027 it applies at each arrival and departure and § 3 is repealed (lk-47f4364c-db3f-4846-b262-8988321a843c). Later amendments still have to be checked before applying it.","The page does not say what sanction, if any, attaches to an employee who does not check. The National Labour Council advice 2.465 (nar-advice-2465-attendance-registration, preparatory) describes Social Penal Code art. 132/1 (level 1 sanction for any person who does not register) and the intended shift of responsibility to the worker under the IN and OUT regime; the enacted art. 132/1 wording is recorded in lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8. Conflicting start dates for that regime (1 January 2027 in the royal decree of 16 September 2026, art. 8, legislation; 1 April 2027 in RSZ guidance) are recorded in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","The title states RSZ guidance, not law.","Follow-up 2026-12-10: the bill's explanatory memorandum (preparatory) and RSZ procedures v5.0 (guidance) were added. The 2025 FAQ (rsz-checkinatwork-faq-2025-10-15) was written for cleaning activities; its rule on a forgotten IN or OUT is quoted only as such, and no archived text extends it to construction. The sanction in law stays in lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8 (other batch).","LR5 improvement 2026-12-10: the exception entry gave consequences, not an exception; it now states the RSZ procedures v5.0 relief during a verifiable outage outside the company's control (register at the next registration moment) and marks it as belonging to the Check in and out at work regime. The two regimes (current Checkinatwork: self-registration where agreed, or checking the employer's registration; Check in and out at work: worker registers himself immediately and on site, employer no longer registers in his place) are kept in one record because both place on the worker the same duty to see that his presence is registered; each condition, exception and timing entry now names its regime, and the end of the current regime shows both dates (1 January 2027 in the royal decree of 16 September 2026, art. 8; 1 April 2027 in RSZ guidance). The consequences stay in the evidence but are not an exception: a forgotten registration cannot be put right (see the third condition, also for the FAQ rule written for cleaning), and a worker without a working phone cannot register and risks a sanction (e11, e12).","LR5 improvement 2026-12-10 (second): added the scope condition (EUR 500,000 excluding VAT, welfare-act-1996 art. 31bis, § 2, e18 and e19; art. 31sexies, § 1, e20) so the duty does not read as applying at every workplace, and corrected the first limitation, which said the Welfare Act still had to be found: it is archived."]}
```

## lk-d4e8a11a-f733-4494-a923-8320d15de70b

- inputSha256: `5c28cddd19a7f79d5cbfd074a5bf96f81d9ad88201125f9cbe864ef1e807d7ff`
- dependencyDigests: `{}`
- passages: royal-decree-1974-04-18/p-0c05b3c83652a755e4414404 (context), royal-decree-1974-04-18/p-4b3a1692cbb2a2497a896fb9 (cited), royal-decree-1974-04-18/p-c1350d64abdc0d32c40f32d5 (context), royal-decree-1974-04-18/p-cc4c193a9bbd16927ad85d89 (context), royal-decree-1974-04-18/p-d8d77d7092eecf5d04fad503 (cited), royal-decree-1974-04-18/p-2bb3f827087fe27af07f8232 (context), royal-decree-1974-04-18/p-e799380183306ec5f30bb9b1 (cited), royal-decree-1974-04-18/p-db7e52db2677454f22c87610 (cited), royal-decree-1974-04-18/p-3b339fa4ead9d3403e6bd58c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d4e8a11a-f733-4494-a923-8320d15de70b","kind":"financial","title":"Royal decree 18 April 1974 art. 8: employees (bedienden) paid wholly or partly by commission receive for a public holiday their fixed pay plus the daily average of variable pay (monthly average divided by 25, plus 20% in a five-day week)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"De bedienden die geheel of gedeeltelijk met commissieloon worden betaald, hebben voor de feestdag recht op hun eventueel gewoon vast loon en op het dagelijks gemiddelde van het veranderlijk loon"},{"id":"e2","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"in dienst van die werkgever is geweest, wordt het gemiddelde maandelijks bedrag van het veranderlijk loon dat gedurende dat jaar is verdiend, gedeeld door 25;"},{"id":"e3","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"in dienst is getreden wordt het gemiddelde maandelijks bedrag van het veranderlijk loon dat gedurende de maanden die aan de feestdag voorafgaan, is verdiend, gedeeld door 25."},{"id":"e4","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"wordt met de onvolledige arbeidsmaanden of de maanden gedurende dewelke het loon van de werknemer lager is dan het loon dat hij normaal verdient, geen rekening gehouden."},{"id":"e5","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"Wanneer het een vijfdaagse arbeidsregeling betreft, wordt het dagelijks gemiddelde loon bedoeld onder 1"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"vermeerderd met 20 pct.;"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"in dienst is getreden, wordt het bedrag van het veranderlijk loon dat gedurende die maand is verdiend, gedeeld door het aantal gepresteerde arbeidsdagen."},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-4b3a1692cbb2a2497a896fb9","quote":"worden de gratificaties en de periodieke voordelen, inzonderheid de eindejaarspremie, niet als veranderlijk loon beschouwd."},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-d8d77d7092eecf5d04fad503","quote":"Inwerkingtreding : 24 april 1974"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-e799380183306ec5f30bb9b1","quote":"De werknemer heeft geen recht op het loon voor een feestdag, wanneer hij zonder rechtvaardiging afwezig is geweest op de gewone arbeidsdag welke aan die feestdag voorafgaat of erop volgt."},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"Als gerechtvaardigd wordt beschouwd, het afwezig zijn dat ontstaat door :"},{"id":"e12","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"dient de werknemer wil hij zijn afwezigheid niet als ongerechtvaardigd beschouwd zien, zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen."}],"actor":{"text":"Employer of an employee (bediende) paid wholly or partly by commission.","evidenceIds":["e1"]},"action":{"text":"Pays for the public holiday the employee's usual fixed pay, if any, plus the daily average of the variable pay earned with that employer.","evidenceIds":["e1"]},"conditions":[{"text":"Daily average: if employed during all or part of the previous calendar year, that year's average monthly variable pay divided by 25; if hired during the holiday's year, the average monthly variable pay of the months before the holiday divided by 25; if hired during the holiday's month, that month's variable pay divided by the days worked.","evidenceIds":["e2","e3","e7"]},{"text":"Incomplete months and months with lower than normal pay are left out of the monthly average.","evidenceIds":["e4"]}],"exceptions":[{"text":"No pay is due for a public holiday when the worker was absent without justification on the ordinary working day before or after it (art. 10). Art. 11 lists the absences that count as justified and requires the worker to notify the employer of the absence.","evidenceIds":["e10","e11","e12"]},{"text":"Bonuses and periodic benefits, in particular the end-of-year premium, are not variable pay for this article.","evidenceIds":["e8"]}],"timing":[{"text":"In force since 24 April 1974 (consolidated text to 14 February 2008).","evidenceIds":["e9"]}],"quantities":[{"text":"Divisor 25; daily average increased by 20% for a five-day working week (cases 1 and 2).","evidenceIds":["e2","e3","e5","e6"]}],"limitations":["Research package rq-b09204f5561a570a5615fa43d6654d71. Passage p-4b3a1692cbb2a2497a896fb9 is art. 8.","Royal decree of 18 April 1974 laying down the general implementing rules of the Act of 4 January 1974 on public holidays (Belgian Official Gazette 24 April 1974, in force 24 April 1974), archived Justel consolidated Dutch text with updates to 14 February 2008 (title passage p-d8d77d7092eecf5d04fad503). It is legislation (royal decree); no binding-decree question arises. Amendments after 14 February 2008, if any, were not checked; the Justel note shows only text updates to that date.","The archived HTML renders the degree sign and some accented letters as U+FFFD; quotes avoid those characters or keep them exactly as extracted.","Art. 8 names only 'bedienden' (white-collar employees). The article does not say how the pay of a manual worker who receives commission is calculated.","For Flie: concerns office or sales staff rather than site workers; context for payroll exports only.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d952d541-6347-4755-81a0-72dac444becd

- inputSha256: `bc7570d0838003873ae8e4de9bf2837672345efb39a2fa75ea0e0a156120f7cc`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-28c919c227d4b4a905e3c395 (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (cited), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), nar-advice-2465-attendance-registration/p-d037e9c12335499c2a8986ae (context), nar-advice-2465-attendance-registration/p-ff8c879ceb6c69353102cf94 (cited), nar-advice-2465-attendance-registration/p-3e98360e5e84f441bf0d12c0 (context), hrpbw-advice-281-check-out-construction/p-d84646e9001b33a9e79f8fb3 (context), hrpbw-advice-281-check-out-construction/p-23fbd5817c4c90410a355e2d (cited), rsz-ciao-who/p-14bea87936127c0c5b783a42 (context), rsz-ciao-who/p-f4204a25ab33f47b40264dd8 (cited), rsz-ciao-who/p-487602b358727ca124d4c4dc (context), rsz-ciao-who/p-1a5c618601d342f94901b74c (cited), rsz-ciao-who/p-bfa84f645166527572e18812 (context), welfare-act-1996/p-8e9bd7ac6be1801242e271d9 (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (cited), welfare-act-1996/p-47634b600e5998c07f35c260 (context), rsz-checkinatwork-employer-management-guide/p-61d8dc52a7a42d62326094d6 (context), rsz-checkinatwork-employer-management-guide/p-7a6651e43bf44eb723ac8a33 (cited), rsz-checkinatwork-employer-management-guide/p-22a7fc9a1fe8fc55b1ac4e79 (context), rsz-checkinatwork-employer-management-guide/p-71b71897324f9dd9321c5f6f (context), rsz-checkinatwork-employer-management-guide/p-0c9403ffa849c83ae2ef5e0b (cited), rsz-checkinatwork-employer-management-guide/p-152e32985eb49f99968a747e (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-b4bdfe12e05e792dfd89132c (context), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-7fc486dba6e7deb19aa02d81 (cited), chamber-doc-56-1378-024-report-social-affairs-arts-116-129/p-8022941ba2ffba6aede46692 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-7afb3b54ec56f29da1ac85f2 (context), council-of-state-advice-79084-checkinatwork-2026-04-15/p-fce0ffc083ee50d5236494c6 (cited), council-of-state-advice-79084-checkinatwork-2026-04-15/p-47238a5ef17df6a6de24514b (context), checkinatwork-amendment-royal-decree-2026-09-16/p-ce19e5229ae3e1ee49ea98b4 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-ab846777014b05c3869023d3 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-ae5639e65b482feb6b419b21 (context), dpa-advice-2026-142-construction-attendance-royal-decree/p-290e43fca006fac9d886e69c (context), dpa-advice-2026-142-construction-attendance-royal-decree/p-fa9db657261f7722d3a8c3f1 (cited), dpa-advice-2026-142-construction-attendance-royal-decree/p-2a5b1f55f9e824590f2cf451 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-36a8443e6251bdc6c9a52069 (context), programme-act-2022-12-26/p-f456e99a9c83b409c09799f6 (cited), programme-act-2022-12-26/p-df98e0635a0002978e29035e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d952d541-6347-4755-81a0-72dac444becd","kind":"amendment","title":"Social inspectors' and social security institutions' access to presence-registration data needs a prior deliberation of the information security committee (Programme Act 2026, art. 128, Welfare Act art. 31septies, first paragraph)","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-6f45c7903d3e138bf58d2fab","quote":"Art. 128. In artikel 31septies, eerste lid, van dezelfde wet"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-6f45c7903d3e138bf58d2fab","quote":"een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comit"},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-6f45c7903d3e138bf58d2fab","quote":"een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e5","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e6","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"23/10/2026"},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in"},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen."},{"id":"e10","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld."},{"id":"e11","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-ff8c879ceb6c69353102cf94","quote":"De Raad acht het noodzakelijk dat zowel de werknemers als de ondernemingen"},{"id":"e12","sourceId":"hrpbw-advice-281-check-out-construction","passageId":"p-23fbd5817c4c90410a355e2d","quote":"- onderstreept dat de AVG moet worden gerespecteerd door alle betrokkenen."},{"id":"e13","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"Zelf gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen."},{"id":"e14","sourceId":"rsz-ciao-who","passageId":"p-1a5c618601d342f94901b74c","quote":"hun eigen registraties te raadplegen."},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van"},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten."},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-fd58771d2eff8f8c5d5849a5","quote":"(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>"},{"id":"e18","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"De applicatie CIaO Management laat zowel werkgevers als de RSZ toe om de registraties van"},{"id":"e19","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-0c9403ffa849c83ae2ef5e0b","quote":"De RSZ ziet de volledige keten van onderaanneming en dus alle registraties."},{"id":"e20","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"ringsbesluit werd reeds in eerste lezing goedgekeurd"},{"id":"e21","sourceId":"chamber-doc-56-1378-024-report-social-affairs-arts-116-129","passageId":"p-7fc486dba6e7deb19aa02d81","quote":"aan de bevoegde instanties, met name wat betreft de"},{"id":"e22","sourceId":"council-of-state-advice-79084-checkinatwork-2026-04-15","passageId":"p-fce0ffc083ee50d5236494c6","quote":"Gegevensbeschermingsautoriteit werden gevraagd, maar nog"},{"id":"e23","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-ab846777014b05c3869023d3","quote":"Gelet op het advies van de Gegevensbeschermingsautoriteit nr. 142/2026, gegeven op 1 juli 2026;"},{"id":"e24","sourceId":"dpa-advice-2026-142-construction-attendance-royal-decree","passageId":"p-fa9db657261f7722d3a8c3f1","quote":"l’Autorité considère que celui-ci n’appelle pas d’observation particulière au\nregard des règles applicables ne matière de protection des données"},{"id":"e25","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-7a6651e43bf44eb723ac8a33","quote":"CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de\nschoonmaaksector."},{"id":"e26","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e27","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e28","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e29","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e30","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e31","sourceId":"programme-act-2022-12-26","passageId":"p-f456e99a9c83b409c09799f6","quote":"mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit"}],"actor":{"text":"Social inspectors and social security institutions consulting, exchanging and using the data in the registration system (art. 31septies, first paragraph, of the Welfare Act of 4 August 1996).","evidenceIds":["e1","e15","e16"]},"action":{"text":"Art. 128 replaces, as the condition for that access, the prior authorisation of the social security section of the sectoral committee for social security and health by a prior deliberation of the social security and health chamber of the information security committee of art. 41 of 'voormelde wet', which the consolidated article shows to be the Act of 15 January 1990 on the Crossroads Bank for Social Security.","evidenceIds":["e1","e2","e3","e15"]},"conditions":[{"text":"The first paragraph covers only social inspectors and social security institutions, for the tasks the law assigns them. Consultation by the persons of art. 31bis, the principal, the public authority, site management and the safety coordinator is governed by the third paragraph (conditions set by the King; art. 17 of the royal decree of 11 February 2014), which art. 128 does not amend.","evidenceIds":["e15","e16"]},{"text":"RSZ guidance (Checkinatwork portal notice of 23 October 2026, INSTRUCTION, not law), on consultation by users of the service rather than on art. 31septies: since 13 August 2026 RSZ limits visibility of registrations in Check in at work, citing the GDPR, so that each enterprise listed as (sub)contractor in the declaration of works can consult its own staff's registrations and those of its own subcontractors; principals had lost consultation access, which was to be restored during October 2026.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Guidance and preparatory texts (not law), on consultation by users rather than on art. 31septies: RSZ's Check in and out at work 'who' page says enterprises consult their staff's registrations and workers their own; the National Labour Council (advice 2.465) wants both workers and enterprises to be able to see the data in the application; the High Council (advice 281) stresses that all parties must respect the GDPR.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Guidance and preparatory texts (not law), not on art. 31septies itself: RSZ's CIaO Management guide, which describes the service as the one for the cleaning sector, says the application lets both employers and RSZ consult and manage registrations, and that RSZ sees the whole subcontracting chain and all registrations; the minister told the Social Affairs committee (report of 20 March 2026) that the implementing decree, approved in first reading, would still go to the competent bodies, notably on personal data protection; the Council of State (advice 79.084/16 of 15 April 2026) noted that the Data Protection Authority's advice had been requested but not yet received; the Authority gave it on 1 July 2026 (advice 142/2026, in French) and had no particular data-protection observation on the draft decree.","evidenceIds":["e18","e19","e20","e21","e22","e25","e23","e24"]}],"exceptions":[{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Access to the registrations of that separate regime is governed by art. 29 of that Act, which already requires a prior deliberation of the same chamber.","evidenceIds":["e26","e27","e28","e29","e30","e31"]}],"timing":[{"text":"Section 1 enters into force on a date set by the King and at the latest on 1 January 2027; the royal decree of 16 September 2026, art. 8, 1° sets 1 January 2027 for title 6, chapter 1. The Justel note in the consolidated Welfare Act gives the same date for art. 128.","evidenceIds":["e4","e5","e6","e17"]}],"limitations":["The Programme Act shows the amending wording only; the resulting first paragraph was read in the archived consolidated welfare-act-1996 (art. 31septies, already showing the wording in force from 1 January 2027, with accented letters damaged in the extraction). The third paragraph (who else may consult the database, under conditions set by the King) was read but is not the subject of this proposition, and art. 41 of the Act of 15 January 1990 (archived as crossroads-bank-act-1990) was read on 9 December 2026 (see the follow-up below).","The RSZ portal notice of 23 October 2026 (rsz-checkinatwork-portal), the Check in and out at work 'who' page (rsz-ciao-who) and the National Labour Council and High Council advices (nar-advice-2465-attendance-registration, hrpbw-advice-281-check-out-construction, preparatory) do not mention art. 31septies or the information security committee; they do not settle who may access which data under that article, and no deliberation of the committee was archived. Whether principals' access was restored is not confirmed by any archived page.","The archived HTML renders accented letters as U+FFFD; quotes stop before them.","Flie relevance: the committee's deliberation is the condition for inspectors' and social security institutions' access under the first paragraph; it is not stated to be the basis on which a company or its software reads official presence data back from RSZ, which falls under the third paragraph, the royal decree of 11 February 2014 (arts. 14 and 17) and RSZ's own access rules. Research proposition based on the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Art. 31septies, first paragraph, covers only social inspectors and social security institutions; the committee's deliberation is not the condition for any other access, such as a company's. The consolidated article (welfare-act-1996, e15 to e17) confirms that 'voormelde wet' is the Act of 15 January 1990.","Follow-up 2026-12-09: the Act of 15 January 1990 is archived as `crossroads-bank-act-1990` (Justel consolidated) and art. 41 was read now. As replaced with effect from 10 September 2018, it provides that the social security and health chamber of the information security committee is established and meets at the Crossroads Bank, which provides offices, equipment and staff. This confirms that the chamber named in art. 128 is the one of art. 41; the article does not itself set the chamber's powers. Claims unchanged.","Follow-up 2026-12-10: the CIaO Management guide, committee report 024 and Council of State advice 79.084/16 were read; a context condition was added. None mentions the information security committee or a deliberation under art. 31septies, first paragraph, nor do the Data Protection Authority's advice 24/2026 of 23 February 2026 on the draft Programme Act (dpa-advice-2026-24-programme-act-social-fraud-attendance) and its advice 142/2026 of 1 July 2026 on the draft royal decree (dpa-advice-2026-142-construction-attendance-royal-decree), both archived. On art. 31septies, advice 24/2026 comments only on the communication of data to foreign inspection services (second paragraph): a transfer outside the European Economic Area must also meet arts. 44 and following of the GDPR. Whether principals' access was restored is still not stated by any archived text."]}
```

## lk-de295ba2-36d2-4202-ab97-a43c50bc7f52

- inputSha256: `0e0f6bdd3053b5cbd81524f4fe5a9bd6bae8910624860979466dc48557a843f4`
- dependencyDigests: `{"lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1": "519aa0704316309fddef0f1e5f9c4edba27c5c8ca49fd7cb3d6f7331bb46388e"}`
- passages: subcontracting-act-2024-05-15/p-380a85876ce192ad42e6f666 (context), subcontracting-act-2024-05-15/p-54e582109b981e4c1ed91ad2 (cited), subcontracting-act-2024-05-15/p-3d8208a517e8d0226602b717 (cited), subcontracting-act-2024-05-15/p-159be62291c5d2c48b943b8f (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-a5fba820a0b29a2be5a4385d (context), wage-protection-act-1965/p-e628128c617d74346879ad0d (cited), wage-protection-act-1965/p-c302716a84d153a3d55b4b29 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), subcontracting-act-2024-05-15/p-995d9c210ad6d865ec04df83 (context), subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (cited), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de295ba2-36d2-4202-ab97-a43c50bc7f52","kind":"financial","title":"Wage Protection Act art. 35/6/8 §§ 1-2: principal's joint wage liability and 65%/50% invoice withholding for listed removals contractor","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"zijn ingevoerd in de databank bedoeld in artikel 35/15"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek"},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor priv"},{"id":"e8","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e10","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e11","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-e628128c617d74346879ad0d","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 152, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning."},{"id":"e15","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e16","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e17","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."}],"actor":{"text":"Principal (opdrachtgever) that directly or indirectly engages a removals contractor or subcontractor whose identification data are in the wage-debt database (art. 35/15).","evidenceIds":["e1","e2"]},"action":{"text":"Is jointly liable for wages owed to that contractor's or subcontractor's workers for work done for it; where its own direct contractor is listed, must withhold a share of existing unpaid and future invoices for work after the start and pay it to the Fund for closed enterprises (FSO).","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Listing before the start of the work: liability covers all work since the start; listing after the start: liability runs from the date of the art. 49/4 Social Penal Code notice (§ 2).","evidenceIds":["e2","e6"]}],"exceptions":[{"text":"Not applicable to a principal who is a natural person having removals done exclusively for private purposes (§ 7).","evidenceIds":["e7"]}],"timing":[{"text":"Entry into force: art. 152 of the Act of 15 May 2024, which inserts art. 35/6/8 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/8 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"The 50% branch requires a withholding obligation for social debts 'in de zin van artikel 30quinquies van de wet van 27 juni 1969', as both indents of § 1, second paragraph, state expressly; the 65% branch applies where no such obligation exists. Art. 30quinquies (whose § 5 imposes the removals withholding obligation) is inserted by art. 201 in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). Until art. 30quinquies is in force, no withholding obligation in the sense of that article can exist, so only the 65% rate can apply; a withholding obligation under another provision, such as art. 30bis, does not meet the condition of the 50% branch.","evidenceIds":["e3","e4","e13","e14"]},{"text":"From 1 January 2027 at the latest (the default under D-047877e9) the 50% rate can apply. Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the invoice withholding for social debts and the joint liability for social debts. Read that way no art. 30quinquies withholding obligation would arise and the rate would stay 65%. The notice does not name the joint liability for wages or the withholding of art. 35/6/8 itself, cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. The default stays the legal instrument's value; the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e4","e13","e15","e16","e17"]}],"quantities":[{"text":"Withhold 65% of the invoice amount where no withholding obligation for social debts in the sense of art. 30quinquies of the Act of 27 June 1969 exists, or 50% where one does; until art. 30quinquies is in force (1 January 2027 at the latest) only 65% can apply (see timing, also for the RSZ suspension notice).","evidenceIds":["e3","e4","e13"]}],"limitations":["The percentages apply 'ten aanzien van de onderaannemer' in the text even for the direct contractor case; wording read as printed. Royal decrees on transfer method, imputation and refund were not found in the archive (see the follow-up of 10 December 2026).","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/8 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: the royal decrees on the transfer of the withheld sums, their imputation and refund under art. 35/6/8, if any exist. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged.","LR5 improvement 2026-12-11: added a timing claim and a DEPENDS_ON link to lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1: the 50% branch presupposes the art. 30quinquies § 5 withholding obligation, in force at the latest on 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). Both indents of art. 35/6/8 § 1, second paragraph, name the withholding obligation expressly as one for social debts in the sense of art. 30quinquies of the Act of 27 June 1969 (corrected on 11 December 2026, see the next note). Other claims unchanged.","LR5 improvement 2026-12-11 (second pass): the earlier note wrongly said that art. 35/6/8 does not name art. 30quinquies and left open whether an art. 30bis obligation could meet the condition. Both the 65% and the 50% indents of § 1, second paragraph (passage p-54e582109b981e4c1ed91ad2, identical in the consolidated Wage Protection Act, passage p-a5fba820a0b29a2be5a4385d) read 'voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969'. Quotes e3 and e4 now include these words; the timing claim and the quantity now state that only an art. 30quinquies obligation leads to the 50% rate, that an art. 30bis obligation does not, and that until art. 30quinquies is in force (at the latest 1 January 2027, art. 204) only the 65% rate can apply. The DEPENDS_ON note is aligned. Other claims unchanged."],"relationships":[{"type":"DEPENDS_ON","target":"lk-db6ec4e3-fb83-46d8-86e8-7ed2a1f06ab1","evidenceIds":["e4","e14"],"note":"Both indents of art. 35/6/8 § 1, second paragraph, refer to a withholding obligation for social debts in the sense of art. 30quinquies of the Act of 27 June 1969; the 50% rate therefore needs that obligation (for removals, art. 30quinquies § 5), whose entry into force and release effect are recorded in the target."}]}
```

## lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426

- inputSha256: `8386e5f55b8c00a60345cb6ad7ca6f459a416c03c35e3001c84a2ecbf323222c`
- dependencyDigests: `{"lk-6c92090c-6c28-48df-b379-c858c73b7630": "d0fe02127e5c67fee6bda58ec254432bc948ff811b030781fa3ba32efc3a7ebd", "lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c": "00d5562ab0cac3c2c8036c5c0131b78fe7b34671dfeb48185e754e9d33f195ca"}`
- passages: rsz-checkinatwork-who-registers/p-3d5c05af5c549bde1596fa06 (context), rsz-checkinatwork-who-registers/p-7d35d2d317a24334578231c6 (cited), rsz-checkinatwork-who-registers/p-68bd240c1f461ae91e1475dc (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-dmfa-check-in-at-work/p-8230046f85589b2e80adcbae (context), rsz-dmfa-check-in-at-work/p-1525ce967fc7662bf0065994 (cited), rsz-dmfa-check-in-at-work/p-04e791e223909a40d165830a (cited), rsz-dmfa-check-in-at-work/p-6ef7f2c3988df4afdd6dae3d (context), rsz-checkinatwork-citizen-page/p-52ae50679d4e47da7d307aef (context), rsz-checkinatwork-citizen-page/p-3d6d348d25f25dec12645d00 (cited), rsz-checkinatwork-citizen-page/p-29d41f2b2f3dd64539e86322 (context), rsz-checkinatwork-faq-2025-10-15/p-704ad14f90013fc9041292c9 (cited), rsz-checkinatwork-faq-2025-10-15/p-4df8753d33f184739255ac32 (context), rsz-checkinatwork-faq-2025-10-15/p-3cb396e4c9a16a44854e23f2 (cited), rsz-checkinatwork-faq-2025-10-15/p-fbd557c43ffbcc5ca9bafe79 (cited), rsz-checkinatwork-faq-2025-10-15/p-46534e39e9fd84e2639f95b4 (context), rsz-checkinatwork-faq-2025-10-15/p-22208fd269158bae3587fb95 (context), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (context), presence-registration-act-2013-12-08/p-4f62e14a21f716067c3ed15c (cited), presence-registration-act-2013-12-08/p-91d278f8b0e1fb6715456796 (cited), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (cited), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), presence-registration-act-2013-12-08/p-7d8f1e7afa149161d40947d5 (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), presence-registration-act-2013-12-08/p-f59ee867333ff716d23150f1 (context), presence-registration-act-2013-12-08/p-88bbdde0e3f3c112b0180cd2 (cited), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426","kind":"obligation","title":"Until 31 December 2026 (legal default; RSZ guidance: until 31 March 2027): on construction sites of EUR 500,000 or more excluding VAT each contractor and subcontractor ensures that every person entering on its behalf is registered before entering, and each person registers immediately and daily, unless the registration is made elsewhere than on the site (Welfare Act arts. 31quinquies and 31sexies as inserted in 2013); RSZ guidance (not law): in Checkinatwork the sender and the worker agree who registers","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-7d35d2d317a24334578231c6","quote":"Iedereen die bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden) of bepaalde werkzaamheden in de vleessector uitvoert op een werkplek, moet worden geregistreerd."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-7d35d2d317a24334578231c6","quote":"De verantwoordelijkheid voor de registratie ligt zowel bij de persoon die iemand uitstuurt om te werken, als bij de persoon die het werk doet."},{"id":"e3","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-7d35d2d317a24334578231c6","quote":"Zij moeten onderling afspreken wie de registratie doet, en beide partijen kunnen controleren of de registratie gebeurd is."},{"id":"e4","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers."},{"id":"e5","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden."},{"id":"e6","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De registratie moet dagelijks gebeuren"},{"id":"e7","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"de persoon die de werken uitvoert aan het werk gaat."},{"id":"e8","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag"},{"id":"e9","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken."},{"id":"e10","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e11","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-1525ce967fc7662bf0065994","quote":"Administratieve instructies RSZ - 2026/4"},{"id":"e12","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-04e791e223909a40d165830a","quote":"Via Checkinatwork moeten werkgevers en aannemers dagelijks en voorafgaand aan deze activiteiten de aanwezigheid registreren van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers."},{"id":"e13","sourceId":"rsz-dmfa-check-in-at-work","passageId":"p-04e791e223909a40d165830a","quote":"op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag"},{"id":"e14","sourceId":"rsz-checkinatwork-citizen-page","passageId":"p-3d6d348d25f25dec12645d00","quote":"Jullie moeten onderling afspreken wie de registratie uitvoert en je kunt controleren of de registratie gebeurd is."},{"id":"e15","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"*Laatst bijgewerkt op 15/10/2025"},{"id":"e16","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-704ad14f90013fc9041292c9","quote":"Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze"},{"id":"e17","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-fbd557c43ffbcc5ca9bafe79","quote":"CAW bestaat enkel uit één aanwezigheidsregistratie per werkdag en per aangifte"},{"id":"e18","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-fbd557c43ffbcc5ca9bafe79","quote":"IN van de werkdag in CIaO wordt ook geregistreerd in CAW."},{"id":"e19","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-fbd557c43ffbcc5ca9bafe79","quote":"Registraties in CAW worden echter niet opgenomen in CIaO."},{"id":"e20","sourceId":"rsz-checkinatwork-faq-2025-10-15","passageId":"p-3cb396e4c9a16a44854e23f2","quote":"registraties die via CIaO worden opgeslagen ook in CheckinatWork terechtkomen."},{"id":"e21","sourceId":"presence-registration-act-2013-12-08","passageId":"p-4f62e14a21f716067c3ed15c","quote":"Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden."},{"id":"e22","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e23","sourceId":"programme-act-2026","passageId":"p-641cebde95f9dd3aa4ddd8f1","quote":"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten."},{"id":"e24","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk en dagelijks zijn aanwezigheid op de bouwplaats te registreren."},{"id":"e25","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"in paragraaf 1, worden de woorden \"en dagelijks\" opgeheven;"},{"id":"e26","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e27","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e28","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"TITEL 6. - Strijd tegen sociale fraude"},{"id":"e29","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e30","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e31","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"},{"id":"e32","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e33","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"Indien de registratie gebeurt op een andere plaats dan de bouwplaats, is"},{"id":"e34","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"1 niet van toepassing."},{"id":"e35","sourceId":"presence-registration-act-2013-12-08","passageId":"p-91d278f8b0e1fb6715456796","quote":"eerste tot derde lid bedoelde personen de nodige maatregelen opdat deze registratie daadwerkelijk gebeurt en dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats."},{"id":"e36","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e37","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e38","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e39","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e40","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e41","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro."}],"actor":{"text":"In law: each contractor and each subcontractor, for every person who enters the temporary or mobile construction site on its behalf (Welfare Act, art. 31quinquies, third paragraph, as inserted by the Act of 8 December 2013, art. 10), and each person presenting at the site, for his own presence (art. 31sexies, § 1, as inserted by art. 11). RSZ guidance (INSTRUCTION, not law): responsibility lies both with the person who sends someone to work and with the person who does the work.","evidenceIds":["e21","e24","e2"]},"action":{"text":"In law: make sure that the person is registered before entering the site (art. 31quinquies, third paragraph, as inserted) and register one's presence on the site immediately and daily (art. 31sexies, § 1, as inserted). RSZ guidance on Checkinatwork (INSTRUCTION, not law): everyone performing construction work (cleaning excluded) at a workplace must be registered; the parties agree among themselves who registers and both may check that the registration was made (who-registers page and citizen page); employers and contractors register their own employees, their subcontractors and their self-employed subcontractors, and employees or self-employed subcontractors may also register themselves (portal page; RSZ's DmfA instructions 2026/4 say the same for employers and contractors). The guidance describes how RSZ expects the work to be shared; it does not allocate legal liability.","evidenceIds":["e21","e24","e1","e3","e14","e4","e5","e11","e12"]},"conditions":[{"text":"Temporary or mobile construction site where works are carried out of a total amount excluding VAT equal to or above 500,000 euro (Welfare Act, art. 31bis, § 2, amount set by the royal decree of 15 February 2016, art. 1, in force 1 March 2016; before that date 800,000 euro, art. 31bis, § 2, as inserted by the Act of 8 December 2013, art. 7). RSZ's portal page and DmfA instructions 2026/4 (guidance) refer only to a 'specific threshold' without stating it.","evidenceIds":["e30","e31","e8","e13","e41"]},{"text":"RSZ portal page (guidance, not law): sites under compulsory Checkinatwork registration must be notified in the declaration of works.","evidenceIds":["e9"]},{"text":"RSZ FAQ on Check In and Out at Work, last updated 15 October 2025 (INSTRUCTION, not law, written for the period before the 2027 rules): Checkinatwork (CAW) consists of one registration per working day and per declaration of works for works under art. 30bis other than cleaning; the first IN of the day in Check In and Out at Work is also recorded in CAW, but CAW registrations are not copied into CIaO; on a mixed site an employer may organise only CIaO for workers who do both kinds of work.","evidenceIds":["e15","e16","e17","e18","e19","e20"]}],"exceptions":[{"text":"In law: if the registration is made elsewhere than on the site, art. 31sexies, § 1 (register immediately and daily on the site) does not apply; in that case the persons in § 2, first to third paragraphs (the employer for its employees; the construction management in charge of execution, the contractor or the subcontractor who uses a self-employed person, for that person; the persons the King designates for others) take the measures needed so that the registration actually takes place and offers the same guarantees as registration on the site (art. 31sexies, § 3, as inserted by the Act of 8 December 2013, art. 11). Section 3 does not disapply art. 31quinquies, third paragraph: the person must still be registered before entering the site.","evidenceIds":["e33","e34","e35","e21"]},{"text":"RSZ guidance (not law): cleaning work is excluded from Checkinatwork registration; its 2025 FAQ says only cleaning on behalf of third parties falls under Check In and Out at Work. The statutory exclusion is in the next entry.","evidenceIds":["e1","e16"]},{"text":"Since 1 January 2024 (at the latest; art. 48) this section of the Welfare Act does not apply to the natural persons and activities of art. 23 of the Programme Act of 26 December 2022 (art. 47 of that Act), that is cleaning and/or maintenance activities as defined in its art. 22, 2°, which must also be work in immovable property for VAT and be subject to a declaration under art. 30bis § 7 of the Act of 27 June 1969. Those fall under the separate registration regime of that Act, with registration of start, end and rest breaks (lk-32d255b2-eb78-4493-9f1a-b141ecd3166d, scope lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8, exclusion lk-9cd6ce49-c7f5-488e-93e3-43f50b5b8531). Building maintenance and repair outside that definition stay under this record.","evidenceIds":["e36","e37","e38","e39","e40"]}],"timing":[{"text":"In law: registration before entering the site (art. 31quinquies, third paragraph, as inserted) and immediately and daily (art. 31sexies, § 1, as inserted). RSZ portal page and DmfA instructions 2026/4 (guidance): registration must be made daily, before the person who carries out the works starts work.","evidenceIds":["e21","e24","e6","e7","e12"]},{"text":"End of this regime in law: the Programme Act of 30 May 2026 replaces the third paragraph of art. 31quinquies (each contractor and subcontractor takes the measures needed so that each person can register before entering or leaving the site) and repeals the words 'en dagelijks' in art. 31sexies, § 1; title 6, chapter 1 of that Act enters into force on 1 January 2027 under the royal decree of 16 September 2026, art. 8, within the Act's limit of at the latest 1 January 2027. RSZ guidance (not law): the IN and OUT registration obligation takes effect only on 1 April 2027.","evidenceIds":["e23","e25","e26","e27","e28","e29","e32","e10"]}],"limitations":["Statutory duties are quoted from the Act of 8 December 2013 that inserted arts. 31quinquies and 31sexies (presence-registration-act-2013-12-08); the archived consolidation of the Welfare Act (welfare-act-1996) already shows the 2027 wording of both articles and is not the source for this period. The full statutory records are lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c (arts. 31quater and 31quinquies until 2026) and lk-6c92090c-6c28-48df-b379-c858c73b7630 (art. 31sexies until 2026, including the off-site registration of § 3). The rules from 1 January 2027 are in lk-8d0d007c-fcb1-432b-9199-299fdf755dfe (art. 126), lk-47f4364c-db3f-4846-b262-8988321a843c (art. 127), lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc (art. 125), lk-57eb9e5f-8aba-4471-a767-051a1448963e (art. 124), lk-d952d541-6347-4755-81a0-72dac444becd (art. 128) and lk-a67d8e9b-64e3-448c-8884-b6ff2f8a69d8 (Social Penal Code art. 132/1); RSZ's IN and OUT guidance is in lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and the date conflict in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","The RSZ pages (rsz-checkinatwork-who-registers, rsz-checkinatwork-portal, rsz-checkinatwork-citizen-page), the DmfA instructions 2026/4 (rsz-dmfa-check-in-at-work) and the 2025 FAQ (rsz-checkinatwork-faq-2025-10-15) are INSTRUCTION, not law, archived without a recorded effective date. The agreement on who registers is RSZ's practical arrangement; how liability is divided if no one registers is not settled by a text read here. The meat-sector registration that the who-registers page also mentions has another legal basis and is outside this record.","LR5 improvement 2026-12-10: created as a successor of lk-6f1e8371-5963-4952-b2ac-4af78d8e8180, which mixed this regime with the IN and OUT rules from 2027. The statutory actors, the 500,000 euro threshold of art. 31bis, § 2 (now read) and the end date are added from the archived texts. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the end of this regime defaults to 31 December 2026 (1 January 2027 exclusive, royal decree of 16 September 2026, art. 8); RSZ guidance keeps Checkinatwork until 31 March 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc). The company's administrator sets the date it applies, recorded as its own unvalidated value.","LR5 improvement 2026-12-10: added the exception of art. 31sexies, § 3, as inserted by the Act of 8 December 2013, art. 11 (registration made elsewhere than on the site: § 1 does not apply; the persons in § 2 take the measures so that it actually takes place with the same guarantees), quoted from the archived Act, and reflected it in the title. The archived extraction renders the section sign as an unreadable character, so the quotations e33 to e35 stop before or start after it.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or timing."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6f1e8371-5963-4952-b2ac-4af78d8e8180","evidenceIds":["e1","e3"],"note":"Atomic successor for the Checkinatwork regime until 31 December 2026 (legal default), with the statutory duties added; the original also carried the 2027 IN and OUT guidance and preparatory texts."},{"type":"DEPENDS_ON","target":"lk-6ecc6830-a6ed-4548-ba31-5cf46b80c52c","evidenceIds":["e21"],"note":"The contractor's and subcontractor's duty to ensure registration before entry is art. 31quinquies, third paragraph, as inserted, recorded in full there."},{"type":"DEPENDS_ON","target":"lk-6c92090c-6c28-48df-b379-c858c73b7630","evidenceIds":["e24"],"note":"Each person's duty to register immediately and daily is art. 31sexies, § 1, as inserted, recorded in full there."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e22","e41"],"note":"Act of 8 December 2013, art. 16, 2°: arts. 6 to 14, which insert arts. 31bis to 31sexies, in force on 1 April 2014. The 500,000 euro amount applies from 1 March 2016 (royal decree of 15 February 2016); before that date the amount was 800,000 euro (art. 7 of the Act of 8 December 2013)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e23","e25","e26","e27","e28","e29","e32","e10"],"note":"Exclusive. Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026, within the Act's own limit of a date set by the King and at the latest 1 January 2027. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value."},"verifiedOn":"2026-12-10"}}
```

## lk-e8be9cca-d83c-4476-98b8-65ad54e11fde

- inputSha256: `fc20426a3f4ae36c34fded641a0c990e0c67d925963c43089b5a477e93ee069f`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context), work-rules-act-1965/p-6a7a4f978232dbe7be3e3bc8 (context), work-rules-act-1965/p-d1bcc3a4e4236332f1665a9b (cited), work-rules-act-1965/p-86bb215dad2be0dd37caae26 (cited), work-rules-act-1965/p-6ff3396d430c1d2b7d62871b (cited), work-rules-act-1965/p-8ad2e9a4d83318daac06f839 (context), association-work-act-2020-12-24/p-0bd272afcd481055e8b3e118 (context), association-work-act-2020-12-24/p-082d03eff04406c129fa0396 (cited), association-work-act-2020-12-24/p-b104184fe21b7ce18a03fd18 (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8be9cca-d83c-4476-98b8-65ad54e11fde","kind":"definition","title":"Work Rules Act arts. 1 to 3: the Act applies to employers and workers, including persons working under another's authority without a contract, with listed exclusions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"8 APRIL 1965. - Wet tot instelling van de arbeidsreglementen."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"Deze wet is van toepassing op de werknemers en op de werkgevers."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"met werkgevers: de personen die onder 1"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"Deze wet is niet van toepassing op:"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst."},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-6ff3396d430c1d2b7d62871b","quote":"de personen op wie zij van toepassing zijn, hetzij zonder meer, hetzij met inachtneming van zekere regels uitsluiten van de toepassing van de bepalingen van de wet."},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-6ff3396d430c1d2b7d62871b","quote":"algemeen verbindend verklaren voor de in artikel 2 bedoelde personen;"},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie"},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;"},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen."},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-6ff3396d430c1d2b7d62871b","quote":"De Koning kan, op voorstel van de bevoegde paritaire comit"},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>"},{"id":"e19","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"<W 2002-12-18/55, art. 2, 015; Inwerkingtreding : 01-07-2003>"},{"id":"e20","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"},{"id":"e21","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"(1)<W 2018-07-18/03, art. 37, 026; Inwerkingtreding : 20-02-2018>"},{"id":"e22","sourceId":"association-work-act-2020-12-24","passageId":"p-082d03eff04406c129fa0396","quote":"ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof"},{"id":"e23","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Employers and workers; assimilated to workers are persons who work under another person's authority other than under an employment contract, and assimilated to employers are those who employ them.","evidenceIds":["e3","e4","e5"]},"action":{"text":"The Act (and so the duty to have work rules) applies to them.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Exclusions from the assimilation that must not be relied on for current periods: (1) the consolidated text still prints an exclusion for persons performing services under chapters 1 and 2 of title 2 of the Act of 18 July 2018 (meeting its art. 26 conditions) and for persons providing services for the allowance referred to in art. 90, first paragraph, 1° bis of the Income Tax Code 1992 (footnote: Act of 18 July 2018, in force 20 February 2018), but the Constitutional Court annulled provisions of that Act by judgment 53/2020 (its extent and effect in time are in the limitations); (2) the exclusion for persons doing association work under the Act of 24 December 2020 (meeting its art. 42 conditions), added from 1 January 2021, lost its object when that Act ceased to have effect on 31 December 2021 (its art. 72), so it only matters for work done in 2021.","evidenceIds":["e12","e6","e18","e21","e22","e23"]}],"exceptions":[{"text":"The Act does not apply to, among others, defence and police staff, domestic-service contracts, family undertakings where usually only blood relatives, relatives by marriage or foster children work under the sole authority of the father, mother or guardian, sea-fishing and air-transport crews, doctors, dentists, pharmacists and their trainee students, and PWA (local employment agency) workers.","evidenceIds":["e7","e8","e9","e10","e14","e15","e16"]},{"text":"The King may, on the proposal of the competent joint committees and after the National Labour Council's advice (or on the Council's proposal where no joint committee is competent), declare the Act applicable to the persons excluded by art. 2 or exclude persons from it; this is a power, and no such decree was checked.","evidenceIds":["e13","e11","e17"]}],"timing":[{"text":"Act of 8 April 1965, in force 1 June 1965 per the Justel header.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-3544c67f2f558086927ae262, p-6ff3396d430c1d2b7d62871b, p-86bb215dad2be0dd37caae26, p-d1bcc3a4e4236332f1665a9b.","For Flie: a construction company employing workers under employment contracts falls within the Act's general scope; no royal decree under art. 3 for joint committee 124 was checked.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Judgment 53/2020 of the Constitutional Court of 23 April 2020 is not archived. According to the Court's information note on its website (read on 24 December 2026), it annuls the Act of 18 July 2018, so also its art. 37, which inserted the first exclusion, and keeps the effects of the annulled provisions for activities performed up to and including 31 December 2020. The archived Act of 24 December 2020 confirms only that provisions inserted by the 2018 Act were annulled by that judgment; Justel's text of art. 1 does not mark the annulment.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e18","e19","e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1, Art. 2, Art. 3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746

- inputSha256: `b79125e3dfe33c2e2fe2e72611917f5b3f1d7309e375a7354b23b01e0d99e1cd`
- dependencyDigests: `{}`
- passages: scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-27861bf59b3c5ef04e7b34d0 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-3e17c64507281680d494abe5 (context), wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746","kind":"obligation","title":"Wage Protection Act art. 5 § 6 and royal decree of 5 March 1986 art. 3: when the wage or the account is attached or assigned, the part that cannot be attached or assigned is paid by hand or by circular cheque, at the worker's choice","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"betaalt de werkgever de werknemer, naar keuze van deze laatste, ofwel van hand tot hand, ofwel met [1 ...]1 een circulaire check."},{"id":"e2","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"deelt de werknemer, uiterlijk de vierde werkdag voor de gewone betalingsdag van het loon, de werkgever bij een ter post aangetekende brief mede :"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht"},{"id":"e5","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"hetzij een afschrift van de betekening van de overdracht aan de gecedeerde schuldenaar, die door deze laatste aan de werknemer op zijn verzoek wordt overhandigd, hetzij een document dat aan de werknemer op zijn verzoek wordt overhandigd door de gecedeerde schuldenaar, waaruit blijkt dat het tegoed van zijn post- of bankrekening het voorwerp uitmaakt van een overdracht;"},{"id":"e6","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"2) in geval van beslag, een afschrift van de aanzegging van het beslag."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"<W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>"},{"id":"e9","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"(1)<KB 2026-11-19/02, art. 12, 003; Inwerkingtreding : 26-11-2026>"}],"actor":{"text":"The employer; for an attached or assigned account, the worker informs the employer.","evidenceIds":["e1","e2"]},"action":{"text":"Pays the part of the wage that cannot be assigned or attached by hand or by circular cheque, at the worker's choice, at the worker's request.","evidenceIds":["e3","e1"]},"conditions":[{"text":"The worker's wage, or the balance of the bank or postal cheque account to which it is paid, is attached or assigned.","evidenceIds":["e4"]},{"text":"For an attached or assigned account balance, the worker informs the employer by registered letter at the latest on the fourth working day before the normal pay day. For an assignment the letter encloses a copy of the notification of the assignment to the assigned debtor, or a document from that debtor showing that the account balance is assigned; for an attachment, a copy of the notice of the attachment.","evidenceIds":["e2","e5","e6"]}],"timing":[{"text":"§ 6 was replaced from 1 January 2007 (Act of 27 December 2005, art. 8). The words 'circulaire cheque' were inserted in § 6 by art. 9 of the Act of 2 April 2026; the consolidation footnote gives 1 January 2026 as its date of effect, before the date of that Act, which is not archived.","evidenceIds":["e7","e8"]},{"text":"Art. 3, § 1 of the royal decree of 5 March 1986 reads as quoted from 26 November 2026 (royal decree of 19 November 2026, art. 12), when words before 'een circulaire check' were deleted; the deleted words are not in the archived text.","evidenceIds":["e1","e9"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Of its implementing decrees only the royal decree of 5 March 1986 (art. 3; Justel text updated to 26 November 2026) is cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The Act says 'op verzoek van de werknemer' and also allows another method set by the King; the royal decree gives the worker the choice between payment by hand and circular cheque. What happens when the worker does not inform the employer in time is not stated.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only payment when the wage or the account is attached or assigned.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e3"],"note":"Atomic successor: payment when the wage or the account is attached or assigned."}]}
```

## lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde

- inputSha256: `c0bb893c04f7dd0c17bfe695220f7bcd0cdabb021353e553c2b73e71c6186dee`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-0397a79e945492870dc25f2a (context), work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (cited), work-rules-act-1965/p-7fd53ed5abc9ae7491e10405 (cited), work-rules-act-1965/p-920ef5bdbb166703e504bb67 (context), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), work-rules-act-1965/p-b849f16b65bd55ee87954a50 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (cited), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), work-rules-act-1965/p-d1bcc3a4e4236332f1665a9b (context), work-rules-act-1965/p-86bb215dad2be0dd37caae26 (cited), work-rules-act-1965/p-6ff3396d430c1d2b7d62871b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde","kind":"obligation","title":"Employer posts a dated and signed notice at least seven days before replacing the normal schedule by an alternative work-rules schedule under art. 20bis of the Labour Act, and keeps it until six months after the averaging period (Work Rules Act art. 14bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden."},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid."},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;"},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e28","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"Deze wet is niet van toepassing op:"},{"id":"e29","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;"},{"id":"e30","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;"},{"id":"e31","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst."},{"id":"e32","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie"},{"id":"e33","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;"},{"id":"e34","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen."}],"actor":{"text":"Employer that, applying art. 20bis of the Labour Act of 16 March 1971 (flexible schedules), wants to replace the normal work schedule by one of the alternative schedules included in its work rules.","evidenceIds":["e1"]},"action":{"text":"Informs the workers concerned of the replacement by a notice posted in the premises of the establishment.","evidenceIds":["e2"]},"conditions":[{"text":"The notice is dated and signed and states the date from which the chosen schedule applies and the period during which it applies.","evidenceIds":["e4"]},{"text":"The notice is posted at the same place as the notice stating where the work rules can be consulted (art. 15).","evidenceIds":["e6"]},{"text":"The alternative schedules must already be in the work rules: where art. 20bis of the Labour Act is applied, the work rules state the average weekly working time and the hours to be worked over the reference period, the start and end of the averaging period, and the start, end and rest breaks of each alternative schedule (art. 6 of the Work Rules Act).","evidenceIds":["e11","e10","e12"]},{"text":"Art. 20bis of the Labour Act lets the work rules or a collective agreement exceed the limits of art. 19, with at most two hours above or below the daily schedule and five hours above or below the weekly schedule, and never more than nine hours a day or forty-five hours a week.","evidenceIds":["e7","e8","e9","e13","e14"]}],"exceptions":[{"text":"The notice duty presupposes that art. 20bis of the Labour Act can be applied. Chapter III of that Act, sections 1, 2 and 4 to 7 (art. 20bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22"]},{"text":"Sections 2 and 4 to 7 of chapter III of the Labour Act also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e15","e23","e24"]},{"text":"The King may make the provisions named in art. 3 of the Labour Act apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e25","e26","e27"]},{"text":"The Work Rules Act itself (art. 2) does not apply to, among others, defence and police staff, domestic-service contracts, family undertakings where usually only blood relatives, relatives by marriage or foster children work under the sole authority of the father, mother or guardian, sea-fishing and air-transport crews, doctors, dentists, pharmacists and their trainee students, and PWA (local employment agency) workers.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34"]}],"timing":[{"text":"At least seven days before the replacement.","evidenceIds":["e2"]},{"text":"The notice stays posted for as long as the alternative schedule applies.","evidenceIds":["e3"]},{"text":"The notice is kept until six months after the end of the period over which the average weekly working time must be respected.","evidenceIds":["e5"]}],"quantities":[{"text":"Seven days of notice; retention of six months after the averaging period ends.","evidenceIds":["e2","e5"]},{"text":"Art. 20bis of the Labour Act: at most nine hours a day and forty-five hours a week.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-7dcfe4fadca89533de970d30f743e923 (p-83fbcc521b5b16f817cf2bb6). Art. 15 (p-7fd53ed5abc9ae7491e10405, same package) is cited for the place of posting.","Archived Justel consolidated text of the Act of 8 April 1965 establishing work rules (work-rules-act-1965, LEGISLATION, registry VERIFIED; Justel header: published 5 May 1965, in force 1 June 1965, text updated to 1 June 2026). Amendments after that date and the authentic Belgian Official Gazette text were not checked. The extraction replaces some characters (section sign, degree sign, accents) with placeholders.","9 December 2026 follow-up: art. 20bis, § 1 of the Labour Act (labour-act-1971) and the part of art. 6 of the Work Rules Act on alternative schedules were read and are now in the claims. Art. 14, 1° (p-14934ed1853f7af5150a274c, outside the package) separately allows a 24-hour posted notice for a temporary change of start and end times following a derogation from the general working-time rules; that regime is covered by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb. PC 124 agreements on flexible schedules were not read for this proposition.","The text requires a notice posted in the premises of the establishment; whether a notice shown in an app or sent electronically, or one posted only at the head office and not on the construction site, satisfies this was not established.","For Flie: a planner who switches a team to an alternative schedule could be reminded of the seven-day notice and the retention period; Flie cannot claim that an in-app message replaces the posted notice.","No royal decree under arts. 3, 3bis, 3quater or 4 of the Labour Act or art. 3 of the Work Rules Act, which can extend or narrow these exclusions, was checked.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### mobility-greening-act-2021-11-25 p-018485cf419ac2523ea4167c (context by lk-1e726090-8493-47b8-870d-a33168998cd6, lk-22741d4b-a464-4839-a0a4-c3f626ea8cab, lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f)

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

### mobility-greening-act-2021-11-25 p-de5a66fa3c69a475fe8e2525 (cited by lk-1e726090-8493-47b8-870d-a33168998cd6, lk-22741d4b-a464-4839-a0a4-c3f626ea8cab, lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f)

```text
Art. 7. In artikel 225, tweede lid, 5°, van hetzelfde Wetboek, vervangen bij de wet van 28 december 2011 en laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof, worden de volgende wijzigingen aangebracht:
1° de woorden "en op de in artikel 223, eerste lid, 4° en 5°, bedoelde bedragen" worden vervangen door de woorden ", op de in artikel 223, eerste lid, 4° en 5°, bedoelde bedragen en op de in artikel 223, eerste lid, 6°, bedoelde kosten";
2° de woorden "artikel 223, eerste lid, 4° en 5° " worden vervangen door de woorden "artikel 223, eerste lid, 4°, 5° en 7° ".
```

### mobility-greening-act-2021-11-25 p-e55712f5b967297c1dacfa0d (context by lk-1e726090-8493-47b8-870d-a33168998cd6, lk-22741d4b-a464-4839-a0a4-c3f626ea8cab, lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f)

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

### social-documents-royal-decree-5-1978 p-dd17952e04340ed04357a556 (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 6. Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het geschrift bedoeld in artikel 123 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
(Dit geschrift moet worden opgesteld overeenkomstig de artikelen 123 en 124 van voornoemde wet van 3 juli 1978.) <W 2003-01-24/33, art. 3, 011; Inwerkingtreding : 01-01-2003>
```

### social-documents-royal-decree-5-1978 p-2721b2268f7c34ea0c131f7d (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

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

### social-documents-royal-decree-5-1978 p-8e68d695bc29f708a419597f (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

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

### social-documents-royal-decree-1980 p-388e6db5c1e7c363f5c8f432 (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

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

### social-documents-royal-decree-1980 p-340cfeac7f1cf70fba35bcbd (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 3. <KB 2003-02-25/31, art. 3, 009; Inwerkingtreding : 01-01-2003> § 1. De werkgever die de verplichting heeft om een onmiddellijke aangifte van tewerkstelling te verrichten krachtens het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, moet enkel een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II.
§ 2. De werkgever die geen onmiddellijke aangifte van tewerkstelling moet verrichten krachtens voornoemd koninklijk besluit van 5 november 2002 moet, voor alle werknemers die uitgesloten worden uit het toepassingsgebied van hetzelfde besluit, één enkel algemeen personeelsregister bedoeld in onderafdeling 1 van hoofdstuk II en eveneens een speciaal personeelsregister bijhouden in de gevallen bepaald in onderafdeling 2 van hoofdstuk II.
§ 3. De werkgever moet per jaar voor iedere werknemer een individuele rekening bijhouden.
```

### social-documents-royal-decree-1980 p-8631a1a65a67b0d5fd88dff9 (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 3bis. <Ingevoegd bij KB 2001-10-01/32, art. 1; Inwerkingtreding : 01-10-2001> De werkgever bedoeld in artikel 1, § 1, van het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt vrijgesteld van de verplichting het personeelsregister bij te houden, op voorwaarde dat hij de gegevens bedoeld in artikel 2, §§ 1, 1bis en 1ter, van dat besluit heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de nadere regelen bepaald in datzelfde besluit.
De werkgever bedoeld in artikel 1 van het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt vrijgesteld van de verplichting het personeelsregister bij te houden, op voorwaarde dat hij de gegevens bedoeld in artikel 2, § 1, van dat besluit heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de nadere regelen bepaald in datzelfde besluit.
HOOFDSTUK II. - HET BIJHOUDEN VAN DE SOCIALE DOCUMENTEN.
Afdeling 1. <KB 2003-02-25/31, art. 4, 009; Inwerkingtreding : 01-01-2003> - Het algemeen personeelsregister en het speciaal personeelsregister.
Onderafdeling 1. <Ingevoegd bij KB 2003-02-25/31, art. 5; Inwerkingtreding : 01-01-2003> - Het algemeen personeelsregister.
```

### social-documents-royal-decree-1980 p-2daae62c908d993830b406c7 (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 10bis. (Opgeheven) <KB 2003-02-25/31, art. 5, 009; Inwerkingtreding : 01-01-2003>
Onderafdeling 2. <Ingevoegd bij KB 2003-02-25/31, art. 5; Inwerkingtreding : 01-01-2003> - Het speciaal personeelsregister.
```

### social-documents-royal-decree-1980 p-8ec18c7969b3c96608f8d7e6 (cited by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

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

### social-documents-royal-decree-1980 p-768a1d2a66f7d93d15ba96b3 (context by lk-22741d4b-a464-4839-a0a4-c3f626ea8cab)

```text
Art. 12. (Opgeheven) <KB 2003-02-25/31, art. 6, 009; Inwerkingtreding : 01-01-2003>
AFDELING 2. - INDIVIDUELE REKENING.
```

### royal-decree-2007-12-27-gazette p-610d034184b72993fd6f7d7c (context by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e, lk-3fbb504f-2837-42d4-8073-9408f80591ed)

```text
Art. 21. L’article 208, AR/CIR 92, remplacé par l’arrêté royal du Art. 21. Artikel 208, KB/WIB 92, vervangen door het koninklijk
26 décembre 1998, est remplacé comme suit : besluit van 26 december 1998, wordt vervangen als volgt :
« Art. 208. L’attestation visée à l’article 403, § 5, alinéa 2, est valable « Art. 208. Het in artikel 403, § 5, tweede lid bedoelde attest is geldig
pendant les 20 jours qui suivent sa délivrance par le receveur gedurende twintig dagen volgend op de uitreiking ervan door de
compétent. » . bevoegde ontvanger. » .
```

### royal-decree-2007-12-27-gazette p-514910cc79aa186a6d9341a2 (cited by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e)

```text
Art. 22. L’article 209, AR/CIR 92, remplacé par l’arrêté royal du Art. 22. Artikel 209, KB/WIB 92, vervangen door het koninklijk
26 décembre 1998, est remplacé comme suit : besluit van 26 december 1998, wordt vervangen als volgt :
« Art. 209. § 1er. La personne sur la créance de laquelle le montant « Art. 209. § 1. De persoon op wiens schuldvordering het gestorte
versé a été retenu peut, lorsque ses arriérés d’impôts ont été entière- bedrag werd ingehouden kan, wanneer zijn achterstallige belastingen
ment apurés, introduire une demande en restitution du solde des volledig zijn aangezuiverd, bij de in artikel 207 bedoelde ontvanger een
versements effectués auprès du receveur visé à l’article 207. aanvraag om teruggaaf van het overschot van de gedane stortingen
indienen.
La demande doit notamment mentionner le nom, l’adresse et, le cas De aanvraag dient inzonderheid te vermelden de naam, het adres en
échéant, le numéro d’entreprise de celui qui a effectué la retenue et le in voorkomend geval het ondernemingsnummer van degene die de
versement, la date de ce versement ainsi que la date, le numéro et le inhouding en de storting heeft gedaan, de datum van die storting,
montant, non compris la taxe sur la valeur ajoutée, de la facture à alsmede de datum, het nummer en het bedrag, exclusief belasting over
laquelle se rapporte le versement. de toegevoegde waarde, van de factuur waarop de storting betrekking
had.
66286 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
La demande en restitution est faite sur une formule dont le modèle De aanvraag om teruggaaf geschiedt door middel van een formulier
est déterminé par le dirigeant de l’administration en charge du waarvan het model wordt vastgesteld door de leidinggevende ambte-
recouvrement des impôts sur les revenus. naar van de administratie bevoegd voor de invordering van de
inkomstenbelastingen.
```

### royal-decree-2007-12-27-gazette p-c07df1fff3a73a15b3d22cde (context by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e)

```text
§ 2. Le solde visé au § 1er est restitué par le receveur au demandeur § 2. Het in § 1 bedoelde overschot wordt ten spoedigste en uiterlijk
dans le plus bref délai et au plus tard dans les deux mois à compter de binnen een termijn van twee maanden te rekenen vanaf de regelmatig
la demande en restitution régulièrement introduite. ingediende aanvraag om teruggaaf, door de ontvanger aan de aanvra-
ger overgemaakt.
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e, lk-3fbb504f-2837-42d4-8073-9408f80591ed, lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e, lk-3fbb504f-2837-42d4-8073-9408f80591ed, lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e, lk-3fbb504f-2837-42d4-8073-9408f80591ed, lk-501f9038-4525-4a22-a716-02922e6dda1b)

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

### royal-decree-2019-12-20 p-4de17cb490e0127e42e9d742 (context by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e, lk-3fbb504f-2837-42d4-8073-9408f80591ed)

```text
Artikel 17
In artikel 2 van hetzelfde besluit, hersteld bij het koninklijk besluit van 22 oktober 2013 en gewijzigd bij het koninklijk besluit van 16 december 2015, worden de woorden "in artikel 400, 1°, b, van het Wetboek van de inkomstenbelastingen 1992" vervangen door de woorden "in artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen".
HOOFDSTUK 7. - Opheffingsbepalingen
```

### royal-decree-2019-12-20 p-af8bff68b67868049df102cc (cited by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e, lk-3fbb504f-2837-42d4-8073-9408f80591ed)

```text
Artikel 18
De artikelen 207 tot 209 van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 worden opgeheven.
```

### royal-decree-2019-12-20 p-65560a534edf8d1cedc2ab6d (context by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e, lk-3fbb504f-2837-42d4-8073-9408f80591ed)

```text
Artikel 19
Het koninklijk besluit van 25 februari 2005 tot uitvoering van de artikelen 413bis tot 413sexies van het Wetboek van de inkomstenbelastingen 1992, wordt opgeheven.
```

### royal-decree-2019-12-20 p-527b6e3115979ecdcfa1eef4 (context by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e, lk-3fbb504f-2837-42d4-8073-9408f80591ed)

```text
Artikel 21
Afdeling 1 van hoofdstuk II van het ministerieel besluit van 17 juli 1970 tot uitvoering van het Wetboek van de met de Inkomstenbelastingen gelijkgestelde belastingen wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### royal-decree-2019-12-20 p-f7c3a3bb004328cfc277118c (cited by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e, lk-3fbb504f-2837-42d4-8073-9408f80591ed)

```text
Artikel 22
Dit besluit treedt in werking op 1 januari 2020.
```

### royal-decree-2019-12-20 p-44a91f0fc1ef827b9c0f6dc6 (context by lk-36750a22-4e33-4d3a-8128-0ffda935fb4e, lk-3fbb504f-2837-42d4-8073-9408f80591ed)

```text
Artikel 23
De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 20 december 2019.
FILIP
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
A. DE CROO
```

### programme-act-2026 p-6393a50b6bff817441c78085 (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-ciao-employer-page p-939b2b9a6f9b9447edfb94ff (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe)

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

### rsz-ciao-employer-page p-adde38ff67dfbc2ddda3fed0 (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe)

```text
Check in and out at work
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden .
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie IN en OUT wordt uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro (Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131).
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Check in and out at work is de onlinedienst voor het registreren van aanwezigheden op het werk in geselecteerde sectoren.
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc)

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

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe)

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

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Art. 31quinquies.[1 Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
[3 Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 10, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 8, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 126, 051; Inwerkingtreding : 01-01-2027>
```

### presence-registration-act-2013-12-08 p-2d48060660ea96eb7bf9df23 (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc)

```text
§ 3. Na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.".
```

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### presence-registration-act-2013-12-08 p-4f62e14a21f716067c3ed15c (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 10. In dezelfde afdeling 4, wordt een artikel 31quinquies ingevoegd, luidende :
"Art. 31quinquies. Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, wordt geregistreerd, vooraleer deze bouwplaats te betreden.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.".
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc, lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### royal-decree-2007-12-27-gazette p-0ee8f8fe8b4a72f2e0ae8f5e (context by lk-3fbb504f-2837-42d4-8073-9408f80591ed)

```text
Art. 19. Dans l’AR/CIR 92, l’intitulé du Chapitre III, Section XIII, est Art. 19. In het KB/WIB 92 wordt het opschrift van Hoofdstuk III,
remplacé par : Afdeling XIII, vervangen door :
« Responsabilité solidaire pour les dettes fiscales d’un entrepreneur « Hoofdelijke aansprakelijkheid voor de belastingschulden van een
(Code des impôts sur les revenus 1992, articles 403, 404 et 406)″. aannemer (Wetboek van de inkomstenbelastingen 1992, artikelen 403,
404 en 406)″.
```

### royal-decree-2007-12-27-gazette p-980b873d7d4f8c2766538543 (cited by lk-3fbb504f-2837-42d4-8073-9408f80591ed)

```text
Art. 20. L’article 207, AR/CIR 92, remplacé par l’arrêté royal du Art. 20. Artikel 207, KB/WIB 92, vervangen door het koninklijk
26 décembre 1998, est remplacé comme suit : besluit van 26 december 1998, wordt vervangen als volgt :
« Art. 207. Le montant retenu en vertu de l’article 403 du même Code « Art. 207. Het krachtens artikel 403, van hetzelfde Wetboek
doit être versé au receveur à désigner par le dirigeant de l’administra- ingehouden bedrag moet worden gestort bij de ontvanger die door de
tion en charge du recouvrement des impôts sur les revenus. leidinggevende ambtenaar van de administratie bevoegd voor de
invordering van de inkomstenbelastingen wordt aangewezen.
Le paiement du montant retenu doit s’effectuer en même temps que De betaling van het ingehouden bedrag moet worden verricht op
le paiement à l’entrepreneur et exclusivement par versement ou hetzelfde tijdstip als de betaling aan de aannemer en uitsluitend door
virement au compte courant postal du receveur désigné. storting of overschrijving op de postrekening van de aangewezen
ontvanger.
Le bulletin de versement ou de virement doit porter, outre le nom, Op het stortings- of overschrijvingsbewijs moet naast de naam, het
l’adresse et le numéro d’entreprise de l’entrepreneur visé à l’alinéa adres en het ondernemingsnummer van de in het vorig lid bedoelde
précédent, la mention ″Art. 403 CIR 92″, ainsi que la date et le numéro aannemer, de vermelding ″Art. 403 WIB 92″, voorkomen, zomede de
de la facture à laquelle se rapporte le versement. datum en het nummer van de factuur waarop de betaling betrekking
heeft.
Celui qui doit effectuer le versement envoie, en même temps qu’il Gelijktijdig met de vermelde storting of overschrijving, zendt degene
procède au versement ou au virement visé, au receveur une copie des die de storting moet verrichten, aan de ontvanger een afschrift van de
factures auxquelles se rapporte le paiement. » facturen waarop de betaling betrekking heeft. »
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### welfare-act-1996 p-8e9bd7ac6be1801242e271d9 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 31sexies.[1 § 1. Elke persoon bedoeld in artikel 31bis, § 1, eerste lid, die zich aanbiedt op een tijdelijke of mobiele bouwplaats, is ertoe gehouden onmiddellijk [3 ...]3 zijn aanwezigheid op de bouwplaats te registreren.
§ 2. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De bouwdirectie belast met de uitvoering, de aannemer of de onderaannemer die een beroep doet op een zelfstandige is verantwoordelijk voor de aflevering aan deze zelfstandige van het registratiemiddel, dat compatibel is met het op de bouwplaats gebruikte registratieapparaat.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wie verantwoordelijk is voor de aflevering van het registratiemiddel voor de andere personen.
De Koning bepaalt ook, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
[3 Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.]3
§ 3. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 11, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 9, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 127, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### presence-registration-act-2013-12-08 p-91d278f8b0e1fb6715456796 (cited by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### presence-registration-act-2013-12-08 p-7d8f1e7afa149161d40947d5 (context by lk-47f4364c-db3f-4846-b262-8988321a843c, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### royal-decree-2007-12-27-gazette p-a2c384e0d588b4b090f12f96 (context by lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
§ 2. Lorsque le document exigé au § 1er, 1°, b, ou 2°, d et e, n’est pas § 2. Wanneer het overeenkomstig § 1, 1°, b, of 2°, d en e, gevraagde
délivré dans l’Etat membre ou l’Etat concerné, il peut être remplacé par document niet wordt uitgereikt in de betrokken lidstaat of Staat, kan
une déclaration sous serment ou par une déclaration solennelle faite het worden vervangen door een verklaring onder eed of een plechtige
par l’intéressé devant une autorité judiciaire ou administrative, un verklaring van de betrokkene vóór een gerechtelijke of overheidsinstan-
notaire ou un organisme professionnel qualifié de cet Etat membre ou tie, een notaris of een bevoegde beroepsorganisatie van die lidstaat of
Etat. Staat.
Section 3. — Devoirs de communication Afdeling 3. — Mededelingsplicht van de geregistreerde aannemers
incombant aux entrepreneurs enregistrés
```

### royal-decree-2007-12-27-gazette p-36f7e321922ce8b07ca271f3 (cited by lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
Art. 6. § 1er. Pour autant que ces données ne soient pas déjà reprises Art. 6. § 1. Voorzover de hierna vermelde inlichtingen niet reeds zijn
dans la Banque-Carrefour des Entreprises ou d’autres bases de données opgenomen in de Kruispuntbank van Ondernemingen of in enige
de services publics accessibles pour les commissions d’enregistrement, andere voor de registratiecommissies toegankelijke gegevensbank van
tout entrepreneur enregistré est tenu de communiquer, dans les openbare diensten, is de geregistreerde aannemer verplicht de provin-
quinze jours, les données suivantes à la commission d’enregistrement ciale registratiecommissie van het gebied waar, al naargelang het geval,
dans le ressort de laquelle il a, selon le cas, son domicile, son siège social zijn woonplaats, zijn maatschappelijke zetel of zijn voornaamste
ou son principal établissement, ou à la commission d’enregistrement inrichting gelegen is, of de centrale registratiecommissie, binnen vijftien
centrale : dagen kennis te geven van de volgende inlichtingen :
1° le transfert de son domicile, de son siège social, de son principal 1° de wijziging van zijn woonplaats, zijn maatschappelijke zetel of
établissement, le transfert du domicile ou du siège social d’un des zijn voornaamste inrichting, de verplaatsing van zijn voornaamste
associés lorsqu’il s’agit d’une société de droit commun, ou la modifi- inrichting, de wijziging van de woonplaats of de maatschappelijke zetel
cation de l’adresse de son élection de domicile en Belgique conformé- van een vennoot, wat een maatschap betreft, of de wijziging van het
ment l’article 2, § 5; adres waar hij, overeenkomstig artikel 2, § 5, in België woonplaats heeft
gekozen;
2° la modification de la dénomination sous laquelle il exerce ses 2° de wijziging in de benaming waaronder hij zijn werkzaamheden
activités; verricht;
3° la cessation totale ou partielle de ses activités; 3° de gehele of gedeeltelijke stopzetting van zijn werkzaamheden;
4° s’il s’agit d’une personne morale, le transfert du pouvoir effectif de 4° ingeval het om een rechtspersoon gaat, de overdracht van de
gérer l’entreprise en d’autres mains; werkelijke bestuursbevoegdheid van de onderneming in andere han-
den;
```

### royal-decree-2007-12-27-gazette p-b6c670d025bef6268a6f6ee6 (context by lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
5° le fait qu’il est devenu employeur; 5° het feit dat hij werkgever is geworden;
6° le renouvellement de l’agrément d’une entreprise déconomie 6° de hernieuwing van de erkenning bedoeld in artikel 5, § 1, 6°, van
sociale, visée à l’article 5, § 1er, 6°; een sociale economiebedrijf;
7° le retrait de l’agrément d’une entreprise d’économie sociale, visée 7° de intrekking van de erkenning bedoeld in artikel 5, § 1, 6°, van
à l’article 5, § 1er, 6°; een sociale economiebedrijf;
8° le renouvellement de l’agrément d’une entreprise d’interim de 8° de hernieuwing van de erkenning bedoeld in artikel 5, § 1, 8°, van
construction, visée à l’article 5, § 1er, 8°; een uitzendkantoor in de bouwsector;
9° le retrait de l’agrément d’une entreprise d’interim de construction, 9° de intrekking van de erkenning bedoeld in artikel 5, § 1, 8°, van
visée à l’article 5, § 1er, 8°; een uitzendkantoor in de bouwsector;
10° la transformation d’une entreprise d’insertion enregistrée en 10° de omvorming van een geregistreerd inschakelingsbedrijf tot een
société à finalité sociale. vennootschap met een sociaal oogmerk.
La prise de connaissance par la commission d’enregistrement De kennisneming door de bevoegde registratiecommissie van de in
compétente des informations visées à l’alinéa 1er, 4° et 10°, via la het eerste lid, 4° en 10°, vermelde inlichtingen via de Kruispuntbank
Banque-carrefour des Entreprises, via d’autres bases de données de van Ondernemingen, via enige andere voor de registratiecommissies
services publics accessibles pour les commissions d’enregistrement ou toegankelijke gegevensbank van openbare diensten of ten gevolge van
suite à la communication de l’entrepreneur, est considérée comme une de kennisgeving door de aannemer geldt als een nieuwe aanvraag tot
nouvelle demande d’enregistrement conformément à l’article 3. registratie overeenkomstig artikel 3. In afwachting van een nieuwe
En attendant une nouvelle décision de la commission, l’enregistrement beslissing van de commissie blijft de oorspronkelijke registratie van
initial reste en vigueur. kracht.
```

### royal-decree-2007-12-27 p-81f50f6e86ef4be7f3769694 (context by lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
Art. 5.
<Opgeheven bij KB 2012-08-03/08, art. 1, 004; Inwerkingtreding : 01-09-2012>
Afdeling 3.
<Opgeheven bij KB 2012-08-03/08, art. 1, 004; Inwerkingtreding : 01-09-2012>
```

### royal-decree-2007-12-27 p-f9936ac6c2a6ecebe4cc5d1d (cited by lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
Art. 6.
<Opgeheven bij KB 2012-08-03/08, art. 1, 004; Inwerkingtreding : 01-09-2012>
Afdeling 4.
<Opgeheven bij KB 2013-10-22/01, art. 1, 006; Inwerkingtreding : 01-11-2013>
```

### royal-decree-2007-12-27 p-4475fe7d9a39995da86ba468 (context by lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
Art. 7.
<Opgeheven bij KB 2012-08-03/08, art. 1, 004; Inwerkingtreding : 01-09-2012>
```

### withholding-registration-royal-decree-2012-08-03 p-c04ea9a9b142e80d51723b61 (context by lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
Tekst
```

### withholding-registration-royal-decree-2012-08-03 p-b1d1808fd998b4f680cf0380 (cited by lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven.
```

### withholding-registration-royal-decree-2012-08-03 p-c367fdfbff202daaca6c5b6c (cited by lk-501f9038-4525-4a22-a716-02922e6dda1b)

```text
Art. 2. Treden in werking op 1 september 2012 :
1° de artikelen 17, b), 18, 19 en 20 van de wet van 7 november 2011 houdende fiscale en diverse bepalingen;
2° dit besluit.
```

### withholding-registration-royal-decree-2012-08-03 p-b6889dbf5302aa332e107e09 (context by lk-501f9038-4525-4a22-a716-02922e6dda1b)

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

### rsz-royal-decree-1969 p-4df1edfe35f129b667a03ebb (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f)

```text
[10 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 De vergoeding of het voordeel voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
5° de voordelen toegekend in de vorm van arbeidsgereedschap of werkkleding;
6° de bedragen die de werkgever aan de werknemer betaalt ten einde zich te kwijten van zijn verplichting om arbeidsgereedschap of werkkleding te bezorgen of om te zorgen voor kost en inwoning, wanneer de werknemer ver van zijn woning tewerkgesteld is;
7° de bedragen die aan de werknemers worden toegekend wegens hun aansluiting bij een vakorganisatie ten belope van het bedrag door de Minister van Sociale Voorzorg bepaald;
8° [de voordelen die door een Fonds voor bestaanszekerheid aan de werknemers worden toegekend in de vorm van zegels en die bepaald zijn bij regelingen welke vóór 1 januari 1970 werden ingevoerd;] <KB 24-10-1973, art. 1>
[9° de vergoedingen voor het toezicht in het kleuter- en lager onderwijs of voor de begeleiding van leerlingen in het leerlingenvervoer, toegekend aan leden van het onderwijzend of ander personeel die het bedoelde toezicht of de begeleiding bij wijze van bijkomende prestatie verrichten;] <KB 1985-08-12/42, art. 1, 008>
[10° de vergoeding voor de periode van arbeidsongeschiktheid met gewaarborgd loon tweede week, alsook de vergoeding verschuldigd voor de periode van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis of nr. 13bis en de gelijkaardige voordelen betaald door een bestuur aangesloten bij de Rijksdienst voor sociale zekerheid van de provinciale en plaatselijke overheidsdiensten;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[11° het verschaffen van eetmalen beneden de kostprijs in het bedrijfsrestaurant;] <KB 1987-12-11/49, art. 1, 021; volgens art. 3 : " Dit besluit treedt in werking op 1 januari 1988 behoudens voor de werkgevers en werknemers die gebonden zijn door een collectieve arbeidsovereenkomst waarin een maaltijdcheque ten voordele van de werknemers is voorzien. In dit geval zijn de bepalingen van dit besluit van toepassing bij het verstrijken van bedoelde collectieve arbeidsovereenkomst en uiterlijk op 1 januari 1989. ">
[12° het forfaitair loon gelijk aan de werkloosheidsuitkering vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor Bestaanszekerheid voor de Arbeiders van de Bouwnijverheid wordt uitbetaald voor de dagen inhaalrust bouwbedrijf, met een maximum van 12 dagen per kalenderjaar;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
[13° de vergoeding overeenstemmend met het loon voor de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid;] <KB 2001-06-10/60, art. 2, 098; Inwerkingtreding : 01-01-2003>
14° [de volgende geschenken :
a) de geschenken in natura, in speciën of in de vorm van betaalbons, geschenkcheques genaamd, als ze een totaal bedrag van [9 40]9 EUR per jaar per werknemer en [9 40]9 EUR per jaar voor elk kind ten laste van deze werknemer niet overschrijden en toegekend worden naar aanleiding van het Sinterklaasfeest, Kerstmis of Nieuwjaar;
b) de geschenken in speciën of in de vorm van geschenkcheques die aan de werknemer worden overhandigd wanneer hij een eervolle onderscheiding ontvangt als ze een totaal bedrag van [9 120]9 EUR per jaar per werknemer niet overschrijden;
c) de geschenken in speciën of in de vorm van geschenkcheques die aan een werknemer worden overhandigd ter gelegenheid van zijn pensionering als ze een bedrag van [9 40]9 EUR niet overschrijden per volledig dienstjaar dat de werknemer bij de betrokken werkgever in dienst is en met een totaal bedrag van tenminste [9 120]9 EUR en maximum [9 1000]9 EUR;
d) de geschenken in natura, in speciën of in de vorm van betaalbons die aan een werknemer worden overhandigd ter gelegenheid van zijn huwelijk of van het afleggen van een verklaring van wettelijke samenwoning, voor zover het toegekend bedrag geen [9 245]9 EUR per werknemer overschrijdt.
De in voorgaande lid bedoelde geschenkcheques mogen enkel worden ingeruild bij de ondernemingen die vooraf een akkoord hebben gesloten met de emittenten van die betaalbons, moeten een beperkte looptijd hebben en mogen aan de begunstigde niet in speciën worden uitbetaald;] <KB 2007-07-13/58, art. 1, 140; Inwerkingtreding : 01-10-2007>
[14 De geldigheidsduur van de geschenkcheques, die in maart, april, mei en juni 2020 aflopen, wordt met 6 maanden verlengd. De minister bevoegd voor Sociale Zaken kan bij ministerieel besluit, na advies van de Nationale Arbeidsraad, een periode van meer dan 6 maanden vaststellen;]14
[16 De geldigheidsduur van de geschenkcheques, die in de periode van 1 november 2020 tot en met 31 maart 2021 aflopen, wordt met 6 maanden verlengd.]16
[15° het voordeel bedoeld in artikel 38, § 3quater, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;] <KB 1996-12-20/31, art. 1, 067; Inwerkingtreding : 01-01-1997>
```

### rsz-royal-decree-1969 p-7c6c2126877ad1e46e68d0f9 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f; excerpt; retrieve the complete passage with source.passages)

```text
[2 16° de kilometervergoeding toegekend door de werkgever aan de werknemer voor verplaatsingen [8 met behulp van een vervoermiddel bedoeld in artikel 38, § 1, eerste lid, 14°, a) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992)]8 tussen de woonplaats en de plaats van tewerkstelling, voor een bedrag van maximaal [28 0,178 euro]28. Dit bedrag wordt aan het indexcijfer van de consumptieprijzen van het Rijk aangepast. De aanpassing gebeurt met behulp van de coëfficiënt [3 vermeld in artikel 178, § 3, [27 eerste lid,]27 2° van het Wetboek van de inkomstenbelastingen 1992]3. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot de hogere of lagere cent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.]2 [27 Het gedeelte van de kilometervergoeding dat het bedrag van [28 1.795 euro]28 per kalenderjaar vanaf 1 januari 2024 overschrijdt, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen. Dit bedrag wordt ook aan het indexcijfer van de consumptieprijzen van het Rijk aangepast met behulp van de coëfficiënt vermeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Na de toepassing van de coëfficiënt wordt dit bedrag afgerond tot het hogere of lagere veelvoud van 10 euro naargelang het cijfer van de eenheden al dan niet 5 bereikt. De kilometervergoeding wordt eveneens als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]27
[10 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van de voormelde wet van 30 maart 2018;]10
[12 De kilometervergoeding bedoeld in het eerste lid die wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2°, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget, wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
[17° de bijzondere forfaitaire vergoeding die is vastgelegd bij collectieve arbeidsovereenkomst en bedoeld is voor de werknemers van de inrichtingen en diensten welke ressorteren onder het Paritair Comité voor de opvoedings- en huisvestingsinrichtingen, voorzover zij erkend en gesubsidieerd worden door de Gemeenschap of het Gewest waarvan zij afhangen, bestaande uit de kampvergoeding voor vakantieverblijven die door de genoemde inrichtingen en diensten georganiseerd worden. Die vergoeding wordt gedurende maximaal dertig dagen per jaar toegekend aan het begeleidende personeel tot dekking van hun bijkomende werkelijke lasten of kosten. Ze bedraagt maximaal [28,48 EUR] per dag. <KB 2001-12-11/45, art. 3, 101; Inwerkingtreding : 01-01-2002>
Het bedrag waarin dit nummer voorziet, wordt [aan spilindexcijfer 103,14 (basis 1996 = 100)] gekoppeld en varieert zoals bepaald bij de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de algemene schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen 
[... 5166 characters after]
```

### rsz-royal-decree-1969 p-bc2c13f68cc4a54755c32192 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
d) de vergoeding voor de werknemer die overgaat van een voltijdse naar een 4/5de tewerkstelling, is enkel vrijgesteld van sociale zekerheidsbijdragen indien de werknemer de leeftijd van 60 jaar heeft bereikt;
e) het bedrag van de vergoeding mag niet hoger zijn dan het loonverlies dat de werknemer heeft geleden ingevolge de maatregelen in het kader van de verlichting van de werklast en niet tot gevolg hebben dat het nettoloon van de werknemer hoger is dan voor de verlichting van de werklast;
f) deze vergoeding wordt geïndexeerd volgens het algemeen geldende indexeringsmechanisme dat binnen die onderneming van toepassing is. Het aldus berekende bedrag wordt op de hogere euro afgerond;]7
[8 23° het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992).]8
[10 Het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992) dat wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 Het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992) dat wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2° van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
24° [19 de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 52, § § 1 en 2, van de wet van 20 december 2020 houdende tijdelijke ondersteuningsmaatregelen ten gevolge van de COVID-19-pandemie;]19
[20 25° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 12 december 2021 tot uitvoering van het sociaal akkoord in het kader van de interprofessionele onderhandelingen voor de periode 2021-2022.
De bijkomende gepresteerde overuren in toepassing van artikel 52, § 1, van de wet van 20 december 2020 houdende tijdelijke ondersteuningsmaatregelen ten gevolge van de COVID-19-pandemie, tijdens de periode van 1 januari 2021 tot en met 30 september 2021, die niet worden aangemerkt als loon in toepassing van 24° van deze paragraaf, worden in mindering gebracht op de bijkomende overuren die niet worden aangemerkt als loon in toepassing van het eerste lid, voor wat betreft de periode van 1 januari 2021 tot en met 31 december 2021;]20
[24 26° het bedrag van de vergoeding voortkomende uit:
- de overdracht of de verlening van een licentie door de oorspronkelijke rechthebbende van auteursrechten en naburige rechten, alsook van de wettelijke en verplichte licenties die bij wet zijn geregeld, bedoeld in boek XI, titel 5, van het Wetboek van economisch recht of in analoge bepalingen van buitenlands recht;
- die betrekking hebben op originele werken van letterkunde of kunst zoals bedoeld in artikel XI.165 van het Wetboek van economisch recht of op prestaties van uitvoerende kunstenaars zoals bedoeld in artikel XI.205 van hetzelfde Wetboek;
- met het oog op de exploitatie of het daadwerkelijk gebruik van deze rechten, behalve in het geval van een gebeurtenis veroorzaakt buiten de wil van de overeenkomstsluitende partijen, overeenkomstig de eerlijke beroepsgebruiken, door de verkrijger, de licentiehouder of een derde;
- op voorwaarde dat de voormelde oorspronkelijke rechthebbende beschikt over een kunstwerkattest als bedoeld in artikel 6 van de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers, of in analoge bepalingen of met gelijkaardige gevolgen heeft genomen door een andere lidstaat van de Europese Economische Ruimte; of
- bij gebrek daaraan, dat de rechthebbende in het kader van de overdracht of de verlening van een licentie in overeenstemming met de eerste drie streepjes deze rechten overdraagt of in licentie geeft aan een derde voor mededeling aan het publiek, voor openbare uitvoering of opvoering, of voor reproductie.
Volgende voorwaarden zijn van toepassing op de in het eerste lid vermelde vergoeding:
a) tijdens de periode van de vier kwartalen van het kalenderjaar, mag het bedrag van de toegekende vergoedingen voor de overdracht of het in licentie geven van auteursrechten en naburige rechten, ten hoogste 30 pct. bedragen van de som van:
- het totaalbedrag van het loon onderworpen aan socialezekerheidsbijdragen waarop de werknemer recht heeft;
- het totaalbedrag van de door de werkgever aan de betrokken werknemer toegekende vergoedingen voor de overdracht of het in licentie geven van auteursrechten en naburige rechten;
indien het bedrag van de toegekende vergoedingen meer bedraagt dan 30 pct. van de bovenvermelde som, dan wordt het bedrag dat deze 30 pct. overschrijdt onderworpen aan socialezekerheidsbijdragen;
```

### rsz-royal-decree-1969 p-507ce632e278c8bd3e3a9d41 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
b) zowel het loon als de vergoeding voor de overdracht of het in licentie geven van de rechten zijn op een marktconforme manier vastgesteld. De werkgever houdt de bewijstukken van de verschillende beoordelingselementen ter beschikking van de Rijksdienst voor sociale zekerheid;
c) het bedrag van de vergoeding wordt vermeld in de kwartaalaangifte aan de Rijksdienst voor Sociale Zekerheid van het kwartaal waarin de vergoeding wordt toegekend.
[26 De aldus toegekende vergoeding wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt]26 verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, [26 ...]26 behalve indien aan volgende voorwaarden cumulatief is voldaan:
- de werkgever heeft voor deze werknemer deze vergoeding als roerende inkomsten, bedoeld in artikel 17, § 1, 5°, van het WIB 92, aangegeven in de personenbelasting voor het belastbaar tijdperk 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie;
- het bedrag van de vergoeding is beperkt tot het kleinste van volgende bedragen voor het jaar 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie:
o het bedrag in de personenbelasting als roerende inkomsten bedoeld in artikel 17, § 1, 5°, WIB 92, aangegeven;
o het verschil tussen de vergoeding die bij de fiscus en de vergoeding die bij de RSZ werd aangegeven als tegenprestatie voor de geleverde arbeid verricht in uitvoering van de arbeidsovereenkomst;
- de werkgever geeft voor eind 2023 het om te zetten bedrag bij de RSZ aan en legt op verzoek het bewijs van het omgezette bedrag voor;]24
[25 27° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024;]25
[29 28° de prijzen toegekend door de organisatoren van sportwedstrijden aan betaalde sportbeoefenaars wegens het behalen van een bepaald individueel resultaat, voor zover volgende voorwaarden vervuld zijn:
a) het recht op de prijzen wordt uitsluitend door de organisator van de sportwedstrijd toegekend;
b) de organisator draagt de volledige financiële last van de prijzen;
c) het bedrag en de verdeling van de prijzen in functie van het resultaat van een individuele prestatie van een sportbeoefenaar worden vóór de aanvang van de wedstrijd door de organisator vastgelegd;
d) de prijs wordt rechtstreeks aan de individuele sportbeoefenaar betaald door de organisator van de sportwedstrijd, hetzij door een vereniging zonder winstuitkeringsdoel die de organisatie, de promotie en/of de verspreiding van sport tot doel heeft en enkel als tussenpersoon optreedt tussen de organisator en de sporter voor het uitkeren van de prijs.
Het vorige lid is eveneens van toepassing indien de individuele sportbeoefenaar de prijzen nadien deelt met ploeggenoten of medewerkers van zijn ploeg.
De prijs wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien hij werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]29
[33 29° de netto-vergoedingen voor de 240 overuren die gepresteerd zijn in toepassing van artikel 25bis van de Arbeidswet van 16 maart 1971 en voor 360 overuren die gepresteerd zijn in toepassing van artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken.
Het aantal overuren bedoeld in artikel 31, eerste lid, van voornoemde wet van 16 november 2015 waarvoor een vrijstelling wordt verleend in toepassing van artikel 14, § 3bis, van voornoemde wet van 27 juni 1969, wordt in mindering gebracht van het aantal overuren waarvoor bij toepassing van het eerste lid een vrijstelling kan worden verleend.
In afwijking van het eerste lid moeten de overuren gepresteerd tussen 1 januari 2026 en 31 maart 2026 in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 in mindering worden gebracht van het aantal in 2026 vrijgestelde overuren bedoeld in het eerste lid.]33
----------
```

### rsz-royal-decree-1969 p-8363fba96cb38cd32bd592c3 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f)

```text
(1)<KB 2009-02-13/35, art. 1, 142; Inwerkingtreding : 01-01-2009>
(2)<KB 2010-02-03/11, art. 1, 146; Inwerkingtreding : 01-01-2010>
(3)<KB 2010-06-17/11, art. 1, 148; Inwerkingtreding : 01-01-2010>
(4)<KB 2013-09-24/02, art. 1, 160; Inwerkingtreding : 01-10-2013>
(5)<KB 2013-12-21/30, art. 1, 167; Inwerkingtreding : 01-10-2013>
(6)<KB 2013-12-21/30, art. 2, 167; Inwerkingtreding : 01-10-2013>
(7)<KB 2018-01-09/11, art. 1, 196; Inwerkingtreding : 01-01-2018>
(8)<KB 2018-02-07/06, art. 1, 197; Inwerkingtreding : 01-01-2017>
(9)<KB 2018-07-03/02, art. 1, 201; Inwerkingtreding : 01-01-2017>
(10)<KB 2018-11-16/04, art. 1, 202; Inwerkingtreding : 01-01-2018>
(11)<KB 2018-12-12/05, art. 1, 203; Inwerkingtreding : 01-01-2019>
(12)<KB 2019-05-02/05, art. 1, 205; Inwerkingtreding : 01-03-2019>
(13)<KB 2020-03-26/12, art. 1, 210; Inwerkingtreding : 01-05-2020>
(14)<KB 2020-05-20/10, art. 1, 211; Inwerkingtreding : 01-03-2020>
(15)<KB 2020-06-05/12, art. 1, 212; Inwerkingtreding : 01-04-2020; Opheffing : 30-06-2020>
(16)<KB 2020-12-22/17, art. 1, 216; Inwerkingtreding : 01-11-2020>
(17)<KB 2020-12-28/04, art. 3, 217; Inwerkingtreding : 01-10-2020; Opheffing : 31-03-2021>
(18)<KB 2021-05-18/06, art. 1, 218; Inwerkingtreding : 01-04-2021; Opheffing : 30-06-2021>
(19)<KB 2021-08-14/11, art. 1, 220; Inwerkingtreding : 01-07-2021; Opheffing : 30-09-2021>
(20)<KB 2022-01-23/01, art. 1, 227; Inwerkingtreding : 01-07-2021>
```

### rsz-royal-decree-1969 p-99e3eef37f1c437e07ceb8fe (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f)

```text
(21)<KB 2022-02-14/05, art. 2, 228; Inwerkingtreding : 01-01-2022>
(22)<KB 2022-03-17/08, art. 1, 229; Inwerkingtreding : 01-01-2022>
(23)<W 2022-07-20/13, art. 2, 232; Inwerkingtreding : 18-08-2022>
(24)<KB 2023-04-07/03, art. 1, 238; Inwerkingtreding : 01-01-2023>
(25)<KB 2023-09-15/03, art. 1, 240; Inwerkingtreding : 01-07-2023>
(26)<KB 2023-09-27/02, art. 1, 241; Inwerkingtreding : 01-01-2023>
(27)<KB 2024-01-31/06, art. 1, 246; Inwerkingtreding : 01-01-2024>
(28)<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>
(29)<KB 2024-04-09/10, art. 1, 250; Inwerkingtreding : 29-04-2024>
(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>
(31)<KB 2025-10-19/03, art. 1, 255; Inwerkingtreding : 01-12-2024>
(32)<KB 2026-01-14/07, art. 1, 257; Inwerkingtreding : 01-10-2025>
(33)<KB 2026-07-09/06, art. 1, 260; Inwerkingtreding : 01-04-2026>
```

### rsz-royal-decree-1969 p-d34f6e5d72c90a30c98b5148 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab, lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19bis.[1 § 1. Het voordeel toegekend onder de vorm van een maaltijdcheque wordt als loon beschouwd.
Indien een maaltijdcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet toepasselijk. § 2 is echter wel toepasselijk op maaltijdcheques die worden verleend ter vervanging of ter omzetting van ecocheques die niet bijdrageplichtig voor de sociale zekerheid zijn.
Onverminderd § 2 worden de maaltijdcheques voor dagen waarvoor de werknemer het voordeel van artikel 19, § 2, 11° geniet, als loon beschouwd, tenzij die maaltijdcheques integraal worden aangewend om dat voordeel te verwerven.
Een maaltijdcheque mag niet gecumuleerd worden met een onkostenvergoeding voor een zelfde maaltijd voor dezelfde dag.
§ 2. Opdat zij niet als loon worden beschouwd, moeten elektronische maaltijdcheques terzelfder tijd aan alle volgende voorwaarden voldoen :
1° de toekenning van de maaltijdcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de maaltijdcheque mag niet hoger zijn dan dat toegekend bij collectieve arbeidsovereenkomst in dezelfde onderneming, die de hoogste nominale waarde van de maaltijdcheque bepaalt.
Al de maaltijdcheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° het aantal toegekende maaltijdcheques moet gelijk zijn aan het aantal dagen waarop de werknemer normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust verricht. Ondernemingen waarin gelijktijdig, hetzij voor prestaties van voltijdse werknemers, hetzij voor prestaties van deeltijdse werknemers, hetzij voor beide, verschillende arbeidsregelingen van toepassing zijn en die inzake meerprestaties verplicht zijn om artikel 26bis van de arbeidswet van 16 maart 1971 toe te passen, kunnen dit aantal dagen berekenen door het aantal uren normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust die de werknemer tijdens het kwartaal heeft gepresteerd, te delen door het normale aantal uren per dag van de maatpersoon. Indien deze bewerking een decimaal getal oplevert, wordt het afgerond op de hogere eenheid. Indien het aldus verkregen getal groter is dan het maximum aantal werkbare dagen van de maatpersoon in het kwartaal, wordt het tot dit laatste beperkt. Ondernemingen die deze berekeningswijze willen toepassen moeten dat vaststellen bij collectieve arbeidsovereenkomst of, voor de ondernemingen die noch een ondernemingsraad noch een comité voor preventie en bescherming op het werk noch een syndicale delegatie hebben opgericht, in het arbeidsreglement; deze collectieve arbeidsovereenkomst of dit arbeidsreglement bepaalt tevens het normale aantal uren per dag van de maatpersoon en de wijze waarop het maximum aantal werkbare dagen van de maatpersoon in het kwartaal wordt berekend.
De elektronische maaltijdcheques worden iedere maand, in één of meer keren, gecrediteerd op de maaltijdchequerekening van de werknemer in functie van het aantal dagen van die maand waarop de werknemer vermoedelijk prestaties zal verrichten, zoals bedoeld in het voorgaand lid. De elektronische maaltijdcheques worden geacht te zijn toegekend aan de werknemer op het moment waarop diens maaltijdchequerekening wordt gecrediteerd. Uiterlijk de laatste dag van de eerste maand die volgt op het kwartaal wordt het aantal cheques in overeenstemming gebracht met het aantal dagen waarop de werknemer tijdens het kwartaal prestaties heeft verricht zoals bepaald in het voorgaande lid.
De maaltijdchequerekening is een databank waarop voor een werknemer een aantal elektronische maaltijdcheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [8 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco-, en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]8.
De maaltijdcheques die het aantal dagen normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust van de werknemer overschrijden worden als loon beschouwd; indien de werknemer minder cheques ontvangt dan het totaal van deze dagen, wordt het bedrag van de werkgeverstussenkomst in de te weinig ontvangen cheques als loon beschouwd. De vaststelling van het aantal maaltijdcheques dat te veel of te weinig werd toegekend, gebeurt op basis van de toestand bij het verstrijken van de eerste maand die volgt op het kwartaal waarop de maaltijdcheques betrekking hebben;
3° de maaltijdcheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal maaltijdcheques, brutobedrag van de maaltijdcheques verminderd met het persoonlijk aandeel van de werknemer) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Al de maaltijdcheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouw
[... 2747 more characters]
```

### income-tax-code-art-178-income-2026 p-29ce69903a2d0c7516f60a93 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
§ 2. De aanpassing gebeurt met behulp van de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat te delen door het gemiddelde van de indexcijfers van het jaar 1988.
Bij de berekening van de coëfficiënt worden de volgende afrondingen toegepast:
1° het gemiddelde van de indexcijfers wordt afgerond tot het hogere of lagere honderdste van een punt naargelang het cijfer van de duizendsten van een punt al of niet 5 bereikt;
2° de coëfficiënt wordt afgerond tot het hogere of lagere tienduizendste naargelang het cijfer van de honderdduizendsten al of niet 5 bereikt.
Na de toepassing van de coëfficiënt worden de bedragen, met uitzondering van die vermeld in de artikelen 21, eerste lid, 14°, 66bis, derde lid, 14535, zesde lid, van het in artikel 38, § 1, eerste lid, 14°, a, vermelde bedrag van de kilometervergoeding en van de in artikel 147 vermelde bedragen van de verminderingen, afgerond tot het hogere of lagere veelvoud van 10 euro naargelang het cijfer van de eenheden al dan niet 5 bereikt. Het bedrag van de kilometervergoeding vermeld in artikel 38, § 1, eerste lid 14°, a, het bedrag vermeld in artikel 66bis, derde lid, en de in artikel 147 vermelde bedragen van de verminderingen worden afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt. Het in artikel 14535, zesde lid, vermelde bedrag wordt afgerond tot op het hogere of lagere veelvoud van 10 cent naargelang het cijfer van de honderdsten al dan niet 5 bereikt. Het in artikel 21, eerste lid, 14°, vermelde bedrag, wordt afgerond tot de hogere of lagere euro naargelang het cijfer van de centen al dan niet 50 bereikt.
§ 2/1. In afwijking van paragraaf 2, eerste lid, wordt, wat de in artikel 132, eerste lid, en 133, eerste en derde lid vermelde bedragen van de toeslagen betreft, de aanpassing verwezenlijkt:
1° voor de aanslagjaren 2027 tot 2030 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2024 te delen door het gemiddelde van de indexcijfers van het jaar 1988;
2° voor de aanslagjaren 2031 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2028 en 2024.
```

### income-tax-code-art-178-income-2026 p-25a8179ba551549e9cd8cd68 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
§ 3. In afwijking van § 2, eerste lid, wordt, behoudens wat de in de artikelen 131 tot 133, 134, §§ 3 en 4, 136 en 141 tot 143 vermelde bedragen betreft, de aanpassing verwezenlijkt:
1° voor de aanslagjaren 1994 tot 1999 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 1991 te delen door het gemiddelde van de indexcijfers van het jaar 1988;
2° voor de aanslagjaren 2000 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991.
In afwijking van het eerste lid, 2°, wordt wat de in de artikelen 21, 1456 tot 1458, en 14533, vermelde bedragen betreft, de aanpassing verwezenlijkt:
1° voor de aanslagjaren 2015 tot 2018 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2012 te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991;
2° voor de aanslagjaren 2019 en 2020 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991 en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 en 2012.
3° voor de aanslagjaren 2021 tot 2024 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2018, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991 en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 en 2012;
4° voor de aanslagjaren 2025 tot 2030 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2023 te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991, de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 en 2012 en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 en 2018.
5° voor de aanslagjaren 2031 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991, de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 en 2012, de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 en 2018 en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2028 en 2023.
In afwijking van het eerste lid, 2°, wordt wat het in artikel 38, § 1, eerste lid, 9, c, bedoelde bedrag betreft, de aanpassing vanaf het aanslagjaar 2026 verwezenlijkt met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991 en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2024 en 2023.
In afwijking van het eerste lid, 2°, wordt wat de in de artikelen 87, tweede lid, en 88, eerste en tweede lid, vermelde bedragen betreft, de aanpassing voor de aanslagjaren 2027 en volgende verwezenlijkt met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2024 te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991.
In afwijking van het eerste lid, 2°, wordt wat de in de artikelen 147 en 151 tot 152 vermelde bedragen betreft, de aanpassing verwezenlijkt:
1° voor de aanslagjaren 2015 tot 2018 met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2012, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991;
2° voor de aanslagjaren 2019 en volgende met de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar dat het jaar van de inkomsten voorafgaat, te delen door het gemiddelde van de indexcijfers van het jaar 1988 vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 en 1991 en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 en 2012.
In afwijking van het tweede lid, 3°, worden de in artikel 1458, § 1, tweede lid en derde lid, vermelde bedragen voor het aanslagjaar 2021 aangepast aan het indexcijfer van de consumptieprijzen van het Rijk overeenkomstig het vijfde lid, 2°. De aldus geïndexeerde bedragen gelden eveneens voor de aanslagjaren 2022 tot 2024.
In afwijking van het tweede lid, 4°, worden de in artikel 1458, § 1, tweede lid en derde lid, bedoelde bedragen voor het aanslagjaar 2026 aangepast aan het indexcijfer van de consumptieprijzen van het Rijk rekening houdende met het gemiddelde van de indexcijfers van het jaar 2024 in plaats van het jaar 2023. De aldus geïndexeerde bedragen gelden eveneens voor de aanslagjaren 2027 tot 2030.
```

### income-tax-code-art-178-income-2026 p-fd51554872b45db48da56b40 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
§ 4. In afwijking van § 2, eerste lid, zijn de in artikel 38, § 4, vermelde bedragen gekoppeld aan het gezondheidsindexcijfer van de maand december 2021. Op 1 januari van elk jaar worden de bedragen aangepast overeenkomstig de volgende formule: het basisbedrag wordt vermenigvuldigd met het gezondheidsindexcijfer van de maand september van het jaar voorafgaand aan het jaar tijdens welk het nieuwe bedrag van toepassing zal zijn en gedeeld door het gezondheidsindexcijfer van de maand december 2021.
Uiterlijk in de loop van de maand december van elk jaar worden de bedragen toepasselijk tijdens het volgende kalenderjaar in het Belgisch Staatsblad gepubliceerd. De Federale Overheidsdienst Financiën vermeldt die inlichting eveneens op zijn webstek.
```

### fisconet-automatic-indexation-aj-2026 p-0199aad19163c6614d95807b (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Dit indexeringsbericht bevat de aanpassingen die voortvloeien uit de wet van 18 december 2025 houdende diverse bepalingen.
Federale Overheidsdienst FINANCIEN
Algemene Administratie voor Beleidsexpertise- en ondersteuning
Dienst Reglementering
Bericht in verband met de automatische indexering
inzake inkomstenbelastingen – Aanslagjaar 2026
Indexeringsregels
A. De coëfficiënt bedoeld in artikel 178, § 2, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 2,2793, zijnde het resultaat van de deling van het gemiddelde van de indexcijfers van 2024 (132,04) en het gemiddelde van de indexcijfers van 1988 (57,93).
De tabel onder I hierna bevat de basisbedragen uit het genoemde Wetboek die volgens de voormelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
B. De coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 2,0096, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
In afwijking daarvan, bedraagt de coëfficiënt bedoeld in artikel 178, § 3, derde lid, van het Wetboek van de inkomstenbelastingen 1992 voor het aanslagjaar 2026 1,9484, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04), te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70) en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2024 (132,04) en 2023 (128,02).
De tabellen onder II, A tot F, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de voormelde coëfficiënten worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026 en voor het aanslagjaar 2025 wat de bedragen inzake bedrijfsvoorheffing en roerende voorheffing betreft.
C. De coëfficiënt bedoeld in artikel 178, § 3, tweede lid, 4°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 1,6837, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70), met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 (123,03) en 2018 (107,24).
De tabellen onder III, A tot C, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
C. De coëfficiënt bedoeld in artikel 178, § 3, tweede lid, 4°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026 1,6325, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2023 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70), met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 (123,03) en 2018 (107,24).
In afwijking van C en overeenkomstig artikel 178, § 3, zesde lid, van het Wetboek van de inkomstenbelastingen 1992, worden de in artikel 1458, § 1, tweede lid en derde lid, bedoelde bedragen aangepast aan het indexcijfer van de consumptieprijzen van het Rijk rekening houdende met het gemiddelde van de indexcijfers van het jaar 2024 (132,04) in plaats van het jaar 2023 (128,02), zijnde een coëfficiënt van 1,6837 voor het aanslagjaar 2026.
De tabellen onder III, A tot C, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënten worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
D. De coëfficiënt bedoeld in artikel 178, § 3, derde lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2026, 1,9316, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04), te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9).
De tabel onder IV, hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
E. In afwijking van A tot D hierboven worden de volgende bedragen met een bijzondere coëfficiënt geïndexeerd:
```

### fisconet-automatic-indexation-aj-2026 p-5794288d503f8f3ac665604d (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab; excerpt; retrieve the complete passage with source.passages)

```text
1° de in artikel 38, § 4, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedragen worden voor aanslagjaar 2026 geïndexeerd overeenkomstig artikel 178, § 4, eerste lid, van hetzelfde Wetboek, en titel 2 van de wet van 23 april 2015 tot verbetering van de werkgelegenheid, zijnde de vermenigvuldiging van het basisbedrag met het gezondheids-indexcijfer van de maand september 2024 (132,41) en gedeeld door het gezondheidsindexcijfer van de maand december 2021 (115,6);
2° het in artikel 38, § 1, eerste lid, 24°, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor aanslagjaar 2026 geïndexeerd overeenkomstig artikel 178, § 6, van hetzelfde Wetboek en titel 2 van de wet van 23 april 2015 tot verbetering van de werkgelegenheid, zijnde de vermenigvuldiging van het basisbedrag met het afgevlakte gezondheidsindexcijfer van de maand november 2024 (157,27 - basis 2004) en gedeeld door het afgevlakte gezondheidsindexcijfer van de maand november 2012 (119,7 - basis 2004);
3° de in artikel 14546ter, § 2, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedragen worden voor aanslagjaar 2026 geïndexeerd overeenkomstig artikel 178, § 6bis, van hetzelfde Wetboek, en hoofdstuk VII van het decreet van de Waalse overheidsdienst betreffende de toekenning van een fiscaal voordeel voor de aankoop van de eigen woning van 20 juli 2016, zijnde de vermenigvuldiging van het basisbedrag met de gezondheidsindex van de maand november 2024 (133,22) en gedeeld door de gezondheidsindex van november 2015 (102,28);
4° het in artikel 2755, § 5, eerste lid, 3de gedachtestreepje en tweede lid van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor het aanslagjaar 2025 geïndexeerd overeenkomstig artikel 2755, § 5, zevende lid van hetzelfde Wetboek, zijnde de vermenigvuldiging van het basisbedrag met de afgevlakte gezondheidsindex van de maand september 2024 (129,88 - basis 2013) en gedeeld door de afgevlakte gezondheidsindex voor de maand september 2017 (103,42 - basis 1996);
5° het in artikel 27513, § 3, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor het aanslagjaar 2025 geïndexeerd overeenkomstig artikel 27513, § 5, van hetzelfde Wetboek, zijnde de vermenigvuldiging van het basisbedrag met de afgevlakte gezondheidsindex van de maand september 2024 (129,88 - basis 2013) en gedeeld door de afgevlakte gezondheidsindex voor de maand september 2023 (125,35 - basis 2013).
De tabellen onder V, VI en VII hierna bevatten de basisbedragen uit het genoemde Wetboek en de geïndexeerde bedragen voor het aanslagjaar 2026 en voor het aanslagjaar 2025 wat de bedrijfsvoorheffing betreft.
F. De in de artikelen 4, eerste lid, 1°, en 18, § 3, 4°, KB/WIB 92 vermelde bedragen worden geïndexeerd volgens de coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Die bedraagt voor het aanslagjaar 2026 2,0096, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder VIII hierna bevat de basisbedragen uit het genoemde KB/WIB 92 die op de hierboven vermelde wijze worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
G. De bedragen bedoeld in artikel 70, § 2, tweede lid, van de Programmawet van 10 augustus 2015 worden geïndexeerd volgens de coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Die bedraagt voor het aanslagjaar 2026 2,0096, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder IX hierna bevat de basisbedragen uit het genoemde artikel 70 van de Programmawet van 10 augustus 2015 die op de hierboven vermelde wijze worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2026.
H. De coëfficiënt bedoeld in artikel 518 van het Wetboek van de inkomstenbelastingen 1992, bedraagt voor het inkomstenjaar 2025 2,2446, zijnde het resultaat van de deling van het gemiddelde van de indexcijfers van 2024 (132,04) door het gemiddelde van de indexcijfers van de jaren 1988 en 1989 (58,825; gemiddelde van de indexcijfers van 1988: 57,93 - gemiddelde van de indexcijfers van 1989: 59,72).
Voor de toepassing van artikel 255 van hetzelfde Wetboek valt het inkomstenjaar 2025 samen met het aanslagjaar 2025 en voor de toepassing van de artikelen 7 tot 11, 221,1°, 222, 2°, 234, eerste lid, 1°, van dat Wetboek valt dit inkomstenjaar samen met aanslagjaar 2026.
I. In afwijking van A tot H hierboven wordt het in artikel 342, § 4, eerste lid, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag voor het aanslagjaar 2026 geïndexeerd overeenkomstig artikel 342, § 4, derde lid van hetzelfde Wetboek, volgens de regels van artikel 178, § 2, met dien verstande dat het bedrag eerst wordt gedeeld door de indexeringscoëfficiënt die van toepassing is voor aanslagjaar 2020 (1,8512).
De tabel onder X hierna bevat het basisbedrag uit het genoemde Wetboek en het geïndexeerde bedrag voor het aanslagjaar 2026.
J. De coëfficiënt bedoeld in artikel 13 van het Wetboek van de inkomstenbelastingen 1992, bedraagt voor het aanslagjaar 2026 1,33, zijnde het resultaat van de deling van het gezondheidsindexcijfer van de maand december 2024 (133,73 – basis 2013) door dat van de maand december 2013 (100,36 – basis 2013), afgerond tot het hogere of lagere honderdste van een punt naargelang het cijfer van de duizendsten van een punt al of niet 5 bereikt.
De tabel onder XI, hierna bevat de basiscoëfficiënt uit datzelfde Wetboek die volgens de vermelde coëfficiënt wordt geïndexeerd
[... 267 more characters]
```

### fisconet-automatic-indexation-aj-2026 p-4591ba88d07092af0e49ed14 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 38,
```

### fisconet-automatic-indexation-aj-2026 p-8a29e578759fe9b9f38cadd1 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
§ 1,
1ste lid,
9°, c Vrijgesteld bedrag van de vergoedingen door de werkgever toegekend als terugbetaling of betaling van reiskosten van de woonplaats naar de plaats van tewerkstelling voor zover de werknemer, die aanspraak maakt op de forfaitaire beroepskosten, de verplaatsing maakt met een ander vervoermiddel dan het openbaar gemeenschappelijk vervoer of het georganiseerd gemeenschappelijk vervoer van personeelsleden: 250 500
Geïndexeerd bedrag - Aj. 2026 na eenmalige bevriezing 250 490
*Nieuwe specifieke indexeringsregel, voorzien door de wet van 18 december 2025 houdende diverse bepalingen (zie art. 178, § 3, derde lid, WIB 92: 1,9484)
12° Vrijgesteld bedrag van de vergoeding van de vrijwilligers van de openbare brandweerkorpsen, van de vrijwillige ambulanciers en van de Civiele Bescherming: 3.750 7.540
14° Maximumbedrag vrijstelling fietsvergoeding (rijwiel, gemotoriseerd rijwiel of speed pedelec)
- per kilometer: 0,177 0,36
- per belastbaar tijdperk: 1.795 3.610
17° Maximumbedrag per belastbaar tijdperk van de tussenkomsten van de werkgever in de door de werknemer betaalde aankoopprijs in nieuwe staat van een PC al dan niet met randapparatuur, internetaansluiting en internetabonnement: 550 1.110
Inkomensgrens: 21.600 43.410
29° Maximumbedrag vrijstelling van de vergoedingen betaald of toegekend in uitvoering van een flexi-job arbeidsovereenkomst (voor de niet-gepensioneerden):
*Gewijzigd bij de wet van 18 december 2025 houdende diverse bepalingen 8.955 18.000
34° Maximumbedrag vrijstelling opleidingspremies die door een gewest of de Duitstalige gemeenschap worden toegekend en die voldoen aan de in artikel 38, § 7, bedoelde voorwaarden: 420 840
```

### fisconet-automatic-indexation-aj-2026 p-d2db1b50ed3d7f50825df1ca (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 51,
2de lid, 4° voor baten: 3.750 7.540
7.450 14.970
12.400 24.920
3de lid Maximumbedrag van de forfaitaire beroepskosten:
Bezoldigingen van werknemers en winst: 2.950,00 5.930
Bezoldigingen van bedrijfsleiders: 1.555,50 3.130
Bezoldigingen van medewerkende echtgenoten en baten: 2.592,50 5.210
```

### fisconet-automatic-indexation-aj-2027 p-3beb6097257dd149d3c9ea06 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Federale Overheidsdienst FINANCIEN
Algemene Administratie voor Beleidsexpertise- en ondersteuning
Dienst Reglementering
Bericht in verband met de automatische indexering
inzake inkomstenbelastingen – Aanslagjaar 2027
Belangrijke opmerking: dit bericht werd aangepast overeenkomstig de wetswijzigingen die werden doorgevoerd tot en met de wet van 15 juli 2026 tot hervorming van de personenbelasting. De wijzigingen ten opzichte van het vorige bericht worden door middel van markering aangeduid.
Indexeringsregels
A. De coëfficiënt bedoeld in artikel 178, § 2, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2027 2,3356, zijnde het resultaat van de deling van het gemiddelde van de indexcijfers van 2025 (135,30) en het gemiddelde van de indexcijfers van 1988 (57,93).
De tabel onder I hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de voormelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
B. De coëfficiënt bedoeld in artikel 178, § 2/1, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor aanslagjaar 2027 2,2793, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2024 (132,04) te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93).
De tabel onder II hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de voormelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
B C. De coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2027 2,0592, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2025 (135,30) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabellen onder II III, A tot F A tot E , hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de voormelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027 en voor het aanslagjaar 2026 wat de bedragen inzake bedrijfsvoorheffing en roerende voorheffing betreft.
C D. De coëfficiënt bedoeld in artikel 178, § 3, tweede lid, 4°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2027 1,6325, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2023 (128,02) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70), met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 (123,03) en 2018 (107,24).
De tabellen onder IIIIV, A en B, hierna bevatten de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
E. De coëfficiënt bedoeld in artikel 178, § 3, vierde lid, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor aanslagjaar 2027 2,0096, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van het jaar 2024 (132,04) te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93), vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder V hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
D F. De coëfficiënt bedoeld in artikel 178, § 3, vierde lid vijfde lid, 2°, van het Wetboek van de inkomstenbelastingen 1992 bedraagt voor het aanslagjaar 2027, 1,9793, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2025 (135,30), te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9).
De tabel onder IV VI, hierna bevat de basisbedragen uit datzelfde Wetboek die volgens de vermelde coëfficiënt worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
E G. In afwijking van A tot D A tot F hierboven worden de volgende bedragen met een bijzondere coëfficiënt geïndexeerd:
```

### fisconet-automatic-indexation-aj-2027 p-85728979ba2f46c1af71b3eb (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab; excerpt; retrieve the complete passage with source.passages)

```text
1° het in artikel 38, § 1, eerste lid, 9°, c, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor aanslagjaar 2027 geïndexeerd overeenkomstig artikel 178, § 3, derde lid, van hetzelfde Wetboek, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2025 (135,30), te delen door het gemiddelde van de indexcijfers van het jaar 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70) en de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2024 (132,04) en 2023 (128,02) (1,9965 voor het aanslagjaar 2027);
2° de in artikel 1458, § 1, tweede en derde lid, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedragen worden voor aanslagjaar 2027 geïndexeerd overeenkomstig artikel 178, § 3, zesde zevende lid, van hetzelfde Wetboek, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2024 (132,04) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met achtereenvolgens de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70), met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2016 (102,89) en 2012 (98,9) en met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 2022 (123,03) en 2018 (107,24) (1,6837 voor het aanslagjaar 2027);
3° de in artikel 38, § 4, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedragen worden voor aanslagjaar 2027 geïndexeerd overeenkomstig artikel 178, § 4, eerste lid, van hetzelfde Wetboek, en titel 2 van de wet van 23 april 2015 tot verbetering van de werkgelegenheid, zijnde de vermenigvuldiging van het basisbedrag met het gezondheidsindexcijfer van de maand september 2025 (135,26) en gedeeld door het gezondheidsindexcijfer van de maand december 2021 (115,6);
4° het in artikel 38, § 1, eerste lid, 24°, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor aanslagjaar 2027 geïndexeerd overeenkomstig artikel 178, § 6, van hetzelfde Wetboek en titel 2 van de wet van 23 april 2015 tot verbetering van de werkgelegenheid, zijnde de vermenigvuldiging van het basisbedrag met het afgevlakte gezondheidsindexcijfer van de maand november 2025 (160,71 - basis 2004) en gedeeld door het afgevlakte gezondheidsindexcijfer van de maand november 2012 (119,7 - basis 2004);
5° de in artikel 14546ter, § 2, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedragen worden voor aanslagjaar 2027 geïndexeerd overeenkomstig artikel 178, § 6bis, van hetzelfde Wetboek, en hoofdstuk VII van het decreet van het Waalse Gewest betreffende de toekenning van een fiscaal voordeel voor de aankoop van de eigen woning van 20 juli 2016, zijnde de vermenigvuldiging van het basisbedrag met de gezondheidsindex van de maand november 2025 (136,49) en gedeeld door de gezondheidsindex van november 2015 (102,28);
6° het in artikel 2755, § 5, eerste lid, derde gedachtestreepje en tweede lid van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor het aanslagjaar 2026 geïndexeerd overeenkomstig artikel 2755, § 5, zevende lid van hetzelfde Wetboek, zijnde de vermenigvuldiging van het basisbedrag met de afgevlakte gezondheidsindex van de maand september 2025 (132,68 - basis 2013) en gedeeld door de afgevlakte gezondheidsindex voor de maand september 2017 (103,42 - basis 1996);
7° het in artikel 27513, § 3, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 vermelde bedrag wordt voor het aanslagjaar 2026 geïndexeerd overeenkomstig artikel 27513, § 5, van hetzelfde Wetboek, zijnde de vermenigvuldiging van het basisbedrag met de afgevlakte gezondheidsindex van de maand september 2025 (132,68 - basis 2013) en gedeeld door de afgevlakte gezondheidsindex voor de maand september 2025 (132,68 - basis 2013).
De tabellen onder V VII, A tot F A tot G, hierna bevatten de basisbedragen uit datzelfde Wetboek en de geïndexeerde bedragen voor het aanslagjaar 2027 en voor het aanslagjaar 2026 wat de bedrijfsvoorheffing betreft.
F H. De in de artikelen 4, eerste lid, 1°, en 18, § 3, 4°, KB/WIB 92 vermelde bedragen worden geïndexeerd volgens de coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Die bedraagt voor het aanslagjaar 2027 2,0592, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2025 (135,30) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder VIII hierna bevat de basisbedragen uit het genoemde KB/WIB 92 die op de hierboven vermelde wijze worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
G I. De bedragen bedoeld in artikel 70, § 2, tweede lid, van de Programmawet van 10 augustus 2015 worden geïndexeerd volgens de coëfficiënt bedoeld in artikel 178, § 3, eerste lid, 2°, van het Wetboek van de inkomstenbelastingen 1992. Die bedraagt voor het aanslagjaar 2027 2,0592, zijnde de coëfficiënt die wordt verkregen door het gemiddelde van de indexcijfers van 2025 (135,30) te delen door het gemiddelde van de indexcijfers van 1988 (57,93) vermenigvuldigd met de verhouding tussen de gemiddelden van de indexcijfers van de jaren 1997 (72,25) en 1991 (63,70).
De tabel onder IX hierna bevat de basisbedragen uit het genoemde artikel 70 van de Programmawet van 10 augustus 2015 die op de hierboven vermelde wijze worden geïndexeerd en de geïndexeerde bedragen voor het aanslagjaar 2027.
H J. De coëfficiënt bedoeld in artikel 518 van het Wetboek van de inkomstenbelastingen 1992, bedraagt voor het inkomstenjaar 2026 2,3000, zijnde het resultaat van de deling van het gemiddelde van de indexcijfers van 2025 (135,30) door het gemiddelde van de indexcijfers van de jaren 1988 en 1989 (58,825; gemiddelde van de indexcijfers van 1988: 57,93 - ge
[... 2165 more characters]
```

### fisconet-automatic-indexation-aj-2027 p-909059acb16fef56bcf922da (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 38,
```

### fisconet-automatic-indexation-aj-2027 p-12bb1b8457a9f93db05595e8 (cited by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
§ 1,
1ste lid,
12° Vrijgesteld bedrag van de vergoeding van de vrijwilligers van de openbare brandweerkorpsen, van de vrijwillige ambulanciers en van de Civiele Bescherming: 3.750 7.720
14° Maximumbedrag vrijstelling fietsvergoeding (rijwiel, gemotoriseerd rijwiel of speed pedelec)
- per kilometer (cf. artikel 19/1, KB/WIB 92): 0,178 0,37
- per belastbaar tijdperk: 1.795 3.700
29° Maximumbedrag vrijstelling van de vergoedingen betaald of toegekend in uitvoering van een flexi-job arbeidsovereenkomst (voor de niet-gepensioneerden): 8.955 18.440
34° Maximumbedrag vrijstelling opleidingspremies die door een gewest of de Duitstalige gemeenschap worden toegekend en die voldoen aan de in artikel 38, § 7, bedoelde voorwaarden: 420 860
```

### fisconet-automatic-indexation-aj-2027 p-a4902f63c0f6fbe86f680de8 (context by lk-85759b59-f961-4a32-afc8-8ff7c0abd0ab)

```text
Art. 51,
2de lid, 4° voor baten: 3.750 7.720
7.450 15.340
12.400 25.530
3de lid Maximumbedrag van de forfaitaire beroepskosten:
Bezoldigingen van werknemers en winst: 2.950,00 6.070
Bezoldigingen van bedrijfsleiders: 1.555,50 3.200
Bezoldigingen van medewerkende echtgenoten en baten: 2.592,50 5.340
```

### welfare-act-1996 p-47634b600e5998c07f35c260 (cited by lk-8d0d007c-fcb1-432b-9199-299fdf755dfe, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### welfare-act-1996 p-759e811ed8ffedaf490a8bdf (context by lk-8d0d007c-fcb1-432b-9199-299fdf755dfe)

```text
Art. 32. De Koning bepaalt vanaf welke omvang van de bouwplaats, een coördinatiestructuur op de bouwplaats wordt opgericht.
Hij bepaalt eveneens, rekening houdend met de omvang van de bouwplaats en de risicograad, de voorwaarden en de nadere regelen betreffende de instelling van deze coördinatiestructuur op de bouwplaats.
HOOFDSTUK Vbis.[1 - Bijzondere bepalingen betreffende de preventie van psychosociale risico's op het werk, waaronder stress, geweld, pesterijen en ongewenst seksueel gedrag op het werk.]1
----------
(1)<W 2014-02-28/21, art. 4, 029; Inwerkingtreding : 01-09-2014>
Afdeling 1. [1 - Algemeenheden.]1
----------
(1)<W 2014-02-28/21, art. 5, 029; Inwerkingtreding : 01-09-2014>
Onderafdeling 1. [1 - Definitie van psychosociale risico's op het werk.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 6, 029; Inwerkingtreding : 01-09-2014>
```

### royal-decree-2014-02-11 p-63490c14082e0a2dd21008eb (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Art. 6. De Rijksdienst voor Sociale Zekerheid staat garant voor de bewaring van de gegevens gedurende zeven jaar en voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-05589211e3b61fe065fc616f (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Art. 7. Bij de registratie van de aanwezigheden dienen de volgende gegevens te worden meegedeeld :
1° het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
Voor buitenlandse werknemers die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken werknemer het voorwerp moet zijn van de in artikel 139 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde werknemers.
Voor buitenlandse zelfstandigen die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken zelfstandige, actieve vennoot, zaakvoerder, meewerkende echtgenoot of helper het voorwerp moet zijn van de in artikel 153 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde zelfstandigen;
2° het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht of, in het geval van een zelfstandige, een actieve vennoot, een zaakvoerder, een meewerkende echtgenoot of een helper, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;
3° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
4° het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige aanwezigheidsregistratie. Wanneer een registratie wordt uitgevoerd een of meer dagen vóór de dag(en) van aanwezigheid waarop die betrekking heeft, dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld.
De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden.
Voornoemde Rijksdienst behoudt zich het recht voor andere beschikbare gegevens te raadplegen of te combineren mits dit het mogelijk maakt er rechtstreeks of onrechtstreeks krachtens dit besluit vereiste gegevens uit af te leiden.
```

### royal-decree-2014-02-11 p-d09c68cacab759c5260617ca (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Art. 8. De inlichtingen voortvloeiend uit de in artikel 7 vermelde unieke identificatiesleutels zijn:
1° voor de identificatiegegevens van de natuurlijke persoon : naam, voornamen, nationaliteit en geboortedatum;
2° voor de arbeidsplaats : naargelang van het geval, het postadres, de geografische omschrijving van de ligging van de tijdelijke of de mobiele bouwplaats of de coördinaten van de ligging van de arbeidsplaats bepaald met behulp van een geolokalisatiesysteem;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of de mobiele bouwplaats.
Volgende hoedanigheden worden in aanmerking genomen : werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever, bouwdirectie belast met de controle op de uitvoering indien het een natuurlijke persoon betreft of diens vertegenwoordiger, bouwdirectie belast met het ontwerp indien het een natuurlijke persoon betreft of diens vertegenwoordiger, projectcoördinator, coördinator van de uitvoering;
4° voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is : het ondernemingsnummer, de naam, het adres en de rechtsvorm;
5° indien de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke of rechtspersoon in wiens opdracht een werk wordt uitgevoerd, namelijk het ondernemingsnummer van de medecontractant of het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid indien het een natuurlijke persoon betreft;
6° het tijdstip van de registratie :
Ingeval van onmiddellijke registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.
Ingeval van anticipatieve registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens. Hetzelfde geldt wanneer de betrokken gegevens worden gewijzigd of geannuleerd overeenkomstig artikel 10.
HOOFDSTUK 2. - Uitvoering van artikel 31ter, § 1, tweede lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk : gelijkwaardige minimumwaarborgen waaraan de in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Checkinatwork
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### rsz-ciao-leaflet-construction p-4edcc0eb2095a8d3b70bae2e (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Vanaf 1 april 2027 wijzigt de registratie Hoe doe je dat?
van aanwezigheden voor wie werken in
Je kunt je aanwezigheid op twee manieren registreren.
onroerende staat uitvoert of stortklaar beton
levert. Vanaf die datum moet je zelf, in ‘real 1. Met een smartphone
time’, je aanwezigheid op de werkplaats
Als je werkgever vraagt dat je je registreert met een
registreren. smartphone, heb je drie mogelijkheden:
• Je gaat naar de eigen app van je werkgever, waar je je
Dat doe je gemakkelijk en snel via een
aanwezigheid registreert.
smartphone of een toepassing van je
• Je krijgt van je werkgever een QR-code of een weblink.
werkgever. Die brengt je naar Check in and out at work, waar je je
aanwezigheid registreert.
• Je gaat zelf naar de onlinedienst Check in and out
at work, waar je de nodige gegevens invult en de
Waarom moet je dit doen? registratie uitvoert.
Met deze verplichting wil de overheid weten wie er op de Hou wel rekening met het volgende:
werkplek aanwezig is in het kader van de veiligheid van • Bij de laatste twee mogelijkheden moet je je
```

### rsz-ciao-leaflet-construction p-adb995d376d6050a86c68b41 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
de werkplek en om sociale fraudebestrijding efficiënter aanmelden met Itsme of de MyGov app. Installeer dus
te maken. zeker één van deze apps. Niet-Belgen melden zich aan
via eIDAS of e-mail TOTP.
• Activeer de geolocatie op de smartphone.
Wanneer moet je je registreren? 2. Met je badge of een ander middel
Je werkgever kan er ook voor kiezen om de registratie
Je moet registreren wanneer je: automatisch uit te voeren als je je registreert met je
• aankomt op de werkplaats (IN) badge of met een ander middel van je werkgever.
Voer je werken in onroerende • de werkplaats verlaat (OUT)
staat uit of lever je stortklaar Je moet je aanwezigheid onmiddellijk en ter plaatse
(in ‘real time’) registreren.
beton?
Meer informatie
Dan moet je vanaf 1 april 2027 Twijfel je ergens over?
Wie doet wat? Neem dan zeker contact op met je werkgever.
zelf je aanwezigheid op de
Je registreert je aanwezigheid in Als je deze informatie graag met wat meer
werkplek registreren, in real een onlinedienst van de overheid: details naleest, scan dan de code of bezoek
checkinandout.fgov.be.
time. Check in and out at work.
```

### rsz-ciao-leaflet-construction p-e269421b5f32aa4a895c40c4 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Vraag aan je werkgever hoe je
de registratie uitvoert.
Jij kunt je registratie nakijken
en je werkgever kan dat ook.
FEDERALE OVERHEIDSDIENST
Werkgelegenheid, Arbeid
en Sociaal Overleg
Check in and out at work
```

### rsz-ciao-who p-f4204a25ab33f47b40264dd8 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Werkgevers
Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn. U moet:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats
uw personeel informeren over de registratieprocedure. Uw medewerkers vinden meer informatie over de registratie onder Check in and out at work op het portaal Burger van de sociale zekerheid.
Zelf gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
```

### rsz-ciao-who p-487602b358727ca124d4c4dc (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### rsz-ciao-who p-1a5c618601d342f94901b74c (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten, en stagiairs gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Eén enkele oproep. De opmerkingen worden niet meer verwerkt, en alleen
Op dag D + 90
als de geldigheid van de aanwezigheid FAILED is.
Versie 1.4 14
Technische documentatie
RegisterInBulk
Beschrijving
De methode registerInBulk maakt het mogelijk om een of meerdere aanwezigheden te creëren (tot 200 per
aanvraag) met de volgende voorwaarde: de registraties moeten in real time plaatsvinden; registraties met
een vertraging van meer dan 10 minuten worden niet aanvaard. Deze aanwezigheden worden vervolgens
asynchroon verwerkt door Check in and out at work.
Aanvraag
HTTP POST /presenceRegistrations/registerInBulk
Body
De body van het verzoek moet een lijst van ‘presence’-objecten bevatten, vergelijkbaar met deze :
{
"items": [
{...},
{...}
]
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
}
Elk object moet overeenkomen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
De datum waarop de IN of OUT heeft
plaatsgevonden, in ISO 8601-
standaardformaat:
string <date- YYYY-MM-DDTHH:MM:SSZ
registrationDate Ja
time>
• YYYY-MM-DD voor de datum
• HH:MM:SS voor het uur
• Z om de zone of tijdzone weer te geven
waarin de datum wordt gegeven
string Het Rijksregisternummer (INSZ) van de werker die
ssin Ja
<^\d{11}$> de IN of OUT heeft gedaan
Versie 1.4 15
Het type aanwezigheid :
• IN: begin van een prestatie of einde van
string ["IN",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-27f47c25ea1f28fe65969d35 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
type Ja een pauze, of aankomst op de werkplaats
"OUT"]
• OUT: einde van een prestatie of begin
van een pauze, of vertrek van de
werkplaats
De werkgever voor wie de aanwezigheid is
geregistreerd. Dit object mag slechts één van deze 2
eigenschappen bevatten:
• enterpriseNumber: string
employer Object Ja <^[0|1]\d{9}$>: het ondernemingsnummer
van de werkgever (Belgische werkgever)
• foreignVatNumber: string <maximale
lengte van 255>: het btw-nummer van de
werkgever (buitenlandse werkgever)
De werkplek waar de aanwezigheid is geregistreerd.
Dit object mag slechts een van deze 2
eigenschappen bevatten:
• coordinates: object: de coördinaten van
de werkplek waar de werker zijn
aanwezigheid registreert (in WGS84-
```

### rsz-checkinatwork-rest-user-guide-1-4 p-fe5cfbc7a705de0acfefcb73 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
de aanwezigheidsregistratie zoals deze is
ingediend door de gebruiker (die dus
gecorrigeerd moet worden)
o errorList: een lijst met fouten die uitlegt
notCreatedPresenceRegistration Object Nee
waarom de aanwezigheidsregistratie niet
is opgeslagen. Elke fout heeft 2
eigenschappen:
▪ errorCode: een technische code,
uniek voor elke fout
▪ errorDescription: een beschrijving
van de fout
Een op deze manier gecreëerde aanwezigheid heeft alle eigenschappen zoals beschreven in het endpoint
‘Read by id’.
Versie 1.4 17
Voorbeeld
Hieronder een voorbeeld van een aanvraag met twee aanwezigheidsregistraties. De eerste is geldig, de
tweede niet.
HTTP POST /presenceRegistrations/registerInBulk
{
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8a6aff4bdc33da07b55825d1 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
"items": [
{
"registrationDate": "2019-08-28T14:15:22Z",
"ssin": "22343312345",
"type": "in",
"employer": {
"enterpriseNumber": "450905686"
},
"placeOfWork": {
"coordinates": {
"longitude": 25.485606,
"latitude": 20.673302
}
},
"contractualRelationshipReference": "1Y1003SQ5VSSZ "
},
{
"registrationDate": "2019-08-28T14:15:22Z",
"ssin": "2299z7777000",
"type": "in",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-149c2db62b2dcc9bdbad8088 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
"employer": {
"enterpriseNumber": "4509056866666"
},
"placeOfWork": {
"coordinates": {
"longitude": 25.485606,
"latitude": 20.673302
}
},
"contractualRelationshipReference": "1Y1ZZZZZZZZZZ"
}
]
}
Versie 1.4 18
Antwoord
[
{
"createdPresenceRegistration": {
"id": 17611,
"registrationDate": "2019-08-28T15:15:22+02:00",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-82ecc5194e6d4e8682a57b67 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
"ssin": "22663312345",
"type": "in",
"employer": {
"enterpriseNumber": "450905686",
"foreignVatNumber": null
},
"placeOfWork": {
"coordinates": {
"longitude": 25.485606,
"latitude": 20.673302
},
"description": null
},
"contractualRelationshipReference": "1Y1003SQ5VSSZ ",
"activity": "cleaning",
"channel": "ws",
"customReference": null,
"status": {
"code": "registered",
"date": "2024-02-27T07:00:33.460412229+01:00"
```

### rsz-checkinatwork-rest-user-guide-1-4 p-49fb52ccdb1b96151cf17087 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
De locatie waar de aanwezigheid is vastgelegd. Dit object mag
slechts één van deze 2 eigenschappen bevatten:
• coordinates: object: de coördinaten van de locatie waar de
werker zijn aanwezigheid registreert (in het WGS84-
formaat)
o longitude: number: de lengtegraad van de coördinaten (X)
placeOfWork Object o latitude: number: de breedtegraad van de coördinaten (Y)
• address : objet :het adres van de werkplaats. Gebruik geen
afkorting.
o postcode : string : postcode
o municipaltyName : string : gemeente
o streetName : string : straatnaam
o houseNumber : string : huisnummer
o boxNumber : string : busnummer
contractualRelatio string <^[A-HJ- De referte aangifte (Catena) van het contract tussen de
nshipReference NP-Z0-9]{13}$> klant/opdrachtgever en de aangever
activitySector string Activiteitssector in de Catena aangifte
Versie 1.4 22
activity string Beschrijft het type activiteit dat door de werker is uitgevoerd
(deprecated)
```

### rsz-checkinatwork-rest-user-guide-1-4 p-963066add3c6fc45e4516cf0 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Het kanaal waarmee de aanwezigheid is geregistreerd:
• MOBILE_URL
channel string • MOBILE_MANUAL
• WS
• WEB_APP
Aanpasbare referentie om de integratie eventueel te
customReference string vergemakkelijken (dit maakt het bijvoorbeeld mogelijk om een link
te behouden met de technische ID van de bronapplicatie)
De status van de aanwezigheid. Dit object heeft 2 eigenschappen:
• code: de code van de huidige status van de aanwezigheid:
o REGISTERED
status Objet o EDITED
o CANCELLED
• date: de datum waarop de status voor het laatst is
gewijzigd
De geldigheid van de aanwezigheid:
• pending
validity Object • failed
• validated
Bevat een lijst van alle opmerkingen die zijn berekend voor deze
```

### rsz-checkinatwork-rest-user-guide-1-4 p-a6fa78d031cc1e93c81e98a8 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
aanwezigheid. Een object ‘opmerking’ heeft de volgende
eigenschappen:
Lijst van
• code: de unieke code van de opmerking
remarks objecten
• labels:
‘opmerking’ o nl: de naam van de opmerking in het Nederlands
o fr: de naam van de opmerking in het Frans
o de: de naam van de opmerking in het Duits
o en: de naam van de opmerking in het Engels
Versie 1.4 23
Voorbeeld
Aanvraag
HTTP GET /presenceRegistrations/17053
Antwoord
{
"id": 17053,
"registrationDate": "2024-01-30T13:58:53.774+01:00",
"ssin": "22663312345",
"type": "in",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-72d2900149a602f020d34ae8 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
},
"validity": "pending",
"remarks": []
},
"notCreatedPresenceRegistration": null
},
{
"createdPresenceRegistration": null,
"notCreatedPresenceRegistration": {
"presenceRegistrationSubmitted": {
"id": null,
"registrationDate": "2019-08-28T14:15:22Z",
"ssin": "22663312345",
"type": "in",
"employer": {
"enterpriseNumber": "4509056866666",
"foreignVatNumber": null
},
"placeOfWork": {
"coordinates": {
```

### rsz-checkinatwork-rest-user-guide-1-4 p-a963f7f824dae890095d9816 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Dagelijks wordt een batchverwerking uitgevoerd waarbij de opmerkingen van registraties met status FAILED
opnieuw worden geëvalueerd volgens onderstaande termijnen.
Tijd na het aanmaken van
Frequentie van oproepen om opmerkingen op te halen
de aanwezigheid
Eén enkele oproep om de 5 seconden zolang de status van de opmerking
PENDING is. Als de geldigheid (validity) staat op:
van 0 tot 1 minuut • FAILED: de opmerkingen zullen niet meer veranderen tot de
volgende dag, omdat ze zijn verwerkt
• VALIDATED: de opmerkingen zullen niet meer veranderen omdat de
aanwezigheid als geldig beschouwd wordt
Eén enkele oproep. De opmerkingen zullen niet meer worden verwerkt tot
Op dag D + 1 de volgende batch (op dag D + 7), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden pas weer verwerkt bij de
Op dag D + 7 volgende batch (op dag D + 30), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden niet opnieuw verwerkt tot de
Op dag D + 30 volgende batch (op dag D + 90), en alleen als de geldigheid van de
aanwezigheid FAILED is.
```

### rsz-checkinatwork-employer-management-guide p-57d2e169f9a9f57df615304c (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
formulier en zijn niet aanpasbaar.
8
Het volstaat om de reden van de aanvraag in te vullen en het formulier in te dienen. Het is
ook mogelijk om een bijlage bij te voegen.
N.B.: 30 dagen na de registratiedatum verdwijnt de enveloppe en is het niet meer mogelijk
om nog een aanpassing te vragen. Voorlopig kan er enkel een aanpassing gevraagd worden
van het KBO- en/of AVW-nummer.
• Status van de registratie (rechts bovenaan de kaart):
o ‘Gecreëerd/geregistreerd’ (vóór de asynchrone verwerking)
o ‘Gevalideerd: de asynchrone controles werden uitgevoerd en er werden geen
opmerkingen vastgesteld
o ‘Geannuleerd’: de registratie werd geannuleerd door de RSZ
o ‘Te verifiëren’: de asynchrone controles werden uitgevoerd en er werd minstens één
opmerking geïdentificeerd. De details van de opmerkingen zijn beschikbaar in de
open geplooide kaart
• ID CIaO: de technische identificatiecode van de registratie in CIaO
9
• ID CAW: de technische identificatiecode van de registratie in CAW (ofwel het ID van de
registratie in kwestie als het de eerste IN is, ofwel de identificatie van de eerste IN als het
een andere IN of OUT betreft)
```

### rsz-checkinatwork-employer-management-guide p-06c0791c2bea35da128390bb (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
• Kanaal:
o ‘Mobiel/ URL’ als de registratie werd gedaan via het scannen van de QR-code
o ‘Mobiel/ Manueel’ als de registratie werd gedaan via de applicatie zonder het
scannen van de QR-code
o ‘Webservice (WS)’ als de registratie werd gedaan via een web service (badgelezer)
o ‘Web App Management’ als de registratie werd gedaan via CIaO Management
• ID van de aangever:
o INSZ-nr. van de persoon die de registratie gedaan heeft (ingeval dit werd gedaan
door een werknemer)
o ID van de webservice voor de registraties gedaan via een webservice
o Melding ’RSZ’ als het over een actie van een RSZ-medewerker gaat
• Registratie-uur: tijdstip waarop de registratie werd gedaan in CIaO
• Werkplaats: als dit manueel werd ingevoerd of Werkplaats : als het adres werd
berekend op basis van gps-coördinaten
• Naam van de klant: naam van de opdrachtgever in de aangifte van werken. Als de naam van
de klant niet kan worden opgehaald (ingeval de aangifte van werken niet bestaat voor deze
entiteit), verschijnt de melding ‘niet gekend’.
• Opmerkingen: alle aandachtspunten van de registratie
• Geannuleerd door: wanneer een registratie werd geannuleerd, kan men zien wie dit gedaan
heeft
```

### rsz-checkinatwork-employer-management-guide p-2b458b21a664c2ec736d8024 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Volgende acties zijn mogelijk in de tabel:
• Het icoon : laat de gebruiker toe om een export van de registraties te maken,
• Sorteren: via het betreffende icoon.
• Filteren: om de getoonde gegevens te verfijnen. De filter wordt op alle resultaten
uitgevoerd.
10
• Detail weergeven (1) / verbergen (2): om het detail van een lijn met prestaties weer te
geven/te verbergen.
Onderaan de tabel ziet de gebruiker het aantal resultaten dat overeenkomt met de zoekcriteria (1).
Door op de paginanummers of pijlen (2) te klikken, gaat men van de ene pagina naar de andere.
Weergave van de historiek van een registratie
In het menu ’Prestaties’, in ’Overzicht van de prestaties’, kan de gebruiker de lijn ( ) van de
geselecteerde registratie openen om de details ervan te raadplegen. Wanneer de geselecteerde lijn
is geopend, wordt een ’kaart’ met de details weergegeven voor elke geregistreerde prestatie (IN en
OUT).
11
Onderaan de kaart heeft men de mogelijkheid om de historiek ( ’Informatie over de oorspronkelijke
registratie’) van de registratie te raadplegen.
Zodra de historiek is open is geplooid, verschijnt de oorspronkelijke kaart van de registratie op een
grijze achtergrond. Als deze registratie zelf een kopie is van een oorspronkelijke registratie, verschijnt
```

### rsz-checkinatwork-employer-management-guide p-61d8dc52a7a42d62326094d6 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Check In and Out at Work
(CIaO Management)
Gebruikershandleiding voor werkgevers
1
Inhoudsopgave
Onlinedienst Check In and Out at Work .................................................................................................. 3
Authenticatie ........................................................................................................................................3
Prestaties ............................................................................................................................................. 4
Consultatie .......................................................................................................................................... 6
Tabel met de prestaties ................................................................................................................... 7
Weergave van de historiek van een registratie............................................................................. 11
Opzoeking ...................................................................................................................................... 13
Export ............................................................................................................................................ 14
Onderaanneming............................................................................................................................... 15
Visualisatie van de keten van onderaanneming ........................................................................... 17
Onderaannemer zonder KBO/BTW-nr .......................................................................................... 18
Onderaannemer die meerdere keren voorkomt in de keten van onderaanneming .................... 18
Registratiefout (Overflow)............................................................................................................. 19
Export van de keten van onderaanneming ................................................................................... 19
2
```

### rsz-checkinatwork-employer-management-guide p-7a6651e43bf44eb723ac8a33 (cited by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Onlinedienst Check In and Out at Work
CIaO (Check In and Out at Work) is de onlinedienst voor de aanwezigheidsregistratie voor de
schoonmaaksector.
Via die onlinedienst kunnen werknemers, zelfstandigen, uitzendkrachten en stagiaires zelf hun
aanwezigheid op de werkplek in realtime registreren.
De applicatie CIaO Management laat zowel werkgevers als de RSZ toe om de registraties van
werknemers te raadplegen en te beheren.
Authenticatie
Wanneer een werkgever naar de onlinedienst CIaO Management gaat, wordt hij naar de
authenticatiepagina geleid.
Om zich te authenticeren, klikt hij op ‘Onderneming’ en vervolgens volgt hij de stappen om zich aan
te melden.
3
Eenmaal geauthenticeerd, wordt hij doorgestuurd naar het scherm waar de registraties kunnen
worden geraadpleegd.
Prestaties
Wanneer een gebruiker zich aanmeldt, wordt hij standaard naar het menu ’Prestaties’ geleid. De
werkgever ziet de registraties van de huidige dag die gelinkt zijn aan zijn onderneming of zijn
onderaannemers.
4
```

### rsz-checkinatwork-employer-management-guide p-22a7fc9a1fe8fc55b1ac4e79 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Rechtsboven bevindt zich de volgende informatie:
• Versie: versienummer en -datum van de applicatie
• Hulp nodig? URL naar de officiële site van de RSZ
• Notificaties: als werkgever kan u uw lijst met notificaties raadplegen door op de knop te
klikken. De meldingen bevatten informatie over wijzigingen die de RSZ heeft aangebracht in
een of meer van uw registraties. De wijzigingen kunnen betrekking hebben op het
ondernemingsnummer, het aangifte van werken-nummer of beide. Via de knop
kan u de gewijzigde registratie bekijken. U kan het bericht ook als gelezen markeren
of deze actie uitvoeren voor al uw meldingen .
Als het KBO-nummer aangepast wordt dan is de registratie enkel zichtbaar in de lijst met
prestaties van de nieuwe onderneming en niet meer in die van de onderneming waarvoor de
registratie oorspronkelijk gedaan werd.
• Taal: de door de gebruiker gekozen taal (de gebruiker heeft de mogelijkheid om de taal te
wijzigen: FR - NL - DE - EN).
N.B.: Als de taal wordt gewijzigd nadat een zoekopdracht werd uitgevoerd, blijven de
zoekfilters behouden.
• Icoon met de initialen van de onderneming: wanneer men op het icoon klikt, ziet men
‘Onderneming’ (profiel waarmee men aangemeld is) en de naam van de onderneming
waarvoor men zich heeft aangemeld. De gebruiker heeft ook de mogelijkheid om zich af te
melden.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (context by lk-8dc12d7b-8b69-4c87-abbb-215226c7fedc)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### rsz-royal-decree-1969 p-6af628efe49e0bbd53dfb359 (context by lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f)

```text
Art. 18.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
HOOFDSTUK II. - Berekening van de bijdragen.
Afdeling I. - Algemene regeling.
```

### rsz-royal-decree-1969 p-52573a8ddf3aefc1ef19bf42 (cited by lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f; excerpt; retrieve the complete passage with source.passages)

```text
[... 3346 characters before]
, worden niet als loon aangemerkt :
1° [de sluitingsvergoeding ten belope van een bedrag toegekend aan de werknemer per jaar anciënniteit in de onderneming en het totaal bedrag vermeld in artikel 23 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen, die wordt uitgekeerd aan werknemers in geval van sluiting van de onderneming die hen tewerkstelt onder de voorwaarden bedoeld in artikel 3, van voormelde wet van 26 juni 2002 en de sluitingsvergoeding die aan werknemers wordt toegekend in geval van de stopzetting van de activiteiten van de natuurlijke persoon of van de vereniging die hen tewerkstelt, voor zover de natuurlijke persoon of de onderneming aan de voorwaarden voldoet bedoeld in artikel 3 van voornoemde wet van 26 juni 2002, ten belope van dezelfde bedragen als bedoeld in artikel 23 van bovenvermelde wet van 26 juni 2002;] <KB 2007-07-13/34, art. 1, 138; Inwerkingtreding : 01-07-2007>
2° [5 de aan de werknemers verschuldigde vergoedingen, wanneer de werkgever zijn wettelijke, contractuele of statutaire verplichtingen niet nakomt, met uitzondering nochtans van de vergoedingen, verschuldigd naar aanleiding van :
a) de onregelmatige beëindiging van de arbeidsovereenkomst door de werkgever;
b) de eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden;
c) de eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden;
d) de beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord;]5
3° [6 ...]6
4° de bedragen die gelden als terugbetaling van de kosten die de werknemer heeft verricht om zich van zijn woonplaats naar zijn werkplaats te begeven, alsook de kosten die ten laste van zijn werkgever vallen [22 , inclusief de kosten ten laste van de werkgever, zoals bedoeld in de artikelen 32/1, § § 5 en 6, en 32/2, § § 5 en 6, van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992), ingevoegd bij de programmawet van 27 december 2021, zoals die gelden op 1 januari 2022]22;
[Wordt gelijkgesteld met een terugbetaling van de kosten, in de zin van het eerste lid, de mobiliteitsvergoeding die wordt betaald aan de werknemers bij toepassing van een forfaitaire regeling van terugbetaling van verplaatsingskosten, in gebruik in bedrijfstakken waar de werkplaats niet vast bepaald is, in zoverre volgende voorwaarden vervuld zijn :
a) de forfaitaire regeling van terugbetaling moet zijn ingesteld voor 1 januari 1980 zijn toegepast zonder onderbreking;
(NOTA : het arrest nr. 103.050, uitgesproken door de Raad van State op 31 januari 2002 (VIIde Kamer) vernietigt het a) van het onderhavig besluit, zie B.S. 11-04-2002, p. 14916)
b) de forfaitaire regeling van terugbetaling en die vergoedingen die zij vaststelt moeten worden omschreven bij collectieve arbeidsovereenkomsten, gesloten in de schoot van een paritair orgaan en algemeen verbindend verklaard bij koninklijk besluit. [23 Indien de werkgever niet valt onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeids-overeenkomsten, dan moet de toekenning geregeld worden, naargelang het geval, door een protocolakkoord afgesloten op het niveau van het bevoegde Onderhandelingscomité of door de regeling vastgesteld door het paritair comité bedoeld hetzij in arti-kel 30 hetzij in artikel 31 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven]23;
c) het bedrag van de vergoeding mag de som van [30 0,1929 euro]30 per kilometer afstand tussen de woonplaats en de werkplaats, te berekenen op de afstand heen en terug, niet overschrijden;] <KB 1995-07-19/32, art. 1, 063; Inwerkingtreding : 01-07-1992> <KB 2000-07-20/68, art. 1, 095; Inwerkingtreding : 01-01-2002> <KB 2006-09-27/34, art. 1, 132; Inwerkingtreding : 01-01-2004>
```

### rsz-checkinatwork-who-registers p-1cdf2b07963c5b506ef38db4 (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Werkgevers
Als werkgever of aannemer moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van uw onderaannemers geregistreerd zijn. U kunt:
de registratie zelf doen, of
duidelijk afspreken met de werknemer of onderaannemer dat die zichzelf registreert.
Als u de werknemer of onderaannemer vraagt om de registratie zelf te doen, moet u een registratiemiddel ter beschikking stellen. Dat registratiemiddel kan ook de onlinedienst zijn.
```

### rsz-checkinatwork-who-registers p-5ae4797c472da929137286c8 (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Werknemers
Werknemers moeten zich ervan verzekeren dat hun aanwezigheid op de werkplaats geregistreerd is. Zij kunnen:
zichzelf registreren, als dat zo afgesproken is met de werkgever, of
de registratie door hun werkgever consulteren en nakijken.
```

### rsz-checkinatwork-who-registers p-38872d2e908bcb3b8ed23e19 (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Zelfstandigen
Zelfstandigen die als onderaannemer bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden) of activiteiten in de vleessector uitvoeren, moeten worden geregistreerd. De regels die gelden voor werknemers gelden ook voor hen. Zij spreken met hun medecontractanten af wie de registratie doet. Zij kunnen:
zichzelf registreren, als dat zo afgesproken is met de opdrachtgever, of
de registratie door hun opdrachtgever nakijken in de onlinedienst Checkinatwork.
```

### rsz-ciao-who p-bfa84f645166527572e18812 (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Fouten in de registratie melden
Werknemers die een fout zien in hun registratie, moeten die binnen de 30 dagen na de registratiedatum aan hun werkgever melden.
Zelfstandigen nemen contact op met de RSZ voor eventuele wijzigingen in hun registraties.
```

### rsz-ciao-who p-c9c319f46a54253e2f99066f (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Buitenlandse ondernemingen, zelfstandigen en werknemers
Informatie voor buitenlandse ondernemingen, zelfstandigen en werknemers is te vinden onder Check in and out at work op Working in Belgium Nieuw venster.
```

### chamber-doc-56-1378-001-programme-act-bill p-57fe24a02968b59a674e9171 (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Art. 117 Art. 117
De aanwezigheidsregistratie op de werf dient in real L’enregistrement des présences sur le chantier doit se
time ter plaatse te gebeuren. De registratie kan niet lan- faire en temps réel sur place. L’inscription ne peut plus
ger vanop een andere plaats gebeuren. Artikel 31quater, se faire à partir d’un autre lieu. L’article 31quater, § 2,
```

### chamber-doc-56-1378-001-programme-act-bill p-b44acee27e44d941da2e6c1a (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
§ 2, eerste en tweede lid, van de Welzijnswet wordt in alinéas, 1er et 2, de la loi sur le bien-être des travailleurs
die zin aangepast. De registratie kan niet langer vooraf est adapté en ce sens. L’enregistrement ne peut plus
door de werkgever worden gedaan in de plaats van de être effectué à l’avance par l’employeur à la place du
werknemer. De werknemer zelf is verantwoordelijk voor travailleur. Le travailleur est lui-même responsable de
het registreren van zijn aanwezigheid op de arbeidsplaats, l’enregistrement de sa présence sur le lieu de travail, au
op het moment van de activiteit. De registratie moet moment de l’activité. L’enregistrement doit être effectué
worden uitgevoerd door de werknemer zelf. par le travailleur lui-même.
De aanduiding van de actoren verantwoordelijk voor La désignation des acteurs responsables de la livrai-
de levering, de plaatsing en de goede werking van het son, de l’installation et du bon fonctionnement de l’appa-
registratieapparaat op de bouwplaats blijft onveranderd. reil d’enregistrement sur le chantier reste inchangée.
De bestaande bewoordingen van de wet zijn techno- Les termes actuels de la loi sont neutres sur le plan
logieneutraal en geschikt voor toekomstige technolo- technologique et appropriés aux technologies futures.
gieën. Zo kan de registratie bv. klassiek gebeuren via Ainsi, l’enregistrement peut par exemple se faire de
een badgesysteem waarvoor de aannemer-werkgever manière classique via un système de badges, pour
dan ook een badge ter beschikking moet stellen aan lequel l’entrepreneur-employeur doit alors mettre un
zijn werknemer of de zelfstandige die in zijn opdracht badge à la disposition de son employé ou du travailleur
de arbeidsplaats betreedt maar de registratie kan even indépendant qui accède au lieu de travail pour son
goed gebeuren door een QR-code. compte, mais l’enregistrement peut tout aussi bien se
faire via un code QR.
Ook de sancties voor de werkgever, zijn aangestelde of Les sanctions pour l’employeur, son préposé ou son
```

### chamber-doc-56-1378-001-programme-act-bill p-5a2801dc268be09cbf4422a3 (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
lasthebber, blijven ongewijzigd. Het niet-naleven van de mandataire restent aussi inchangées. Le non-respect
verplichtingen uit hoofde van de Welzijnswet kan worden des obligations en vertu de la loi sur le bien-être des
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/001 93
bestraft met een sanctie van niveau 3 of 4 (art. 132 van travailleurs sont passibles d’une sanction de niveau 3
Sociaal Strafwetboek). ou 4 (art. 132 du Code pénal social).
```

### chamber-doc-56-1378-001-programme-act-bill p-0eec6baacefd0a3f7f8bf0aa (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Art. 118 Art. 118
Dit artikel verduidelijkt het principe dat de gegevens Cet article clarifie le principe selon lequel les données
van de aanwezigheidsregistratie onmiddellijk moeten de présence doivent être immédiatement transmises à
worden doorgestuurd naar de gegevensbank. De (on- la base de données. Le (sous) entrepreneur prend les
der)aannemer dient de nodige maatregelen te nemen mesures nécessaires à ce que chaque personne puisse
opdat elke persoon die in zijn opdracht de arbeidsplaats s’enregistrer avant de pénétrer ou de quitter, pour son
betreedt en verlaat zich kan registreren. compte, sur le chantier temporaire ou mobile.
```

### chamber-doc-56-1378-001-programme-act-bill p-cc1ac5656cb7c8a297212a25 (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Art. 119 Art. 119
Overeenkomstig artikel 31sexies Welzijnswet moet elke Conformément à l’article 31sexies de la loi sur le
natuurlijke persoon die zich aanbiedt op een tijdelijke of bien-être des travailleurs, toute personne physique qui
mobiele bouwplaats onmiddellijk zijn aanwezigheid op se présente sur un chantier temporaire ou mobile doit
de bouwplaats registreren. Deze bepaling wordt aange- immédiatement enregistrer sa présence sur le chantier.
past vanwege de uitbreiding tot de verplichte registratie Cette disposition est modifiée en raison de l’extension
bij het verlaten van de bouwplaats (check-OUT) en het de l’enregistrement obligatoire au départ du chantier
afschaffen van de anticipatieve registratiemogelijkheid. (check-OUT) et de la suppression de la possibilité
Voortaan moeten betrokkenen hun aanwezigheid op de d’enregistrement anticipé. Désormais, les personnes
bouwplaats bij elke aankomst en bij elk vertrek in real concernées doivent enregistrer leur présence sur le
time registreren. Om die manier kan op elk ogenblik de chantier en temps réel à chaque arrivée et à chaque
reële aanwezigheid van de betrokken personen geverifi- départ. De cette manière, la présence réelle des per-
eerd worden. Hiertoe wordt in paragraaf 1 gepreciseerd sonnes concernées peut être vérifiée à tout moment. À
dat de registratie bij elke aankomst en vertrek dient te cette fin, le paragraphe 1er précise que l’enregistrement
gebeuren. Verder wordt de mogelijkheid tot registratie doit se faire à chaque arrivée et à chaque départ. En
vanop een andere plaats dan de werf, voorzien bij outre, la possibilité d’enregistrement à un autre endroit
paragraaf 3, opgeheven. De werkgever moet ervoor que le chantier, prévu au paragraphe 3, est supprimée.
zorgen dat zijn werknemer zich kan registreren. De L’employeur doit veiller à ce que son travailleur puisse
werknemer zelf is verantwoordelijk voor de registratie s’enregistrer. Le travailleur est lui-même responsable
van zijn aanwezigheid op de arbeidsplaats met behulp de l’enregistrement de sa présence sur le lieu de travail
```

### chamber-doc-56-1378-001-programme-act-bill p-976cc57040869f2d6e6edf55 (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
van de door de werkgever verstrekte middelen zoals een à l’aide des moyens fournis par l’employeur, tels qu’un
QR-code of een andere methode. Als de werkgever aan code QR ou une autre méthode. Si l’employeur a rempli
zijn verplichtingen heeft voldaan, is hij niet verantwoor- ses obligations, il n’est pas responsable des oublis, des
delijk voor vergetelheden, fouten, of weigering van de erreurs ou du refus de l’employé de s’enregistrer. Il n’est
werknemer om zich te registreren. Het is niet voorzien pas prévu que l’employeur doive fournir un smartphone
dat de werkgever zijn werknemers een smartphone moet à ses travailleurs afin de garantir les enregistrements
verstrekken om te zorgen voor de nodige registraties. nécessaires.
```

### rsz-checkinatwork-procedures-v5 p-b76043a35b1691c05c290d6d (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
beschikbaar. geen aanwezigheidsregistratie meer uit te
voeren voor de duur van de niet-
beschikbaarheid. Die moet wel verifieerbaar
zijn.
De medewerker is de smartphone vergeten of In dat geval kan er geen
de batterij is leeg. aanwezigheidsregistratie gebeuren. De
betrokken persoon riskeert een sanctie bij een
mogelijke controle.
1
CIaO – Procedure v5.0
Gedetailleerde procedure
1. Als medewerkers zich registreren via een systeem dat afkomstig is van een
softwareleverancier (Track & Trace, badgelezer, ERP-planningstool ...), neem dan eerst
contact op met uw leverancier. Ga na of het probleem niet veroorzaakt wordt door de
software en of de leverancier het kan oplossen. Als het probleem veroorzaakt wordt door de
software en uw leverancier kan het niet verhelpen, gaat u over naar stap 2.
2. Probeer om uw medewerkers de registratie via een ander kanaal in orde te laten brengen
(onlinedienst via desktop of mobiel). Bent u een onderaannemer? Bespreek dan op
voorhand, wanneer u met uw medecontractant afspraken maakt over het registratiemiddel,
dat het kanaal kan wijzigen wanneer het afgesproken middel niet bruikbaar blijkt te zijn.
```

### rsz-checkinatwork-procedures-v5 p-247a43fafc1c1c262ba9acf9 (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
3. Lukt de registratie via geen enkel kanaal? Als het probleem niet veroorzaakt wordt door u of
door middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur
(bijvoorbeeld: elektriciteitspanne, internet buiten dienst ...), dan zijn de medewerkers
vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren. De reden
die u inroept om geen aanwezigheden te laten registreren kan eventueel geverifieerd
worden door de bevoegde diensten. Eens het technisch defect verholpen is, moeten de
medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)
registreren.
2. De werknemer is vergeten de aanwezigheidsregistratie uit te voeren
In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet
worden.
3. De werknemer heeft zich vergist bij het uitvoeren van de registratie en/of u ziet
opmerkingen in de onlinedienst
Onderstaande tabel geeft alle opmerkingen weer die de onlinedienst Check In and Out at
Work kan genereren. U kunt die in de onlinedienst consulteren.
Raadpleeg de tabel om te weten welke actie u bij welke opmerking moet ondernemen. Slechts
in enkele gevallen kan u aan de RSZ een aanpassing van registraties aanvragen, door het
invullen van het webformulier waar in de tabel naar wordt verwezen.
2
CIaO – Procedure v5.0
```

### rsz-checkinatwork-procedures-v5 p-7844157eba2b4cd8fa7607ba (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Tabel met opmerkingen, oorzaken en acties
Opmerking in de onlinedienst Oorzaak van de opmerking Te ondernemen actie
Controleer of het om een
werknemer van uw
De Dimona-aangifte werd niet onderneming gaat. Is dat het
correct ingevuld. Er werd geen geval, doe dan de Dimona-
1. Er bestaat geen relatie tussen
aangifte ingediend, of de aangifte of pas ze aan. Is dat
de werknemer en de
werknemer registreerde zich niet het geval, dan registreerde
onderneming
voor de verkeerde de werknemer zich voor de
onderneming. verkeerde onderneming. Meld
deze situatie binnen de 30
dagen via het webformulier.
Controleer of het om een
werknemer van uw
De Dimona-aangifte werd niet onderneming gaat. Is dat het
correct ingevuld. Er werd geen geval, doe dan de Dimona-
2. De relatie tussen de
```

### rsz-checkinatwork-procedures-v5 p-9261597446c6e84e22dc01ae (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Check In and Out at Work: Procedures bij technisch defect, nalatigheid
en vergissing
Onderstaande procedures geven weer wat ondernemingen moeten doen bij de volgende situaties:
1. De werknemer is in de onmogelijkheid om aanwezigheidsregistraties uit te voeren wegens
een technisch defect.
2. De werknemer is vergeten om de aanwezigheidsregistratie uit te voeren.
3. De werknemer heeft zich vergist bij het uitvoeren van de registratie en/of de werkgever ziet
opmerkingen in de onlinedienst.
1. De werknemer is niet in de mogelijkheid om aanwezigheidsregistraties uit te
voeren wegens een technisch defect
Oorzaak van het technische probleem Oplossing
Softwareleverancier (Track & Trace, Contacteer eerst de leverancier of de
badgelezer, ERP-planningstool …) of het IT- onderneming/werkgever om samen met hen
systeem van de onderneming/werkgever een oplossing te zoeken.
Externe derde partij (leverancier van U hoeft niets te doen en de medewerker hoeft
internetverbinding, telefoonoperator, geen aanwezigheidsregistratie meer uit te
energieleverancier ...) voeren voor de duur van de niet-
beschikbaarheid. Die moet wel verifieerbaar
zijn.
De dienst Check In and Out at Work is niet U hoeft niets te doen en de medewerker hoeft
```

### rsz-checkinatwork-faq-2025-10-15 p-cd559f01fa9d5c7e196f115a (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Gebruik de specifieke QR code “Check In and Out at Work” om aanwezigheden bij
schoonmaakwerken te registreren in “Check In and Out at Work”. Deze QR-code wordt standaard
gegenereerd op alle aangiften. U hoeft niet langer alle werkplaatsen aan te geven.
Consultatie en correcties van prestaties
33 Welke gegevens kan mijn organisatie raadplegen en corrigeren?
Uw organisatie kan de gegevens van uw eigen werknemers en werknemers in de keten van
onderaannemers raadplegen. Wijzigingen kunnen echter alleen worden doorgevoerd door de RSZ.
34 Hoe kan ik een registratie annuleren?
Je kan een registratie niet annuleren. Enkel als de schoonmaker een foutief ondernemingsnummer
of aangiftenummer heeft gebruikt kan er een correctie worden aangevraagd. In de andere gevallen
blijven foutieve registraties geregistreerd.
35 Hoe worden opmerkingen bij een registratie opgelost?
Er kunnen verschillende opmerkingen worden gegenereerd. Een overzicht van de opmerkingen vindt
u in de noodprocedures op de portaalsite.
Niet elke fout moet aan de RSZ worden gemeld. Alleen kritieke fouten, zoals een foutief
ondernemingsnummer of aangiftenummer, kunnen worden doorgegeven via de
6
managementwebapp door op het enveloppe-icoon te klikken.
36 Er werd een foutief ondernemings- of aangiftenummer gebruikt. Hoe vraag ik een wijziging aan en
binnen welke termijn?
```

### rsz-checkinatwork-faq-2025-10-15 p-9e9fda5b5d508c7a3bbcfb43 (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Als de werknemer zich registreerde op (a) een foutief ondernemingsnummer of (b) een foutief
nummer van een aangifte van werken, dan kan de werkgever een wijziging aanvragen van de
registratiegegevens. Een aanvraag tot wijzigingen moet binnen de 30 dagen na de registratie in
kwestie gemeld worden door de RSZ te contacteren via de CIaO management webservice, door op
het enveloppe-icoon te klikken en het webformulier in te vullen.
37 Een werknemer is een IN of OUT registratie vergeten. Wat moet hij doen?
Als een werker vergeten is om een IN te registreren bij de start van de activiteiten, moet hij dat doen
zodra hij zich dat realiseert, als de activiteiten nog bezig zijn. Als de activiteiten echter al zijn voltooid,
moet hij de IN niet meer registreren.
Een werknemer die vergeet om zich uit te checken (OUT) bij het beëindigen van de activiteiten of
rustpauze moet dit later niet meer doen. Er zal dan een opmerking verschijnen in de CIaO
management app.
38 Wie moet een correctie aanvragen als een werknemer zich verkeerd heeft geregistreerd?
De onderneming waarvoor de registratie is gedaan, kan de registratie inzien en de correctie
aanvragen. Als beide ondernemingen toegang hebben tot de registratie, bijvoorbeeld in het geval van
een onderaannemer, kan onderling worden afgesproken wie de aanvraag tot correctie doet.
39 Hoe exporteer ik registraties?
U kunt de registraties exporteren via de online service of uw eigen registratiesysteem. De export is
beperkt tot een periode van maximaal 100 kalenderdagen.
40 Worden ondernemings- of rijksregisternummers gecontroleerd bij registratie?
```

### rsz-checkinatwork-faq-2025-10-15 p-9428cb19d07149c099fce6e5 (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329)

```text
Er is geen toegangsbeperking op ondernemings- of rijksregisternummers bij registratie. Elke
registratie wordt geaccepteerd, maar achteraf worden controles uitgevoerd en eventuele
onregelmatigheden worden gesignaleerd door het systeem.
Verantwoordelijkheden
41 Wat zijn de verplichtingen van de aannemer?
Onderhouds- of schoonmaakactiviteiten die op een aangifte van werken zijn gemeld moeten
geregistreerd worden via CIaO. De aannemer die werken uitvoert, ongeacht of het om onderhoud,
schoonmaak- of andere activiteiten gaat die vallen onder de art.30bis wetgeving over werken in
onroerende staat, is verantwoordelijk voor de organisatie en de opvolging van het registratiesysteem.
• ORGANISATIE:
➔ De aannemer is verplicht om het registratiesysteem ter beschikking te stellen van
zijn schoonmakende onderaannemers. Hij kan afspraken maken met de
onderaannemer over de organisatie van een gelijkwaardig registratiesysteem.
➔ De aannemer is (mede)verantwoordelijk voor de levering, de plaatsing en de goede
werking van het registratieapparaat op de werkplaats. Hij maakt hiervoor goede
(lees schriftelijke) afspraken met zijn onderaannemers en zijn eigen
schoonmakende werknemers.
➔ De aannemer die beroep doet op een zelfstandige voor onderhouds- of
schoonmaakactiviteiten gaat na of de zelfstandige in het bezit is van een
registratiemiddel dat compatibel is met het registratieapparaat op de werkplaats.
```

### rsz-checkinatwork-faq-2025-10-15 p-704ad14f90013fc9041292c9 (cited by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Veelgestelde vragen over Check In and Out at Work (CIaO)
*Laatst bijgewerkt op 15/10/2025
Wat, wanneer en wie?
1 Wat is CIaO en wie is erbij betrokken?
CIaO (Check In and Out at Work) is een systeem voor het registreren van de begin- en eindtijden van
prestaties en rustpauzes van mensen die onderhouds- of schoonmaakactiviteiten uitvoeren. Het doel
is om meer transparantie te bieden over de aanwezigheid op de werkplek. Dit geldt specifiek voor
werknemers die onroerende goederen schoonmaken in opdracht van een derde partij, vanaf 1
september 2024. Het is verplicht voor elke werknemer die bepaalde schoonmaakactiviteiten uitvoert
in België.
2 Wat is de wettelijke basis en wanneer gaat het in?
De wettelijke basis voor de CIaO aanwezigheidsregistratie is vastgelegd in de Programmawet van
26/12/2022, titel 4, hoofdstuk 1, artikel 22 tot 48, en hoofdstuk 2, artikel 49 (§9 artikel 30 bis van de
wet van 27/06/69). Alleen schoonmaakactiviteiten in opdracht van derden vallen onder deze
verplichting.
Vanaf 1 september 2024 is de registratie van het begin, het einde van de prestaties en de rustpauzes
verplicht voor specifieke schoonmaakactiviteiten. Tot en met 30 april 2025 is er echter een
gedoogperiode in voege. De maatregel treedt op 1 mei 2025 definitief in werking.
3 Zijn er drempelwaarden van toepassing voor de CIAO registratie?
Ja, de waarde van het hoofdcontract waarbinnen je werkt bepaalt of CIaO van toepassing is. In
```

### rsz-checkinatwork-faq-2025-10-15 p-4df8753d33f184739255ac32 (context by lk-af846e3c-81c1-4ff1-96ce-6b2820d44329, lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
afwezigheid van een koninklijk besluit tot uitvoering van art. 49 van de programmawet van
26/12/2022, blijven de voorwaarden voor de aangifte van schoonmaakwerken dezelfde als die voor
alle andere werken die vallen onder art. 30bis van de wet van 27 juni 1969. Met andere woorden,
werken in onroerende staat met een waarde van meer dan 30.000 euro zonder onderaannemer,
meer dan 5.000 euro met 1 onderaannemer en minder dan 5.000 euro met 2 of meer
onderaannemers moeten worden aangegeven. De waarde van de werken in onroerende staat
(schoonmaak en geen schoonmaak) van het hoofdcontract bepaalt of CIaO van toepassing is op de
onderhouds- of schoonmaakactiviteiten die onder hetzelfde contract vallen.
Kortom, als er een Aangifte van Werken nodig is of als de schoonmaakactiviteiten aan een bestaande
Aangifte van Werken worden toegevoegd, dan is de CIAO aanwezigheidsregistratie van toepassing
op de onderhouds- en schoonmaakactiviteiten die onder hetzelfde contract vallen.
4 Kan ik CIaO gebruiken als de drempelwaarden voor werken in onroerende staat niet worden
overschreden?
Ja, dat kan. Als de schoonmaakonderneming de aanwezigheid van zijn werknemers op al zijn
contracten wil registreren (ongeacht de drempelwaarden of het aantal onderaannemers), is het
technisch mogelijk om een Aangifte van Werken in te dienen die deze aanwezigheidsregistratie
mogelijk maakt. Een Aangifte van Werken is nodig om de aanwezigheidsregistraties te kunnen
registreren.
5 Wat gebeurt er bij een overname van een contract?
Als een contract met een opdrachtgever wordt overgenomen door een andere aannemer, moet er
```

### royal-decree-1974-04-18 p-0c05b3c83652a755e4414404 (context by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 7. Wanneer de werknemer tegen een forfaitair vastgesteld loon wordt aangeworven, betaalt de werkgever hem het overeengekomen loon op de gewone betaaldag.
```

### royal-decree-1974-04-18 p-4b3a1692cbb2a2497a896fb9 (cited by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 8. De bedienden die geheel of gedeeltelijk met commissieloon worden betaald, hebben voor de feestdag recht op hun eventueel gewoon vast loon en op het dagelijks gemiddelde van het veranderlijk loon dat zij hebben verdiend bij de werkgever die het loon voor de feestdag moet betalen.
Dit gemiddelde wordt als volgt berekend :
1� wanneer de bediende gedurende het gehele of gedeeltelijke kalenderjaar v��r dat waarin de feestdag valt, in dienst van die werkgever is geweest, wordt het gemiddelde maandelijks bedrag van het veranderlijk loon dat gedurende dat jaar is verdiend, gedeeld door 25;
2� wanneer de bediende in de loop van het jaar waarin de feestdag valt, in dienst is getreden wordt het gemiddelde maandelijks bedrag van het veranderlijk loon dat gedurende de maanden die aan de feestdag voorafgaan, is verdiend, gedeeld door 25.
Voor de bepaling van het gemiddelde maandelijks bedrag bedoeld onder 1� en 2� wordt met de onvolledige arbeidsmaanden of de maanden gedurende dewelke het loon van de werknemer lager is dan het loon dat hij normaal verdient, geen rekening gehouden.
Wanneer het een vijfdaagse arbeidsregeling betreft, wordt het dagelijks gemiddelde loon bedoeld onder 1� en 2� vermeerderd met 20 pct.;
3� wanneer de bediende in de loop van de maand waarin de feestdag valt, in dienst is getreden, wordt het bedrag van het veranderlijk loon dat gedurende die maand is verdiend, gedeeld door het aantal gepresteerde arbeidsdagen.
Voor de toepassing van dit artikel worden de gratificaties en de periodieke voordelen, inzonderheid de eindejaarspremie, niet als veranderlijk loon beschouwd.
HOOFDSTUK III. _ Betaling van het loon.
```

### royal-decree-1974-04-18 p-c1350d64abdc0d32c40f32d5 (context by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 9. De betaling van het loon voor een feestdag, een vervangingsdag of een inhaalrustdag valt ten laste van de werkgever die de werknemer op dat ogenblik in dienst heeft.
Wanneer de werknemer gelijktijdig bij verscheidene werkgevers in dienst is, betaalt ieder van dezen een aandeel in het loon, in evenredigheid met de arbeid die in zijn dienst is verricht.
```

### royal-decree-1974-04-18 p-cc4c193a9bbd16927ad85d89 (context by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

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
Dossiernummer : 1974041802
Naar boven
Naar boven
```

### royal-decree-1974-04-18 p-d8d77d7092eecf5d04fad503 (cited by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Titel
1974041801
18 APRIL 1974. - Koninklijk besluit tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen. (NOTA : Raadpleging van vroegere versies vanaf 01-03-1982 en tekstbijwerking tot 14-02-2008)
Publicatie: 24 april 1974
Nummer: 1974041801
bladzijde: 5840
Dossiernummer: 1974-04-18/02
Inwerkingtreding : 24 april 1974
4 gearchiveerde versies
5 uitvoeringbesluiten
```

### royal-decree-1974-04-18 p-2bb3f827087fe27af07f8232 (context by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Inhoudstafel
HOOFDSTUK I. _ Bepaling van de feestdagen.
```

### royal-decree-1974-04-18 p-e799380183306ec5f30bb9b1 (cited by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 10. De werknemer heeft geen recht op het loon voor een feestdag, wanneer hij zonder rechtvaardiging afwezig is geweest op de gewone arbeidsdag welke aan die feestdag voorafgaat of erop volgt.
```

### royal-decree-1974-04-18 p-db7e52db2677454f22c87610 (cited by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 11. Als gerechtvaardigd wordt beschouwd, het afwezig zijn dat ontstaat door :
1� de oorzaken die de schorsing medebrengen van de uitvoering der overeenkomst in de gevallen waarin wordt voorzien bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
2� de vervulling van vakbondsverplichtingen op grond van een behoorlijk gerechtvaardigde opdracht;
3� van een staking in de onderneming :
a) voor de werknemers die eraan hebben deelgenomen op voorwaarde dat deze staking de instemming of de steun heeft bekomen van ��n van de in de Nationale Arbeidsraad vertegenwoordigde interprofessionnele vakverenigingen;
b) voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend op grond van artikel 129 van het koninklijk besluit van 20 december 1963 betreffende de arbeidsvoorziening en de werkloosheid;
(4� een lock-out) <KB 9-1-1975>;
5� elk geval van overmacht;
6� elke reden die vooraf door de werkgever wordt aanvaard;
7� de deelneming aan stages of studiedagen die gewijd zijn aan de arbeidersopvoeding of de vakbondsopleiding en die georganiseerd worden door de representatieve werknemersorganisaties of door gespecialiseerde instellingen die daartoe erkend zijn door de Minister van Tewerkstelling en Arbeid of de Minister van Sociale Voorzorg. In dit geval is de afwezigheid alleen tot beloop van twaalf al of niet opeenvolgende dagen per jaar gerechtvaardigd tenzij een collectieve arbeidsovereenkomst in een langere duur voorziet;
8� verlof dat genomen wordt ingevolge de wet van 10 april 1973 waarbij aan de werknemers kredieturen worden toegekend met het oog op hun sociale promotie, en de uitvoeringsbesluiten daarvan.
Uiterlijk de dag v��r zijn afwezigheid, ingeval hij vooraf weet dat hij afwezig moet zijn, en zo vlug mogelijk en ten laatste op de dag van zijn terugkeer in de andere gevallen, dient de werknemer wil hij zijn afwezigheid niet als ongerechtvaardigd beschouwd zien, zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen.
```

### royal-decree-1974-04-18 p-3b339fa4ead9d3403e6bd58c (context by lk-d4e8a11a-f733-4494-a923-8320d15de70b)

```text
Art. 12. De werknemer behoudt het recht op het loon voor de feestdagen die vallen :
1� in de duur van de vakantie die wordt toegekend bij toepassing van de wettelijke of conventionele bepalingen met betrekking tot de jaarlijkse vakantie van de werknemers;
2� in de duur van de wederoproeping onder de wapens, behalve wanneer die gebeurt om tuchtredenen;
3� in de periode van dertig dagen die volgt op de aanvang van de schorsing der uitvoering van de arbeidsovereenkomst, zo die schorsing het gevolg is van :
a) een ziekte of een ongeval;
b) een arbeidsongeval of een beroepsziekte die een algehele arbeidsongeschiktheid medebrengt;
c) een periode van zwangerschaps- of bevallingsrust;
d) een werkstaking of een uitsluiting die beantwoordt aan de voorwaarden die daaromtrent in artikel 11 worden bepaald;
4� in de periode van veertien dagen die volgt op de aanvang van :
a) de overige schorsingen der uitvoering van de overeenkomst, die omschreven worden bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
b) de schorsing van de verrichting van de arbeid wegens de tijdelijke gevolgen van een geval van overmacht.
```

### nar-advice-2465-attendance-registration p-d037e9c12335499c2a8986ae (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
 De hoofdaannemer moet aan alle actoren in de keten duidelijk meedelen dat het
om een werf van meer dan 500.000 euro gaat; die informatie moet in de applicatie
van de RSZ worden vermeld;
Advies nr. 2.465 8
 De onderaannemers worden door hun opdrachtgevers contractueel op de hoogte
gebracht van de applicatie en, in voorkomend geval, van het check-in-check-out-
systeem;
 De werkgever moet zijn personeel vooraf op de hoogte stellen van de registratie-
plicht, hetzij via de arbeidsovereenkomst, hetzij via het arbeidsreglement;
 De werknemer moet zijn aanwezigheid correct registreren bij elke aankomst op en
elk vertrek van de bouwplaats.
2.2.5 Aandachtspunten met betrekking tot de onlinedienst
- Geolokalisatie
De Raad wijst op het belang van geolokalisatie, zowel om veiligheidsredenen als
voor een doeltreffende controle van de aanwezigheden.
Hij heeft ook kennis kunnen nemen van de praktische moeilijkheden die gepaard
gaan met geolokalisatie bij het gebruik van de onlinedienst voor aanwezigheids-
registratie, met name wanneer bouwplaatsen dicht in elkaars buurt liggen of wan-
neer de gegevens van het "track and trace"-systeem onjuist zijn.
Hij vraagt dat er concrete oplossingen worden gevonden voor de eventuele pro-
```

### nar-advice-2465-attendance-registration p-ff8c879ceb6c69353102cf94 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
blemen die voortvloeien uit de geolokalisatie van personen die op bouwplaatsen
aanwezig zijn.
- Gegevens van de applicatie
De Raad acht het noodzakelijk dat zowel de werknemers als de ondernemingen
kennis kunnen nemen van de gegevens in de applicatie.
- Administratieve vereenvoudiging
De Raad vraagt na te gaan welke documenten niet meer verplicht zouden zijn als
gevolg van die nieuwe verplichting.
Advies nr. 2.465 9
2.2.6 Digitale inclusie
De Raad zou willen dat er bijzondere aandacht wordt besteed aan personen die met
de digitale kloof worden geconfronteerd.
Hij stelt daarom voor om te voorzien in adequate begeleiding en om in overleg met
de betrokken sectoren oplossingen uit te werken, om ervoor te zorgen dat die perso-
nen kunnen voldoen aan de verplichting om hun aanwezigheid (IN-OUT) op bouw-
plaatsen te registreren. Om elke vorm van rechtsonzekerheid te voorkomen, moeten
de modaliteiten van die oplossingen nauwkeurig en officieel worden vastgelegd.
2.2.7 ConstruBadge
In het kader van zijn werkzaamheden heeft de Raad kennisgenomen van het feit dat
er, in overleg met de sociale partners van de bouwsector, een persoonlijk visueel
```

### nar-advice-2465-attendance-registration p-3e98360e5e84f441bf0d12c0 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
identificatiemiddel voor elke werknemer in de sector wordt ontwikkeld: de Constru-
Badge.
Hij vraagt dan ook dat er, in samenwerking met de RSZ, wettelijke en reglementaire
maatregelen zouden worden genomen om ervoor te zorgen dat het ConstruBadge-
systeem wordt opgenomen in de wet van 4 augustus 1996 betreffende het welzijn
van werknemers bij de uitvoering van hun werk.
***
Advies nr. 2.465 10
```

### hrpbw-advice-281-check-out-construction p-d84646e9001b33a9e79f8fb3 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
- herinnert eraan dat de werknemers moeten worden geïnformeerd betreffende het registratiesysteem zoals
bedoeld in artikel II.1-4, 9° van de codex over het welzijn op het werk;
- merkt op dat, ten gevolge van het afschaffen van de mogelijkheid voor werkgevers om op voorhand vanop
afstand de aanwezigheid van hun werknemers te registreren, het moeilijk is voor buitenlandse werkkrachten
om zich op de bouwplaats te registeren wanneer er geen registratieapparaat ter plaatse is. Het zou immers op
dit ogenblik technisch niet mogelijk zijn om de mobiele applicatie te gebruiken.
Hij wenst bijgevolg dat er specifieke aandacht wordt besteed aan personen voor wie de Checkin@Work- app
niet toegankelijk is en die, door het wegvallen van de mogelijkheid tot voorafgaande registratie, moeilijkheden
kunnen ondervinden om hun aanwezigheid (IN-OUT) op de bouwplaats in real time te registreren wanneer er
geen registratieapparaat ter plaatse beschikbaar is.
Hij stelt daarom voor om, in navolging van het door de NAR in zijn advies nr. 2465 geformuleerde punt 2.2.6
met betrekking tot de digitale inclusie, in overleg met de betrokken sectoren:
o oplossingen uit te werken om ervoor te zorgen dat die personen kunnen voldoen aan de verplichting om
hun aanwezigheid (IN-OUT) op bouwplaatsen te registreren;
o deze oplossingen op een precieze en formele wijze uit te werken en vast te leggen zodat elk risico op
juridische onduidelijkheid zoveel mogelijk uitgesloten wordt;
- wijst erop dat er ook voldoende aandacht moet worden geschonken aan de zeer kleine ondernemingen die
wellicht nog niet over alle elektronische mogelijkheden beschikken om aan de nieuwe registratie-eisen te
voldoen;
- uit zijn bekommernis over het feit dat niet elke betrokken werkgever op de hoogte zal zijn van de nieuwe
```

### hrpbw-advice-281-check-out-construction p-23fbd5817c4c90410a355e2d (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
regelgeving bij de inwerkingtreding ervan. De Hoge Raad verzoekt dan ook te voorzien in een voldoende ruime
overgangstermijn, zodat alle betrokken partijen tijdig kunnen worden geïnformeerd en de noodzakelijke
aanpassingen kunnen doorvoeren met het oog op de naleving van de nieuwe regelgeving door alle betrokken
personen;
- onderstreept dat de AVG moet worden gerespecteerd door alle betrokkenen.
III. BESLISSING
Overmaken van het advies aan de Minister van Consumentenbescherming, Sociale Fraude-bestrijding, Personen
met een handicap en Gelijke Kansen en de Minister van Werk.
```

### rsz-ciao-who p-14bea87936127c0c5b783a42 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Inhoud
Werkgevers
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Buitenlandse ondernemingen, zelfstandigen en werknemers
```

### rsz-checkinatwork-employer-management-guide p-71b71897324f9dd9321c5f6f (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
dan wordt de OUT geteld. Geannuleerde registraties worden niet mee gerekend, maar de overflow
wel (zie hoofdstuk overflow - registratiefout).
Voorbeeld: de werknemer heeft zich geregistreerd voor 2 verschillende ondernemingen (A en B) voor
eenzelfde aangifte van werken voor dezelfde datum.
Onderneming A
1. De werknemer doet een OUT
2. De werknemer doet een IN
3. De werknemer doet een OUT
Onderneming B
1. De werknemer doet een IN
2. De werknemer doet een OUT
Er worden 2 aanwezigheden geteld die gelinkt zijn aan deze registratie. Het aantal afzonderlijke
werknemers/ondernemingen voor deze aangifte/datum wordt geteld.
Visualisatie van de keten van onderaanneming
• De lijnen voor actieve contracten zijn standaard gesloten en kunnen één voor één
uitgevouwen worden.
• Het aangifte van werken-nummer en het contractnummer worden gescheiden door een’/’.
• Voor elk actief contract wordt de volgende informatie getoond:
o de registraties die werden gedaan voor de onderneming op het contract,
o de onderaannemers van de onderneming op het contract.
```

### rsz-checkinatwork-employer-management-guide p-0c9403ffa849c83ae2ef5e0b (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
• Per onderaannemer: naam van de onderaannemer - ondernemingsnummer - aantal
geregistreerde werknemers.
• Onder de naam van de ’Onderaannemer’ kan men de lijst met de registraties openvouwen
met volgende kolommen: ’Datum’, ’Werkplaats’, ’Werknemer’, ’IN’, ’OUT’ en
’Status/Geldigheid’. Elke lijn kan ook opengevouwen worden waarbij de kaart met dezelfde
informatie als in het tabblad ’Prestaties’ wordt getoond.
• De kolom ’Werknemer’ toont het INSZ gevolgd door de volledige naam van de werknemer.
Als het INSZ en de volledige naam te lang zijn, kan men de volledige informatie tijdelijk zien
verschijnen door er met de muis overheen te bewegen.
• De onderaannemers worden in alfabetische volgorde weergegeven.
• De vensters en lijnen kunnen in één keer worden gesloten (‘collapse all’):
17
De gebruiker ziet enkel de registraties waar hij toegang toe heeft:
• De werkgever ziet de registraties van zijn werknemers + de keten van onderaanneming,
d.w.z. de registraties gelinkt aan zijn onderaannemers in een AVW.
• De RSZ ziet de volledige keten van onderaanneming en dus alle registraties.
Onderaannemer zonder KBO/BTW-nr
In de keten van onderaanneming worden onderaannemers zonder KBO- of BTW-nummer
weergegeven door een lijn die niet kan worden uitgevouwen, met de naam van de onderneming en
de melding ’Onbekend ondernemingsnummer'.
```

### rsz-checkinatwork-employer-management-guide p-152e32985eb49f99968a747e (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Onderaannemer die meerdere keren voorkomt in de keten van onderaanneming
Wanneer een onderneming meerdere keren voorkomt in de keten van onderaanneming, worden de
registraties voor deze onderneming op elk corresponderend niveau van deze keten geplaatst. Er
wordt een melding weergegeven om de gebruiker te waarschuwen dat de registratie op meerdere
plaatsen in de keten van onderaanneming aanwezig is.
18
Registratiefout (Overflow)
De registraties die niet gelinkt zijn aan een onderneming die officieel werd aangegeven in de aangifte
van werken bevinden zich in de laatste lijn. Als er een opmerking is, is er een tooltip aanwezig.
Deze registraties zijn zichtbaar voor de aangever(s) en de onderaannemers.
Export van de keten van onderaanneming
De gebruiker kan de resultaten exporteren via het icoon .
Men heeft de keuze tussen een export met of zonder opmerkingen, de Excel wordt vervolgens
gedownload op de pc van de gebruiker. De export heeft de vorm van een Excel-bestand (.xlsx) met
verschillende tabbladen. Het eerste tabblad bevat een samenvatting van de keten van
onderaanneming zoals te zien op het scherm in de toepassing CIaO Management, met de volgende
informatie:
• Naam van de onderneming
• Ondernemingsnummer
19
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-b4bdfe12e05e792dfd89132c (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
insysteem aanvult, dat sinds 2014 van toepassing is qui viendra compléter le système d’enregistrement des
boven een bepaalde financiële drempel. Deze drempel présences (check-IN) obligatoire déjà en vigueur depuis
werd in de loop der jaren geleidelijk verlaagd. Het huidige 2014 au-delà d’un certain seuil financier. Ce seuil a été
systeem laat toe de aankomst van werknemers op een progressivement abaissé au fil des ans. Le système
werf of werkplaats te registreren, maar maakt het niet actuel permet d’enregistrer l’arrivée des travailleurs sur
mogelijk om nauwkeurig vast te stellen wanneer een un chantier ou un lieu de travail, mais il ne permet pas
werknemer de werkplaats daadwerkelijk verlaat. De de déterminer avec précision le moment où un travailleur
invoering van een systeem dat zowel een check-in als quitte effectivement le lieu de travail. La mise en place
een check-out in real time voorziet en dat op 1 januari d’un système prévoyant à la fois un enregistrement à
2027 in werking zou treden, moet daarom zorgen voor l’arrivée et au départ, en temps réel, qui entrerait en
een betere traceerbaarheid van de aanwezigheid van vigueur le 1er janvier 2027, devrait donc permettre une
werknemers op de werkplaats. meilleure traçabilité de la présence des travailleurs sur
le lieu de travail.
De minister verduidelijkt dat deze maatregel een Le ministre précise que cette mesure vise un objectif
dubbel doel heeft. Enerzijds zal hij bijdragen tot een double. D’une part, elle contribuera à renforcer la lutte
versterking van de strijd tegen sociale fraude doordat contre la fraude sociale en donnant aux services d’ins-
de inspectiediensten een nauwkeuriger beeld krijgen pection une image plus précise des prestations réellement
van de werkelijk geleverde prestaties. Anderzijds moet effectuées. D’autre part, elle devrait également améliorer
de maatregel ook de veiligheid op de werkplaatsen la sécurité sur les lieux de travail. En cas d’incident ou
verbeteren. In geval van een incident of ongeval is het d’accident, il est en effet essentiel de pouvoir déterminer
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-7fc486dba6e7deb19aa02d81 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
immers essentieel om snel te kunnen vaststellen welke rapidement quelles personnes se trouvaient à un endroit
personen zich op een bepaalde locatie bevinden. Het donné. Le nouveau système permettra aux services
nieuwe systeem zal de controlediensten in staat stel- d’inspection de disposer d’informations plus complètes
len om over meer volledige informatie te beschikken en et d’effectuer des contrôles plus ciblés.
gerichtere controles uit te voeren.
De minister voegt eraan toe dat de hervorming even- Le ministre ajoute que la réforme devrait éga-
eens tot een administratieve vereenvoudiging moet lement conduire à une simplification administrative.
leiden. De voorafgaande registratie zal worden afge- L’enregistrement préalable sera supprimé et la responsa-
schaft en de verantwoordelijkheid van de werkgever bilité de l’employeur consistera essentiellement à veiller
zal er in hoofdzaak in bestaan erop toe te zien dat de à ce que le travailleur soit correctement informé de la
werknemer correct geïnformeerd is over de procedure procédure et à ce qu’il respecte l’obligation d’enregistre-
en dat hij de registratieverplichting naleeft. Het uitvoe- ment. L’arrêté d’exécution a déjà été adopté en première
ringsbesluit werd reeds in eerste lezing goedgekeurd lecture par le Conseil des ministres et sera encore soumis
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
4 DOC 56 1378/024
door de Ministerraad en zal nog worden voorgelegd aux instances compétentes, notamment eu égard à la
aan de bevoegde instanties, met name wat betreft de protection des données à caractère personnel.
bescherming van persoonsgegevens.
Het tweede luik van het ontwerp heeft betrekking op Le deuxième volet du projet concerne les règles
de regels inzake verminderingen van sociale bijdra- relatives à la perte de l’avantage des réductions de
```

### chamber-doc-56-1378-024-report-social-affairs-arts-116-129 p-8022941ba2ffba6aede46692 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
gen in geval van fraude. De minister herinnert eraan cotisations sociales en cas de fraude sociale. Le ministre
dat de huidige wetgeving in bepaalde gevallen toelaat rappelle que la législation actuelle permet dans certains
dat een werkgever die schuldig wordt bevonden aan cas à un employeur reconnu coupable de fraude sociale
sociale fraude, bij een regularisatie toch nog bepaalde de bénéficier malgré tout de certaines réductions de
bijdrageverminderingen kan genieten. Volgens hem cotisations lors d’une régularisation. Selon lui, cette
is deze situatie moeilijk te verantwoorden en creëert situation est difficilement justifiable et elle crée une
zij een ongelijke behandeling tussen werkgevers. De inégalité de traitement entre les employeurs. C’est
nieuwe regeling zal daarom de rechter de mogelijk- pourquoi, la nouvelle réglementation permettra au juge
heid bieden om, naast de bestaande sancties, ook het de prononcer, en plus des sanctions existantes, la perte
verlies van de betrokken bijdrageverminderingen uit te des réductions de cotisations concernées. Dans ce cas,
spreken. In dat geval zal de RSZ deze verminderingen l’ONSS ne pourra plus appliquer ces réductions lors du
niet langer kunnen toepassen bij de herberekening van recalcul des cotisations dues.
de verschuldigde bijdragen.
Het derde luik heeft betrekking op de versterking van Le troisième volet concerne le renforcement de la lutte
de strijd tegen sociale dumping in de transportsector. contre le dumping social dans le secteur des transports.
De bevoegde sociaalinspecteurs zullen de hoedanigheid Les inspecteurs sociaux compétents obtiendront la qualité
van officier van gerechtelijke politie krijgen, waardoor zij d’officier de police judiciaire, grâce à laquelle ils pourront
onder meer onmiddellijk geldboeten zullen kunnen innen notamment percevoir ou consigner immédiatement des
of consigneren in geval van een inbreuk. De minister amendes en cas d’infraction. Le ministre souligne que
onderstreept dat sommige buitenlandse ondernemingen certaines entreprises étrangères échappent aujourd’hui à
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-7afb3b54ec56f29da1ac85f2 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
2. Het voor advies voorgelegde ontwerp van koninklijk besluit wijzigt het koninklijk
besluit van 11 februari 2014 ‘tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid,
31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van
4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-fce0ffc083ee50d5236494c6 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van
aanwezigheden op tijdelijke of mobiele bouwplaatsen’ teneinde de mogelijkheid van een
anticipatieve registratie uit te sluiten.1
3. Het ontwerp vindt rechtsgrond in het in de aanhef vermelde artikel 31ter, §§ 1,
tweede lid, en 3,2 van de wet van 4 augustus 1996. Deze bepalingen machtigen de Koning om de
voorwaarden en de nadere regels te bepalen waaraan een elektronisch
aanwezigheidsregistratiesysteem moet beantwoorden, evenals de gelijkwaardige waarborgen
waaraan een alternatieve automatische registratiewijze moet beantwoorden.
Zoals de gemachtigde bevestigde, moet geen beroep worden gedaan op de algemene
uitvoeringsbevoegdheid die de Koning ontleent aan artikel 108 van de Grondwet.
VORMVEREISTEN
4. De gemachtigde bevestigde dat de adviezen van de Hoge Raad voor Preventie en
Bescherming op het Werk en van de Gegevensbeschermingsautoriteit werden gevraagd, maar nog
niet ontvangen.
Indien de aan de Raad van State voorgelegde tekst ten gevolge van het inwinnen van
de voornoemde adviezen nog wijzigingen zou ondergaan,3 moeten de gewijzigde of toegevoegde
bepalingen, ter inachtneming van het voorschrift van artikel 3, § 1, eerste lid, van de wetten op de
Raad van State, aan de afdeling Wetgeving worden voorgelegd.
‡LW-CBE[OEEAE-HJAIEUQ‡
1
```

### council-of-state-advice-79084-checkinatwork-2026-04-15 p-47238a5ef17df6a6de24514b (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Deze maatregel hangt samen met de wijzigingen die worden aangebracht in de wet van 4 augustus 1996 ‘betreffende
het welzijn van de werknemers bij de uitvoering van hun werk’ en in het Sociaal Strafwetboek bij de artikelen 120
tot 127 van het door de commissies van de Kamer van volksvertegenwoordigers aangenomen ontwerp van
programmawet (Parl.St. Kamer 2025-26, nr. 56-1378/28).
2
Vermits die paragraaf slechts één lid telt, is het niet zinvol om in de aanhef te verwijzen naar het eerste lid ervan.
3
Namelijk andere wijzigingen dan deze waarvan in dit advies melding wordt gemaakt of dan deze die ertoe strekken
tegemoet te komen aan hetgeen in dit advies wordt opgemerkt.
4/6 advies Raad van State/avis du Conseil d’État 79.084/16
ONDERZOEK VAN DE TEKST
Aanhef
5. De aanhef van het ontwerp dient in overeenstemming te worden gebracht met wat
hiervoor werd opgemerkt over de rechtsgrond ervan.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-ce19e5229ae3e1ee49ea98b4 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Handtekening
Gegeven te Brussel, 16 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding,
R. BEENDERS
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-ab846777014b05c3869023d3 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, artikel 31ter, § 1, tweede lid, ingevoegd bij de wet van 8 december 2013, en § 3, ingevoegd bij de wet van 8 december 2013 en gewijzigd bij de wet van 26 december 2022;
Gelet op het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen;
Gelet op het advies van de inspecteur van Financiën, gegeven op 10 juli 2025;
Gelet op het advies nr. 2.465 van de Nationale Arbeidsraad, gegeven op 21 oktober 2025;
Gelet op de akkoordbevinding van de Minister van Begroting, d.d. 12 februari 2026;
Gelet op advies nr. 281 van de Hoge Raad voor Preventie en Bescherming op het werk, gegeven op 2 juni 2026;
Gelet op het advies van de Gegevensbeschermingsautoriteit nr. 142/2026, gegeven op 1 juli 2026;
Gelet op de regelgevingsimpactanalyse uitgevoerd op 4 februari 2026 overeenkomstig artikelen 6 en 7 van de wet van 15 december 2013 houdende diverse bepalingen inzake administratieve vereenvoudiging;
Gelet op advies nr. 79.084/16 van de Raad van State, gegeven op 15 april 2026, in toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk, de Minister van Sociale Zaken en de Minister van Sociale Fraudebestrijding en op het advies van de in Raad vergaderde ministers,
Hebben Wij besloten en besluiten Wij :
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-ae5639e65b482feb6b419b21 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2026/09/16/2026201998/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### dpa-advice-2026-142-construction-attendance-royal-decree p-290e43fca006fac9d886e69c (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
chantiers temporaires ou mobiles. Ce système permet d’identifier les personnes présentes sur
un chantier à un moment déterminé. Cette section fixe également les éléments essentiels des
traitements de données à caractère personnel mis en œuvre dans le cadre de ce système.
3. Cette section a récemment été modifiée par la première section du titre 6 (« Lutte contre la
fraude sociale ») de la loi-programme du 30 mai 2026. Les modifications issues de l’adaptation
antérieure concernent notamment l’obligation d’enregistrement des présences à chaque arrivée
et à chaque départ du chantier, la suppression de la possibilité d’enregistrement préalable à
distance par l’employeur, l’élargissement des catégories de données enregistrées, ainsi que
l’adaptation de la notion d’indépendant.
4. L’Autorité s’est prononcée sur les dispositions précitées de l’avant-projet de loi-programme dans
son avis n°24/2026 du 23 février 20261. A cette occasion, elle a considéré que les
modifications envisagées n’appelaient pas, en tant que telles, d’observations particulières au
regard des principes de protection des données. L’Autorité avait toutefois profité de cette
réforme pour formuler plusieurs observations plus générales relatives, notamment, à la
détermination des finalités des traitements des données à caractère personnel, au délai de
conservation de ces données, à la qualification du responsable du traitement de ces données,
aux transferts de ces données vers les services d’inspection étrangers, ainsi qu’aux habilitations
conférées au Roi.
1
Cet avis est disponible sur https://www.autoriteprotectiondonnees.be/publications/avis-n0-24-2026.pdf
```

### dpa-advice-2026-142-construction-attendance-royal-decree p-fa9db657261f7722d3a8c3f1 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Avis 142/2026 - 3/4
5. L’Autorité regrette que ces remarques n’aient pas été prises en considération lors de
l’adoption de la loi-programme. Elle renvoie dès lors aux remarques formulées dans son
avis n°24/2026, lesquelles conservent toute leur pertinence.
6. Le projet vise à adapter l’AR du 11 février 2014 afin de tenir compte des modifications
récemment apportées à la loi bien-être. Les adaptations proposées concernent principalement
les modalités d’enregistrement des présences, dès lors que le système ne permet plus un
enregistrement anticipé depuis un autre lieu. L’enregistrement doit désormais être effectué par
la personne concernée elle-même, sur le lieu de travail et en temps réel, au début et à la fin de
son activité.
II. Analyse de la demande d’avis
7. Les modifications apportées par le projet présentent un caractère essentiellement technique et
de mise en concordance avec les adaptations législatives récemment adoptées. Elles consistent
principalement à supprimer ou à adapter les dispositions de l’AR du 11 février 2014
qui se réfèrent à la possibilité d’un enregistrement anticipé des présences.
8. Dans la mesure où le projet n’introduit pas de nouvelles catégories de données à caractère
personnel, ne modifie pas les finalités poursuivies par les traitements de données concernés et
n’apporte pas de changement substantiel aux garanties applicables en matière de protection
des données, l’Autorité considère que celui-ci n’appelle pas d’observation particulière au
regard des règles applicables ne matière de protection des données (en ce compris
```

### dpa-advice-2026-142-construction-attendance-royal-decree p-2a5b1f55f9e824590f2cf451 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
issues du RGPD) et des principes de légalité et de prévisibilité.
9. L’Autorité souhaite toutefois profiter du présent projet afin de formuler une observation relative
à l’article 1er de l’AR du 11 février 2014. Cette disposition prévoit que la banque de données du
système d’enregistrement doit « respecter les standards en matière de sécurité tels qu’ils sont
définis par l’Autorité de protection des données, assurer la sécurité des informations y contenues
et doit être établie et gérée suivant les règles de l’art ».
10. A cet égard, l’Autorité rappelle qu’elle n’est pas compétente pour édicter des normes
générales de sécurité ni des standards en la matière. Elle recommande, en revanche, de
se référer aux normes élaborées par les autorités compétentes en la matière, telles que celles
développées par le Centre for Cybersecurity Belgium (CCB), en particulier le Cyber
Fundamentals Framework. L’Autorité estime opportun que ces normes soient prises en
considération lors de la mise en œuvre du système concerné et que le CCB soit consulté à cette
fin, le cas échéant.
Avis 142/2026 - 4/4
PAR CES MOTIFS,
L’Autorité estime qu’il convient de supprimer la référence, à l’article 1er de l’AR
du 11 février 2014, aux « standards en matière de sécurité tels qu’ils sont
définis par l’Autorité », cette dernière n’étant pas compétente pour éditer des
normes générales en matière de sécurité ;
En outre l’Autorité renvoie aux observations qu’elle a formulées sur la section
```

### programme-act-2022-12-26 p-36a8443e6251bdc6c9a52069 (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 28. Voor de doeleinden bedoeld in artikel 27, worden de in artikel 25 bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die ��n jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onderafdeling 5. - Consultatie en meedelen van de gegevens
```

### programme-act-2022-12-26 p-f456e99a9c83b409c09799f6 (cited by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 29. Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit�, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
```

### programme-act-2022-12-26 p-df98e0635a0002978e29035e (context by lk-d952d541-6347-4755-81a0-72dac444becd)

```text
Art. 30. Onverminderd de toepassing van de artikelen 182 en 183 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens mogen de sociale inspecteurs, op eigen initiatief of op verzoek, de in artikel 29 bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
Onderafdeling 6. - Recht tot toegang en rechtzetting
```

### subcontracting-act-2024-05-15 p-380a85876ce192ad42e6f666 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 151. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/7 ingevoegd, luidende:
"Art. 35/6/7. In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.".
```

### subcontracting-act-2024-05-15 p-54e582109b981e4c1ed91ad2 (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52; excerpt; retrieve the complete passage with source.passages)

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
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever 
[... 2125 characters after]
```

### subcontracting-act-2024-05-15 p-3d8208a517e8d0226602b717 (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52; excerpt; retrieve the complete passage with source.passages)

```text
[... 4904 characters before]
loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de aannemer of aan de intermediaire aannemer in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde onderaannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze onderaannemer.
Als de aannemer en de intermediaire aannemer bedragen hebben doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de onderaannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de aannemer en/of de intermediaire aannemer een bedrag terug ten belope van het door de onderaannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 5. Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers worden de in dit artikel bedoelde hoofdelijk aansprakelijke personen gelijkgesteld met de werkgever.
§ 6. De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de in de vorige paragrafen bedoelde hoofdelijke aansprakelijkheid.
§ 7. Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren.".
```

### subcontracting-act-2024-05-15 p-159be62291c5d2c48b943b8f (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 153. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/9 ingevoegd, luidende:
"Art. 35/6/9. § 1. De aannemer die zich contractueel ertoe verbonden heeft om werkzaamheden in de verhuissector uit te voeren, en waarvan, vóór het begin van de uitvoering van die werkzaamheden, de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, brengt zijn opdrachtgever hiervan schriftelijk of langs elektronische weg op de hoogte nog vóór het begin van de uitvoering van die werkzaamheden.
De aannemer die de in het eerste lid bedoelde informatie heeft meegedeeld aan zijn opdrachtgever, moet hem een ontvangstbevestiging laten ondertekenen waarin de mededeling van deze informatie wordt bevestigd.
§ 2. Bij ontstentenis van een reeds bestaande keten van onderaannemers moet de aannemer, die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector die de aannemer zelf rechtstreeks had toegezegd te verrichten voor de opdrachtgever, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van deze onderaannemer al dan niet voorkomen in voornoemde databank.
Indien de aannemer bij de in het eerste lid bedoelde raadpleging vaststelt dat de identificatiegegevens van zijn rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt hij de betrokken opdrachtgever onverwijld en vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat zijn hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hem de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
Wanneer er een keten van onderaannemers bestaat, moet elke aannemer en elke intermediaire aannemer die deel uitmaakt van deze keten en die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van zijn rechtstreekse onderaannemer al dan niet voorkomen in voornoemde databank.
Indien naargelang het geval de aannemer of de intermediaire aannemer bij de in het derde lid bedoelde raadpleging vaststelt dat de identificatiegegevens van de rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt de aannemer of de intermediaire aannemer, elk wat hem betreft, de opdrachtgever, de aannemer en naargelang het geval elke intermediaire aannemer die voor hem tussenkomt in de onderaannemingsketen, vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat hun hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hen de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
De aannemer of de intermediaire aannemer die onderworpen zijn aan de informatieverplichting in de zin van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, raadpleegt de databank die is ingesteld overeenkomstig bovenvermeld artikel 30quinquies, teneinde de personen te kunnen identificeren aan wie de informatie, bedoeld in het tweede en het vierde lid, in voorkomend geval, moet worden toegezonden.
§ 3. De identificatiegegevens van de aannemer bedoeld in paragraaf 1 en van de rechtstreekse onderaannemer bedoeld in paragraaf 2 zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn onder nemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De aannemer en de intermediaire aannemer die de in paragraaf 2 bedoelde informatie schriftelijk hebben meegedeeld aan, naargelang het geval, de opdrachtgever, de aannemer of de intermediaire aannemer die rechtstreeks vóór hen komt, moeten hen een ontvangstbevestiging laten ondertekenen waarin zij bevestigen dat deze informatie schriftelijk is medegedeeld.".
```

### subcontracting-act-2024-05-15 p-ab1e96fbc332781c662c3cca (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 178. In het voornoemde hoofdstuk 5/3, wordt een artikel 184/1/5 ingevoegd, luidende:
"Art. 184/1/5. De organisatie van de onderaanneming buiten het kader van overheidsopdrachten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze overeenkomst heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, in strijd met het verbod op onderaanneming op een bijkomend niveau, de werkzaamheden in de verhuissector, uitgevoerd in opdracht van de opdrachtgever, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
Afdeling 8. - Slotbepalingen
```

### subcontracting-act-2024-05-15 p-1915bca820ae2350d3c96c62 (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 179. De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025.
De artikelen 175 tot 177 van dit hoofdstuk treden in werking één maand na de bekendmaking in het Belgisch Staatsblad.
De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025.
HOOFDSTUK 12. - Verhuisactiviteiten
Afdeling 1. - Aanwezigheidsregistratie voor verhuisactiviteiten
Onderafdeling 1. - Definities
```

### subcontracting-act-2024-05-15 p-9a25c46745d5a60d99ad4dde (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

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

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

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

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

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

### wage-protection-act-1965 p-a5fba820a0b29a2be5a4385d (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52; excerpt; retrieve the complete passage with source.passages)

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

### wage-protection-act-1965 p-e628128c617d74346879ad0d (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52; excerpt; retrieve the complete passage with source.passages)

```text
[... 4782 characters before]
rschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde onderaannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze onderaannemer.
Als de aannemer en de intermediaire aannemer bedragen hebben doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de onderaannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de aannemer en/of de intermediaire aannemer een bedrag terug ten belope van het door de onderaannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 5. Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers worden de in dit artikel bedoelde hoofdelijk aansprakelijke personen gelijkgesteld met de werkgever.
§ 6. De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de in de vorige paragrafen bedoelde hoofdelijke aansprakelijkheid.
§ 7. Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 152, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-c302716a84d153a3d55b4b29 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 35/6/9. [1 § 1. De aannemer die zich contractueel ertoe verbonden heeft om werkzaamheden in de verhuissector uit te voeren, en waarvan, vóór het begin van de uitvoering van die werkzaamheden, de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, brengt zijn opdrachtgever hiervan schriftelijk of langs elektronische weg op de hoogte nog vóór het begin van de uitvoering van die werkzaamheden.
De aannemer die de in het eerste lid bedoelde informatie heeft meegedeeld aan zijn opdrachtgever, moet hem een ontvangstbevestiging laten ondertekenen waarin de mededeling van deze informatie wordt bevestigd.
§ 2. Bij ontstentenis van een reeds bestaande keten van onderaannemers moet de aannemer, die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector die de aannemer zelf rechtstreeks had toegezegd te verrichten voor de opdrachtgever, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van deze onderaannemer al dan niet voorkomen in voornoemde databank.
Indien de aannemer bij de in het eerste lid bedoelde raadpleging vaststelt dat de identificatiegegevens van zijn rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt hij de betrokken opdrachtgever onverwijld en vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat zijn hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hem de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
Wanneer er een keten van onderaannemers bestaat, moet elke aannemer en elke intermediaire aannemer die deel uitmaakt van deze keten en die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van zijn rechtstreekse onderaannemer al dan niet voorkomen in voornoemde databank.
Indien naargelang het geval de aannemer of de intermediaire aannemer bij de in het derde lid bedoelde raadpleging vaststelt dat de identificatiegegevens van de rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt de aannemer of de intermediaire aannemer, elk wat hem betreft, de opdrachtgever, de aannemer en naargelang het geval elke intermediaire aannemer die voor hem tussenkomt in de onderaannemingsketen, vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat hun hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hen de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
De aannemer of de intermediaire aannemer die onderworpen zijn aan de informatieverplichting in de zin van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, raadpleegt de databank die is ingesteld overeenkomstig bovenvermeld artikel 30quinquies, teneinde de personen te kunnen identificeren aan wie de informatie, bedoeld in het tweede en het vierde lid, in voorkomend geval, moet worden toegezonden.
§ 3. De identificatiegegevens van de aannemer bedoeld in paragraaf 1 en van de rechtstreekse onderaannemer bedoeld in paragraaf 2 zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn onder nemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De aannemer en de intermediaire aannemer die de in paragraaf 2 bedoelde informatie schriftelijk hebben meegedeeld aan, naargelang het geval, de opdrachtgever, de aannemer of de intermediaire aannemer die rechtstreeks vóór hen komt, moeten hen een ontvangstbevestiging laten ondertekenen waarin zij bevestigen dat deze informatie schriftelijk is medegedeeld.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 153, 036; Inwerkingtreding : 01-07-2025>
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### subcontracting-act-2024-05-15 p-995d9c210ad6d865ec04df83 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Art. 201. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders wordt een artikel 30quinquies ingevoegd, luidende:
"Art. 30quinquies. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° activiteiten: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard.
2° opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder, met inbegrip van de particulier, die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 5.160 tot en met 5.165 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § § 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in artikel 184 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § 2, eerste en tweede lid, en § 3, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, de sommen die verschuldigd kunnen zijn aan de Rijksdienst voor sociale zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor sociale zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor sociale zekerheid. De Koning stelt hiervan een lijst op. Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor sociale zekerheid.
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
§ 3. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 2, eerste en tweede lid, niet of niet volledig werd verricht, zullen de opdrachtgever, de aannemer bedoeld in § 8, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 2, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
```

### subcontracting-act-2024-05-15 p-3474fdf43876c74eaf8a053b (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de verzending van een aangetekende ingebrekestelling te vereffenen.
§ 4. Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten.
§ 5. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer, met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank, vaststelt dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake de toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan de voornoemde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de nadere regels van de terugbetaling of de aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 6. De opdrachtgever en de aannemer die de in § 5, eerste of tweede lid, bedoelde storting niet verricht hebben, zijn, benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
De opdrachtgever of de aannemer, bedoeld in het eerste lid, kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
```

### subcontracting-act-2024-05-15 p-1740c7a92813cfe8a93dec38 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.
§ 7. De vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke maatschap, de stille maatschap of de maatschap verschuldigd zijn.
§ 8. Alvorens de activiteiten, bedoeld in § 1, 1°, aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. Deze gegevens worden opgenomen in een databank.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken. De Koning bepaalt wat wordt verstaan onder datum van begin en einde van de werken.
Evenzo, wanneer de tussenkomst van een onderaannemer, die werd aangemeld bij voornoemde Rijksdienst, wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan.
De Rijksdienst voor Sociale Zekerheid is de verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) met betrekking tot de verwerking van de in lid 6 en 7 van dit artikel genoemde gegevens voor de in lid 8 van dit artikel genoemde doeleinden.
De gegevens met betrekking tot de opdrachtgever zijn
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres;
De gegevens met betrekking tot de arbeidsplaats zijn:
- het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-coördinaten;
- het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-coördinaten;
De gegevens met betrekking tot de onderaannemer zijn:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres.
De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie.
```

### rsz-withholding-overview p-df7f2d54dac646ea892253a8 (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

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

### rsz-withholding-overview p-d1e19cd9b3e9dc0a6018bc3e (cited by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Verplichting tot inhouding op factuur voor sociale en fiscale schulden
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden.
Bijwerking van de databank 30bis/ter
De bijwerking en de publicatie van het statuut van de verplichting tot inhouding op facturen voor sociale en fiscale schulden voor de maand december 2026 zullen plaatsvinden op 1 januari 2027.
Wij raden u aan om goed op de vervaldata van de aan de Rijksdienst voor Sociale Zekerheid verschuldigde bedragen te letten, gezien de sluitingsperiodes van overheidsinstanties en bankinstellingen.
```

### rsz-withholding-overview p-82748d2754e0597e53edb95b (context by lk-de295ba2-36d2-4202-ab97-a43c50bc7f52)

```text
Het principe van de verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben.
Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden.
De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren.
Wij beschouwen als opdrachtgever eenieder die opdracht geeft om tegen een prijs werkzaamheden uit te voeren of te laten uitvoeren.
Wij beschouwen als aannemer eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een opdrachtgever, en elke onderaannemer ten opzichte van de daaropvolgende onderaannemer.
```

### rsz-checkinatwork-who-registers p-3d5c05af5c549bde1596fa06 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### rsz-checkinatwork-who-registers p-7d35d2d317a24334578231c6 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Voor wie is Checkinatwork bedoeld?
Iedereen die bouwwerkzaamheden (met uitzondering van schoonmaakwerkzaamheden) of bepaalde werkzaamheden in de vleessector uitvoert op een werkplek, moet worden geregistreerd.
De verantwoordelijkheid voor de registratie ligt zowel bij de persoon die iemand uitstuurt om te werken, als bij de persoon die het werk doet. Zij moeten onderling afspreken wie de registratie doet, en beide partijen kunnen controleren of de registratie gebeurd is.
```

### rsz-checkinatwork-who-registers p-68bd240c1f461ae91e1475dc (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Inhoud
Werkgevers
Werknemers
Zelfstandigen
Interimwerknemers
Buitenlandse werknemers en zelfstandigen
Aanwezigheidsregistraties voor schoonmaak- en onderhoudsactiviteiten
```

### rsz-dmfa-check-in-at-work p-8230046f85589b2e80adcbae (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Nieuwe "Maatregelen tot reorganisatie van de arbeidstijd"
De nieuwe "Arbeidstijdgegevens"
De nieuwe "Bezoldigingscode"
Loondata-transfer - transfert de données salariales (LTDS)
Context
Pilootproject Flexi-jobs
Het Fonds Sociale Maribel van de Overheidssector
Algemeenheden
Betrokken werkgevers
Bedrag van de financiële tussenkomst
Procedure en te realiseren bijkomende tewerkstelling
Modaliteiten
Opleidingsprojecten tot zorg- en verpleegkundigen
Andere opdrachten
Varia
Contact
Attesten
Schuldvorderingen
Toezicht
Trillium
```

### rsz-dmfa-check-in-at-work p-1525ce967fc7662bf0065994 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Administratieve instructies RSZ - 2026/4
De verplichtingen
```

### rsz-dmfa-check-in-at-work p-04e791e223909a40d165830a (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Checkinatwork
Er geldt een verplichte online aanwezigheidsregistratie voor elke dag waarop werken in onroerende staat, de levering van stortklaar beton en activiteiten die behoren tot de vleessector uitgevoerd worden. Via Checkinatwork moeten werkgevers en aannemers dagelijks en voorafgaand aan deze activiteiten de aanwezigheid registreren van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers.
Meer bepaald gaat het dus om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land-, tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
De werkplaatsen binnen het toepassingsgebied van de verplichte aanwezigheidsregistratie via Checkinatwork moeten ook aangegeven worden in de 'Aangifte van werken'.
Meer informatie over het gebruik van Checkinatwork en het toepassingsgebied vindt u terug op de volgende webpagina: https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/index.htm
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### rsz-dmfa-check-in-at-work p-6ef7f2c3988df4afdd6dae3d (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
search_nav
Zoekcriteria
Zoeken
Naar boven
```

### rsz-checkinatwork-citizen-page p-52ae50679d4e47da7d307aef (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Checkinatwork
Info
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie breidt uit voor iedereen die werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton uitvoert.
Vanaf 1 april 2027 zal je ‘Check in and out at work’ moeten gebruiken om jouw aanwezigheid op de werkplaats te registreren. Jij en/of je werkgever kunnen vanaf dan ‘Checkinatwork’ niet meer gebruiken.
Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Wat dit precies betekent voor jou, zal je binnenkort kunnen terugvinden op de pagina van ‘Check in and out at work’.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat en activiteiten die behoren tot de vleessector. Het systeem registreert wie op welk moment en op welke werkplaats aanwezig is.
Ontdek ons animatiefilmpje over Checkinatwork
```

### rsz-checkinatwork-citizen-page p-3d6d348d25f25dec12645d00 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Voor wie is Checkinatwork bedoeld?
Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Je werkgever moet je laten weten of de registratieplicht voor jouw werkplaats geldt. Dat kan bijvoorbeeld met een poster op de werkplaats zelf.
Zowel de persoon die iemand uitstuurt om te werken als de persoon die het werk uitvoert, zijn verantwoordelijk voor de registratie. Jullie moeten onderling afspreken wie de registratie uitvoert en je kunt controleren of de registratie gebeurd is.
Als werknemer moet je je ervan verzekeren dat je aanwezigheid op de werkplaats geregistreerd is. Je kunt:
zelf je aanwezigheid registreren op Checkinatwork, als je dat zo overeengekomen bent met je werkgever, of
de registratie van aanwezigheden door je werkgever consulteren en nakijken.
```

### rsz-checkinatwork-citizen-page p-29d41f2b2f3dd64539e86322 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Wanneer moet je je aanwezigheid registreren in Checkinatwork?
Je moet je registreren, of laten registreren, in Checkinatwork voordat je aan het werk gaat. Elke werkdag moet je je aanwezigheid registreren, ofwel de dag zelf, ofwel op voorhand.
```

### rsz-checkinatwork-faq-2025-10-15 p-3cb396e4c9a16a44854e23f2 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
uitvoeren). Let op, CheckinatWork (ook wel bekend als CAW) is mogelijks wel van
toepassing.
➔ Werknemers die afwisselend bouw- en schoonmaakactiviteiten uitvoeren moeten enkel de
schoonmaakactiviteiten registreren via CIaO. Als CheckinatWork ook van toepassing is op de
werkplek dan kan de aannemer ervoor kiezen om enkel CIaO te organiseren omdat de
registraties die via CIaO worden opgeslagen ook in CheckinatWork terechtkomen. Op die
manier moet de aannemer slechts een registratiesysteem voorzien voor zijn werknemers die
beide activiteiten uitvoeren.
7 Wat is het verschil tussen Check IN and OUT at work (CIaO) en Checkinatwork (CAW)?
Check IN and OUT at work en Checkinatwork zijn beiden onlindediensten voor het registreren van
aanwezigheden op de werkplek. De twee diensten zijn echter niet te verwarren met elkaar:
a. Check IN and OUT at work (CIaO):
➔ CIaO is een systeem voor het registreren van de begin- en eindtijden van prestaties
en rustpauzes van mensen die in opdracht van derden onderhouds- of
2
schoonmaakactiviteiten uitvoeren voor werken in onroerende staat. CIaO viseert
dus ENKEL onderhouds- of schoonmaakactiviteiten.
➔ Er zijn twee soorten aanwezigheidsregistraties in CIaO: een IN bij de aanvang van
de werken en een OUT aan het einde van de werken. Het begin en het einde van
de rustpauze wordt ook geregistreerd, door een OUT aan het begin van de pauze
```

### rsz-checkinatwork-faq-2025-10-15 p-fbd557c43ffbcc5ca9bafe79 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
en een IN aan het einde van de pauze.
b. CheckinatWork (CAW):
➔ CAW is een systeem voor het registreren van aanwezigheden van werknemers op
78een werkplaats waar werken in onroerende staat plaatsvinden. Het gaat over
werken die vallen onder de artikel 30bis wetgeving, met uitzondering van
onderhouds- of schoonmaakactiviteiten.
➔ CAW bestaat enkel uit één aanwezigheidsregistratie per werkdag en per aangifte
van werken.
8 Bestaat er een link tussen Check IN and OUT at work en CheckinatWork?
Ja, er bestaat een link tussen Check IN and OUT at work (CIaO) en Checkinatwork (CAW). De eerste
IN van de werkdag in CIaO wordt ook geregistreerd in CAW. Zo weet de aannemer wie er precies
aanwezig is op de werkplek wanneer hij CAW consulteert.
Registraties in CAW worden echter niet opgenomen in CIaO.
9 Ik doe onderhouds- en schoonmaakactiviteiten. Moet ik me nog registreren met CheckinatWork?
Nee, mensen die onderhouds- of schoonmaakactiviteiten uitvoeren die op een Aangifte van Werken
staan gemeld zijn verplicht om zich te registreren via CIaO. Zij moeten echter niet registreren met
CheckinatWork (CAW). CIaO is enkel van toepassing op onderhoud- of schoonmaakactiviteiten.
CAW is van toepassing op alle andere werken in onroerende staat. Wil je meer weten over de
CheckinatWork registraties, klik dan hier.
10 Ik voer werken in onroerende staat uit die onder de 30bis wetgeving vallen. Is CIAO van toepassing?
```

### rsz-checkinatwork-faq-2025-10-15 p-46534e39e9fd84e2639f95b4 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
JA als
• er onderhouds- of schoonmaakactiviteiten plaatsvinden
EN
• het hoofdcontract waaronder de werken vallen de drempelwaarden voor werken
in onroerende staat overschrijdt. Er is dus een Aangifte van Werken nodig.
NEE als
• de werken in onroerende staat geen onderhouds- of schoonmaakactiviteiten
betreffen
OF als
• het hoofdcontract waaronder de werken vallen de drempelwaarden voor werken
in onroerende NIET overschrijdt. Er is geen Aangifte van Werken nodig.
11 Wie moet de aanwezigheid van werknemers melden?
De werknemer zelf is verantwoordelijk voor het registreren van de aanwezigheid op de werkplaats,
op het moment van de activiteit. De registratie moet worden uitgevoerd door de werknemer, met
behulp van de door de werkgever verstrekte middelen zoals een QR-code of een andere methode.
12 Moeten teamleiders en opleiders zich ook registreren?
Ja, iedereen die schoonmaakactiviteiten uitvoert in een onroerende staat, moet zich registreren bij
CIaO, ongeacht hun functie. Dit geldt ook voor bedienden, teamleiders, en opleiders van
schoonmaaktechnieken. Het geven van opleidingen wordt gezien als een schoonmaakactiviteit,
3
```

### rsz-checkinatwork-faq-2025-10-15 p-22208fd269158bae3587fb95 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
van Werken gelijk of hoger is dan €500 000. Voor meer info over CheckinatWork, klik hier.
➔ Onderaannemers en hun werknemers die onderhouds- of schoonmaakactiviteiten uitvoeren
moeten deze activiteiten en hun pauzes registreren via CIaO.
➔ Zelfstandigen en hun helpers die schoonmaakactiviteiten uitvoeren in onderaanneming
moeten deze activiteiten registreren via CIaO.
Situatie 2: Een aannemer heeft een contract met daarin enkel onderhouds- of
schoonmaakactiviteiten. Er bestaat een Aangifte van Werken waarop het contract is gemeld.
➔ De aannemer en zijn werknemers die schoonmaakactiviteiten in onroerende staat uitvoeren
moeten deze activiteiten en hun pauzes registreren via CIaO.
➔ Onderaannemers en hun werknemers die onderhouds- of schoonmaakactiviteiten uitvoeren
moeten deze activiteiten en hun pauzes registreren via CIaO.
➔ Zelfstandigen en hun helpers die schoonmaakactiviteiten uitvoeren in onderaanneming
moeten deze activiteiten registreren via CIaO.
Situatie 3: Een aannemer heeft een contract met zowel bouw- als schoonmaakactiviteiten in
onroerende staat. Er bestaat een Aangifte van Werken waarop het contract van de aannemer is
gemeld. De aannemer voert zelf ZOWEL bouwactiviteiten als schoonmaakactiviteiten uit.
➔ Werknemers die schoonmaak- en onderhoudswerkzaamheden uitvoeren, moeten het
begin, het einde en de pauzes van hun werkzaamheden registreren in CIaO.
➔ CIAO is NIET van toepassing op werknemers die GEEN onderhouds- of
schoonmaakactiviteiten verrichten (bv. werknemers die ENKEL bouwwerkzaamheden
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### presence-registration-act-2013-12-08 p-f59ee867333ff716d23150f1 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

```text
Art. 6. In hoofdstuk V van dezelfde wet, laatstelijk gewijzigd bij de wet van 6 mei 2009, wordt, na artikel 31, een afdeling 4 ingevoegd, luidende :
" Afdeling 4. Aanwezigheidsregistratiesysteem ".
```

### presence-registration-act-2013-12-08 p-88bbdde0e3f3c112b0180cd2 (cited by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### presence-registration-act-2013-12-08 p-cedfae87ff560ee519290f06 (context by lk-e0917bbc-aba5-45b6-9ff9-bf6709a21426)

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

### work-rules-act-1965 p-ab9259e574e50e6d29c546af (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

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

### work-rules-act-1965 p-3544c67f2f558086927ae262 (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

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

### work-rules-act-1965 p-b870cd2065df1fdddc351c1c (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### work-rules-act-1965 p-6a7a4f978232dbe7be3e3bc8 (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Tekst
HOOFDSTUK I. _ Toepassingsgebied.
```

### work-rules-act-1965 p-d1bcc3a4e4236332f1665a9b (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld:
1° met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° met werkgevers: de personen die onder 1° genoemde personen tewerkstellen.
----------
(1)<W 2018-07-18/03, art. 37, 026; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>
```

### work-rules-act-1965 p-86bb215dad2be0dd37caae26 (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 2. Deze wet is niet van toepassing op:
1° (de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie); <W 2002-12-18/55, art. 2, 015; Inwerkingtreding : 01-07-2003>
2° de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;
4° het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;
5° de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen.
(6° werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.) <W 1999-04-07/32, art. 22, 012; Inwerkingtreding : 01-01-2000>
```

### work-rules-act-1965 p-6ff3396d430c1d2b7d62871b (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van een bevoegd paritair comité, op voorstel van de Nationale Arbeidsraad:
1° de bepalingen van de wet, hetzij zonder meer, hetzij met zekere aanpassingen, algemeen verbindend verklaren voor de in artikel 2 bedoelde personen;
2° de personen op wie zij van toepassing zijn, hetzij zonder meer, hetzij met inachtneming van zekere regels uitsluiten van de toepassing van de bepalingen van de wet.
Het paritair comité of de Nationale Arbeidsraad kunnen over het voorstel alleen dan op geldige wijze beraadslagen en beslissen, indien de helft van de leden die de werkgevers en de helft van de leden die de werknemers vertegenwoordigen, aanwezig zijn.
Het voorstel moet eenparig worden aangenomen door de aanwezige leden.
De voorzitters, ondervoorzitters, adviseurs, (...) en secretarissen zijn niet stemgerechtigd, met uitzondering van de ondervoorzitters van de Nationale Arbeidsraad. <KB 01-03-1971, art. 15>
HOOFDSTUK II. _ Arbeidsreglement.
Afdeling 1. _ Algemene bepalingen.
```

### work-rules-act-1965 p-8ad2e9a4d83318daac06f839 (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Art. 4.De in artikel 1 bedoelde werkgevers moeten een arbeidsreglement opmaken.
De werkgever en de werknemers zijn gehouden door de bepalingen die in het arbeidsreglement voorkomen.
[1 Het arbeidsreglement kan echter niet tegen de werknemer worden ingeroepen indien de werkgever hem daarvan geen kopie heeft bezorgd. De wijzigingen van het arbeidsreglement kunnen niet tegen de werknemer worden ingeroepen indien de werkgever de door deze wet voorziene wijzigingsprocedure niet heeft nageleefd.]1
Onverminderd de wettelijke en reglementaire bepalingen mag in individuele gevallen worden afgeweken van het arbeidsreglement. Deze afwijking moet schriftelijk worden vastgesteld.
[De [1 in het vierde lid]1 bedoelde afwijkingsmogelijkheid is niet van toepassing op de personen van wie de rechtspositie eenzijdig door de overheid is geregeld.] <W 2002-12-18/55, art. 3, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2010-06-06/06, art. 9, 022; Inwerkingtreding : 01-07-2011>
```

### association-work-act-2020-12-24 p-0bd272afcd481055e8b3e118 (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Art. 60. In artikel 37bis, van het Wetboek van de inkomstenbelastingen 1992, wordt in de plaats van paragraaf 2, ingevoegd bij de wet van 1 juli 2016, vervangen bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de als volgt luidende paragraaf 2 ingevoegd :
" § 2. Alle in artikel 90, eerste lid, 1°ter, vermelde inkomsten die voor een bepaalde kalendermaand zijn geregistreerd, worden als beroepsinkomsten aangemerkt wanneer het bruto bedrag van deze inkomsten, dat voor diezelfde kalendermaand is geregistreerd, meer bedraagt dan één twaalfde van het in het tweede lid vermelde bedrag, in voorkomend geval verhoogd voor specifieke categorieën van het verenigingswerk bij toepassing van artikel 27, § 3, tweede en derde lid, van de wet van 24 december 2020 betreffende het verenigingswerk.
De in artikel 90, eerste lid, 1°bis en 1°ter, vermelde inkomsten worden, behoudens tegenbewijs, als beroepsinkomsten aangemerkt wanneer het totale bruto bedrag van die inkomsten, met inbegrip van het bruto bedrag van de inkomsten die bij toepassing van het eerste lid als beroepsinkomsten worden aangemerkt, in het kalenderjaar of in het vorige kalenderjaar meer bedraagt dan 3 830 euro.
Wat de in artikel 90, eerste lid, 1°ter, vermelde inkomsten betreft, worden de in artikel 20 van de wet van 24 december 2020 betreffende het verenigingswerk bedoelde verbrekingsvergoedingen niet in rekening gebracht om te bepalen of de in het eerste en tweede lid bedoelde grenzen worden overschreden.".
```

### association-work-act-2020-12-24 p-082d03eff04406c129fa0396 (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Art. 61. In artikel 90 van het Wetboek van de inkomstenbelastingen 1992, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, laatstelijk gewijzigd bij de wet 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, worden de woorden "1°ter," ingevoegd tussen de woorden "onverminderd het bepaalde in 1°bis, "en de woorden "8° en 10°, winst of baten,";
2° in het eerste lid, 1°bis, worden in de bepaling onder b), ingevoegd bij de wet van 1 juli 2016, gewijzigd bij de wet van 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de woorden "of een elektronisch platform dat door een overheid wordt georganiseerd" opgeheven;
3° in het eerste lid wordt in de plaats van de bepaling onder 1°ter, ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de volgende bepaling onder 1°ter ingevoegd :
"1°ter de vergoedingen voor verenigingswerk als bedoeld in hoofdstuk 8 van de wet van 24 december 2020 betreffende het verenigingswerk, wanneer aan alle onderstaande voorwaarden is voldaan :
a) het betreft vergoedingen die de belastingplichtige, die gewoonlijk en hoofdzakelijk een beroepsactiviteit uitoefent overeenkomstig één van de in artikel 4, § § 1 en 2, van de voormelde wet vermelde voorwaarden of bij toepassing van artikel 4, § § 3 en 4, van diezelfde wet van die tewerkstellingsvoorwaarde is vrijgesteld, verkrijgt van een organisatie als bedoeld in artikel 2, 3°, van diezelfde wet voor prestaties als bedoeld in artikel 3 van diezelfde wet en die vergoedingen beantwoorden aan de in artikel 27, § 1, derde lid, van dezelfde wet vastgelegde voorwaarde inzake de minimumvergoeding;
b) voor de prestaties is een schriftelijke overeenkomst gesloten overeenkomstig artikel 6 van de voormelde wet;
c) alle prestaties evenals de voor de prestaties overeengekomen vergoeding worden elektronisch geregistreerd overeenkomstig artikel 35 van de voormelde wet;".
```

### association-work-act-2020-12-24 p-b104184fe21b7ce18a03fd18 (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Art. 62. In hetzelfde Wetboek, wordt een artikel 97/2 ingevoegd, luidende :
"Art. 97/2. De in artikel 90, eerste lid, 1°ter, vermelde inkomsten worden naar het netto bedrag ervan in aanmerking genomen, dit is het bruto bedrag verminderd met 50 pct. forfaitaire kosten.
Het brutobedrag van de in artikel 90, eerste lid, 1°ter, vermelde inkomsten omvat elk bedrag dat ten voordele van de belastingplichtige is geregistreerd overeenkomstig artikel 35 van de wet van 24 december 2020 betreffende het verenigingswerk, [evenals] [met inbegrip van] het bedrag van de in artikel 19 van de voormelde wet vermelde verbrekingsvergoedingen.".
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Art. 72.Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.
[1 In afwijking van het eerste lid, treden de artikelen 60 tot 66 in werking op 1 januari 2021 en zijn ze]1 van toepassing op de vanaf 1 januari 2021 behaalde of verkregen inkomsten.
[1 In afwijking van het eerste lid, treden de artikelen 67 en 68 in werking op 1 januari 2021.]1
In afwijking van het eerste en tweede lid :
- heeft artikel 64, 1°, uitwerking op de vanaf 1 juli 2016 betaalde of toegekende inkomsten;
- heeft artikel 64, 2°, uitwerking op de inkomsten die zijn verkregen of behaald vanaf 1 januari 2018.
----------
(1)<W 2022-01-21/03, art. 128, 003; Inwerkingtreding : 28-01-2022>
```

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-e8be9cca-d83c-4476-98b8-65ad54e11fde)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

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

### work-rules-act-1965 p-0397a79e945492870dc25f2a (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### work-rules-act-1965 p-83fbcc521b5b16f817cf2bb6 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 14bis. <W 1985-01-22/30, art. 87, 003> Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement overeenkomstig artikel 6, 1°, vierde lid, c), moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht.
Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is.
Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
HOOFDSTUK III. _ Bekendmaking van het arbeidsreglement.
```

### work-rules-act-1965 p-7fd53ed5abc9ae7491e10405 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### work-rules-act-1965 p-920ef5bdbb166703e504bb67 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 15bis. <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003> § 1. Dit hoofdstuk is van toepassing op de personen tewerkgesteld in de overheidsdiensten als bedoeld in artikel 1, 3°, van het koninklijk besluit van 28 september 1984.
§ 2. In dit hoofdstuk dient te worden verstaan onder :
1° "de wet van 19 december 1974" : de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
2° "het koninklijk besluit van 28 september 1984 : het koninklijk besluit van 28 september 1984 tot uitvoering van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° "het gemeenschappelijk comité voor alle overheidsdiensten : het comité bedoeld in artikel 3, § 1, 3°, van de wet van 19 december 1974;
4° "het bevoegde onderhandelingscomité" : één van de onderhandelingscomités als bedoeld in artikel 5, § 1, van de wet van 19 december 1974;
5° "het bevoegde overlegcomité" : één van de overlegcomités opgericht krachtens artikel 10 van de wet van 19 december 1974.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde; excerpt; retrieve the complete passage with source.passages)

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
Art. 20bis/1. [1 § 1. Het arbeidsreg
[... 3289 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### work-rules-act-1965 p-b849f16b65bd55ee87954a50 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 5. Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorieën van werknemers en voor de verschillende afdelingen van de inrichting.
Afdeling 2. _ Inhoud.
```

### work-rules-act-1965 p-7d86ce5d023ec0adfa04ea80 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### work-rules-act-1965 p-b02ac756b6b83d0db22bbfa4 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### labour-act-1971 p-30572a674f52503287340477 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 19. De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week.
Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever.
Op verzoek van het bevoegde Paritair Comité, kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :
1° de vervoerondernemingen;
2° de werknemers tewerkgesteld aan vervoerwerken;
3° de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht.
Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen.
De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen.
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

