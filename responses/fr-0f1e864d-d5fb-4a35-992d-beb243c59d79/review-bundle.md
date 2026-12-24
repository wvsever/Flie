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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 }
]
```

## lk-973f755b-4cb3-4152-bdb0-efc242572835

- inputSha256: `769d6f294e720622aa8b0e2280d0d8a5afe72a512d910e1e1f0c0c120b2642f9`
- dependencyDigests: `{"lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca": "451c62eaebfd6c4570465e3b283a67ffe5c0dcb54247d00ec9e434e61776a4df"}`
- passages: economic-law-code-2013/p-de8b9c97e706f460659482d3 (context), economic-law-code-2013/p-0328e412d586d75d3085e1a5 (cited), economic-law-code-2013/p-bad31b9a2d3d16c2d9c6bc5b (context), economic-law-code-2013/p-c637d7f881f5609fff16edad (context), economic-law-code-2013/p-3f6edba020192e7c75d858ca (cited), economic-law-code-2013/p-05679021c8c8cf0f052094e5 (context), economic-law-code-2013/p-0c49b71a6b22508942b38e51 (context), economic-law-code-2013/p-43d183af5b03b7124d602785 (cited), economic-law-code-2013/p-e2df9b101c169d0446a54fd0 (context), economic-law-code-2013/p-d630480dd0da528a6e4ae49d (context), economic-law-code-2013/p-71961c3fd561e5e2a55f1a68 (cited), economic-law-code-2013/p-1cd3f7e6f685614647c23874 (context), economic-law-code-2013/p-f07e36a688759bc5362bcd32 (cited), economic-law-code-2013/p-3c1f283ae12edd36b6b863a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-973f755b-4cb3-4152-bdb0-efc242572835","kind":"obligation","title":"The service provider must prove that the advertising by electronic mail was requested (Code of Economic Law art. XII.13, par. 4)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"De dienstverlener moet het bewijs leveren dat reclame via elektronische post werd gevraagd."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"Voor de toepassing van Boek XII gelden de volgende definities :"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"elektronische post : tekst-, spraak, geluids- of beeldbericht dat over een openbaar communicatienetwerk wordt verzonden en in het netwerk of in de eindapparatuur van de ontvanger kan worden opgeslagen tot het door de afnemer wordt opgehaald;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"dienstverlener : iedere natuurlijke of rechtspersoon die een dienst van de informatiemaatschappij levert;"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"reclame : elke vorm van communicatie bestemd voor het direct of indirect promoten van de goederen, diensten of het imago van een onderneming, organisatie of persoon"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"Voor de toepassing van Boek XII vormt het volgende op zich geen reclame :"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"informatie die rechtstreeks toegang geeft tot de activiteit van een onderneming, organisatie of persoon, in het bijzonder een domeinnaam of een elektronisch postadres;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"mededelingen die onafhankelijk en in het bijzonder zonder financi"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"dienst van de informatiemaatschappij : elke dienst die gewoonlijk tegen vergoeding, langs elektronische weg op afstand en op individueel verzoek van een afnemer van de dienst verricht wordt;"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Deze titel regelt bepaalde juridische aspecten van de diensten van de informatiemaatschappij."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Zij is niet van toepassing op :"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"kwesties in verband met diensten van de informatiemaatschappij geregeld door de wetgevende of reglementaire bepalingen tot bescherming van de persoonlijke levenssfeer en de verwerking van persoonsgegevens;"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-71961c3fd561e5e2a55f1a68","quote":"Het verrichten van diensten van de informatiemaatschappij door een op Belgisch grondgebied gevestigde dienstverlener moet aan de in Belgi"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-f07e36a688759bc5362bcd32","quote":"op de toelating van ongevraagde reclame via elektronische post."},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014"}],"actor":{"text":"The service provider that sent advertising by electronic mail.","evidenceIds":["e1","e4"]},"action":{"text":"Bears the burden of proving that the advertising by electronic mail was requested.","evidenceIds":["e1"]},"conditions":[{"text":"Definitions for Book XII (art. I.18): electronic mail is any text, voice, sound or image message sent over a public communications network that can be stored in the network or in the recipient's terminal equipment until collected (which on its wording covers SMS); advertising is any form of communication intended to promote, directly or indirectly, the goods, services or image of an undertaking, organisation or person pursuing a commercial, industrial or craft activity or a regulated profession; information giving direct access to the activity (such as a domain name or e-mail address) and communications compiled independently, in particular without financial consideration, are not in themselves advertising. A service provider is any natural or legal person providing an information-society service, i.e. a service normally provided for remuneration, at a distance, by electronic means and at the individual request of a recipient.","evidenceIds":["e2","e3","e5","e6","e7","e8","e4","e9"]},{"text":"Scope: art. XII.13 sits in Book XII, Title 1, Chapter 4 (advertising). Title 1 regulates certain legal aspects of information-society services and does not apply to taxes, to questions concerning those services that are governed by the legislation protecting privacy and the processing of personal data, to cartel law, nor to the notarial, court-representation and gambling services listed in art. XII.1, par. 2.","evidenceIds":["e10","e11","e12"]},{"text":"A service provider established in Belgium must meet the requirements applicable in Belgium (art. XII.3, first paragraph). The internal-market clause of art. XII.3 does not apply to the permissibility of unsolicited advertising by electronic mail (art. XII.4, third paragraph, 5°; the archive extraction labels that passage XII.3).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Art. XII.13 was inserted by the Act of 15 December 2013 (art. 3) and is in force from 31 May 2014.","evidenceIds":["e15"]}],"limitations":["Research package rq-ddb773a439f7cab7b071586ca91b4b58 (art. XII.13); scope, definition and internal-market passages added in the LR5 improvement.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date and any later amendment were not verified against the Belgian Official Gazette. The Justel markers show art. XII.13 unchanged since its insertion by the Act of 15 December 2013.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-word. Read the original article before relying on the wording.","Transitional rules: art. XII.13 was inserted by art. 3 of the Act of 15 December 2013 and applies from 31 May 2014; it took over the rules of art. 14 of the Act of 11 March 2003 on certain legal aspects of information-society services. Neither that Act nor the Act of 15 December 2013 (with any transitional provision on existing consents, address lists and implementing decrees) is archived, so how consents or lists gathered before 31 May 2014 are treated is unknown.","The text does not say what form the proof takes or how long it must be kept. How par. 4 applies to advertising sent without consent under an exemption of the royal decree of 4 April 2003 is not settled by the text; the report to the King on that decree reads that the sender must in any case prove that it is exempt (p-2838eedf27730e3cd0555d29), which is explanation, not operative text.","The text addresses the dienstverlener (art. I.18, 3°: a natural or legal person providing an information-society service, defined in I.18, 1°). Art. XII.12 speaks of advertising that forms part of or itself constitutes an information-society service, and art. XV.120 punishes 'those who send advertising by electronic mail' in breach of art. XII.13; treating any undertaking, such as a construction company, that e-mails its own advertising as covered is an interpretation, not stated in so many words.","Sanctions (context, not part of this rule): art. XV.120 (p-68957417207ae746d1e8a67b) punishes with a level 3 sanction those who send advertising by electronic mail in breach of art. XII.13, and art. XV.121 (p-e01e7e8d83b1b67a5008a34a) with a level 4 sanction those who breach art. XII.13 in bad faith; the levels are defined in art. XV.70. Enforcement practice was not researched.","Art. XII.1, par. 1 says Chapter 4 (which holds art. XII.13) partly transposes Directive 2009/136/EC, which amended Directive 2002/58/EC; art. XII.1, par. 2, 2° excludes from Title 1 questions governed by the privacy and data-protection legislation. How this exclusion bears on art. XII.13, and the overlap with the GDPR and the Data Protection Authority's guidance, were not researched.","For Flie: a future mailing feature would need to keep evidence of each recipient's consent (when, how, for what); retention periods are not set by this article and would need a separate legal basis.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa, which two blind Opus initial reviews (run-lr5-opus-w7-01ed-a and -b, package lp-01ed28393ed2074e575c474c) found bundled independently amendable rules; this record states one of them (the burden of proof of par. 4). The definitions of art. I.18 for Book XII, the Title 1 scope and exclusions of art. XII.1, par. 2 and the transitional position are now stated. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e15"],"note":"Start that Justel shows for the insertion of Art. XII.13 of the Code of Economic Law by the Act of 15 December 2013, and of the quoted definitions and scope articles of Book XII. No later marker touches the quoted parts. That Act and its transitional rules are not archived; an earlier Act (11 March 2003) held similar rules before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived texts."},{"type":"DEPENDS_ON","target":"lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca","evidenceIds":["e1"],"note":"The proof concerns the request (consent) required by the par. 1 prohibition."}]}
```

## lk-99cfb7f5-e416-4cc3-99ed-5933ade71222

- inputSha256: `2e35300eb8fa644de57f40fe6f14ca297f98c07d3a16c6ee7c652ab07a0d4b9d`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-6b486450fa2c0652d6ea10fd (context), economic-law-code-2013/p-f7c4804c10787c0c09983f33 (cited), economic-law-code-2013/p-048ca0d4969ab32f1fcc952e (context), economic-law-code-2013/p-3299c313776b34f9ddcdf3b9 (context), economic-law-code-2013/p-0b5f32578c84bcbf56762c5b (cited), economic-law-code-2013/p-d7075bb4c2744bd5b5d01845 (cited), economic-law-code-2013/p-5e31d9180c5f305c5825fb75 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99cfb7f5-e416-4cc3-99ed-5933ade71222","kind":"obligation","title":"Where a consumer wants services (or non-prepackaged water, gas, electricity or district heating) under a distance contract with a payment obligation to start during the withdrawal period, the enterprise requires an express request and asks the consumer to acknowledge losing the withdrawal right once the contract is fully performed (Code of Economic Law art. VI.46 § 8)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"Wanneer de consument wenst dat de verrichting van diensten"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"en de overeenkomst voor de consument een betalingsverplichting inhoudt"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt en verzoekt de onderneming de consument te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"(3)<W 2022-05-08/01, art. 18, 107; Inwerkingtreding : 28-05-2022>"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-0b5f32578c84bcbf56762c5b","quote":"is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-0b5f32578c84bcbf56762c5b","quote":"is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-d7075bb4c2744bd5b5d01845","quote":"Deze afdeling is van toepassing op overeenkomsten die geen betrekking hebben op financi"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-d7075bb4c2744bd5b5d01845","quote":"(1)<Ingevoegd bij W 2026-07-19/05, art. 8, 147; Inwerkingtreding : 14-08-2026>"}],"actor":{"text":"An enterprise that concluded a distance contract with a consumer who wants performance to start during the withdrawal period.","evidenceIds":["e1"]},"action":{"text":"Requires the consumer to make an express request and asks the consumer to acknowledge that, once the enterprise has fully performed the contract, the consumer will no longer have a withdrawal right.","evidenceIds":["e3"]},"conditions":[{"text":"The consumer wishes the performance of services, or the supply of water, gas or electricity not put up for sale in a limited volume or set quantity, or of district heating, to begin during the withdrawal period of art. VI.47 § 2.","evidenceIds":["e1"]},{"text":"The contract places a payment obligation on the consumer.","evidenceIds":["e2"]}],"exceptions":[{"text":"Chapter 2 (distance contracts) does not apply to contracts drawn up by a notary or bailiff as public officer or to legal assistance by a lawyer (art. VI.44/2 §§ 1 and 2); Section 2, which holds art. VI.46, covers distance contracts that do not concern financial services (art. VI.44/4, inserted by W 2026-07-19/05 with effect from 14 August 2026).","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"§ 8 in its current wording was inserted by the Act of 8 May 2022 (W 2022-05-08/01, art. 18), in force 28 May 2022 according to the note; that Act's transitional provisions are not archived.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-bcf01f3e-67fa-4d33-9a00-8553989ccadc; passages: p-f7c4804c10787c0c09983f33, p-0b5f32578c84bcbf56762c5b, p-d7075bb4c2744bd5b5d01845.","The consequences of the request are in arts. VI.51 §§ 3-4 (proportionate payment on withdrawal) and VI.53, 1° (no withdrawal after full performance), held in separate records (for example lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6 and lk-e0725af2-ec2d-4281-a50c-d75289a66a8b). The confirmation duty of § 7 is lk-f2fc2792-cd1c-4de6-9a52-138532668e7b.","For Flie: a work order for a private customer whose contract was concluded at a distance could record the customer's express request to start early; Flie must not treat a recorded request as proof that the legal conditions were met.","Applies to contracts between an enterprise and a consumer; whether a given customer (for example a private homeowner acting partly for a business) is a consumer under arts. I.1 and I.8 is not established here.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-bcf01f3e-67fa-4d33-9a00-8553989ccadc, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.46 § 8 express request and acknowledgement before early start. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-14","evidenceIds":["e8","e4"],"note":"Latest start among the parts this record states: Art. VI.44/4 of the Code of Economic Law and the present scope wording of Art. VI.44/2 (Act of 19 July 2026). The duty in Art. VI.46 § 8 has its present wording since 28 May 2022. The transitional rules of the Act of 19 July 2026 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-bcf01f3e-67fa-4d33-9a00-8553989ccadc","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.46 § 8 express request and acknowledgement before early start."}]}
```

## lk-a022330b-2e4e-42cc-8ede-127c68b6860f

- inputSha256: `bcb413f275f51a87a23394aa0f11fd8554c63d6e6658d3a1d8433a1ad2b9f726`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-cd624a594323484348e4f2e8 (context), economic-law-code-2013/p-973bc229c44a534bfe2858a2 (cited), economic-law-code-2013/p-6d8df4f7a057398820f3eded (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a022330b-2e4e-42cc-8ede-127c68b6860f","kind":"definition","title":"Chapter 9 of Book VI Title 3 (tacit renewal of consumer contracts, art. VI.91) also applies to contracts between an enterprise and an association of co-owners whose common-part shares are 75% or more allotted to lots that cannot have a professional use (Code of Economic Law art. VI.90/1, from 31 March 2024)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-973bc229c44a534bfe2858a2","quote":"Dit hoofdstuk is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-973bc229c44a534bfe2858a2","quote":"bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-973bc229c44a534bfe2858a2","quote":"waarvan vijfenzeventig procent of meer van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die geen professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-973bc229c44a534bfe2858a2","quote":"HOOFDSTUK 9. - [1 Verlenging van overeenkomsten"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-973bc229c44a534bfe2858a2","quote":"(1)<Ingevoegd bij W 2024-02-09/19, art. 21, 129; Inwerkingtreding : 31-03-2024>"}],"actor":{"text":"Scope rule, not a duty: it concerns an enterprise contracting with an association of co-owners (vereniging van mede-eigenaars, Civil Code art. 3.86) of a building or group of buildings in forced co-ownership.","evidenceIds":["e1","e2"]},"action":{"text":"Chapter 9 of Title 3 (renewal of contracts, art. VI.91) also applies to contracts between an enterprise and such an association where 75% or more of its shares in the common parts are allotted to lots that, under the statutes of the co-ownership, cannot have a professional use.","evidenceIds":["e1","e4","e3"]},"timing":[{"text":"Inserted by the Act of 9 February 2024 (W 2024-02-09/19), in force 31 March 2024 according to the note; that Act's transitional provisions are not archived, so whether the extension applies to contracts concluded (or renewed) before 31 March 2024 is unknown.","evidenceIds":["e5"]}],"quantities":[{"text":"75% or more of the shares in the common parts allotted to lots that cannot have a professional use.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-a9ce7f43-bdbe-4444-aef8-95df8cf1c717; passages: p-973bc229c44a534bfe2858a2.","The text extends only Chapter 9 (art. VI.91: renewal-clause form, termination after renewal and, from 1 May 2027, the pre-renewal warning); it does not treat the association as a consumer for other chapters. The parallel extension of Chapter 6 (unfair terms, art. VI.81/1) is lk-47096dfb-4378-4964-9d74-22a0592bdea5 and the business-to-business Title 3/1 extension (art. VI.91/1 § 3) is lk-f3a2e667-6616-4dfa-9879-69300bb46639.","Whether a lot 'cannot have a professional use' follows from the statutes of the co-ownership (overeenkomstig de statuten); Flie must not derive the classification automatically. A customer record for an association of co-owners could hold the company's own classification to choose the applicable contract template.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","LR5 improvement 2026-12-16: split from the compound record lk-a9ce7f43-bdbe-4444-aef8-95df8cf1c717, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.90/1 extension of the consumer tacit-renewal chapter to associations of co-owners. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-31","evidenceIds":["e5"],"note":"Start that Justel shows for the insertion of Art. VI.90/1 of the Code of Economic Law. The transitional rules of the Act of 9 February 2024 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a9ce7f43-bdbe-4444-aef8-95df8cf1c717","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.90/1 extension of the consumer tacit-renewal chapter to associations of co-owners."}]}
```

## lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48

- inputSha256: `65eb2333e8f86672ccdf76b07bda0433337421bbf17007874e1fb3fe0323a986`
- dependencyDigests: `{"lk-a44e4890-285f-4c21-b672-bd07dcd46028": "4390cf87799506122578bca4522f2789b503578eb26c5ae0f75461118e80995f"}`
- passages: economic-law-code-2013/p-9705091efaebe8b9f3f9b9b6 (context), economic-law-code-2013/p-8e598df035314ef254f43f61 (cited), economic-law-code-2013/p-1ec90dd67be181151bc14ea9 (cited), economic-law-code-2013/p-a121b574fb87538e789f2366 (context), economic-law-code-2013/p-819cbbcc8e4520ada908e9fb (context), economic-law-code-2013/p-65502869e973baea7c45e924 (cited), economic-law-code-2013/p-1c4549321d079c17dc2a3431 (context), economic-law-code-2013/p-19a6cad51a92b5b1c757de61 (context), economic-law-code-2013/p-eb21379f0360e6394b80a747 (cited), economic-law-code-2013/p-ef3e957016008f2336def534 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48","kind":"exception","title":"A consumer cannot withdraw from an off-premises service contract once the service is fully performed; where the consumer must pay, only if performance began with the consumer's prior express consent and acknowledgement of losing the right on full performance (Code of Economic Law art. VI.73, 1°)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-1ec90dd67be181151bc14ea9","quote":"(3)<W 2022-05-08/01, art. 28, 107; Inwerkingtreding : 28-05-2022>"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Dit hoofdstuk is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Dit hoofdstuk is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"Vallen niet onder de toepassing van dit hoofdstuk:"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"de verzekeringsovereenkomsten;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek."}],"actor":{"text":"A consumer who concluded an off-premises service contract.","evidenceIds":["e1","e2"]},"action":{"text":"Cannot exercise the art. VI.67 withdrawal right after the service has been fully performed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where the contract places a payment obligation on the consumer: performance began with the consumer's prior express consent, and the consumer acknowledged losing the withdrawal right once the enterprise has fully performed the contract.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Chapter 3 (off-premises contracts) does not apply to contracts drawn up by a notary or bailiff as public officer or to legal assistance by a lawyer (art. VI.63/1), nor to the contracts listed in art. VI.66 § 1 (daily household deliveries on regular rounds, insurance contracts, charitable sales up to 50 euro, credit agreements under Book VII).","evidenceIds":["e5","e6","e7","e8","e9"]}],"timing":[{"text":"Item 1° in its current wording was inserted by the Act of 8 May 2022 (W 2022-05-08/01, art. 28), in force 28 May 2022 according to the note; that Act's transitional provisions are not archived, so the wording applying to contracts concluded before 28 May 2022 is unknown.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-d88fc745-93ff-4101-8a8c-4db10ba9586f; passages: p-8e598df035314ef254f43f61, p-1ec90dd67be181151bc14ea9, p-65502869e973baea7c45e924, p-eb21379f0360e6394b80a747.","The request for early start in off-premises contracts is governed by art. VI.65 (not stated here).","The enterprise must state in the pre-contract information that no withdrawal right exists or the circumstances in which it is lost (art. VI.64 § 1, 10°; lk-c2bbe524-2668-4e03-b520-33d2b4285f01); that is a separate duty, not a condition of this exception.","Applies to contracts between an enterprise and a consumer; whether a given customer (for example a private homeowner acting partly for a business) is a consumer under arts. I.1 and I.8 is not established here.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-d88fc745-93ff-4101-8a8c-4db10ba9586f, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.73, 1° exclusion for fully performed services. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-05-28","evidenceIds":["e4"],"note":"Start of the present wording of Art. VI.73, 1° of the Code of Economic Law (Act of 8 May 2022), the latest start among the quoted parts. The exclusions of Arts. VI.63/1 and VI.66 are older. The transitional rules of the Act of 8 May 2022 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d88fc745-93ff-4101-8a8c-4db10ba9586f","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.73, 1° exclusion for fully performed services."},{"type":"EXCEPTION_TO","target":"lk-a44e4890-285f-4c21-b672-bd07dcd46028","evidenceIds":["e1","e2"],"note":"Excludes the art. VI.67 withdrawal right for fully performed services."}]}
```

## lk-ac5ac52b-73bb-427e-9ce2-a408a4289e64

- inputSha256: `7a529d0d392505194c29df19d715859552cf48cbc69b252b7ebde6cc00601686`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-f8fde98792cb28d44d224b67 (context), economic-law-code-2013/p-3299c313776b34f9ddcdf3b9 (cited), economic-law-code-2013/p-0b5f32578c84bcbf56762c5b (context), economic-law-code-2013/p-313d245bffc3ef5887f2fc70 (context), economic-law-code-2013/p-b22bcd3fec80b18d410e62d9 (cited), economic-law-code-2013/p-825d0495f832d82105e065a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac5ac52b-73bb-427e-9ce2-a408a4289e64","kind":"prohibition","title":"An enterprise may not charge consumers more for a payment method than the cost it bears, and a payee may not charge the payer a fee for using a payment instrument or SEPA transfer and direct debit services (Code of Economic Law arts. VI.42 and VII.30 § 3)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-3299c313776b34f9ddcdf3b9","quote":"de onderneming verboden om consumenten voor het gebruik van een bepaald betaalmiddel vergoedingen aan te rekenen die de kosten voor de onderneming als gevolg van het gebruik van dit middel overschrijden."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-3299c313776b34f9ddcdf3b9","quote":"Onverminderd de artikelen VII.3"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-b22bcd3fec80b18d410e62d9","quote":"Het is de begunstigde verboden om aan de betaler een vergoeding te vragen voor het gebruik van een bepaald betaalinstrument en voor betalingsdiensten waarop verordening (EU) 260/2012 van toepassing is."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-b22bcd3fec80b18d410e62d9","quote":"(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-3299c313776b34f9ddcdf3b9","quote":"(2)<W 2019-05-02/28, art. 6, 077; Inwerkingtreding : 01-06-2019>"}],"actor":{"text":"An enterprise receiving payment from a consumer (art. VI.42) and any payee receiving a payment (art. VII.30 § 3).","evidenceIds":["e1","e3"]},"action":{"text":"Does not charge a consumer fees for a payment method above its own cost of that method, and, as payee, does not ask the payer any fee for using a particular payment instrument or for payment services covered by Regulation (EU) 260/2012.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Art. VI.42 applies without prejudice to arts. VII.3 § 1 11° and VII.30 § 3, so the stricter payee ban in art. VII.30 § 3 prevails where it applies.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. VII.30 in its current wording in force from 9 August 2018 according to the amendment note.","evidenceIds":["e4"]}],"limitations":["Research packages rq-077921129c6531e832feb9dd8bb9659b (art. VI.42) and rq-5959bebfdc92a274c50338b4f544cb8a (art. VII.30). Art. VII.3 § 1 11° and Regulation (EU) 260/2012 were not read; which instruments fall under 'betaalinstrument' (art. I.9) was not checked.","Art. VII.29 lets parties derogate from some Book VII provisions where the payment service user is not a consumer; its list names VII.30 § 1, not § 3, but the parties meant are the provider and the user, so its effect on a payee's surcharge to a business customer was not analysed.","For Flie: invoices and payment instructions prepared by Flie should not add a payment-method surcharge; Flie does not process payments.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-01","evidenceIds":["e4","e5"],"note":"Start of the opening words of Art. VI.42 of the Code of Economic Law that give priority to Arts. VII.3 § 1, 11° and VII.30 § 3 (Act of 2 May 2019), the latest marker in the quoted parts. The ban of Art. VI.42 itself applies from 31 May 2014 and Art. VII.30 § 3 from 9 August 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b38a34f3-7f17-4570-94f9-496490b89a75

- inputSha256: `6dfec7930593c4a11ed5b2fb6a49bd883344697c0e187ae559c19a50a23755a4`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-32a9b4fde55e8fc439d0ceef (context), economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (cited), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b38a34f3-7f17-4570-94f9-496490b89a75","kind":"exception","title":"Applying art. 2(2) of eIDAS, all components for electronic signatures, registered delivery, timestamps and archiving that a Belgian administrative authority supplies, free or for payment, in performing tasks entrusted to it by or under a law are excluded from Regulation (EU) No 910/2014, from Book XII Title 2 of the Code of Economic Law and its annexes, but arts. 25(1), 41(1) and 43(1) of the regulation still apply to the signature, registered-delivery and timestamp components (Code of Economic Law art. XII.24 § 3)","jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Bij toepassing van artikel 2, paragraaf 2, van verordening 910/2014 worden alle componenten die gebruikt worden voor elektronische handtekeningen, elektronische aangetekende zendingen, elektronische tijdstempel en elektronische archivering, die gratis of tegen betaling worden geleverd door een administratieve overheid in de zin van artikel 14 van de wetten op de Raad van State"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"in uitvoering van de opdrachten die hen zijn toevertrouwd door of krachtens een wet, uitgesloten van het toepassingsgebied van verordening 910/2014, van deze titel en van zijn bijlagen."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Echter, de artikelen 25, paragraaf 1, 41, paragraaf 1, en 43, paragraaf 1, van verordening 910/2014, zijn van toepassing op de componenten gebruikt voor elektronische handtekeningen, elektronische aangetekende zendingen en elektronische tijdstempel, als bedoeld in het eerste lid."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Ingevoegd bij W 2016-07-21/40, art. 5, 037; Inwerkingtreding : 28-09-2016"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a6bb4307c7c4ecf0a7782f2d","quote":"Deze titel legt bepaalde regels vast ter aanvulling van verordening 910/2014 in verband met het juridisch kader voor diensten van elektronische handtekening, elektronisch zegel, elektronische archivering, elektronische aangetekende zending en elektronische tijdstempel, verleend door een vertrouwensdienstverlener die in Belgi"}],"actor":{"text":"An administrative authority within the meaning of art. 14 of the laws on the Council of State, coordinated on 12 January 1973, that supplies such components, and the parties using or relying on them.","evidenceIds":["e1"]},"action":{"text":"Components used for electronic signatures, electronic registered delivery, electronic timestamps and electronic archiving supplied by such an authority are excluded from the scope of Regulation (EU) No 910/2014, of Book XII Title 2 and of its annexes.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The components are supplied free of charge or for payment by an administrative authority within the meaning of art. 14 of the coordinated laws on the Council of State.","evidenceIds":["e1"]},{"text":"The components are supplied in performing tasks entrusted to the authority by or under a law.","evidenceIds":["e2"]},{"text":"Context: Title 2 supplements the regulation for services provided by a trust service provider established in Belgium (art. XII.24 § 2); § 3 states the national application of art. 2(2) of the regulation.","evidenceIds":["e5","e1"]}],"exceptions":[{"text":"Arts. 25(1), 41(1) and 43(1) of Regulation (EU) No 910/2014 still apply to the excluded components used for electronic signatures, electronic registered delivery and electronic timestamps (not to archiving components) (art. XII.24 § 3, second sentence). What those articles provide is not restated here.","evidenceIds":["e3"]}],"timing":[{"text":"In force from 28 September 2016 (inserted by the Act of 21 July 2016, art. 5; commencement by royal decree of 14 September 2016 according to the Justel note). The paragraph contains no transitional rule; the Act of 21 July 2016 and the commencement decree are not archived, so any transitional provision stays unknown.","evidenceIds":["e4"]}],"limitations":["Research package rq-11c4b835759d407027c87cf02a655f4b; passage p-a6bb4307c7c4ecf0a7782f2d.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Whether this national exclusion is compatible with art. 2(2) of the regulation (closed systems), and which public-authority components (for example identity-card certificates) qualify, was not assessed.","The administrative-authority exclusion concerns components supplied by public authorities, not a private construction company's own sign-offs. Relevant to Flie only where a company relies on a public authority's signature, registered-delivery or timestamp component. This is an interpretation.","LR5 improvement 2026-12-16: split from the compound record lk-3ef2926c-b350-46cc-ad02-8f6f0ebb6e0c, which two blind Opus final reviews (run-lr5-opus-w7-0279-fin-b; MINOR in -fin-a, package lp-2e2854998dd64ea1613824bb) found joined independently triggered rules; quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-28","evidenceIds":["e4"],"note":"Start that Justel shows for the insertion of Art. XII.24 of the Code of Economic Law by the Act of 21 July 2016 (commencement by royal decree of 14 September 2016). The quoted parts carry no later marker. That Act and its transitional rules are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-3ef2926c-b350-46cc-ad02-8f6f0ebb6e0c","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: the Belgian application of art. 2(2) in Code of Economic Law art. XII.24 § 3, with its carve-back."},{"type":"IMPLEMENTS","target":"lk-7d89509f-785e-4b54-bbf9-a097e17074cb","evidenceIds":["e1"],"note":"Art. XII.24 § 3 opens 'Bij toepassing van artikel 2, paragraaf 2, van verordening 910/2014'."}]}
```

## lk-b7e59632-6ddd-4052-be37-10e27be73be2

- inputSha256: `e106e606d1ad94c00702bcafa066f95e75d98f0a91ba3a8df7ce47cea1f31b1a`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-ddd2a2974a171c7cce45c4b3 (context), economic-law-code-2013/p-6a79504a037d4e8f25445f86 (cited), economic-law-code-2013/p-8a5ddb8ad644715bc9a5b508 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7e59632-6ddd-4052-be37-10e27be73be2","kind":"deadline","title":"Code of Economic Law art. III.88: accounting books are kept for seven years from 1 January of the year following the closing","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-6a79504a037d4e8f25445f86","quote":"moeten hun boeken bewaren gedurende zeven jaar, te rekenen van de eerste januari van het jaar dat op de afsluiting volgt."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-6a79504a037d4e8f25445f86","quote":"(2)<W 2018-04-15/14, art. 84, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"Enterprises with an accounting obligation under art. III.82.","evidenceIds":["e1"]},"action":{"text":"Keeps its accounting books for seven years.","evidenceIds":["e1"]},"timing":[{"text":"The seven years run from 1 January of the year following the closing (of the financial year). Current wording (“boekhoudplichtige ondernemingen”) since 1 November 2018.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"7 years.","evidenceIds":["e1"]}],"limitations":["Research package rq-30571bc3e8fddd56a955b8139a6aa80a.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Tax law sets its own retention and assessment periods, which may require keeping books longer; they were not analysed. For orientation only: art. 94 of the Act of 18 December 2025 (act-2025-12-18-various-tax, p-d62972f581b5e11149b3c3d6) rewrites Income Tax Code art. 354 to four years for a missing, late or complex return and seven years in case of fraud, counted from 1 January of the assessment year; the consolidated Income Tax Code is not archived (second reading of 9 December 2026: the earlier wording “up to seven or ten years” was not supported by that text).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e2"],"note":"Start of the words \"boekhoudplichtige ondernemingen\" in Art. III.88 of the Code of Economic Law (Act of 15 April 2018). The seven-year period carries the older note of 9 May 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bde6ae5c-0b64-4ca1-82d7-de24809e2f6f

- inputSha256: `087c2c9244f6004a74ba6d8997e61af996cdb4116262cb3a75a6f7aa0be8121e`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-6d8df4f7a057398820f3eded (cited), economic-law-code-2013/p-33928fffd760cb8a5204a764 (cited), economic-law-code-2013/p-f6a9eae3ff6fcaf681a8230a (cited), economic-law-code-2013/p-973bc229c44a534bfe2858a2 (context), economic-law-code-2013/p-681bf3454a2014e4680937cc (context), economic-law-code-2013/p-1e56f34efb6f6a7d0712dd74 (context), economic-law-code-2013/p-bc1ca7e20f616f0e229e9bbb (cited), economic-law-code-2013/p-da731f6f2779a552d2467c27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bde6ae5c-0b64-4ca1-82d7-de24809e2f6f","kind":"prohibition","title":"In contracts between enterprises (other than public contracts and financial services), terms giving one party an irrevocable commitment while the enterprise's performance depends on a condition within its sole will, a unilateral right to interpret the contract, a waiver of all remedies in a dispute or irrebuttable acceptance of terms the other party could not actually read before conclusion are always unfair, prohibited and void (Code of Economic Law arts. VI.91/4 and VI.91/6, from 1 December 2020)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"te voorzien in een onherroepelijke verbintenis van de andere partij terwijl de uitvoering van de prestaties van de onderneming onderworpen is aan een voorwaarde waarvan de verwezenlijking uitsluitend afhankelijk is van haar wil"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"de onderneming het eenzijdige recht te geven om een of ander beding van de overeenkomst te interpreteren"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"in geval van betwisting, de andere partij te doen afzien van elk middel van verhaal tegen de onderneming"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"op onweerlegbare wijze de kennisname of de aanvaarding van de andere partij vast te stellen met bedingen waarvan deze niet daadwerkelijk kennis heeft kunnen nemen v"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Deze titel is niet van toepassing op overheidsopdrachten en op de overeenkomsten die eruit voortvloeien."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"Elk onrechtmatig beding is verboden en nietig. De overeenkomst blijft bindend voor de partijen indien ze zonder de onrechtmatige bedingen kan blijven voortbestaan."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Deze titel is niet van toepassing op financi�le diensten."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"De Koning kan, bij een in Ministerraad overlegd besluit, bepaalde bepalingen van deze titel van toepassing verklaren op de overheidsopdrachten en de overeenkomsten die eruit voortvloeien die hij bepaalt."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"TITEL 3/1. [1 - Overeenkomsten gesloten tussen ondernemingen]1"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"Deze titel is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"(2)<W 2024-02-09/19, art. 22, 129; Inwerkingtreding : 31-03-2024>"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"(1)<Ingevoegd bij W 2019-04-04/53, art. 17, 080; Inwerkingtreding : 01-12-2020>"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-33928fffd760cb8a5204a764","quote":"Zijn onrechtmatig, de bedingen die ertoe strekken :"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-bc1ca7e20f616f0e229e9bbb","quote":"van artikel VI.91/4 betreffende de in elk geval onrechtmatige bedingen in overeenkomsten gesloten tussen ondernemingen"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-f6a9eae3ff6fcaf681a8230a","quote":"de artikelen VI.91/4 en VI.91/5 aanvullen."}],"actor":{"text":"An enterprise contracting with another enterprise (for example a main contractor with a subcontractor or supplier), or with an association of co-owners of a building in forced co-ownership in which more than 25% of the shares in the common parts belong to lots that may have a professional use under the statutes.","evidenceIds":["e16","e12","e13"]},"action":{"text":"Does not use terms that aim to: (1) provide for an irrevocable commitment of the other party while the enterprise's performance is subject to a condition whose fulfilment depends solely on its will; (2) give the enterprise the unilateral right to interpret any term of the contract; (3) in a dispute, make the other party waive every means of recourse against the enterprise; (4) irrebuttably establish the other party's knowledge or acceptance of terms it could not actually read before concluding the contract. Consequence: such a term is prohibited and void and the contract remains binding if it can continue without it (art. VI.91/6); breach of art. VI.91/4 is also listed among the offences punished with a level-2 sanction by art. XV.83.","evidenceIds":["e16","e2","e3","e4","e5","e7","e17","e18"]},"exceptions":[{"text":"Title 3/1 does not apply to financial services (unless extended by royal decree on advice of the National Bank and the FSMA) nor to public contracts and contracts arising from them (unless extended by royal decree deliberated in the Council of Ministers).","evidenceIds":["e6","e10","e11"]}],"timing":[{"text":"Art. VI.91/4 inserted with effect from 1 December 2020 according to the amendment notes; the co-ownership extension of art. VI.91/1 § 3 since 31 March 2024.","evidenceIds":["e15","e14"]}],"limitations":["Transition: Title 3/1 was inserted by the Act of 4 April 2019 with effect from 1 December 2020 (Justel notes); the transitional rule of that Act (which contracts concluded, renewed or amended before 1 December 2020 are covered) is not in the Code text, that Act is not archived, and the point stays unknown. The co-ownership extension of art. VI.91/1 § 3 applies since 31 March 2024 (Act of 9 February 2024, art. 22); its transitional effect on existing contracts was not read and stays unknown.","Art. VI.91/7 allows the King to complete arts. VI.91/4 and VI.91/5 for designated sectors or product categories; no such royal decree was read, so whether further blacklisted terms apply to construction contracts stays unknown.","The level-2 fine and its reading under Criminal Code art. 78 are stated in the art. XV.83 record (lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88), not here. The general test of art. VI.91/3 and the grey list of art. VI.91/5 are separate records.","For Flie: subcontracting and supplier templates are the company's own; Flie may store them but provides no unfair-terms review. Public works contracts are outside this title.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","LR5 improvement 2026-12-16: split from lk-96d2302b-1924-4272-ae8c-9ff5e1b12873, which a blind Opus initial review (run-lr5-opus-w9-9ae3-b, package lp-9ae33530616fa4a69898429a) found joined the general unfairness test of art. VI.91/3 and the blacklist of art. VI.91/4, with different triggers and penalties, and filed the nullity of art. VI.91/6 as a condition; this record states the blacklist, with nullity as the consequence and the co-ownership extension of art. VI.91/1 § 3. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-31","evidenceIds":["e14","e15"],"note":"Latest start among the parts this record states: the extension to associations of co-owners (Art. VI.91/1 § 3 of the Code of Economic Law), in force 31 March 2024. For contracts between enterprises Art. VI.91/4 (with Art. VI.91/6) applies from 1 December 2020. The sanction in Art. XV.83, 12°/1 applies from 21 December 2023. The transitional rules of the Acts of 4 April 2019 and 9 February 2024 are not archived, so the effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-96d2302b-1924-4272-ae8c-9ff5e1b12873","evidenceIds":["e2"],"note":"Atomic successor: art. VI.91/4 blacklist with the art. VI.91/6 consequence."}]}
```

## lk-c11455a0-1a9b-483b-ac87-b9e30d4e4ebf

- inputSha256: `76f58c9e51a66fe1143728c7d7178220b40a9a440833c80a21fd56737a0d88aa`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (context), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (cited), economic-law-code-2013/p-de7349e7f22560d539a160b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c11455a0-1a9b-483b-ac87-b9e30d4e4ebf","kind":"prohibition","title":"Unless a statute provides otherwise, no one can be obliged to perform juridical acts electronically (Code of Economic Law art. XII.25 § 1)","jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"Behoudens andersluidende wettelijke bepalingen kan niemand verplicht worden rechtshandelingen te stellen via elektronische weg."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"Ingevoegd bij W 2016-07-21/40, art. 7, 037; Inwerkingtreding : 28-09-2016"}],"actor":{"text":"Any person or undertaking that wants a counterparty, such as a client, subcontractor or worker, to perform a juridical act (for example signing, accepting or terminating) by electronic means.","evidenceIds":["e1"]},"action":{"text":"Cannot oblige the other person to perform the juridical act electronically unless a statutory provision provides otherwise; a non-electronic route must remain available.","evidenceIds":["e1"]},"exceptions":[{"text":"A statutory provision may impose the electronic route.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 28 September 2016 (law of 21 July 2016).","evidenceIds":["e2"]}],"limitations":["Research package rq-11c4b835759d407027c87cf02a655f4b.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","The article concerns juridical acts (rechtshandelingen); whether recording attendance, accepting a work order or confirming a time entry is a juridical act was not analysed. Employment-law rules on electronic employment contracts, electronic payslips and social documents may provide otherwise and were not read.","For Flie: where a client or worker refuses an electronic signature or acceptance, the company may need a paper alternative. This reading is unreviewed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-28","evidenceIds":["e2"],"note":"Start that Justel shows for the insertion of Art. XII.25 of the Code of Economic Law by the Act of 21 July 2016 (commencement by royal decree of 14 September 2016). The quoted parts carry no later marker. That Act and its transitional rules are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c2bbe524-2668-4e03-b520-33d2b4285f01

- inputSha256: `4bab37317e8cf8705c2cd058f137e36004c53be38696ca9d77069afa6dc46504`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-65502869e973baea7c45e924 (context), economic-law-code-2013/p-1c4549321d079c17dc2a3431 (cited), economic-law-code-2013/p-1573eae39ef6933e42bf803b (cited), economic-law-code-2013/p-19a6cad51a92b5b1c757de61 (context), economic-law-code-2013/p-8a6dc9d49d3bff09a1971de9 (context), economic-law-code-2013/p-225c6129bd1ec0e7c707cc0c (cited), economic-law-code-2013/p-4da9f3fe8c3d51afedf4682c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2bbe524-2668-4e03-b520-33d2b4285f01","kind":"obligation","title":"Before a consumer is bound by an off-premises contract (for example signed at the customer's home), the enterprise gives the listed information, including identity, address, total price, withdrawal conditions with the model form or the absence of a withdrawal right; it bears the burden of proof (Code of Economic Law art. VI.64)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-1c4549321d079c17dc2a3431","quote":"Voordat de consument door een buiten verkoopruimten gesloten overeenkomst, daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-1c4549321d079c17dc2a3431","quote":"de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-1c4549321d079c17dc2a3431","quote":"de totale prijs van de goederen of diensten, met inbegrip van alle belastingen"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-1c4549321d079c17dc2a3431","quote":"wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.69"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-1c4549321d079c17dc2a3431","quote":"indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.73, de informatie dat de consument geen herroepingsrecht heeft"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-1573eae39ef6933e42bf803b","quote":"De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-1573eae39ef6933e42bf803b","quote":"draagt de consument deze lasten of kosten niet."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-1573eae39ef6933e42bf803b","quote":"het door de consument te betalen bedrag niet meer dan 200 euro bedraagt"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-225c6129bd1ec0e7c707cc0c","quote":"die wordt gesloten in gelijktijdige fysieke aanwezigheid van de onderneming en de consument op een andere plaats dan de verkoopruimten van de onderneming"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-1573eae39ef6933e42bf803b","quote":"(4)<W 2026-07-22/06, art. 10, 148; Inwerkingtreding : 27-09-2026>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-1c4549321d079c17dc2a3431","quote":"desgevallend, het bestaan en de voorwaarden van waarborgsommen of andere financi"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-1c4549321d079c17dc2a3431","quote":"het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-1c4549321d079c17dc2a3431","quote":"alsmede het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-1573eae39ef6933e42bf803b","quote":"De Koning kan, wat de overeenkomsten betreft waarbij de consument uitdrukkelijk om de diensten bij de onderneming heeft verzocht met het oog op het verrichten van herstellings- of onderhoudswerken"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-1573eae39ef6933e42bf803b","quote":"vrijstellingen vaststellen op de in paragraaf 1 bedoelde informatieverplichting"}],"actor":{"text":"An enterprise concluding an off-premises contract with a consumer, that is a contract concluded in the simultaneous physical presence of both at a place other than the enterprise's business premises (among other cases).","evidenceIds":["e1","e9"]},"action":{"text":"Gives the consumer, clearly and comprehensibly before the consumer is bound, the information listed in art. VI.64 § 1, including its identity and company number, its geographic address, telephone number and e-mail address, the total price including all taxes, the existence and conditions of deposits or other financial guarantees, the conditions, deadline and procedure for withdrawal with the model withdrawal form, or the information that no withdrawal right exists.","evidenceIds":["e1","e2","e3","e11","e4","e5","e12","e13"]},"conditions":[{"text":"The enterprise bears the burden of proving that it complied with the information requirements.","evidenceIds":["e6"]}],"exceptions":[{"text":"If the enterprise did not inform about additional charges or return costs, the consumer does not bear them.","evidenceIds":["e7"]},{"text":"The King may exempt from the information duty contracts for repair or maintenance work the consumer expressly requested, performed immediately, for an amount of at most 200 euro; no such royal decree was checked.","evidenceIds":["e8","e14","e15"]}],"timing":[{"text":"Items 11 and 21 to 24 were amended or added with effect from 27 September 2026.","evidenceIds":["e10"]}],"quantities":[{"text":"Possible exemption threshold of 200 euro.","evidenceIds":["e8"]}],"limitations":["Research package rq-a0702336f78a383a6fcf66dec7af46cf. The off-premises definition is quoted from art. I.8 (passage p-225c6129bd1ec0e7c707cc0c, context; it continues the definition numbered 31° in the source) and also covers contracts concluded on the premises immediately after the consumer was approached elsewhere, and excursions.","The withdrawal information may be given with the model instructions of annex 1 (§ 3); the model form is annex 2 to Book VI (p-15cfcefb94d69b23a6f73db4, read as context).","For Flie: quotations signed at a private customer's home are a typical off-premises situation for a construction company; Flie could show the information and withdrawal notice (or the no-withdrawal notice for art. VI.73 14° works) on such quotations and keep proof of delivery, but the company decides the legal qualification.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-27","evidenceIds":["e10"],"note":"Start of the present list in Art. VI.64 § 1 of the Code of Economic Law, to which this record refers as a whole (Act of 22 July 2026). The parts quoted here are older: 28 May 2022 for item 3° (address, telephone, e-mail) and 31 May 2014 for the rest. The transitional rules of the Act of 22 July 2026 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c3301086-5185-43af-b64d-f4f8ec1b7d4a

- inputSha256: `225618b185c37a7e4c00ffe246a7b6748c492171bbe4631afbbf9d304ff34466`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-e35ad3d33ff697a9944c7565 (context), economic-law-code-2013/p-553d4ab3628f061ff4b3e3c3 (cited), economic-law-code-2013/p-d119447efe3cdd8b4085ac34 (context), economic-law-code-2013/p-a87f52802d4aa10f5e07cfe3 (cited), economic-law-code-2013/p-3d3428f59f6ccf91b30eca45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3301086-5185-43af-b64d-f4f8ec1b7d4a","kind":"obligation","title":"A transfer or licence of copyright in future works is valid only for a limited time and for a determined genre of works, except for employee and qualifying commissioned works (Code of Economic Law art. XI.167 § 2)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"De overdracht of de licentie van de vermogensrechten betreffende toekomstige werken geldt slechts voor een beperkte tijd en voor zover het genre van de werken waarop de overdracht of de licentie betrekking heeft, bepaald is."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"In die gevallen zijn paragraaf 1, vierde tot zesde lid, en paragraaf 2 niet van toepassing."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"(2)<W 2022-06-19/03, art. 4, 113; Inwerkingtreding : 01-08-2022>"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a87f52802d4aa10f5e07cfe3","quote":"De artikelen XI.167 tot XI.167/5 zijn van dwingend recht."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a87f52802d4aa10f5e07cfe3","quote":"(1)<Ingevoegd bij W 2022-06-19/03, art. 10, 113; Inwerkingtreding : 01-08-2022>"}],"actor":{"text":"The parties to a transfer or licence of economic rights in an author's future works.","evidenceIds":["e1"]},"action":{"text":"A transfer or licence of economic rights in future works applies only for a limited time and only where the genre of the works concerned is determined.","evidenceIds":["e1"]},"conditions":[{"text":"Arts. XI.167 to XI.167/5 are mandatory law (art. XI.167/6).","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Not for works created under an employment contract or staff regulations (lk-f985e2d6-3b27-4d4d-9bf3-4854afcccf20) or on commission for a party in the non-cultural sector or advertising (lk-88cbc0f5-4bc4-4562-a179-8d6b48f53b71), where § 3 disapplies § 1, fourth to sixth paragraphs, and § 2.","evidenceIds":["e2"]}],"timing":[{"text":"§ 2 in its current wording was inserted by W 2022-06-19/03 (art. 4), in force 1 August 2022 according to the note; that Act's transitional provisions are not archived, so its application to contracts concluded before 1 August 2022 is unknown.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-d626c736-0065-4664-bf0a-78f6a80de9c4; passages: p-553d4ab3628f061ff4b3e3c3, p-a87f52802d4aa10f5e07cfe3.","What period counts as 'limited' is not set by the text.","Art. XI.167/6 (inserted by W 2022-06-19/03, in force 1 August 2022) makes arts. XI.167 to XI.167/5 mandatory law; arts. XI.167/1 to XI.167/4 (appropriate remuneration, transparency, contract adjustment, revocation) apply to exploitation contracts and are not stated here.","Special rules for computer programs and databases elsewhere in Book XI were not examined for this record.","For Flie: this concerns the company's own contracts with authors (plans, photographs, texts, logos); Flie has no function that depends on it.","Source: archived Justel consolidated Dutch text of the Code of Economic Law (economic-law-code-2013), copy updated to 4 August 2026; no versionId. Current force after 4 August 2026 and the French text were not checked.","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-d626c736-0065-4664-bf0a-78f6a80de9c4, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. XI.167 § 2 limit for future works. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-01","evidenceIds":["e3","e5"],"note":"Start of the wording quoted in this record: the present §§ 2 and 3 of Art. XI.167 and the insertion of Art. XI.167/6 of the Code of Economic Law by the Act of 19 June 2022, in force 1 August 2022. An earlier wording of Art. XI.167 applied from 1 January 2015. The transitional rules of the Act of 19 June 2022 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d626c736-0065-4664-bf0a-78f6a80de9c4","evidenceIds":["e1"],"note":"Atomic successor: the art. XI.167 § 2 limit for future works."}]}
```

## lk-c5b64db3-ec87-43cd-b5d3-df08ca162007

- inputSha256: `7b37cf17a1f57d1e2ec2c3cc0f8412eaec01584228f020fa13360f1a86e8dbaf`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-1573eae39ef6933e42bf803b (context), economic-law-code-2013/p-19a6cad51a92b5b1c757de61 (cited), economic-law-code-2013/p-eb21379f0360e6394b80a747 (cited), economic-law-code-2013/p-819cbbcc8e4520ada908e9fb (context), economic-law-code-2013/p-65502869e973baea7c45e924 (cited), economic-law-code-2013/p-1c4549321d079c17dc2a3431 (context), economic-law-code-2013/p-ef3e957016008f2336def534 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5b64db3-ec87-43cd-b5d3-df08ca162007","kind":"obligation","title":"For an off-premises contract with a consumer the enterprise gives the pre-contractual information of art. VI.64 § 1 on paper or, if the consumer agrees, on another durable medium, in legible form and in clear and comprehensible language (Code of Economic Law art. VI.65 § 1)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"De onderneming verstrekt de in artikel VI.64"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"genoemde informatie aan de consument op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager. Die informatie wordt verstrekt in een leesbare vorm en in een duidelijke en begrijpelijke taal."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Buiten verkoopruimten gesloten overeenkomsten"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Dit hoofdstuk is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Dit hoofdstuk is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"Vallen niet onder de toepassing van dit hoofdstuk:"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"de verzekeringsovereenkomsten;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-19a6cad51a92b5b1c757de61","quote":"W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"(1)<Ingevoegd bij W 2018-04-15/14, art. 95, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"Enterprise concluding an off-premises contract with a consumer (Book VI, Title 3, chapter 3).","evidenceIds":["e1","e3"]},"action":{"text":"Provides the information listed in art. VI.64 § 1 to the consumer on paper or, if the consumer agrees, on another durable medium, in legible form and in clear and comprehensible language.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Chapter 3 of Title 3 of Book VI (off-premises contracts) does not apply to contracts drawn up by a notary or bailiff as public officer, to legal assistance by a lawyer (art. VI.63/1), or to the contracts of art. VI.66 § 1: frequent home deliveries of daily household goods, insurance contracts, charity sales of at most EUR 50 under the conditions of the Act of 25 June 1993, and credit agreements subject to Book VII.","evidenceIds":["e4","e5","e6","e7","e8"]}],"timing":[{"text":"Art. VI.65 inserted by the Act of 21 December 2013, in force 31 May 2014.","evidenceIds":["e9"]}],"limitations":["Split in LR5 from lk-ff8353eb-d786-4c3f-afae-d46744de8718; passages: p-19a6cad51a92b5b1c757de61, p-65502869e973baea7c45e924, p-eb21379f0360e6394b80a747.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived (copy updated to 4 August 2026). The passages have no version ID; force on 16 December 2026 and any amendment not in the archived copy were not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-sentence.","Applies to contracts between an enterprise and a consumer concluded off-premises; the definitions of consumer, enterprise and off-premises contract (arts. I.1 and I.8) were not re-read in full for this record, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer, or whether a contract is off-premises, is not established.","Transitional: art. VI.65 was inserted by the Act of 21 December 2013 (in force 31 May 2014) and its § 2, second subparagraph was replaced by the Act of 8 May 2022 (in force 28 May 2022). No transitional rule for contracts concluded before those dates was found in the archived text; none is known.","The content of the art. VI.64 § 1 information (items 1° to 24°) is not restated here. Art. VI.73, 14° excludes only the withdrawal right for contracts for the construction of new buildings and the substantial conversion of existing buildings; it does not exclude this form requirement, so on the text it also applies to such off-premises contracts. This is a reading.","For Flie: a quote or contract a company signs at a private customer's home could carry the required information on paper or in a durable electronic copy; Flie does not establish that the information is complete.","LR5 improvement 2026-12-16: split from the compound record lk-ff8353eb-d786-4c3f-afae-d46744de8718, which two blind Opus initial reviews (run-lr5-opus-w10-293f-a and -b, package lp-293f638e940b6c3fb7033550) found joined three duties of art. VI.65 and a consequence from art. VI.71; this record states § 1 alone, with the chapter exclusions of arts. VI.63/1 and VI.66. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e9","e10"],"note":"Latest start among the parts this record states: the exclusion of notaries, bailiffs and lawyers in Art. VI.63/1 of the Code of Economic Law, inserted from 1 November 2018. The duty in Art. VI.65 § 1 applies from 31 May 2014. The exclusion of credit agreements in Art. VI.66 § 1, 4° has its present wording since 1 December 2016. Earlier wording of the exclusions may have applied before 1 November 2018. The list of Art. VI.64 § 1, which this duty delivers, was last changed on 27 September 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ff8353eb-d786-4c3f-afae-d46744de8718","evidenceIds":["e1"],"note":"Atomic successor: art. VI.65 § 1 (form of the pre-contractual information)."}]}
```

## lk-c8dd987b-551c-4930-bcc2-3ea594dae6a9

- inputSha256: `dfd51cd79732db8a490f2acc68abea5687ed72637f3ba63b26da943045b1adda`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-e35ad3d33ff697a9944c7565 (context), economic-law-code-2013/p-553d4ab3628f061ff4b3e3c3 (cited), economic-law-code-2013/p-d119447efe3cdd8b4085ac34 (context), economic-law-code-2013/p-a87f52802d4aa10f5e07cfe3 (cited), economic-law-code-2013/p-3d3428f59f6ccf91b30eca45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8dd987b-551c-4930-bcc2-3ea594dae6a9","kind":"definition","title":"Copyright clauses are interpreted restrictively, and transferring the object that contains a work does not carry the right to exploit the work (Code of Economic Law art. XI.167 § 1, third paragraph)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"De contractuele bedingen met betrekking tot het auteursrecht en de exploitatiewijzen ervan moeten restrictief worden ge"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"De overdracht van het voorwerp dat een werk omvat, leidt niet tot het recht om het werk te exploiteren; met het oog op de uitoefening van zijn vermogensrechten moet de auteur op een redelijke manier toegang tot zijn werk behouden."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a87f52802d4aa10f5e07cfe3","quote":"De artikelen XI.167 tot XI.167/5 zijn van dwingend recht."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a87f52802d4aa10f5e07cfe3","quote":"(1)<Ingevoegd bij W 2022-06-19/03, art. 10, 113; Inwerkingtreding : 01-08-2022>"}],"actor":{"text":"Parties to a contract on copyright and its modes of exploitation, for example a construction company buying plans, photographs or a report from a self-employed author.","evidenceIds":["e1"]},"action":{"text":"Contract terms on copyright and its modes of exploitation are interpreted restrictively; transfer of the object containing a work does not give the right to exploit the work, and the author keeps reasonable access to the work to exercise the economic rights.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Arts. XI.167 to XI.167/5 are mandatory law (art. XI.167/6).","evidenceIds":["e4","e5"]}],"timing":[{"text":"The third paragraph of § 1 dates from the insertion of art. XI.167 by W 2014-04-19/60, in force 1 January 2015, and carries no 2022 amendment marker; art. XI.167/6 applies from 1 August 2022.","evidenceIds":["e3","e5"]}],"limitations":["Split in LR5 from lk-d626c736-0065-4664-bf0a-78f6a80de9c4; passages: p-553d4ab3628f061ff4b3e3c3, p-a87f52802d4aa10f5e07cfe3.","Not disapplied by § 3 for employee or commissioned works on the wording of § 3, third paragraph, which names only § 1, fourth to sixth paragraphs, and § 2.","Art. XI.167/6 (inserted by W 2022-06-19/03, in force 1 August 2022) makes arts. XI.167 to XI.167/5 mandatory law; arts. XI.167/1 to XI.167/4 (appropriate remuneration, transparency, contract adjustment, revocation) apply to exploitation contracts and are not stated here.","Special rules for computer programs and databases elsewhere in Book XI were not examined for this record.","For Flie: this concerns the company's own contracts with authors (plans, photographs, texts, logos); Flie has no function that depends on it.","Source: archived Justel consolidated Dutch text of the Code of Economic Law (economic-law-code-2013), copy updated to 4 August 2026; no versionId. Current force after 4 August 2026 and the French text were not checked.","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-d626c736-0065-4664-bf0a-78f6a80de9c4, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. XI.167 § 1, third paragraph, restrictive interpretation and object-transfer rule. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-01","evidenceIds":["e5","e3"],"note":"Latest start among the parts this record states: Art. XI.167/6 of the Code of Economic Law, which makes the rule mandatory law. The rules of Art. XI.167 § 1, third paragraph, apply from 1 January 2015. The transitional rules of the Act of 19 June 2022 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d626c736-0065-4664-bf0a-78f6a80de9c4","evidenceIds":["e1"],"note":"Atomic successor: the art. XI.167 § 1, third paragraph, restrictive interpretation and object-transfer rule."}]}
```

## lk-cad78813-3bb0-4f30-8a43-4154193728be

- inputSha256: `220ccf035c36a81f42b0a6d713b000ee4bcb4fef9fd9718b9ef97e0bdaa056d8`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-942f8df7963940869fc0d5dc (context), economic-law-code-2013/p-028a82c90564cea435384db8 (cited), economic-law-code-2013/p-ebd0b2bd575fc65ff663caf8 (context), economic-law-code-2013/p-c90c1cbf88a52dc463d115b9 (context), economic-law-code-2013/p-6ce933cc0af238dc7f24bf87 (cited), economic-law-code-2013/p-0b76b14ed0fe6e1fcdd45978 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cad78813-3bb0-4f30-8a43-4154193728be","kind":"obligation","title":"Code of Economic Law art. III.25, first and second paragraphs: deeds, invoices, letters, orders and other documents of an enterprise subject to registration must state its enterprise number and at least one EEA payment account","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-028a82c90564cea435384db8","quote":"Alle akten, facturen, aankondigingen, bekendmakingen, brieven, orders en andere stukken uitgaande van [3 inschrijvingsplichtige ondernemingen]3 dienen steeds het ondernemingsnummer te vermelden."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-028a82c90564cea435384db8","quote":"Deze documenten moeten eveneens de domicili"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-028a82c90564cea435384db8","quote":"ring en het nummer vermelden van ten minste"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-028a82c90564cea435384db8","quote":"betaalrekening waarvan de inschrijvingsplichtige onderneming houdster is bij een kredietinstelling gevestigd in de Europese Economische Ruimte"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-028a82c90564cea435384db8","quote":"(4)<W 2022-09-25/14, art. 3, 120; Inwerkingtreding : 26-01-2023>"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-6ce933cc0af238dc7f24bf87","quote":"Vooraleer haar activiteiten te starten, is elke onderneming gehouden zich bij een ondernemingsloket naar keuze in te schrijven in de Kruispuntbank van Ondernemingen in de hoedanigheid van inschrijvingsplichtige onderneming."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-6ce933cc0af238dc7f24bf87","quote":"De inschrijving in de Kruispuntbank van Ondernemingen met de hoedanigheid van inschrijvingsplichtige onderneming vormt, behoudens tegenbewijs, een vermoeden van de hoedanigheid van onderneming."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-6ce933cc0af238dc7f24bf87","quote":"(2)<W 2024-02-09/19, art. 14, 129; Inwerkingtreding : 31-03-2024>"}],"actor":{"text":"Enterprises subject to registration in the Crossroads Bank for Enterprises, which must register before starting activities through an enterprise counter (art. III.49).","evidenceIds":["e1","e6"]},"action":{"text":"States the enterprise number on all deeds, invoices, notices, publications, letters, orders and other documents it issues, together with the bank and number of at least one payment account it holds with a credit institution established in the European Economic Area.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Registration as an enterprise subject to registration creates a rebuttable presumption of enterprise status (art. III.49 § 3).","evidenceIds":["e7"]}],"timing":[{"text":"The payment-account requirement was inserted by the Act of 25 September 2022, in force 26 January 2023.","evidenceIds":["e5"]}],"limitations":["Research package rq-a5f653578a1c87eab084e8339c6f96b3 (arts. III.25 and III.49). Extraction replaced accented characters (“domiciliëring”, “één”) by replacement characters; quotes are split around them.","The archived Justel consolidation of the Code of Economic Law is updated to 4 August 2026 and notes amendments by the Act of 20 July 2026 (in force 20 November 2026) and several provisions with an undetermined commencement; whether any of these change the article cited here was not checked.","Exemptions from registration in art. III.49 § 2 (for example employers of domestic staff only) were read but not analysed. Sanctions (Book XV) were not read. VAT invoice content rules are separate.","For Flie: any document Flie generates in the company’s name for third parties (exports, work-order reports, letters) should carry the company’s enterprise number and a payment account from the company settings; this is a requirement on the company, not a claim that Flie already does so.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-31","evidenceIds":["e5","e8"],"note":"Latest start among the quoted parts: the present Art. III.49 § 1 of the Code of Economic Law on registration (Act of 9 February 2024). The duty to state the enterprise number has its present wording since 1 November 2018 and the duty to state a payment account applies from 26 January 2023. For non-profit associations Justel shows an undetermined start for Art. III.49."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cbb67386-b115-4279-83b3-a1cab49fe0e4

- inputSha256: `84515d081a13417e7eb9b19d2ad772edad9fc1e24e15a10f629b4b09298b9c90`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-dac090bb612c628e4e235156 (context), economic-law-code-2013/p-f83418f0ad020a68b910c4bf (cited), economic-law-code-2013/p-51a9e6359ff32a10e3ddfc7d (context), economic-law-code-2013/p-05679021c8c8cf0f052094e5 (context), economic-law-code-2013/p-6665efdb0307821166abeb74 (cited), economic-law-code-2013/p-f3e06a942ee6a664367fe072 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbb67386-b115-4279-83b3-a1cab49fe0e4","kind":"obligation","title":"An undertaking bound to out-of-court resolution of consumer disputes (by law or regulation, a code of conduct it signed, membership of a trade or professional body, or its own terms) must inform consumers clearly of this, say how to obtain details of the scheme and give the qualified entity's contact details and website, repeated where applicable on its website and in its general terms (Code of Economic Law art. XVI.4 §§ 1-2)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"door een gedragscode die ze heeft onderschreven, als gevolg van het lidmaatschap van een handelsvereniging, een beroepsorganisatie of een beroepsorde of op grond van een bepaling uit haar eigen algemene of bijzondere verkoopsvoorwaarden"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"gehouden is tot buitengerechtelijke regeling van consumentengeschillen, brengt zij de consument hiervan op de hoogte op een heldere, begrijpelijke en makkelijk toegankelijke manier."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"geven aan hoe gedetailleerde informatie kan worden verkregen over de kenmerken en de toepassingsvoorwaarden van deze buitengerechtelijke regeling van consumentengeschillen"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"vermelden de contactgegevens en het adres van de website van de betrokken gekwalificeerde entiteit."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"Desgevallend worden deze inlichtingen hernomen op de website en in de algemene verkoopsvoorwaarden van de onderneming."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-6665efdb0307821166abeb74","quote":"gekwalificeerde entiteit : elke private of door een publieke overheid opgerichte entiteit die aan buitengerechtelijke regeling van consumentengeschillen doet en die voorkomt op de lijst die de Federale Overheidsdienst Economie"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-6665efdb0307821166abeb74","quote":"onderneming : iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"De onderneming heeft de plicht aan te tonen dat er aan de eisen voorzien in de artikelen"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"is voldaan en dat de verstrekte informatie juist is."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-f83418f0ad020a68b910c4bf","quote":"W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-6665efdb0307821166abeb74","quote":"(4)<W 2018-04-15/14, art. 45, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"Undertaking (art. I.19: any natural or legal person durably pursuing an economic aim, and its associations), for example a construction or renovation firm, that is bound to out-of-court resolution of consumer disputes by a legal or regulatory provision, a code of conduct it signed, membership of a trade association, professional organisation or order, or a clause of its own general or special terms.","evidenceIds":["e1","e2","e7"]},"action":{"text":"Informs the consumer of this in a clear, comprehensible and easily accessible way; the information says how detailed information on the features and conditions of the scheme can be obtained and gives the contact details and website address of the qualified entity concerned.","evidenceIds":["e2","e3","e4","e6"]},"conditions":[{"text":"Where applicable, the information is repeated on the undertaking's website and in its general terms of sale.","evidenceIds":["e5"]},{"text":"The undertaking must be able to prove compliance and that the information given is accurate (art. XVI.4 § 4).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Art. XVI.4 inserted by the Act of 4 April 2014, in force 13 May 2014.","evidenceIds":["e10"]}],"limitations":["Split in LR5 from lk-d96207e3-47d8-42da-b8e7-db575758c725; passages: p-f83418f0ad020a68b910c4bf, p-6665efdb0307821166abeb74, p-751f1b223270e64b59ee7bdb.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived (copy updated to 4 August 2026). The passages have no version ID; force on 16 December 2026 and any amendment not in the archived copy were not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-sentence.","Scope: Book XVI has no separate scope article; art. XVI.1 states that the Book transposes Directive 2013/11/EU on consumer ADR and parts of Directive 2006/123/EC, and art. I.19 defines consumer dispute, out-of-court resolution, qualified entity and undertaking for Book XVI. No exclusion of a sector (including construction) was found in arts. XVI.1 to XVI.4 as archived.","Proof (art. XVI.4 § 4): the undertaking must show that arts. XVI.2 to XVI.4 §§ 1 to 3 are complied with and that the information is accurate; § 4 also still cites art. 14 of Regulation (EU) 524/2013, which Regulation (EU) 2024/3228 art. 1 repealed with effect from 20 July 2025. On this reading no ODR-platform link is owed from that date although the archived Code still cites it; this is an interpretation, not a statement of the archived Code.","Sanction: art. XV.125 punishes breaches of arts. XVI.2 to XVI.4 §§ 1 to 3 at level 2 and bad-faith breaches at level 3 (separate record lk-07f5495b-721d-4cfd-8f84-aa61708acfed); not restated here.","Transitional: art. XVI.4 was inserted by the Act of 4 April 2014 (in force 13 May 2014); § 3, the Consumer Ombudsman sentence, was added by the Act of 26 October 2015 (in force 9 November 2015) and § 4 was amended by the Act of 18 April 2017 (in force 4 May 2017). The archived text shows no transitional rule for existing contracts or schemes; none is known.","Not covered here: the separate duty of art. XVI.4 § 3, which applies to any undertaking whether or not bound to ADR, when a consumer dispute is not resolved within a reasonable time (lk-f84bd07f-425d-4b4d-b865-02c48614bf3c); the complaint-service contact data of art. XVI.2, owed only where a complaint service exists.","For Flie: if a company records in its settings that it is bound to an ADR scheme, the scheme details could be shown in client-facing documents; Flie should not decide whether the company is bound.","LR5 improvement 2026-12-16: split from the compound record lk-d96207e3-47d8-42da-b8e7-db575758c725, which two blind Opus initial reviews (run-lr5-opus-w10-293f-a and -b, package lp-293f638e940b6c3fb7033550) found made the § 3 duty depend on being bound to ADR; this record states §§ 1-2 alone (the duty of an undertaking that is bound). The art. I.19 definitions were added; the ODR-repeal reading moved to limitations as an interpretation. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e10","e11"],"note":"Latest start among the quoted parts: the definition of enterprise in Art. I.19, 6° of the Code of Economic Law. Art. XVI.4 §§ 1 and 2 apply from 13 May 2014; the list of articles in § 4 was changed on 4 May 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d96207e3-47d8-42da-b8e7-db575758c725","evidenceIds":["e2"],"note":"Atomic successor: art. XVI.4 §§ 1-2 (information duty of an undertaking bound to out-of-court consumer dispute resolution)."}]}
```

## lk-d33cef2a-fe1b-4a6d-9b5b-9c1af271b080

- inputSha256: `d36454f45e6d52cb4c3e5087aab6458af2445c97cbfc62accd0ac0e0da9fe1cd`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-973bc229c44a534bfe2858a2 (context), economic-law-code-2013/p-6d8df4f7a057398820f3eded (cited), economic-law-code-2013/p-33928fffd760cb8a5204a764 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d33cef2a-fe1b-4a6d-9b5b-9c1af271b080","kind":"obligation","title":"A tacit-renewal clause in a fixed-term consumer contract for services (or for goods and services) is printed in bold, in a box separate from the text, on the front of the first page, and states the consequences of renewal, the last date to object and how to object (Code of Economic Law art. VI.91 § 1)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Dit hoofdstuk is van toepassing op de dienstenovereenkomst en op de verkoopsovereenkomst die zowel goederen als diensten tot voorwerp heeft."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Wanneer een overeenkomst van bepaalde duur afgesloten tussen een onderneming en een consument een beding tot stilzwijgende verlenging bevat"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"wordt dit beding geplaatst in vetgedrukte letters en in een kader los van de tekst, op de voorzijde van de eerste bladzijde."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Dit beding vermeldt de gevolgen van de stilzwijgende verlenging waaronder de bepaling van paragraaf 2, evenals de uiterste datum waarop de consument zich kan verzetten tegen de stilzwijgende verlenging van de overeenkomst en de wijze waarop hij kennis geeft van dit verzet."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Voor zover een wet geen specifieke regels over de stilzwijgende verlenging van overeenkomsten vaststelt, kan de Koning voor de diensten of categorie"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"vrijstellen van de verplichtingen bedoeld in de paragrafen 1 en 2."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise whose fixed-term service contract (or sale of goods and services) with a consumer contains a tacit-renewal clause, for example a periodic maintenance contract.","evidenceIds":["e1","e2"]},"action":{"text":"Places the renewal clause in bold letters, in a box separate from the text, on the front of the first page; the clause states the consequences of tacit renewal (including the § 2 termination right), the last date on which the consumer can object to the renewal and the way the objection is notified.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The chapter applies to service contracts and to sales contracts covering both goods and services (§ 1, first paragraph); the King may extend it to categories of goods (§ 4).","evidenceIds":["e1"]}],"exceptions":[{"text":"Where no law sets specific rules on tacit renewal, the King may, for designated services, set special rules or exempt from the obligations of §§ 1 and 2 (§ 3); no royal decree was checked, so any exemption is unknown.","evidenceIds":["e5","e6"]}],"timing":[{"text":"In force since 31 May 2014 (inserted by W 2013-12-21/23).","evidenceIds":["e7"]}],"limitations":["Split in LR5 from lk-b2ef6fd4-3161-41b4-b65a-624d09ea7830; passages: p-6d8df4f7a057398820f3eded.","Art. VI.90/1 extends Chapter 9 to associations of co-owners with 75% or more non-professional lots (lk-a022330b-2e4e-42cc-8ede-127c68b6860f).","The pre-renewal warning of § 1/1 (from 1 May 2027) is lk-3f226855-2631-4a74-9d28-62ea568e3d9f; the termination right after renewal (§ 2) is lk-8c8d5da7-21ed-45ca-8bd7-255cb1ea9330.","For Flie: if Flie ever manages recurring maintenance contracts for private customers, it could show the renewal date and objection deadline; Flie has no such contract feature (not verified against the code).","Applies to contracts between an enterprise and a consumer; whether a given customer (for example a private homeowner acting partly for a business) is a consumer under arts. I.1 and I.8 is not established here.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-b2ef6fd4-3161-41b4-b65a-624d09ea7830, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.91 § 1 form and content of the tacit-renewal clause. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e7"],"note":"Start that Justel shows for the insertion of Art. VI.91 of the Code of Economic Law; §§ 1, 3 and 4 carry no later marker. From 1 May 2027 a separate § 1/1 adds an information duty; it does not change § 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-b2ef6fd4-3161-41b4-b65a-624d09ea7830","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.91 § 1 form and content of the tacit-renewal clause."}]}
```

## lk-d6208447-05da-497f-95d0-631e827147ba

- inputSha256: `12984c563d03761e6387e817557f79080e6f706a1b886de6a214b994a46fd5d6`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (context), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (cited), economic-law-code-2013/p-de7349e7f22560d539a160b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6208447-05da-497f-95d0-631e827147ba","kind":"definition","title":"For juridical acts solely by or between persons domiciled or established in Belgium, a qualified electronic seal is equated with the handwritten signature of the natural person representing the legal person that created it (Code of Economic Law art. XII.25 § 3)","jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"aangewend in het kader van juridische akten die enkel door of tussen fysieke en/of rechtspersonen plaatsvinden"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"zijn gedomicilieerd of gevestigd"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"gelijkgesteld met de handgeschreven handtekening van de natuurlijke persoon die de rechtspersoon die het zegel heeft aangemaakt, vertegenwoordigt."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"en de wettelijke en reglementaire bepalingen betreffende de vertegenwoordiging van rechtspersonen"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"Ingevoegd bij W 2016-07-21/40, art. 7, 037; Inwerkingtreding : 28-09-2016"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"(3)<W 2019-04-13/28, art. 38, 090; Inwerkingtreding : 01-11-2020>"}],"actor":{"text":"Legal person (for example a construction company) using a qualified electronic seal on juridical acts.","evidenceIds":["e3"]},"action":{"text":"The qualified electronic seal it applies is equated with the handwritten signature of the natural person who represents it.","evidenceIds":["e3"]},"conditions":[{"text":"Only for juridical acts performed solely by or between natural and/or legal persons domiciled or established in Belgium, and without prejudice to the Civil Code and the rules on representation of legal persons.","evidenceIds":["e1","e2","e4"]}],"timing":[{"text":"In force from 28 September 2016.","evidenceIds":["e6"]}],"limitations":["Research package rq-11c4b835759d407027c87cf02a655f4b.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Flie does not apply qualified seals; this matters only if a company integrates a qualified trust service for documents such as invoices or reports.","Art. XII.26, second paragraph (passage p-de7349e7f22560d539a160b3), separately requires a holder of a qualified electronic seal certificate established in Belgium to take the measures needed to show, each time the seal is used, the name, capacity and powers of the natural person representing the legal person who actually uses the seal; breach is sanctioned under art. XV.123. The text does not make the § 3 equivalence depend on that duty, and no separate record for it exists yet.","Scope: art. XII.24 § 2 frames title 2 around services of trust service providers established in Belgium, and § 3 excludes components supplied by an administrative authority in performing its statutory tasks (passage p-a6bb4307c7c4ecf0a7782f2d). Civil Code art. 8.19 (archived Book 8, passage p-dc9f4e31f30b4eb1fe67ace0), reserved by § 3, lets the party against whom a deed is invoked deny its handwriting or signature, unless the law provides otherwise; arts. 8.20 ff. and the rules on representation of legal persons were not read.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w7-1b18-imp, after blind initial reviews run-lr5-opus-w7-1b18-a and -b, package lp-1b18d5372212e535e9a58d02): removed the art. XII.26, second-paragraph duty of the seal-certificate holder from the conditions (with its quotation), because art. XII.25 § 3 does not make the equivalence depend on it; it is now described in a limitation. Added the title 2 scope and the Civil Code art. 8.19 reservation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-01","evidenceIds":["e6","e7"],"note":"Start of the present reference to the Civil Code in Art. XII.25 § 3 of the Code of Economic Law, the latest marker in that paragraph. The rule on the seal itself was inserted from 28 September 2016 with an earlier reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-db6b17e0-81f9-4adc-a93c-88399df6ad37

- inputSha256: `16229b44d375bd95be2ba269fdb19d0661385ff8a552872f8591bbce1e62ccd8`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-a6bb4307c7c4ecf0a7782f2d (context), economic-law-code-2013/p-b49010060ccb2e281a2222a5 (cited), economic-law-code-2013/p-de7349e7f22560d539a160b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db6b17e0-81f9-4adc-a93c-88399df6ad37","kind":"prohibition","title":"An electronic archive may not be denied legal effect or admissibility as evidence solely because it is electronic or is not a qualified electronic archiving service (Code of Economic Law art. XII.25 § 4)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"Het rechtsgevolg van een elektronisch archief en de toelaatbaarheid ervan in juridische procedures als bewijsmiddel mag niet worden ontkend op grond van het enkele feit dat het archief elektronisch is of niet aan de eisen voor een gekwalificeerde elektronische archiveringsdienst voldoet."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-b49010060ccb2e281a2222a5","quote":"Ingevoegd bij W 2016-07-21/40, art. 7, 037; Inwerkingtreding : 28-09-2016"}],"actor":{"text":"Courts and authorities assessing records kept in an electronic archive, for example time, attendance or work-order records kept by a company.","evidenceIds":["e1"]},"action":{"text":"May not deny the legal effect of an electronic archive or its admissibility as evidence in legal proceedings solely because it is electronic or does not meet the requirements of a qualified electronic archiving service.","evidenceIds":["e1"]},"timing":[{"text":"In force from 28 September 2016 (law of 21 July 2016).","evidenceIds":["e2"]}],"limitations":["Research package rq-11c4b835759d407027c87cf02a655f4b.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","The rule only bars rejection on those grounds alone; the probative value of a non-qualified archive is still assessed on its merits. Only a qualified archiving service benefits from the presumptions of art. XII.25 §§ 5-6 (separate proposition).","For Flie, which is not a qualified trust service, this supports admissibility of its records but says nothing about their weight; integrity controls (append-only history, audit trail) remain an evidence matter. This is an interpretation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-28","evidenceIds":["e2"],"note":"Art. XII.25 of the Code of Economic Law was inserted by art. 7 of the Act of 21 July 2016, in force 28 September 2016. § 4, which the record states, carries no later amendment mark; the later marks concern other paragraphs."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013 p-de8b9c97e706f460659482d3 (context by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. XII.12. [1 Onverminderd de overige wettelijke en reglementaire informatievoorschriften voldoet de reclame die deel uitmaakt van een dienst van de informatiemaatschappij, of een dergelijke dienst vormt, aan de volgende voorwaarden :
1� onmiddellijk na de ontvangst ervan is de reclame, vanwege de globale indruk, met inbegrip van de presentatie, duidelijk als zodanig herkenbaar. Indien dit niet het geval is draagt zij leesbaar, goed zichtbaar en ondubbelzinnig de vermelding "reclame";
2� de natuurlijke of rechtspersoon voor wiens rekening de reclame geschiedt, is duidelijk te identificeren;
3� verkoopbevorderende aanbiedingen, zoals aankondigingen van prijsverminderingen en eraan verbonden aanbiedingen, zijn duidelijk als zodanig herkenbaar en de voorwaarden om van deze aanbiedingen gebruik te kunnen maken, zijn gemakkelijk te vervullen en worden duidelijk en ondubbelzinnig aangeduid;
4� verkoopbevorderende wedstrijden of spelen zijn duidelijk als zodanig herkenbaar en de deelnemingsvoorwaarden zijn gemakkelijk te vervullen en worden duidelijk en ondubbelzinnig aangeduid.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-0328e412d586d75d3085e1a5 (cited by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. XII.13. [1 � 1. Het gebruik van elektronische post voor reclame is verboden zonder de voorafgaande, vrije, specifieke en ge�nformeerde toestemming van de geadresseerde van de boodschappen.
Op de gezamenlijke voordracht van de Minister en van de Minister bevoegd voor Justitie, kan de Koning voorzien in uitzonderingen op het verbod als bepaald in het eerste lid.
� 2. Bij het versturen van reclame per elektronische post zorgt de dienstverlener voor het volgende :
1� hij verschaft duidelijke en begrijpelijke informatie over het recht zich te verzetten tegen het ontvangen, in de toekomst, van reclame;
2� hij duidt een geschikt middel aan om dit recht langs elektronische weg effici�nt uit te oefenen en stelt dit middel ter beschikking.
Op de gezamenlijke voordracht van de Minister en van de Minister bevoegd voor Justitie, bepaalt de Koning de modaliteiten volgens dewelke de dienstverleners de wil van de bestemmeling respecteren om niet langer reclame via elektronische post te ontvangen.
� 3. Bij het versturen van reclame per elektronische post is het verboden :
1� het elektronisch adres of de identiteit van een derde te gebruiken;
2� informatie te vervalsen of te verbergen die het mogelijk maakt de oorsprong van de boodschap van de elektronische post of de weg waarlangs hij overgebracht werd te herkennen;
3� de bestemmeling van de boodschappen aan te moedigen om websites te bezoeken die artikel XII.12 overtreden.
� 4. De dienstverlener moet het bewijs leveren dat reclame via elektronische post werd gevraagd.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-bad31b9a2d3d16c2d9c6bc5b (context by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. XII.14. [1 Reclame die deel uitmaakt van een door een lid van een gereglementeerd beroep verleende dienst van de informatiemaatschappij, of die op zichzelf een dergelijke dienst uitmaakt, is toegestaan, mits de beroepsregels, met name ten aanzien van de onafhankelijkheid, de waardigheid, de beroepseer en het beroepsgeheim, alsmede de eerlijkheid ten opzichte van cli�nten en confraters in acht worden genomen.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Hoofdstuk 5. - [1 Langs elektronische weg gesloten contracten]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-c637d7f881f5609fff16edad (context by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. I.17. [1 Voor de toepassing van boek XI, titel 7, gelden de volgende definities :
1� rechtmatig gebruiker : de persoon die opvragingen verricht en/of de databank hergebruikt op een wijze die door de producent van de databank of bij wet is toegestaan;
2� producent van een databank : de natuurlijke persoon of de rechtspersoon die het initiatief neemt tot en het risico draagt van de investeringen waardoor de databank ontstaan is;
3� opvraging : de permanente of tijdelijke overbrenging van de inhoud van een databank of van een substantieel deel ervan op een andere drager, ongeacht op welke wijze en in welke vorm. Openbare uitlening wordt niet als opvraging beschouwd;
4� hergebruik : elke vorm van het aan het publiek ter beschikking stellen van de inhoud van een databank of van een substantieel deel ervan, door verspreiding van kopie�n, verhuur, on line transmissie of in een andere vorm. Openbare uitlening wordt niet als hergebruik beschouwd. ]1
----------
(1)<Ingevoegd bij w 2014-04-19/60, art. 2, 024; Inwerkingtreding : 01-01-2015>
Art. I.17/1. [1 Voor de toepassing van boek XI, titels 8/1, 9/1 en 10, hoofdstuk 4/1, gelden de volgende definities:
1� bedrijfsgeheim: informatie die aan de volgende cumulatieve voorwaarden voldoet:
a) ze is geheim in die zin dat zij, in haar geheel dan wel in de juiste samenstelling en ordening van haar bestanddelen, niet algemeen bekend is bij of gemakkelijk toegankelijk is voor personen binnen de kringen die zich gewoonlijk bezighouden met de desbetreffende soort informatie;
b) ze bezit handelswaarde omdat zij geheim is;
c) ze is door de persoon die rechtmatig daarover beschikt onderworpen aan redelijke maatregelen, gezien de omstandigheden, om deze geheim te houden;
2� houder van het bedrijfsgeheim: iedere natuurlijke of rechtspersoon die rechtmatig over een bedrijfsgeheim beschikt;
3� inbreukmaker: iedere natuurlijke of rechtspersoon die een bedrijfsgeheim onrechtmatig heeft verkregen, gebruikt of openbaar gemaakt;
4� inbreukmakende goederen: goederen waarvan het ontwerp, de kenmerken, de werking, het productieproces of het in de handel brengen aanzienlijk baat hebben bij bedrijfsgeheimen die onrechtmatig zijn verkregen, gebruikt of openbaar gemaakt.]1
----------
(1)<Ingevoegd bij W 2018-07-30/18, art. 2, 064; Inwerkingtreding : 24-08-2018>
HOOFDSTUK 10. [1 Definities eigen aan Boek XII]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 2, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-3f6edba020192e7c75d858ca (cited by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. I.18.[1 Voor de toepassing van Boek XII gelden de volgende definities :
1� dienst van de informatiemaatschappij : elke dienst die gewoonlijk tegen vergoeding, langs elektronische weg op afstand en op individueel verzoek van een afnemer van de dienst verricht wordt;
2� elektronische post : tekst-, spraak, geluids- of beeldbericht dat over een openbaar communicatienetwerk wordt verzonden en in het netwerk of in de eindapparatuur van de ontvanger kan worden opgeslagen tot het door de afnemer wordt opgehaald;
3� dienstverlener : iedere natuurlijke of rechtspersoon die een dienst van de informatiemaatschappij levert;
4� gevestigde dienstverlener : een dienstverlener die vanuit een duurzame vestiging voor onbepaalde tijd daadwerkelijk een economische activiteit uitoefent. De aanwezigheid en het gebruik van technische middelen en technologie�n die nodig zijn voor het leveren van de dienst, vormen als zodanig geen vestiging van de dienstverlener;
5� afnemer van de dienst : iedere natuurlijke of rechtspersoon die, al dan niet voor beroepsdoeleinden, gebruikmaakt van een dienst van de informatiemaatschappij, in het bijzonder om informatie te verkrijgen of toegankelijk te maken;
6� reclame : elke vorm van communicatie bestemd voor het direct of indirect promoten van de goederen, diensten of het imago van een onderneming, organisatie of persoon die een commerci�le, industri�le of ambachtelijke activiteit of een gereglementeerd beroep uitoefent.
Voor de toepassing van Boek XII vormt het volgende op zich geen reclame :
a) informatie die rechtstreeks toegang geeft tot de activiteit van een onderneming, organisatie of persoon, in het bijzonder een domeinnaam of een elektronisch postadres;
b) mededelingen die onafhankelijk en in het bijzonder zonder financi�le tegenprestatie zijn samengesteld;
7� gereglementeerd beroep : elke beroepsactiviteit voor zover de toegang tot of uitoefening dan wel ��n van de wijzen van uitoefening door wettelijke, reglementaire of bestuursrechtelijke bepalingen, direct of indirect afhankelijk is gesteld van het bezit van een diploma, opleidingsbewijs of bekwaamheidsattest;
8� beschermde dienst : ��n van de diensten van de informatiemaatschappij, voor zover deze tegen betaling en op basis van voorwaardelijke toegang worden verricht, of de verschaffing, beschouwd als een op zichzelf staande dienst, van voorwaardelijke toegang tot deze diensten;
9� voorwaardelijke toegang : elke technische maatregel en regeling die de toegang tot de beschermde dienst in een begrijpelijke vorm afhankelijk maakt van voorafgaande, individuele toestemming;
10� uitrusting voor voorwaardelijke toegang : elke uitrusting of programmatuur die is ontworpen of aangepast om toegang te verschaffen tot een beschermde dienst in een begrijpelijke vorm;
11� illegale uitrusting : elke uitrusting of programmatuur die is ontworpen of aangepast om zonder toestemming van de dienstverrichter in een begrijpelijke vorm toegang te verschaffen tot een beschermde dienst;
12� domeinnaam : een alfanumerieke weergave van een numeriek IP (Internet Protocol) adres dat het mogelijk maakt een op het Internet aangesloten computer te identificeren; een domeinnaam wordt geregistreerd onder een domein van het eerste niveau, dat ofwel overeenstemt met een van de generieke domeinen (gTLD) die werden bepaald door de Internet Corporation for Assigned Names and Numbers (ICANN), ofwel met een van de landcodes (ccTLD), zulks krachtens de norm ISO-3166-1;
13� domeinnaam geregistreerd onder het BE-domein : een domeinnaam geregistreerd onder het domein van het eerste niveau dat overeenstemt met de landcode ".be" die krachtens de norm ISO-3166-1 werd toegewezen aan het Koninkrijk Belgi�.]1
[2 14� verordening 910/2014 : de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
15� certificaathouder : een natuurlijke persoon of rechtspersoon aan wie een vertrouwensdienstverlener respectievelijk een certificaat voor elektronische handtekeningen of een certificaat voor elektronische zegels heeft afgegeven;
16� Toezichthoudend orgaan : het orgaan bedoeld in artikel 17, paragraaf 1, van verordening 910/2014, opgericht binnen de Federale Overheidsdienst Economie, KMO, Middenstand en Energie dat is samengesteld uit de in artikel XV.2 bedoelde ambtenaren en belast is met het toezicht op de in Belgi� gevestigde verleners van vertrouwensdiensten, met inbegrip van de elektronische archiveringsdiensten;
```

### economic-law-code-2013 p-05679021c8c8cf0f052094e5 (context by lk-973f755b-4cb3-4152-bdb0-efc242572835, lk-cbb67386-b115-4279-83b3-a1cab49fe0e4)

```text
17� elektronische archiveringsdienst : vertrouwensdienst ter aanvulling van de diensten bedoeld in artikel 3, paragraaf 16, van verordening 910/2014, die bestaat in het bewaren van elektronische gegevens of het digitaliseren van papieren documenten en die aangeboden wordt door een vertrouwensdienstverlener in de zin van artikel 3, paragraaf 19, van verordening 910/2014 of die voor eigen rekening wordt uitgebaat door een openbare instantie of een natuurlijke persoon of rechtspersoon;
18� gekwalificeerde elektronische archiveringsdienst : elektronische archiveringsdienst verleend door een gekwalificeerde vertrouwensdienstverlener in de zin van artikel 3, paragraaf 20, van verordening 910/2014 die zich houdt aan de bepalingen van titel 2 en van bijlage I van boek XII of die voor eigen rekening wordt uitgebaat door een openbare instantie of een natuurlijke persoon of rechtspersoon die zich houdt aan de bepalingen van dezelfde titel en dezelfde bijlage met uitzondering van de bepalingen onder e), i), j) en k);]2
[3 19� Verordening 2022/868: Verordening 2022/868 van 30 mei 2022 betreffende Europese datagovernance en tot wijziging van Verordening (EU) 2018/1724;
20� aanbieder van databemiddelingsdiensten: de aanbieder van een dienst zoals gedefinieerd in artikel 2, 11) en 15), van Verordening 2022/868;
21� organisatie voor data-altru�sme: een rechtspersoon die zonder winstoogmerk een altru�stische gegevensactiviteit uitoefent zoals gedefinieerd in artikel 2, 16), van Verordening 2022/868;
22� inschrijvingsorgaan: het orgaan bedoeld in de artikelen 13 en 23 van Verordening 2022/868 opgericht binnen de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie en belast met het inschrijven van de aanbieders van databemiddelingsdiensten en de registratie van organisaties voor data-altru�sme die gevestigd zijn in Belgi� of een wettelijke vertegenwoordiger in Belgi� hebben;
23� controleorgaan voor de databemiddelingsdiensten en de organisaties voor data-altru�sme: het orgaan bedoeld in de artikelen 13 en 23 van Verordening 2022/868, opgericht binnen de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie dat is samengesteld uit de in artikel XV.2 bedoelde ambtenaren en belast met de controle van de activiteiten van de aanbieders van databemiddelingsdiensten en van organisaties voor data-altru�sme die gevestigd zijn in Belgi� of een wettelijke vertegenwoordiger in Belgi� hebben.]3
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 2, 010; Inwerkingtreding : 31-05-2014>
(2)<W 2016-07-21/40, art. 2, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(3)<W 2024-05-15/13, art. 8, 137; Inwerkingtreding : 01-10-2024>
HOOFDSTUK 11. [1 - Definities eigen aan boek XVI.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 2, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-0c49b71a6b22508942b38e51 (context by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. XI.343.[1 [2 ...]2
Dezelfde verplichting geldt voor de scheidsgerechten. ]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
(2)<W 2016-06-29/01, art. 35, 036; Inwerkingtreding : 16-07-2016>
Boek XII. - [1 Recht van de elektronische economie]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Titel 1. - [1 Bepaalde juridische aspecten van de diensten van de informatiemaatschappij]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Hoofdstuk 1. - [1 Voorafgaande bepalingen]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-43d183af5b03b7124d602785 (cited by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. XII.1.[1 � 1. Hoofdstukken 1 tot 6 van deze titel zetten de bepalingen om van Richtlijn 2000/31/EG van het Europees Parlement en de Raad van 8 juni 2000 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij, met name de elektronische handel, in de interne markt.
Hoofdstuk 4 zet bovendien gedeeltelijk de bepalingen om van Richtlijn 2009/136/EG van het Europees Parlement en de Raad van 25 november 2009 tot wijziging van Richtlijn 2002/22/EG inzake de universele dienst en gebruikersrechten met betrekking tot elektronische-communicatienetwerken en-diensten, Richtlijn 2002/58/EG betreffende de verwerking van persoonsgegevens en de bescherming van de persoonlijke levenssfeer in de sector van elektronische communicatie [2 en Verordening (EU) 2017/2394 van het Europees Parlement en de Raad van 12 december 2017 betreffende samenwerking tussen de nationale autoriteiten die verantwoordelijk zijn voor handhaving van de wetgeving inzake consumentenbescherming en tot intrekking van Verordening (EG) nr. 2006/2004.]2
Hoofdstuk 7 zet de bepalingen om van Richtlijn 98/84/EG van het Europees Parlement en de Raad van 20 november 1998 betreffende de rechtsbescherming van diensten gebaseerd op of bestaande uit voorwaardelijke toegang.
� 2. Deze titel regelt bepaalde juridische aspecten van de diensten van de informatiemaatschappij.
Zij is niet van toepassing op :
1� belastingen;
2� kwesties in verband met diensten van de informatiemaatschappij geregeld door de wetgevende of reglementaire bepalingen tot bescherming van de persoonlijke levenssfeer en de verwerking van persoonsgegevens;
3� kwesties in verband met overeenkomsten of praktijken die onder het kartelrecht vallen;
4� de volgende diensten van de informatiemaatschappij :
a) de activiteiten van notarissen, voor zover die een direct specifiek verband met de uitoefening van de publieke taken inhouden;
b) de vertegenwoordiging van een cli�nt en de verdediging van zijn belangen voor het gerecht;
c) gokactiviteiten waarbij een geldbedrag wordt ingezet, met inbegrip van de loterijen en weddenschappen.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
(2)<W 2020-09-29/05, art. 4, 092; Inwerkingtreding : 30-11-2020>
Hoofdstuk 2. - [1 Grondbeginselen]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Afdeling 1. - [1 Het beginsel van vrijheid van vestiging]1
----------
```

### economic-law-code-2013 p-e2df9b101c169d0446a54fd0 (context by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-d630480dd0da528a6e4ae49d (context by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. XII.2. [1 Het starten en het uitoefenen van een activiteit van dienstverlener op het gebied van de informatiemaatschappij worden niet afhankelijk gesteld van een voorafgaande vergunning of enige andere vereiste met gelijke werking.
Het eerste lid laat vergunningsstelsels onverlet die niet specifiek en uitsluitend betrekking hebben op de diensten van de informatiemaatschappij, of die vallen onder de stelsels van vergunningen bepaald in Titel III van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Afdeling 2. - [1 Het beginsel van vrij verrichten van diensten]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-71961c3fd561e5e2a55f1a68 (cited by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. XII.3. [1 Het verrichten van diensten van de informatiemaatschappij door een op Belgisch grondgebied gevestigde dienstverlener moet aan de in Belgi� van toepassing zijnde vereisten voldoen.
Het vrije verkeer van diensten van de informatiemaatschappij op Belgisch grondgebied, verricht door een in een andere lidstaat gevestigde dienstverlener, is niet beperkt door de vereisten toepasselijk in Belgi� of in andere staten.
Het eerste en het tweede lid zijn gericht op de specifieke of algemene vereisten inzake de diensten van de informatiemaatschappij en de verleners van deze diensten. Zij hebben geen betrekking op de vereisten inzake goederen als zodanig, de fysieke levering ervan of diensten die niet langs elektronische weg worden verleend.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Afdeling 3. - [1 Afwijkingen van het beginsel van het vrij verrichten van diensten]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1cd3f7e6f685614647c23874 (context by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. XII.4.[1 In afwijking van artikel XII.3, [2 blijven Boek II, Titel II, Hoofdstuk V, Afdelingen 2 tot 4, en Boek III, Titel I van de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen van toepassing.]2
In afwijking van artikel XII.3 is de reclame voor de verhandeling van aandelen van maatschappijen die collectief beleggen in effecten, zoals bedoeld in artikel 105 van de wet van 4 december 1990 op de financi�le transacties en de financi�le markten, onderworpen aan de wetgeving van de staat van verhandeling.
```

### economic-law-code-2013 p-f07e36a688759bc5362bcd32 (cited by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Artikel XII.3 is niet van toepassing :
1� op de vrijheid van de partijen om het op hun contract toepasselijke recht te kiezen;
2� op contractuele verplichtingen betreffende consumentenovereenkomsten;
3� op het auteursrecht en naburige rechten, rechten met betrekking tot de ligging van halfgeleidende producten, rechten sui generis inzake gegevensbanken, industri�le eigendomsrechten;
4� wat betreft de formele geldigheid van contracten waarbij rechten op onroerende zaken ontstaan of worden overgedragen, indien op die contracten ingevolge het recht van de lidstaat waar de onroerende zaak is gelegen, verplichte vormvereisten van toepassing zijn;
5� op de toelating van ongevraagde reclame via elektronische post.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
(2)<W 2016-03-13/07, art. 754, 033; Inwerkingtreding : 23-03-2016; zie ook art. 756>
```

### economic-law-code-2013 p-3c1f283ae12edd36b6b863a0 (context by lk-973f755b-4cb3-4152-bdb0-efc242572835)

```text
Art. XII.5. [1 � 1. Onder de in �� 2 tot 5 genoemde voorwaarden stelt de Koning, in afwijking van de bepalingen van artikel XII.3., de modaliteiten vast volgens dewelke de overheden die Hij aanduidt maatregelen kunnen nemen tot beperking van het vrije verkeer van een dienst van de informatiemaatschappij geleverd door een in een andere Lidstaat gevestigde dienstverlener.
� 2. De in �� 1 en 6 bedoelde maatregelen moeten :
1� noodzakelijk zijn voor een van de volgende doelstellingen :
- de openbare orde, in het bijzonder de preventie van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten, waaronder de bescherming van minderjarigen en de bestrijding van het aanzetten tot haat wegens ras, geslacht, godsdienst of nationaliteit en van de schendingen van de menselijke waardigheid ten aanzien van individuen,
- de bescherming van de volksgezondheid,
- de openbare veiligheid, met inbegrip van het waarborgen van de nationale veiligheid en defensie,
- de bescherming van consumenten, met inbegrip van beleggers;
2� worden genomen ten aanzien van een bepaalde dienst van de informatiemaatschappij waardoor afbreuk wordt gedaan aan de onder punt 1� genoemde doelstellingen of een ernstig gevaar daarvoor ontstaat;
3� evenredig zijn aan die doelstellingen.
� 3. Onverminderd gerechtelijke procedures, met inbegrip van de daden in het kader van een opsporingsonderzoek of een gerechtelijk onderzoek, moeten de overheden bedoeld in � 1, alvorens maatregelen te nemen, de lidstaat waarin de betrokken dienstverlener is gevestigd, verzoeken de nodige maatregelen te nemen om de in � 2, 1�, bedoelde doelstellingen te waarborgen.
� 4. Indien de betrokken lidstaat geen gevolg geeft aan dat verzoek of geen voldoende maatregelen neemt, delen de overheden bedoeld in � 1 dit aan de onderzoeksrechter van het gerechtelijk arrondissement Brussel mede.
Eerst informeren zij de betrokken lidstaat en de Europese Commissie van hun voornemen.
� 5. In dringende gevallen en onder de voorwaarden vermeld in � 2, kunnen de overheden bedoeld in � 1 de mededeling aan de onderzoeksrechter onmiddellijk doen, op voorwaarde dat zij de Europese Commissie alsook de betrokken Lidstaat onverwijld van dit feit in kennis stellen.
� 6. Wanneer de onderzoeksrechter van de overheden bedoeld in � 1, overeenkomstig de bepalingen van � 2 en van �� 4 of 5 een mededeling ontvangen heeft, kan hij middels een met redenen omklede beschikking de dienstverleners die daartoe in staat zijn, gelasten om de communicatietechniek die gebruikt wordt om de handelingen uit te voeren die het naleven van de doelstellingen bedoeld in � 2, 1�, in gevaar brengen of kunnen brengen niet meer ter beschikking te stellen van de dienstverlener die gevestigd is in een andere lidstaat en dit binnen de perken en voor de duur die hij bepaalt en die ��n maand niet kan overschrijden.
De onderzoeksrechter kan de uitwerking van zijn beschikking ��n of meerdere keren verlengen; hij moet er een einde aan stellen zodra de omstandigheden die ze rechtvaardigen, verdwenen zijn.]1
----------
(1)<Ingevoegd bij W 2013-12-26/27, art. 2, 011; Inwerkingtreding : 31-05-2014>
Hoofdstuk 3. - [1 Informatie en doorzichtigheid]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-6b486450fa2c0652d6ea10fd (context by lk-99cfb7f5-e416-4cc3-99ed-5933ade71222)

```text
Art. VI.45/2. [1 � 1. Onverminderd de overige verplichtingen die worden opgelegd door deze afdeling biedt de onderneming aan de consument, voordat de consument door een overeenkomst op afstand gebonden is, minstens twee verschillende leveringswijzen voor de goederen die hij te koop aanbiedt.
Deze bepaling is enkel van toepassing op overeenkomsten waarbij de levering van de bestelde goederen op Belgisch grondgebied plaatsvindt.
� 2. Paragraaf 1 is niet van toepassing indien er objectieve redenen eigen aan de aangekochte goederen of eigen aan de plaats waar de aangekochte goederen geleverd of gebruikt zijn om slechts ��n leveringswijze aan te bieden. In dat geval verstrekt de onderneming objectieve informatie over de reden waarom aan de consument geen tweede leveringswijze wordt aangeboden.
Paragraaf 1 is niet van toepassing indien de enige aangeboden leveringswijze bestaat in het ophalen van het bestelde goed in een vestigingseenheid van de onderneming.
Paragraaf 1 is niet van toepassing op ondernemingen die minder dan drie jaar geleden zijn opgericht.
De Koning kan na beraadslaging in Ministerraad de goederen of de categorie�n van goederen aanwijzen waarvoor paragraaf 1 niet van toepassing is.
� 3. Vier jaar na de datum van inwerkingtreding evalueert de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie de toepassing van deze bepaling. Het verslag van deze evaluatie wordt overgemaakt aan de minister, de minister bevoegd voor Middenstand, de minister bevoegd voor Consumenten, en de minister bevoegd voor Post.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 18, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-f7c4804c10787c0c09983f33 (cited by lk-99cfb7f5-e416-4cc3-99ed-5933ade71222)

```text
Art. VI.46.[1 � 1. De onderneming verstrekt de in artikel VI.45, � 1, genoemde informatie aan de consument of stelt deze beschikbaar, op een wijze die passend is voor de gebruikte techniek voor communicatie op afstand, in een duidelijke en begrijpelijke taal. Voor zover deze informatie op een duurzame gegevensdrager wordt verstrekt, is zij in leesbare vorm.
� 2. Indien een overeenkomst op afstand die op elektronische wijze wordt gesloten een betalingsverplichting voor de consument inhoudt, wijst de onderneming de consument op duidelijke en in het oog springende manier en onmiddellijk voordat de consument zijn bestelling plaatst, op de in artikel VI.45, � 1, 1�, 5�, 15� [5 , 16� en 22�]5, genoemde informatie.
De onderneming ziet erop toe dat de consument bij het plaatsen van zijn bestelling, uitdrukkelijk erkent dat de bestelling een betalingsverplichting inhoudt. Indien het plaatsen van een bestelling inhoudt dat een knop of een soortgelijke functie moet worden aangeklikt, wordt de knop of soortgelijke functie op een goed leesbare wijze aangemerkt met alleen de woorden "bestelling met betalingsverplichting" of een overeenkomstige ondubbelzinnige formulering waaruit blijkt dat het plaatsen van de bestelling een verplichting inhoudt om de onderneming te betalen. Indien aan de bepalingen van dit lid niet is voldaan is de consument niet door de overeenkomst of de bestelling gebonden.
� 3. Op de websites waarop handel wordt gedreven wordt uiterlijk aan het begin van het bestelproces duidelijk en leesbaar aangegeven of er beperkingen gelden voor de levering en welke betaalmiddelen worden aanvaard.
� 4. [3 Indien de overeenkomst wordt gesloten met behulp van een middel voor communicatie op afstand dat beperkte ruimte of tijd biedt voor het tonen van de informatie, verstrekt de onderneming, bij of via dat specifieke middel voordat de overeenkomst wordt gesloten, ten minste de precontractuele informatie betreffende de voornaamste kenmerken van de goederen of diensten, de identiteit van de onderneming, de totale prijs, het herroepingsrecht, de duur van de overeenkomst en, in geval van overeenkomsten voor onbepaalde tijd, de voorwaarden om de overeenkomst te be�indigen, zoals bedoeld in respectievelijk artikel VI.45, � 1, 1�, 2�, 5�, 8� en 15�, met uitzondering van het onder 8� bedoelde en in bijlage 2 bij dit boek opgenomen modelformulier voor herroeping. De overige in artikel VI.45, � 1, bedoelde informatie, met inbegrip van het modelformulier voor herroeping, wordt door de onderneming op passende wijze aan de consument verstrekt overeenkomstig paragraaf 1.]3
� 5. Onverminderd paragraaf 4 maakt de onderneming, indien zij de consument opbelt met het oogmerk een overeenkomst op afstand te sluiten, aan het begin van het gesprek met de consument, haar identiteit, en desgevallend, de identiteit van de persoon namens wie zij opbelt, alsmede het commerci�le doel van de oproep kenbaar.
� 6. De Koning kan, voor de sectoren van de professionele activiteit of voor de categorie�n van producten die Hij aanwijst, bepalen dat wanneer een overeenkomst per telefoon wordt gesloten, de onderneming het aanbod moet bevestigen aan de consument, die alleen gebonden is nadat hij het aanbod heeft getekend of zijn [2 instemming met behulp van een duurzame gegevensdrager]2 heeft gestuurd. [2 ...]2
[4 � 6/1. Wanneer een overeenkomst per telefoon wordt gesloten, moet de onderneming het aanbod bevestigen aan de consument, die alleen gebonden is nadat hij het aanbod heeft getekend of zijn instemming met behulp van een duurzame gegevensdrager heeft gestuurd voor:
1� overeenkomsten voor de levering van gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, behalve indien de oorspronkelijke duurtijd gelijk blijft en de essenti�le voorwaarden niet wijzigen in het nadeel van de consument;
2� dienstenovereenkomsten of verkoopovereenkomsten betreffende regelmatige levering van goederen, tijdens een commercieel proces ge�nitieerd door de onderneming voor zover de consument nog geen bestaande contractuele relatie heeft met de onderneming.
Het eerste lid is niet van toepassing op contracten gesloten in toepassing van artikel 108, �� 2 en 3, van de wet van 13 juni 2005 betreffende de elektronische communicatie.]4
� 7. De onderneming verstrekt de consument op een duurzame gegevensdrager de bevestiging van de gesloten overeenkomst binnen een redelijke periode na sluiting van de overeenkomst en uiterlijk bij de levering van de goederen of voordat de uitvoering van de dienst begint.
Deze bevestiging omvat:
a) alle in artikel VI.45, � 1, bedoelde informatie, tenzij de onderneming die informatie al v��r de sluiting van de overeenkomst op afstand op een duurzame gegevensdrager aan de consument heeft verstrekt, en
b) desgevallend, de bevestiging van de uitdrukkelijke voorafgaande toestemming en de erkenning van de consument overeenkomstig artikel VI.53, 13�.
� 8. [3 Wanneer de consument wenst dat de verrichting van diensten of de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, of van stadsverwarming, aanvangt tijdens de in artikel VI.47, � 2 bepaalde herroepingstermijn, en de overeenkomst voor de consument een betalingsverplichting inhoudt, vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt en verzoekt de onderneming de consument te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken.]3]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-09-20/14, art. 5, 067; Inwerkingtreding : 20-10-2018>
(3)<W 2022-05-08/01, art. 18, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-048ca0d4969ab32f1fcc952e (context by lk-99cfb7f5-e416-4cc3-99ed-5933ade71222)

```text
(4)<W 2024-05-03/21, art. 5, 135; Inwerkingtreding : 10-06-2024>
(5)<W 2026-07-22/06, art. 9, 148; Inwerkingtreding : 27-09-2026>
```

### economic-law-code-2013 p-3299c313776b34f9ddcdf3b9 (cited by lk-99cfb7f5-e416-4cc3-99ed-5933ade71222, lk-ac5ac52b-73bb-427e-9ce2-a408a4289e64)

```text
Art. VI.42.[1 [2 Onverminderd de artikelen VII.3, � 1, 11�, en VII.30, � 3, is het]2 de onderneming verboden om consumenten voor het gebruik van een bepaald betaalmiddel vergoedingen aan te rekenen die de kosten voor de onderneming als gevolg van het gebruik van dit middel overschrijden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2019-05-02/28, art. 6, 077; Inwerkingtreding : 01-06-2019>
Art.VI.43 . � 1. Tenzij de partijen een ander tijdstip voor de levering zijn overeengekomen, levert de onderneming de goederen door het fysieke bezit van of de controle over de goederen onverwijld, doch in ieder geval niet later dan 30 dagen na de sluiting van de overeenkomst over te dragen aan de consument.
� 2. Indien de onderneming niet voldaan heeft aan zijn verplichting om de goederen op het met de consument overeengekomen tijdstip of binnen de in paragraaf 1 bedoelde termijnen te leveren, verzoekt de consument hem de levering te verrichten binnen een aanvullende termijn die gezien de omstandigheden passend is. Indien de onderneming de goederen niet binnen de aanvullende termijn levert, heeft de consument het recht de overeenkomst te be�indigen.
Het eerste lid van deze paragraaf is niet van toepassing op verkoopovereenkomsten waarbij de onderneming heeft geweigerd de goederen te leveren, of waarbij de levering binnen de overeengekomen levertermijn essentieel is, alle omstandigheden rond de sluiting van de overeenkomst in aanmerking genomen, dan wel waarbij de consument de onderneming v��r de sluiting van de overeenkomst ervan in kennis stelt dat levering uiterlijk op of op een bepaalde datum essentieel is. In deze gevallen, als de onderneming de goederen niet op het met de consument overeengekomen tijdstip of binnen de in paragraaf 1 bepaalde termijn levert, heeft de consument het recht de overeenkomst onverwijld te be�indigen.
� 3. Bij be�indiging van de overeenkomst vergoedt de onderneming onverwijld alle uit hoofde van de overeenkomst betaalde bedragen.
� 4. Dit artikel is van toepassing onverminderd de gemeenrechtelijke sancties.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-0b5f32578c84bcbf56762c5b (cited by lk-99cfb7f5-e416-4cc3-99ed-5933ade71222, lk-ac5ac52b-73bb-427e-9ce2-a408a4289e64)

```text
Art. VI.44. [1 Voor overeenkomsten waarbij de onderneming de goederen opstuurt naar de consument, gaat het risico van verlies of beschadiging van de goederen over op de consument zodra hij of een door hem aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit heeft gekregen. Het risico gaat echter over op de consument bij levering aan de vervoerder, als deze van de consument de opdracht heeft gekregen de goederen te vervoeren en deze keuze niet door de onderneming was geboden, onverminderd de rechten van de consument ten aanzien van de vervoerder.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.44/1. [1 De artikelen VI.40 tot VI.44 zijn ook van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]1
----------
(1)<Ingevoegd bij W 2022-05-08/01, art. 14, 107; Inwerkingtreding : 28-05-2022>
HOOFDSTUK 2. - [1 Overeenkomsten op afstand]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Afdeling 1. [1 Algemene bepalingen]1
----------
(1)<W 2026-07-19/05, art. 4, 147; Inwerkingtreding : 14-08-2026>
Art. VI.44/2.[2 VI.44/2]2 [1 � 1. [3 Dit hoofdstuk]3 is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar.
[3 � 1/1. Deze afdeling is van toepassing op alle overeenkomsten op afstand.]3
� 2. [3 Dit hoofdstuk]3 is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat met toepassing van deel II, boek IIIbis, van het Gerechtelijk Wetboek.]1
[2 � 3. [3 Dit hoofdstuk]3 is van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]2
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 94, 059; Inwerkingtreding : 01-11-2018>
(2)<W 2022-05-08/01, art. 15, 107; Inwerkingtreding : 28-05-2022>
(3)<W 2026-07-19/05, art. 5, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-d7075bb4c2744bd5b5d01845 (cited by lk-99cfb7f5-e416-4cc3-99ed-5933ade71222)

```text
Art. VI.44/3.[1 � 1. Onverminderd het verbod op oneerlijke handelspraktijken in de zin van de artikelen VI.93 en volgende, en voordat een consument door een overeenkomst op afstand, of een overeenstemmend aanbod, op een onlinemarktplaats is gebonden, verstrekt de aanbieder van de onlinemarktplaats op een duidelijke en begrijpelijke manier die passend is voor communicatie op afstand, aan de consument de volgende informatie:
1� algemene informatie die beschikbaar wordt gesteld in een specifieke afdeling van de online interface die rechtstreeks en gemakkelijk toegankelijk is vanaf de pagina waarop de aanbiedingen worden gepresenteerd, over de belangrijkste parameters ter bepaling van de rangschikking van de aanbiedingen die aan de consument worden gepresenteerd als gevolg van de zoekopdracht, en het relatieve belang van die parameters ten opzichte van andere parameters;
2� of de derde die de goederen, diensten of digitale inhoud aanbiedt, al dan niet een onderneming is, op basis van de verklaring van deze derde aan de aanbieder van de onlinemarktplaats;
3� wanneer de derde die de goederen, diensten of digitale inhoud aanbiedt, geen onderneming is, dat de uit het Unierecht voortvloeiende consumentenrechtenbescherming niet van toepassing is op de overeenkomst;
4� indien van toepassing, de manier waarop de met de overeenkomst verband houdende verplichtingen worden verdeeld tussen de derde die de goederen, diensten of digitale inhoud aanbiedt en de aanbieder van de onlinemarktplaats, waarbij dergelijke informatie geen afbreuk doet aan de verantwoordelijkheid die de aanbieder van de onlinemarktplaats of de derde-onderneming krachtens het Unierecht of Belgisch recht heeft met betrekking tot de overeenkomst.
� 2. Onverminderd paragraaf 1, kan de Koning aanvullende informatievereisten opleggen aan de aanbieders van onlinemarktplaatsen. Dergelijke bepalingen zijn evenredig, niet-discriminerend en gerechtvaardigd op grond van consumentenbescherming.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 6, 147; Inwerkingtreding : 14-08-2026>
Afdeling 2. [1 Overeenkomsten op afstand die geen betrekking hebben op financi�le diensten]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 7, 147; Inwerkingtreding : 14-08-2026>
Art. VI.44/4.[1 Deze afdeling is van toepassing op overeenkomsten die geen betrekking hebben op financi�le diensten.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 8, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-5e31d9180c5f305c5825fb75 (context by lk-99cfb7f5-e416-4cc3-99ed-5933ade71222)

```text
Art. VI.45.[1 � 1. Voordat de consument door een overeenkomst op afstand daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie:
1� de voornaamste kenmerken van de goederen en de diensten voor zover aangepast is aan de gebruikte drager en de goederen of diensten;
2� de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam;
3� [3 het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming; daarnaast bevat de informatie, wanneer de onderneming andere vormen van online communicatie verstrekt waarmee de consument de schriftelijke correspondentie met de onderneming, waaronder de datum en het tijdstip van dergelijke correspondentie, op een duurzame gegevensdrager kan bewaren, gedetailleerde informatie over deze andere vormen; al deze door de onderneming aangeboden communicatiemethoden stellen de consument in staat snel contact met de onderneming op te nemen en effici�nt met haar te communiceren; indien van toepassing verstrekt de onderneming ook het geografische adres en de identiteit van de onderneming namens wie zij optreedt;]3
4� wanneer dat verschilt van het overeenkomstig punt 3� verstrekte adres, het geografische adres van de bedrijfsvestiging van de onderneming, en desgevallend dat van de onderneming voor wiens rekening ze optreedt, waaraan de consument eventuele klachten kan richten;
5� de totale prijs van de goederen of diensten, met inbegrip van alle belastingen, of, als door de aard van het goed of de dienst de prijs redelijkerwijs niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend, en, desgevallend, alle extra vracht-, leverings- of portokosten en eventuele andere kosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn. In het geval van een overeenkomst van onbepaalde duur of een overeenkomst die een abonnement inhoudt, omvat de totale prijs de totale kosten per factureringsperiode. Indien voor dergelijke overeenkomsten een vast tarief van toepassing is, omvat de totale prijs ook de totale maandelijkse kosten. Indien de totale kosten niet redelijkerwijze vooraf kunnen worden berekend, wordt de manier waarop de prijs moet worden berekend, meegedeeld;
6� de kosten voor het gebruik van technieken voor communicatie op afstand voor het sluiten van de overeenkomst wanneer deze kosten op een andere grondslag dan het basistarief worden berekend;
7� de [5 regelingen voor de]5 betaling, levering [5 met inbegrip van, in voorkomend geval, milieuvriendelijke leveringsopties,]5, uitvoering, de termijn waarbinnen de onderneming zich verbindt het goed te leveren of de diensten te verlenen en, desgevallend, het beleid van de onderneming inzake klachtenbehandeling;
8� wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.49, � 1, alsmede het modelformulier voor herroeping opgenomen als bijlage 2 bij dit boek [4 en, in voorkomend geval, informatie over de beschikbaarheid en de plaats van de herroepingsfunctie bedoeld in artikel VI.61/2]4;
9� desgevallend, het feit dat de consument de kosten van het terugzenden van de goederen zal moeten dragen in geval van herroeping en, indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden, de kosten van het terugzenden van de goederen;
10� ingeval de consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.46, � 8, heeft gedaan, dat de consument gebonden is de onderneming zijn redelijke kosten te vergoeden overeenkomstig artikel VI.51, � 3;
11� indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.53, de informatie dat de consument geen herroepingsrecht heeft of, desgevallend, de omstandigheden waarin de consument zijn herroepingsrecht verliest;
12� een herinnering aan het bestaan van de wettelijke waarborg van conformiteit [2 van de goederen, digitale inhoud en digitale diensten, bepaald door de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek]2 [5 en, voor wat betreft goederen, de belangrijkste elementen ervan, met inbegrip van de duur van twee jaar, die op een in het oog springende manier wordt verstrekt met behulp van de in paragraaf 1/1 bedoelde geharmoniseerde kennisgeving]5;
13� desgevallend, het bestaan en de voorwaarden van bijstand aan de consument na verkoop, diensten na verkoop en commerci�le garanties;
14� desgevallend, het bestaan van relevante gedragscodes en hoe kopie�n daarvan verkrijgbaar zijn;
15� de duur van de overeenkomst, desgevallend, of, wanneer de overeenkomst van onbepaalde duur is of automatisch verlengd wordt, de voorwaarden voor het opzeggen van de overeenkomst;
16� desgevallend, de minimumduur van de verplichtingen van de consument uit hoofde van de overeenkomst;
17� desgevallend, het bestaan en de voorwaarden van waarborgsommen of andere financi�le garanties die de consument op verzoek van de onderneming moet betalen of bieden;
18� [3 desgevallend, de functionaliteit van goederen met digitale elementen, digitale inhoud en digitale diensten, met inbegrip van toepasselijke technische beveiligingsvoorzieningen;]3
19� [3 desgevallend, iedere relevante compatibiliteit en interoperabiliteit van goederen met digitale elementen, digitale inhoud en digitale diensten waarvan de onderneming op de hoogte is of redelijkerwijs kan worden geacht op de hoogte te zijn;]3
```

### economic-law-code-2013 p-cd624a594323484348e4f2e8 (context by lk-a022330b-2e4e-42cc-8ede-127c68b6860f)

```text
Art. VI.89.[1 � 1. Elke onderneming die diensten verleent aan de consument is verplicht aan de consument die erom verzoekt, gratis een bewijsstuk af te geven. Deze verplichting vervalt indien de prijs van de dienst werd medegedeeld overeenkomstig artikel VI.3, � 2, of indien een bestek of factuur die de in paragraaf 2 genoemde vermeldingen bevat, wordt afgegeven.
Onder de toepassing van dit artikel vallen niet de overeenkomsten die onder de benaming "forfaitair bedrag" of onder enige andere gelijkwaardige benaming zijn aangegaan en die het verlenen van een dienst tot voorwerp hebben voor een vast totaalbedrag dat v��r de dienstverlening is overeengekomen en dat op deze dienst in zijn geheel betrekking heeft.
� 2. De Koning :
- bepaalt, hetzij op algemene wijze, hetzij voor de diensten of categorie�n van diensten die Hij aanwijst, de vermeldingen die op het bewijsstuk moeten voorkomen;
- kan de diensten of categorie�n van diensten die Hij aanwijst, ontheffen van de toepassing van deze afdeling;
- kan de goederen of categorie�n van goederen aanwijzen waarop deze afdeling van toepassing zal zijn;
- kan, in afwijking van paragraaf 1, voor de diensten of categorie�n van diensten die Hij bepaalt, de onderneming verplichten aan de consument gratis een bewijsstuk af te geven waarvan Hij de vermeldingen en de nadere regels bepaalt.
� 3. De besluiten uitgevaardigd met toepassing van paragraaf 2, vierde gedachtenstreep, worden door de minister onderworpen aan het advies van de [2 bijzondere raadgevende commissie Verbruik]2 en van de Hoge Raad voor de Zelfstandigen en de K.M.O. De minister bepaalt de redelijke termijn waarbinnen het advies moet verstrekt worden. Indien het advies niet verstrekt werd binnen de bepaalde termijn, is het niet meer vereist.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<KB 2017-12-13/14, art. 11,11�, 056; Inwerkingtreding : 01-01-2018>
```

### economic-law-code-2013 p-973bc229c44a534bfe2858a2 (cited by lk-a022330b-2e4e-42cc-8ede-127c68b6860f, lk-bde6ae5c-0b64-4ca1-82d7-de24809e2f6f, lk-d33cef2a-fe1b-4a6d-9b5b-9c1af271b080)

```text
Art. VI.90. [1 De consument moet de geleverde diensten slechts betalen bij de afgifte van het gevraagde bewijsstuk, indien deze afgifte dwingend is voorgeschreven krachtens artikel VI.89.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 9. - [1 Verlenging van overeenkomsten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.90/1. [1 Dit hoofdstuk is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom waarvan vijfenzeventig procent of meer van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die geen professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 21, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-6d8df4f7a057398820f3eded (cited by lk-a022330b-2e4e-42cc-8ede-127c68b6860f, lk-bde6ae5c-0b64-4ca1-82d7-de24809e2f6f, lk-d33cef2a-fe1b-4a6d-9b5b-9c1af271b080)

```text
Art. VI.91.[1 � 1. Dit hoofdstuk is van toepassing op de dienstenovereenkomst en op de verkoopsovereenkomst die zowel goederen als diensten tot voorwerp heeft.
Wanneer een overeenkomst van bepaalde duur afgesloten tussen een onderneming en een consument een beding tot stilzwijgende verlenging bevat, wordt dit beding geplaatst in vetgedrukte letters en in een kader los van de tekst, op de voorzijde van de eerste bladzijde.
Dit beding vermeldt de gevolgen van de stilzwijgende verlenging waaronder de bepaling van paragraaf 2, evenals de uiterste datum waarop de consument zich kan verzetten tegen de stilzwijgende verlenging van de overeenkomst en de wijze waarop hij kennis geeft van dit verzet.
[3 � 1/1. Behoudens voor overeenkomsten afgesloten voor een duur gelijk aan of minder dan &#1097;&#1097;n maand, informeert de onderneming de consument op duidelijke, begrijpelijke en ondubbelzinnige wijze over de nakende stilzwijgende verlenging van de overeenkomst en de mogelijkheid om zich daartegen te verzetten. Deze informatie wordt verstrekt op een duurzame gegevensdrager, uiterlijk vijftien dagen v&#1107;&#1107;r de uiterste datum bedoeld in paragraaf 1, derde lid.]3
� 2. Onverminderd [2 de wet van 4 april 2014 betreffende de verzekeringen]2, kan de consument, na de stilzwijgende verlenging van een overeenkomst van bepaalde duur, op elk ogenblik zonder vergoeding de overeenkomst opzeggen met inachtneming van de opzeggingstermijn die in de overeenkomst is bepaald, zonder dat deze termijn meer dan twee maanden mag bedragen.
� 3. Voor zover een wet geen specifieke regels over de stilzwijgende verlenging van overeenkomsten vaststelt, kan de Koning voor de diensten of categorie�n van diensten die Hij aanwijst, bij een besluit vastgesteld na overleg in de ministerraad :
1. bijzondere regels stellen inzake de stilzwijgende verlenging van een overeenkomst;
2. vrijstellen van de verplichtingen bedoeld in de paragrafen 1 en 2.
� 4. Het toepassingsgebied van dit hoofdstuk kan door de Koning, bij een besluit vastgesteld na overleg in de ministerraad, worden uitgebreid tot bepaalde categorie�n van goederen die Hij aanwijst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 8, 065; Inwerkingtreding : 15-09-2018>
(3)<W 2026-04-20/10, art. 5, 145; Inwerkingtreding : 01-05-2027>
TITEL 3/1. [1 - Overeenkomsten gesloten tussen ondernemingen]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 13, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/1.[1 � 1. Deze titel is niet van toepassing op financi�le diensten.
De Koning kan, bij een in Ministerraad overlegd besluit, en op advies van de Nationale Bank van Belgi� en van de FSMA bepaalde bepalingen van deze titel van toepassing verklaren op financi�le diensten die Hij bepaalt.
� 2. Deze titel is niet van toepassing op overheidsopdrachten en op de overeenkomsten die eruit voortvloeien.
De Koning kan, bij een in Ministerraad overlegd besluit, bepaalde bepalingen van deze titel van toepassing verklaren op de overheidsopdrachten en de overeenkomsten die eruit voortvloeien die hij bepaalt.]1
```

### economic-law-code-2013 p-9705091efaebe8b9f3f9b9b6 (context by lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48)

```text
Art. VI.72.[1 � 1. De uitoefening van het herroepingsrecht be�indigt de verplichting voor de partijen om :
1� de buiten verkoopruimten gesloten overeenkomst uit te voeren, of
2� de buiten verkoopruimte overeenkomst te sluiten, in het geval de consument een aanbod heeft gedaan.
� 2. Onverminderd [2 artikel VII.92]2, stelt de uitoefening door de consument van zijn herroepingsrecht voor een buiten verkoopruimten gesloten overeenkomst overeenkomstig de artikelen VI.67 tot en met VI.71, automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument, behoudens de kosten bedoeld in artikel VI.70, � 2 en artikel VI.71.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 7, 065; Inwerkingtreding : 15-09-2018>
```

### economic-law-code-2013 p-8e598df035314ef254f43f61 (cited by lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48)

```text
Art. VI.73.[1 De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor :
1� [3 dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument, en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd;]3
2� de levering of verstrekking van goederen of diensten waarvan de prijs gebonden is aan schommelingen op de financi�le markt waarop de onderneming geen invloed heeft en die zich binnen de herroepingstermijn kunnen voordoen;
3� de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;
4� de levering van goederen die snel bederven of met een beperkte houdbaarheid;
5� de levering van verzegelde goederen die niet geschikt zijn om te worden teruggezonden om redenen van gezondheidsbescherming of hygi�ne en waarvan de verzegeling na de levering is verbroken;
6� de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten;
7� de levering van alcoholische dranken waarvan de prijs is overeengekomen bij de sluiting van de verkoopovereenkomst, maar waarvan de levering slechts kan plaatsvinden na 30 dagen, en waarvan de werkelijke waarde afhankelijk is van schommelingen van de markt waarop de onderneming geen invloed heeft;
8� overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;
9� de levering van verzegelde audio- en verzegelde video-opnamen en verzegelde computerprogrammatuur waarvan de verzegeling na levering is verbroken;
10� de levering van kranten, tijdschriften of magazines, met uitzondering van overeenkomsten voor een abonnement op dergelijke publicaties;
11� overeenkomsten die zijn gesloten tijdens een openbare veiling;
12� de terbeschikkingstelling van accommodatie anders dan voor woondoeleinden, [2 vervoer]2, autoverhuurdiensten, catering en diensten met betrekking tot vrijetijdsbesteding, indien in de overeenkomsten een bepaalde datum of periode van uitvoering is voorzien;
13� [3 overeenkomsten voor de levering van digitale inhoud die niet op een materi�le drager is geleverd, als de uitvoering is begonnen en, ingeval de overeenkomst voor de consument een betalingsverplichting inhoudt, wanneer:
a) de consument vooraf uitdrukkelijk heeft ingestemd met de aanvang van de uitvoering tijdens de herroepingstermijn;
b) de consument heeft erkend dat hij daarmee zijn herroepingsrecht verliest; en
c) de onderneming bevestiging heeft verstrekt overeenkomstig artikel VI.65, � 2;]3
14� de overeenkomsten betreffende de constructie van nieuwe gebouwen en de ingrijpende verbouwing van bestaande gebouwen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1ec90dd67be181151bc14ea9 (cited by lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48)

```text
(2)<W 2014-04-02/21, art. 7, 014; Inwerkingtreding : 31-05-2014>
(3)<W 2022-05-08/01, art. 28, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-a121b574fb87538e789f2366 (context by lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48)

```text
Art. VI.74. [1 De tekoopaanbieding en de verkoop van producten door middel van ambulante activiteiten is slechts toegestaan voor zover daarbij de wetgeving op die activiteiten wordt nageleefd. Voor het overige zijn de bepalingen van dit boek daarop van toepassing.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 4. - [1 Openbare verkoop]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-819cbbcc8e4520ada908e9fb (context by lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48, lk-c5b64db3-ec87-43cd-b5d3-df08ca162007)

```text
Art. VI.62.[1 Het komt aan de onderneming toe het bewijs te leveren dat ze heeft voldaan aan de verplichtingen inzake de informatie aan de consument, [2 adequate toelichtingen,]2 de naleving van de termijnen, de toestemming van de consument met het sluiten van de overeenkomst en, desgevallend, met de uitvoering ervan gedurende de herroepingstermijn.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2026-07-19/05, art. 24, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-65502869e973baea7c45e924 (cited by lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48, lk-c2bbe524-2668-4e03-b520-33d2b4285f01, lk-c5b64db3-ec87-43cd-b5d3-df08ca162007)

```text
Art. VI.63. [1 De bedingen en voorwaarden, of de combinaties van bedingen en voorwaarden die ertoe strekken de bewijslast voor de naleving van alle of een deel van de in deze afdeling bedoelde verplichtingen die rusten op de onderneming en, in het geval van overeenkomsten op afstand met betrekking tot financi�le diensten, op de aanbieder, op de consument te leggen, zijn verboden en nietig.
Elk beding waarbij de consument verzaakt aan het voordeel van de rechten die hem door deze afdeling worden toegekend, wordt voor niet geschreven gehouden.
Elk beding dat de wet van een staat die geen lid is van de Europese Unie op de overeenkomst toepasselijk verklaart, is verboden en nietig voor wat de in deze afdeling geregelde aangelegenheden betreft, wanneer bij gebreke van dat beding de wet van een lidstaat van de Europese Unie van toepassing zou zijn en die wet de consumenten in de genoemde aangelegenheden een hogere bescherming zou bieden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 3. - [1 Buiten verkoopruimten gesloten overeenkomsten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.63/1.[1 � 1. Dit hoofdstuk is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar.
� 2. Dit hoofdstuk is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat met toepassing van deel II, boek IIIbis, van het Gerechtelijk Wetboek.]1
[2 � 3. Dit hoofdstuk is ook van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]2
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 95, 059; Inwerkingtreding : 01-11-2018>
(2)<W 2022-05-08/01, art. 22, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-1c4549321d079c17dc2a3431 (cited by lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48, lk-c2bbe524-2668-4e03-b520-33d2b4285f01, lk-c5b64db3-ec87-43cd-b5d3-df08ca162007)

```text
Art. VI.64.[1 � 1. Voordat de consument door een buiten verkoopruimten gesloten overeenkomst, daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie :
1� de voornaamste kenmerken van de goederen en de diensten voor zover aangepast is aan de gebruikte drager en de goederen of diensten;
2� de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam;
3� [3 het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming; daarnaast bevat de informatie, wanneer de onderneming andere vormen van online communicatie verstrekt waarmee de consument de schriftelijke correspondentie met de onderneming, waaronder de datum en het tijdstip van dergelijke correspondentie, op een duurzame gegevensdrager kan bewaren, gedetailleerde informatie over deze andere vormen; al deze door de onderneming aangeboden communicatiemethoden stellen de consument in staat snel contact met de onderneming op te nemen en effici�nt met hem te communiceren; indien van toepassing verstrekt de onderneming ook het geografische adres en de identiteit van de onderneming namens wie hij optreedt;]3
4� wanneer dat verschilt van het overeenkomstig punt 3� verstrekte adres, het geografisch adres van de bedrijfsvestiging van de onderneming, en desgevallend dat van de onderneming voor wiens rekening ze optreedt, waaraan de consument eventuele klachten kan richten;
5� de totale prijs van de goederen of diensten, met inbegrip van alle belastingen, of, als door de aard van het goed of de dienst de prijs redelijkerwijze niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend en, desgevallend, alle extra vracht-, leverings- of portokosten en eventuele andere kosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn. In het [geval van een overeenkomst van onbepaalde duur of een overeenkomst die een abonnement inhoudt], omvat de totale prijs de totale kosten per factureringsperiode. Indien voor dergelijke overeenkomsten een vast tarief van toepassing is, omvat de totale prijs ook de totale maandelijkse kosten. Indien de totale kosten niet redelijkerwijze vooraf kunnen worden berekend, wordt de manier waarop de prijs moet worden berekend, meegedeeld; <Erratum, B.St. 18-03-2014,p. 22131>
6� de [4 regelingen voor de]4 betaling, levering [4 met inbegrip van, in voorkomend geval, milieuvriendelijke leveringsopties,]4, uitvoering, de termijn waarbinnen de onderneming zich verbindt het goed te leveren of de diensten te verlenen, en desgevallend, het beleid van de onderneming inzake klachtenbehandeling;
7� wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.69, � 1, alsmede het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek;
8� desgevallend, het feit dat de consument de kosten van het terugzenden van de goederen zal moeten dragen in geval van herroeping;
9� ingeval de consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.65, � 2, tweede lid, heeft gedaan, dat de consument gebonden is de onderneming zijn redelijke kosten te vergoeden overeenkomstig artikel VI.71, � 3;
10� indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.73, de informatie dat de consument geen herroepingsrecht heeft of, desgevallend, de omstandigheden waarin de consument zijn herroepingsrecht verliest;
11� een herinnering aan het bestaan van de wettelijke waarborg van conformiteit [2 van de goederen, digitale inhoud en digitale diensten, bepaald door de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek]2 [4 en, voor wat betreft goederen, de belangrijkste elementen ervan, met inbegrip van de duur van twee jaar, die op een in het oog springende manier wordt verstrekt met behulp van de in paragraaf 1/1 bedoelde geharmoniseerde kennisgeving]4;
12� desgevallend, het bestaan en de voorwaarden van bijstand aan de consument na verkoop, diensten na verkoop en commerci�le garanties;
13� desgevallend, het bestaan van relevante gedragscodes en hoe daarvan kopie verkrijgbaar is;
14� desgevallend, de duur van de overeenkomst of, wanneer de overeenkomst van onbepaalde duur is of automatisch verlengd wordt, de voorwaarden voor het opzeggen van de overeenkomst;
15� desgevallend, de minimumduur van de verplichtingen van de consument uit hoofde van de overeenkomst;
16� desgevallend, het bestaan en de voorwaarden van waarborgsommen of andere financi�le garanties die de consument op verzoek van de onderneming moet betalen of bieden;
17� [3 voor zover van toepassing, de functionaliteit van goederen met digitale elementen, digitale inhoud en digitale diensten, met inbegrip van toepasselijke technische beveiligingsvoorzieningen;]3
18� [3 voor zover van toepassing, iedere relevante compatibiliteit en interoperabiliteit van goederen met digitale elementen, digitale inhoud en digitale diensten waarvan de onderneming op de hoogte is of redelijkerwijs kan worden geacht op de hoogte te zijn;]3
19� desgevallend, de mogelijkheid van toegang tot buitengerechtelijke klachten- en geschillenbeslechtingsprocedures waaraan de onderneming is onderworpen, en de wijze waarop daar toegang toe is;
```

### economic-law-code-2013 p-19a6cad51a92b5b1c757de61 (cited by lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48, lk-c2bbe524-2668-4e03-b520-33d2b4285f01, lk-c5b64db3-ec87-43cd-b5d3-df08ca162007)

```text
Art. VI.65.[1 � 1. De onderneming verstrekt de in artikel VI.64, � 1, genoemde informatie aan de consument op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager. Die informatie wordt verstrekt in een leesbare vorm en in een duidelijke en begrijpelijke taal.
� 2. De onderneming verstrekt de consument een kopie van de ondertekende overeenkomst of de bevestiging van de overeenkomst op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager, desgevallend met inbegrip van de bevestiging van de uitdrukkelijke voorafgaande toestemming en de erkenning van de consument overeenkomstig artikel VI.73, 13�.
[2 Wanneer de consument wenst dat de verrichting van diensten of de levering van water, gas of elektriciteit, die niet zijn gereed voor verkoop gemaakt in een beperkt volume of in een bepaalde hoeveelheid, of van stadsverwarming aanvangt tijdens de in artikel VI.67, � 2 bedoelde herroepingstermijn, en de overeenkomst voor de consument een betalingsverplichting inhoudt, vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt op een duurzame gegevensdrager en verzoekt de onderneming de consument ook te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken.]2]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 24, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-eb21379f0360e6394b80a747 (cited by lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48, lk-c5b64db3-ec87-43cd-b5d3-df08ca162007)

```text
Art. VI.66.[4 � 1.]4 [1 Vallen niet onder de toepassing van dit hoofdstuk:
1� de verkopen van voedingsmiddelen, dranken of andere goederen die bestemd zijn voor dagelijkse huishoudelijke consumptie en die fysiek door een onderneming op basis van frequente en regelmatige rondes bij de woon- of verblijfplaats, dan wel arbeidsplaats van de consument worden afgeleverd;
2� de verzekeringsovereenkomsten;
3� de verkopen georganiseerd in het raam van manifestaties zonder handelskarakter en met een uitsluitend menslievend doel, onder de voorwaarden bepaald in uitvoering van de wet van 25 juni 1993 betreffende de uitoefening van ambulante activiteiten en de organisatie van openbare markten, en voor zover de verkoopsom 50 euro niet overschrijdt. De Koning kan dit bedrag aanpassen voor zover het 50 euro niet overschrijdt;
4� [3 de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek.]3]1
[4 � 2. In het kader van ongevraagde bezoeken door een onderneming bij de consument thuis of van excursies die worden georganiseerd door een onderneming met als doel of gevolg producten te promoten bij of te verkopen aan consumenten, teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen, kan de Koning, bij een in Ministerraad overlegd besluit, voor de sectoren die Hij aanwijst, maatregelen nemen teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen. Dergelijke bepalingen zijn evenredig, niet-discriminerend en gerechtvaardigd op grond van consumentenbescherming.
Alvorens een besluit ter uitvoering van het eerste lid voor te stellen, raadpleegt de minister de bijzondere raadgevende commissie Verbruik en de Hoge Raad voor de Zelfstandigen en de kmo.]4
[5 � 3. In het kader van de delegatie bepaald in paragraaf 2 kan de Koning de verplichting vastleggen voor de ondernemingen om een formulier te gebruiken waarmee de consumenten kunnen aangeven niet langer door de ondernemingen gecontacteerd te willen worden via huisbezoeken. Dit formulier bevat de volgende elementen:
1� de categorie�n van personen van wie de persoonsgegevens het voorwerp kunnen uitmaken van de verwerking, namelijk de consumenten getroffen door het ongevraagd huisbezoek;
2� de categorie�n van persoonsgegevens die worden verwerkt door de verwerkingsverantwoordelijken bedoeld in het tweede lid, namelijk de contactgegevens en identificatiegegevens van de consumenten;
3� de personen met toegang tot de gegevens die worden verwerkt via beveiligde communicatiemiddelen, namelijk hoogstens de onderneming die een overeenkomst wenst af te sluiten met de consument en alle natuurlijke en rechtspersonen die handelen voor rekening van die onderneming. De personen bedoeld in het eerste lid, 3�, zijn elk verantwoordelijk voor de verwerkingen die zij doen. De verwerking en de opslag van de persoonsgegevens mag niet langer duren dan drie jaar.]5
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-04-19/39, art. 24, 021; Inwerkingtreding : 01-04-2015>
(3)<W 2016-04-22/01, art. 36, 038; Inwerkingtreding : 01-12-2016>
(4)<W 2022-05-08/01, art. 25, 107; Inwerkingtreding : 28-05-2022>
(5)<W 2023-11-05/07, art. 12, 123; Inwerkingtreding : 21-12-2023>
```

### economic-law-code-2013 p-ef3e957016008f2336def534 (context by lk-a0c7b213-d40c-47e5-8084-2c55d44c7e48, lk-c5b64db3-ec87-43cd-b5d3-df08ca162007)

```text
Art. VI.67.[1 � 1. Onverminderd artikel VI.73 beschikt de consument over een termijn van 14 dagen om de buiten verkoopruimten gesloten overeenkomst zonder opgave van redenen te herroepen, en zonder andere kosten te moeten dragen dan die welke in artikel VI.70, � 1, tweede lid, en artikel VI.71 zijn vastgesteld.
� 2. Onverminderd artikel VI.68 verstrijkt de in paragraaf 1 bedoelde herroepingstermijn 14 dagen na:
1� voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;
2� voor verkoopovereenkomsten, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit neemt of :
a) indien de consument in dezelfde bestelling meerdere goederen heeft besteld die afzonderlijk worden geleverd, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het laatste goed fysiek in bezit neemt;
b) indien de levering van een goed bestaat uit verschillende zendingen of onderdelen, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de laatste zending of het laatste onderdeel fysiek in bezit neemt;
c) voor overeenkomsten betreffende regelmatige levering van goederen gedurende een bepaalde periode, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het eerste goed fysiek in bezit neemt.
3� wat betreft overeenkomsten voor de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, van stadsverwarming, de dag van de sluiting van de overeenkomst.
[2 ...]2.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2015-10-26/06, art. 10, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-f8fde98792cb28d44d224b67 (context by lk-ac5ac52b-73bb-427e-9ce2-a408a4289e64)

```text
Art. VI.41. [1 Voordat de consument gebonden is door een overeenkomst of een aanbod, vraagt de onderneming de uitdrukkelijke toestemming van de consument voor elke extra betaling boven de vergoeding die is overeengekomen voor de contractuele hoofdverbintenis van de onderneming. Wanneer de onderneming niet de uitdrukkelijke toestemming van de consument heeft verkregen, maar deze toestemming heeft afgeleid door het gebruik van standaardopties die de consument moet afwijzen om extra betaling te vermijden, heeft de consument recht op terugbetaling van deze betaalde bedragen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-313d245bffc3ef5887f2fc70 (context by lk-ac5ac52b-73bb-427e-9ce2-a408a4289e64)

```text
Art. VII.29. [1 Wanneer de betalingsdienstgebruiker geen consument is, kunnen partijen overeenkomen dat de artikelen VII.30, � 1, VII.32, � 3, VII.33, VII.42, VII.44, VII.46 en VII.47, VII.50, VII.55/3 tot VII.55/7, in het geheel of ten dele niet van toepassing zijn. Partijen kunnen ook een andere termijn overeenkomen dan die welke is bepaald in artikel VII.41.]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
```

### economic-law-code-2013 p-b22bcd3fec80b18d410e62d9 (cited by lk-ac5ac52b-73bb-427e-9ce2-a408a4289e64)

```text
Art. VII.30. [1 � 1. De betalingsdienstaanbieder mag uit hoofde van de artikelen VII.32 tot VII.55/9 en VII.55/13 tot VII.56 en behoudens andersluidende bepaling, de betalingsdienstgebruiker geen kosten aanrekenen voor het vervullen van zijn verplichtingen.
In afwijking van het voorgaande lid, kan de betalingsdienstaanbieder kosten aanrekenen in de gevallen bedoeld in de artikelen VII.49, � 1, VII.50, vijfde lid, of VII.55/2, � 4, voor zover dit in het raamcontract werd overeengekomen tussen de betalingsdienstgebruiker en de betalingsdienstaanbieder en in de mate dat de aan te rekenen kosten passend zijn en in overeenstemming met de kosten die de betalingsdienstaanbieder feitelijk gedragen heeft.
� 2. Voor betalingstransacties die binnen de Europese Unie worden verricht, waarbij de betalingsdienstaanbieders van zowel de betaler als de begunstigde, of de enige bij de betalingstransactie betrokken betalingsdienstaanbieder, zich binnen de Unie bevinden, betalen de begunstigde en de betaler elk voor zich de kosten die hun respectieve betalingsdienstaanbieder in rekening brengt.
� 3. Het is de begunstigde verboden om aan de betaler een vergoeding te vragen voor het gebruik van een bepaald betaalinstrument en voor betalingsdiensten waarop verordening (EU) 260/2012 van toepassing is.
� 4. De Koning kan ook, bij een besluit vastgesteld na overleg in de Ministerraad, maxima bepalen voor de vergoedingen, ongeacht de benaming of de vorm, die door de betalingsdienstaanbieder aan de begunstigde worden aangerekend voor de terbeschikkingstelling van uitrusting die het verstrekken van betalingsdiensten verbonden met een betaalinstrument vergemakkelijken.]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
```

### economic-law-code-2013 p-825d0495f832d82105e065a8 (context by lk-ac5ac52b-73bb-427e-9ce2-a408a4289e64)

```text
Art. VII.31. [1 � 1. Met betrekking tot betaalinstrumenten die overeenkomstig het raamcontract uitsluitend worden gebruikt voor afzonderlijke betalingstransacties van maximaal 30 euro ofwel een uitgavenlimiet van 150 euro hebben of waarop maximaal een bedrag van 150 euro tegelijk kan worden opgeslagen, kunnen betalingsdienstaanbieders met hun betalingsdienstgebruikers overeenkomen dat:
1� de artikelen VII.38, � 1, 2�, VII.39, 3� en 4�, en VII.44, � 3, niet van toepassing zijn als het betaalinstrument niet kan worden geblokkeerd of verder gebruik ervan niet kan worden voorkomen;
2� de artikelen VII.42, VII.43, en VII.44, � 1, eerste en vierde lid, niet van toepassing zijn als het betaalinstrument anoniem wordt gebruikt of de betalingsdienstaanbieder om andere redenen inherent aan het betaalinstrument niet het bewijs kan leveren dat de betalingstransactie is toegestaan;
3� in afwijking van artikel VII.49, � 1, de betalingsdienstaanbieder niet verplicht is de betalingsdienstgebruiker in kennis te stellen van de weigering van een betalingsopdracht als uit de context duidelijk blijkt dat de opdracht niet is uitgevoerd;
4� in afwijking van artikel VII.50 de betaler de betalingsopdracht niet kan herroepen, nadat hij de betalingsopdracht heeft overgemaakt of de begunstigde heeft ingestemd met de uitvoering van de betalingstransactie;
5� in afwijking van de artikelen VII.53 en VII.54, andere uitvoeringstermijnen worden toegepast.
� 2. Voor binnenlandse betalingstransacties kan de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de in paragraaf 1, eerste lid, genoemde bedragen verlagen of verdubbelen, en voor voorafbetaalde betaalinstrumenten verhogen tot 500 euro.
� 3. De artikelen VII.43 en VII.44 zijn ook van toepassing op elektronisch geld, tenzij de betalingsdienstaanbieder van de betaler niet de mogelijkheid heeft de betaalrekening waarop het elektronisch geld is opgeslagen te blokkeren of het betaalinstrument te blokkeren, en de rekening waarop het elektronisch geld opgeslagen is of het instrument voldoet aan de gebruiksvoorwaarden zoals bedoeld in de inleidende bepaling van paragraaf 1.
� 4. De Koning kan de afwijking van de toepassing van de artikelen VII. 43 en VII. 44 beperken tot betaalrekeningen waarop het elektronisch geld is opgeslagen, of tot betaalinstrumenten met een bepaalde waarde.]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
Afdeling 2. - [1 Toestaan van betalingstransacties]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
Onderafdeling 1. - [1 Instemming met de uitvoering van betalingsopdrachten en bevestiging betreffende de beschikbaarheid van geldmiddelen]1
----------
(1)<W 2018-07-19/09, art. 10, 063; Inwerkingtreding : 09-08-2018>
```

### economic-law-code-2013 p-32a9b4fde55e8fc439d0ceef (context by lk-b38a34f3-7f17-4570-94f9-496490b89a75)

```text
Art. XII.23. [1 Artikel XII.22 wordt toegepast onverminderd andere wettelijke bepalingen, meer bepaald elke wettelijke bepaling tot bescherming van merken, geografische aanduidingen en benamingen van oorsprong, handelsnamen, originele werken en alle andere voorwerpen van intellectuele eigendom, namen van vennootschappen en verenigingen, geslachtsnamen, namen van geografische entiteiten, alsook elke wettelijke bepaling inzake oneerlijke mededinging, marktpraktijken en voorlichting en bescherming van de consument.
De geschillen voortvloeiend uit het recht op vrije meningsuiting vallen niet onder de toepassing van dit hoofdstuk. ]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Titel 2. - [1 Bepaalde regels in verband met het juridisch kader voor vertrouwensdiensten]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 3, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 4, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-a6bb4307c7c4ecf0a7782f2d (cited by lk-b38a34f3-7f17-4570-94f9-496490b89a75, lk-c11455a0-1a9b-483b-ac87-b9e30d4e4ebf, lk-d6208447-05da-497f-95d0-631e827147ba, lk-db6b17e0-81f9-4adc-a93c-88399df6ad37)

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

### economic-law-code-2013 p-b49010060ccb2e281a2222a5 (cited by lk-b38a34f3-7f17-4570-94f9-496490b89a75, lk-c11455a0-1a9b-483b-ac87-b9e30d4e4ebf, lk-d6208447-05da-497f-95d0-631e827147ba, lk-db6b17e0-81f9-4adc-a93c-88399df6ad37)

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

### economic-law-code-2013 p-ddd2a2974a171c7cce45c4b3 (context by lk-b7e59632-6ddd-4052-be37-10e27be73be2)

```text
Art. III.87.[1 � 1. De boeken worden per blad genummerd; ze vormen elk in hun soort een doorlopende reeks; ze dragen de vermelding van hun soort, hun plaats in de reeks en de naam, de firmanaam of de bijzondere naam van de onderneming.
� 2. De boeken worden op zodanige wijze gehouden dat de materi�le continu�teit ervan, evenals de regelmatigheid en de onveranderlijkheid van de boekingen zijn verzekerd.
De Koning stelt nadere regels voor het houden en bewaren van de boeken. Hij kan de werkwijze voorgeschreven in artikel III.84, [2 vierde en vijfde]2 lid, vervangen of toestaan dat ze, onder de voorwaarden die Hij bepaalt, wordt vervangen door een andere die de materi�le continu�teit van de boeken evenals de regelmatigheid en de onveranderlijkheid van de boekingen waarborgt.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 83, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-6a79504a037d4e8f25445f86 (cited by lk-b7e59632-6ddd-4052-be37-10e27be73be2)

```text
Art. III.88.[1 De boeken worden naar tijdsorde bijgehouden, zonder enig wit vak of enige weglating. In geval van correctie moet het oorspronkelijk geschrevene leesbaar blijven.
De [2 boekhoudplichtige ondernemingen]2 moeten hun boeken bewaren gedurende zeven jaar, te rekenen van de eerste januari van het jaar dat op de afsluiting volgt.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 84, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-8a5ddb8ad644715bc9a5b508 (context by lk-b7e59632-6ddd-4052-be37-10e27be73be2)

```text
Art. III.89.[1 � 1. Elke [2 boekhoudplichtige onderneming]2 verricht, omzichtig en te goeder trouw, ten minste eens per jaar de nodige opnemingen, verificaties, onderzoekingen en waarderingen om op een door haar gekozen datum de inventaris op te maken van al haar bezittingen, en rechten van welke aard ook, en van haar vorderingen, schulden en verplichtingen van welke aard ook, die betrekking hebben op haar bedrijf, en van de eigen middelen daaraan verstrekt. De inventarisstukken worden ingeschreven in een boek. De stukken die wegens hun omvang bezwaarlijk kunnen worden overgeschreven, worden in dat boek samengevat en erbij gevoegd.
� 2. De inventaris wordt ingericht overeenkomstig het rekeningenstelsel van de [2 boekhoudplichtige onderneming]2.
De Koning kan maatstaven voor de waardering van de inventaris bepalen.
Deze paragraaf geldt niet voor de in artikel III.85 bedoelde [2 boekhoudplichtige ondernemingen]2.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 85, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-33928fffd760cb8a5204a764 (cited by lk-bde6ae5c-0b64-4ca1-82d7-de24809e2f6f, lk-d33cef2a-fe1b-4a6d-9b5b-9c1af271b080)

```text
[2 � 3. Deze titel is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom waarvan meer dan vijfentwintig procent van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die een professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom.]2
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 14, 080; Inwerkingtreding : 01-12-2020>
(2)<W 2024-02-09/19, art. 22, 129; Inwerkingtreding : 31-03-2024>
Art. VI.91/2. [1 Indien alle of bepaalde bedingen van de overeenkomst schriftelijk zijn, moeten ze duidelijk en begrijpelijk zijn opgesteld.
Een overeenkomst kan onder meer worden ge�nterpreteerd aan de hand van de marktpraktijken die er rechtstreeks verband mee houden.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 15, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/3. [1 � 1. Voor de toepassing van deze titel is elk beding van een overeenkomst gesloten tussen ondernemingen dat, alleen of in samenhang met ��n of meer andere bedingen, een kennelijk onevenwicht schept tussen de rechten en plichten van de partijen, onrechtmatig.
� 2. Voor de beoordeling van het onrechtmatige karakter van een beding van een overeenkomst worden alle omstandigheden rond de sluiting van de overeenkomst, de algemene economie van de overeenkomst, alle geldende handelsgebruiken, alsmede alle andere bedingen van de overeenkomst of van een andere overeenkomst waarvan deze afhankelijk is, op het moment waarop de overeenkomst is gesloten in aanmerking genomen, rekening houdend met de aard van de producten waarop de overeenkomst betrekking heeft.
Voor de beoordeling van het onrechtmatige karakter wordt tevens rekening gehouden met het in artikel VI.91/2, eerste lid, bepaalde vereiste van duidelijkheid en begrijpelijkheid van het beding.
De beoordeling van het onrechtmatige karakter van bedingen heeft geen betrekking op de bepaling van het eigenlijke voorwerp van de overeenkomst, noch op de gelijkwaardigheid van enerzijds de prijs of vergoeding en anderzijds de als tegenprestatie te leveren producten, voor zover die bedingen duidelijk en begrijpelijk zijn geformuleerd.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 16, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/4. [1 Zijn onrechtmatig, de bedingen die ertoe strekken :
1� te voorzien in een onherroepelijke verbintenis van de andere partij terwijl de uitvoering van de prestaties van de onderneming onderworpen is aan een voorwaarde waarvan de verwezenlijking uitsluitend afhankelijk is van haar wil;
2� de onderneming het eenzijdige recht te geven om een of ander beding van de overeenkomst te interpreteren;
3� in geval van betwisting, de andere partij te doen afzien van elk middel van verhaal tegen de onderneming;
4� op onweerlegbare wijze de kennisname of de aanvaarding van de andere partij vast te stellen met bedingen waarvan deze niet daadwerkelijk kennis heeft kunnen nemen v��r het sluiten van de overeenkomst.]1
----------
```

### economic-law-code-2013 p-f6a9eae3ff6fcaf681a8230a (cited by lk-bde6ae5c-0b64-4ca1-82d7-de24809e2f6f)

```text
(1)<Ingevoegd bij W 2019-04-04/53, art. 17, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/5.[1 Worden behoudens bewijs van het tegendeel vermoed onrechtmatig te zijn de bedingen die ertoe strekken :
1� de onderneming het recht te verlenen om zonder geldige reden de prijs, de kenmerken of de voorwaarden van de overeenkomst eenzijdig te wijzigen;
2� een overeenkomst van bepaalde duur stilzwijgend te verlengen of te vernieuwen, zonder opgave van een redelijke opzegtermijn;
3� zonder tegenprestatie het economische risico op een partij leggen indien die normaliter op de andere onderneming of op een andere partij bij de overeenkomst rust;
4� op ongepaste wijze de wettelijke rechten van een partij uit te sluiten of te beperken in geval van volledige of gedeelde wanprestatie of gebrekkige uitvoering door de andere onderneming van een van haar contractuele verplichtingen;
5� onverminderd [2 artikelen 5.90 tot 5.96]2 van het Burgerlijk Wetboek, de partijen te verbinden zonder opgave van een redelijke opzegtermijn;
6� de onderneming te ontslaan van haar aansprakelijkheid voor haar opzet, haar zware fout of voor die van haar aangestelden of, behoudens overmacht, voor het niet-uitvoeren van de essenti�le verbintenissen die het voorwerp van de overeenkomst uitmaken;
7� de bewijsmiddelen waarop de andere partij een beroep kan doen te beperken;
8� in geval van niet-uitvoering of vertraging in de uitvoering van de verbintenissen van de andere partij, schadevergoedingsbedragen vast te stellen die kennelijk niet evenredig zijn aan het nadeel dat door de onderneming kan worden geleden.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 18, 080; Inwerkingtreding : 01-12-2020>
(2)<W 2022-04-28/25, art. 17, 118; Inwerkingtreding : 01-01-2023>
Art. VI.91/6. [1 Elk onrechtmatig beding is verboden en nietig. De overeenkomst blijft bindend voor de partijen indien ze zonder de onrechtmatige bedingen kan blijven voortbestaan.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 19, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/7. [1 Teneinde het evenwicht van de rechten en de plichten tussen partijen te verzekeren bij de verkoop van producten of teneinde de eerlijkheid bij transacties tussen ondernemingen te verzekeren, kan de Koning, bij een besluit vastgesteld na overleg in de Ministerraad en op de gemeenschappelijke voordracht van de ministers bevoegd voor Economie en Middenstand, voor de sectoren van de professionele activiteit of voor de categorie�n van producten die hij aanwijst, de artikelen VI.91/4 en VI.91/5 aanvullen.
Alvorens een besluit ter uitvoering van het eerste lid voor te stellen, raadplegen de ministers de Hoge Raad voor de Zelfstandigen en de K.M.O. en de bijzondere raadgevende commissie "Onrechtmatige bedingen", bedoeld in artikel VI.86, en bepalen de redelijke termijn waarbinnen het advies moet worden gegeven. Eenmaal deze termijn is verstreken, is het advies niet meer vereist.
De Ministers die Economie en Middenstand tot hun bevoegdheid hebben stellen om de vier jaar een verslag over de toepassing van het eerste lid voor aan de Kamer van volksvertegenwoordigers.]1
----------
```

### economic-law-code-2013 p-681bf3454a2014e4680937cc (context by lk-bde6ae5c-0b64-4ca1-82d7-de24809e2f6f)

```text
(1)<Ingevoegd bij W 2019-04-04/53, art. 20, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/8.[1 � 1. In voorkomend geval kan op de bijzondere raadgevende commissie "Onrechtmatige bedingen" een beroep worden gedaan door de minister of de minister bevoegd voor Middenstand, wanneer deze het bestaan van een onevenwicht tussen de rechten en plichten van de partijen in de contractvoorwaarden van sommige beroepsactiviteitsectoren vaststellen.
De interprofessionele en bedrijfsgroeperingen kunnen de bijzondere raadgevende commissie "Onrechtmatige bedingen" om advies verzoeken over modelovereenkomsten gesloten in hun beroepsactiviteitsectoren.
In de gevallen bedoeld in de vorige leden, zal de bijzondere raadgevende commissie "Onrechtmatige bedingen" kennis nemen van de bedingen en voorwaarden die gebruikt worden in modelovereenkomsten van bepaalde beroepsactiviteitsectoren.
[2 � 1/1. De bijzondere raadgevende commissie Onrechtmatige bedingen kan de ondernemingen die actief zijn in een sector die het voorwerp uitmaakt van een vraag om advies, eisen dat zij haar, binnen de termijn die zij vaststelt, hun bedingen en contractvoorwaarden overmaken.
De betrokken ondernemingen kunnen zich bij dit verzoek niet beroepen op het bedrijfsgeheim, noch op een geheimhoudingsclausule.
De leden van de bijzondere raadgevende commissie Onrechtmatige bedingen en al diegenen die aan haar werkzaamheden deelnemen, zijn gehouden tot geheimhouding voor de feiten, daden en inlichtingen waarvan zij uit hoofde van hun ambt kennis hebben.]2
� 2. De bijzondere raadgevende commissie "Onrechtmatige bedingen" maakt geen vertrouwelijke of bedrijfsgevoelige bedingen of voorwaarden bekend in hun beroepsactiviteitsectoren.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 21, 080; Inwerkingtreding : 01-12-2020>
(2)<W 2024-02-09/19, art. 23, 129; Inwerkingtreding : 31-03-2024>
Art. VI.91/9. [1 � 1. De bijzondere raadgevende commissie Onrechtmatige bedingen doet de volgende aanbevelingen :
1� de wijziging van de artikelen VI.91/4 en VI.91/5;
2� de formulering of interpretatie van bedingen of voorwaarden die gebruikt worden in modelovereenkomsten van bepaalde beroepsactiviteitsectoren.
� 2. In het raam van haar bevoegdheden kan de bijzondere raadgevende commissie Onrechtmatige bedingen aan de ministers wijzigingen in de reglementaire besluiten voorstellen die haar wenselijk lijken.
� 3. De bijzondere raadgevende commissie Onrechtmatige bedingen stelt jaarlijks een verslag op over haar werkzaamheden en maakt dit verslag bekend. Dat verslag omvat onder meer de volledige tekst van de aanbevelingen en voorstellen die zij in de loop van het jaar gedaan heeft.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 22, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/10. [1 Om de vier jaar vanaf de datum van inwerkingtreding van de betrokken bepalingen evalueert de FOD Economie de toepassing van de bepalingen van artikelen VI.91/2 tot VI.91/6, en in voorkomend geval de besluiten genomen in uitvoering van de artikelen VI.91/1 en VI.91/7.]1
----------
```

### economic-law-code-2013 p-1e56f34efb6f6a7d0712dd74 (context by lk-bde6ae5c-0b64-4ca1-82d7-de24809e2f6f)

```text
Art. XV.83.[1 Met een sanctie van niveau 2 worden gestraft, zij die de bepalingen overtreden :
1� van de artikelen VI. 3 tot VI. 6 betreffende de prijsaanduiding en van de besluiten ter uitvoering van artikel VI. 7;
[2 1�/1. van de artikelen VI. 7/1 en VI. 7/2 en [10 van de besluiten tot uitvoering van artikel VI.7/1]10;]2
[8 1� /2. van artikel VI.7/4 betreffende de verplichting tot beschikbaarstelling van een elektronisch betaalmiddel;]8
[7 1� /3 van de artikelen VI.2 en VI.2/1 betreffende de algemene verplichting tot informatie van de consument [9 en van de besluiten tot uitvoering van artikel VI.2]9;]7
2� van artikel VI. 8 betreffende de benaming, de samenstelling en de etikettering van producten en [10 ...]10 van de besluiten ter uitvoering van de artikelen VI. 9 en VI. 10;
3� van de artikelen VI. 11 tot VI. 15 betreffende de aanduiding van de hoeveelheid en van de besluiten ter uitvoering van artikel VI. 16;
4� [7 van de artikelen VI.18 en VI.19 betreffende de verwijzing naar de vorige prijs;]7
5� van de artikelen VI. 22 en VI. 23 betreffende de uitverkopen;
6� [van de artikelen VI. 25 tot VI. 29] betreffende de opruimingen of solden en de sperperiode [10 en van de besluiten ter uitvoering van artikel VI.29]10; <Erratum, B.St. 18-03-2014,p. 22132>
[10 6� /1 van artikel VI.34 en van de besluiten ter uitvoering van artikel VI.35;]10
7� van artikel VI. 39 betreffende het aan een consument ter ondertekening voorleggen van een wisselbrief;
[7 7� /1 van artikel VI.40 betreffende de communicatie per telefoon;]7
[7 7� /2 van artikel VI.41 betreffende extra betalingen;]7
[7 7� /3 van artikel VI.42 betreffende vergoedingen voor het gebruik van betaalmiddelen;]7
[7 7� /4 van artikel VI.43 betreffende de levering;]7
[7 7� /5 van artikel VI.44 betreffende de risico-overgang;]7
[7 7� /6 van artikel VI.44/1 betreffende de toepassing van de artikelen VI.40 tot VI.44 in geval van levering van digitale inhoud op een niet-materi�le drager of een digitale dienst waarvoor de consument persoonsgegevens verstrekt of zich ertoe verbindt deze te verstrekken aan de onderneming;]7
8� van de [13 artikelen VI.44/2 tot VI.63 betreffende overeenkomsten op afstand]13 [10 [13 en van de besluiten ter uitvoering ervan]13]10;
9� van de artikelen VI. 64 tot VI. 74 betreffende buiten verkoopruimten gesloten overeenkomsten [10 en van de besluiten ter uitvoering van artikel VI.66]10;
```

### economic-law-code-2013 p-bc1ca7e20f616f0e229e9bbb (cited by lk-bde6ae5c-0b64-4ca1-82d7-de24809e2f6f)

```text
10� van artikel VI. 79 dat aan de ministeri�le ambtenaren, belast met de openbare verkopingen, de verplichting oplegt in bepaalde omstandigheden hun medewerking te weigeren [10 en van de besluiten ter uitvoering van de artikelen VI.75 en VI.77]10;
[7 10� /1 [10 van de besluiten ter uitvoering van artikel VI.81]10;]7
[10 10� /2 van artikel VI.83 betreffende de in elk geval onrechtmatige bedingen in overeenkomsten met consumenten, en van de besluiten ter uitvoering van artikel VI.85;]10
[12 10� /2 van artikel VI.86, � 4, betreffende het overmaken van bedingen en voorwaarden die in tekoopaanbiedingen en in verkopen van producten voorkomen, aan de bijzondere raadgevende commissie Onrechtmatige bedingen;]12
11� van de artikelen VI. 88 en VI. 89 betreffende de bestelbon en de bewijsstukken en van de besluiten ter uitvoering van de artikelen VI. 88 en VI. 89;
[12 11� /1 van artikel VI.91/8, � 1/1, betreffende het overmaken van bedingen en contractvoorwaarden aan de bijzondere raadgevende commissie Onrechtmatige bedingen;]12
12� van de besluiten genomen in uitvoering van artikel VI. 118 betreffende de collectieve consumentenovereenkomsten;
[10 12� /1 van artikel VI.91/4 betreffende de in elk geval onrechtmatige bedingen in overeenkomsten gesloten tussen ondernemingen, en van de besluiten ter aanvulling van dat artikel, overeenkomstig artikel VI.91/7;]10
13� van de artikelen [7 VI.93 tot VI.103]7 betreffende de oneerlijke handelspraktijken jegens de consumenten met uitzondering van de artikelen [4 VI.97, 4�,]4 VI. 100, 12�, 14�, 16� en 17�, en VI. 103, 1�, 2� en 8� ;
[5 13� /1 van artikel VI.104/1, 1� en 2�, betreffende oneerlijke marktpraktijken tussen ondernemingen;]5
14� van artikel VI. 107 betreffende het verbod van oneerlijke marktpraktijken om adverteerders te werven;
15� [5 van artikel VI.109/3 betreffende afgedwongen aankopen;]5
[6 15� /1 van de artikelen VI.109/5 en VI.109/6 betreffende oneerlijke marktpraktijken tussen ondernemingen in de landbouw- en voedselvoorzieningsketen [10 en van de besluiten ter uitvoering van de artikelen VI.109/5 en VI.109/7]10;]6
16� van artikelen VI. 110 tot VI. 115 betreffende de ongewenste communicaties [11 en van de besluiten ter uitvoering van artikel VI.114]11;
17� van de besluiten ter uitvoering van artikel VI. 1, � 2;
18� van de verordeningen van de Europese Unie die bepalingen van boek VI of van zijn uitvoeringsbesluiten vervangen.
Indien [10 ...]10 een inbreuk op de besluiten genomen in uitvoering van artikel VI. 9 eveneens een inbreuk inhoudt op de wet van 24 januari 1977 betreffende de bescherming van de gezondheid van de verbruikers op het stuk van de voedingsmiddelen en andere producten, zijn alleen [10 de straffen bepaald in dit Wetboek]10 van toepassing.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 5, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-05-15/02, art. 51, 025; Inwerkingtreding : 01-10-2014; zie KB 2014-09-22/01, art. 1>
```

### economic-law-code-2013 p-da731f6f2779a552d2467c27 (context by lk-bde6ae5c-0b64-4ca1-82d7-de24809e2f6f)

```text
(3)<W 2015-10-26/06, art. 61, 028; Inwerkingtreding : 09-11-2015>
(4)<W 2018-07-30/47, art. 39, 065; Inwerkingtreding : 15-09-2018>
(5)<W 2019-04-04/53, art. 35, 080; Inwerkingtreding : 01-09-2019>
(6)<W 2021-11-28/08, art. 16, 102; Inwerkingtreding : 25-12-2021>
(7)<W 2022-05-08/01, art. 37, 107; Inwerkingtreding : 28-05-2022>
(8)<W 2022-03-17/07, art. 19, 111; Inwerkingtreding : 01-07-2022>
(9)<W 2022-09-25/14, art. 33, 120; Inwerkingtreding : 26-01-2023>
(10)<W 2023-11-05/07, art. 58, 123; Inwerkingtreding : 21-12-2023>
(11)<W 2024-02-08/05, art. 8, 128; Inwerkingtreding : 29-02-2024>
(12)<W 2024-02-09/19, art. 53, 129; Inwerkingtreding : 31-03-2024>
(13)<W 2026-07-19/05, art. 28, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-de7349e7f22560d539a160b3 (context by lk-c11455a0-1a9b-483b-ac87-b9e30d4e4ebf, lk-d6208447-05da-497f-95d0-631e827147ba, lk-db6b17e0-81f9-4adc-a93c-88399df6ad37)

```text
Art. XII.26. [1 Onverminderd andere wettelijke of reglementaire bepalingen is de vertrouwensdienstverlener die het certificaat van elektronische handtekening heeft afgegeven ertoe gehouden, wanneer de houder van het certificaat een pseudoniem gebruikt, de gegevens betreffende de identiteit van de titularis waarover hij beschikt en die nodig zijn voor het opsporen en vaststellen van inbreuken, mee te delen aan de bevoegde administratieve of gerechtelijke overheden, wanneer zij daarom verzoeken.
Een in Belgi� gevestigde houder van het gekwalificeerde certificaat voor elektronisch zegel stelt de noodzakelijke maatregelen in werking om de naam, de hoedanigheid en de volmachten van de natuurlijke persoon die de rechtspersoon vertegenwoordigt en die praktisch gebruik maakt van het gekwalificeerde elektronische zegel, te kunnen weergeven zodanig dat telkens dat zegel gebruikt wordt, de titularis en, desgevallend, de bevoegde administratieve of gerechtelijke overheden die in het kader van het opsporen en vaststellen van inbreuken optreden, de identiteit en de vertegenwoordigingsvolmachten van de natuurlijke persoon kunnen vaststellen.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 8, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
Hoofdstuk 3. - [1 Eisen voor elektronische archiveringsdiensten]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 9, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-1573eae39ef6933e42bf803b (cited by lk-c2bbe524-2668-4e03-b520-33d2b4285f01, lk-c5b64db3-ec87-43cd-b5d3-df08ca162007)

```text
[3 20� indien van toepassing, dat de prijs is gepersonaliseerd op basis van geautomatiseerde besluitvorming;]3
[4 21� indien de producent een commerci�le levensduurgarantie van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt, de duur daarvan en een herinnering aan het bestaan van de wettelijke conformiteitsgarantie, die op een in het oog springende manier worden verstrekt met behulp van het in paragraaf 1/1 bedoelde geharmoniseerde etiket;
22� voor goederen met digitale elementen, voor digitale inhoud en voor digitale diensten, wanneer de informatie door de producent of de aanbieder ter beschikking is gesteld van de onderneming, de minimumperiode, uitgedrukt als een tijdsduur of onder verwijzing naar een datum, waarin de producent of de aanbieder software-updates ter beschikking stelt;
23� desgevallend, de repareerbaarheidsscore voor de goederen;
24� indien de bepaling onder 23� niet van toepassing is en mits de producent de informatie ter beschikking stelt van de onderneming, informatie over de beschikbaarheid en de geraamde kostprijs van en de procedure voor het bestellen van reserveonderdelen die noodzakelijk zijn om de goederen conform te houden, over de beschikbaarheid van reparatie- en onderhoudsinstructies en over reparatiebeperkingen.]4
[4 � 1/1. De vorm en de inhoud van de in paragraaf 1, 11�, bedoelde geharmoniseerde kennisgeving en van het in paragraaf 1, 21�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]4
� 2. Bij een openbare veiling, kan de in paragraaf 1, onder 2�, 3� en 4�, bedoelde informatie vervangen worden door de overeenkomstige gegevens van de ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen.
� 3. De in paragraaf 1, onder 7�, 8� en 9�, bedoelde informatie kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in het model opgenomen als bijlage 1 bij dit boek. De onderneming die deze instructies correct ingevuld aan de consument heeft verstrekt, heeft voldaan aan de informatievoorschriften vastgelegd in paragraaf 1, onder 7�, 8� en 9�.
� 4. De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de buiten verkoopruimten gesloten overeenkomst en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen.
� 5. Indien de onderneming niet voldaan heeft aan de informatievoorschriften betreffende extra lasten en andere kosten zoals bedoeld in paragraaf 1, 5�, of betreffende de kosten van het terugzenden van de goederen zoals bedoeld in paragraaf 1, 8�, draagt de consument deze lasten of kosten niet.
� 6. De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming.
� 7. De Koning kan, wat de overeenkomsten betreft waarbij de consument uitdrukkelijk om de diensten bij de onderneming heeft verzocht met het oog op het verrichten van herstellings- of onderhoudswerken, waarvoor de onderneming en de consument hun contractuele verplichtingen onmiddellijk nakomen en het door de consument te betalen bedrag niet meer dan 200 euro bedraagt, vrijstellingen vaststellen op de in paragraaf 1 bedoelde informatieverplichting.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(3)<W 2022-05-08/01, art. 23, 107; Inwerkingtreding : 28-05-2022>
(4)<W 2026-07-22/06, art. 10, 148; Inwerkingtreding : 27-09-2026>
```

### economic-law-code-2013 p-8a6dc9d49d3bff09a1971de9 (context by lk-c2bbe524-2668-4e03-b520-33d2b4285f01)

```text
12� nominale hoeveelheid: het op een voorverpakking aangegeven gewicht of volume dat overeenstemt met de nettohoeveelheid die deze voorverpakking wordt geacht te bevatten;
13� reclame: iedere mededeling die rechtstreeks of onrechtstreeks ten doel heeft de verkoop van producten te bevorderen, ongeacht de plaats of de aangewende communicatiemiddelen;
14� vergelijkende reclame: elke vorm van reclame waarbij een concurrent dan wel door een concurrent aangeboden goederen of diensten uitdrukkelijk of impliciet worden genoemd.
15� overeenkomst op afstand: iedere overeenkomst die tussen de onderneming en de consument wordt gesloten in het kader van een georganiseerd systeem voor verkoop of dienstverlening op afstand zonder gelijktijdige fysieke aanwezigheid van de onderneming en de consument en waarbij, tot op en met inbegrip van het moment waarop de overeenkomst wordt gesloten, uitsluitend gebruik wordt gemaakt van een of meer technieken voor communicatie op afstand;
16� techniek voor communicatie op afstand: ieder middel dat, zonder gelijktijdige fysieke aanwezigheid van onderneming en consument, kan worden gebruikt voor de sluiting van de overeenkomst tussen deze partijen;
17� communicatietechniek-exploitant: iedere natuurlijke persoon of rechtspersoon, publiekrechtelijk of privaatrechtelijk, wiens beroepsactiviteit erin bestaat ��n of meer technieken voor communicatie op afstand aan de ondernemingen ter beschikking te stellen;
18� financi�le dienst: iedere dienst van bancaire aard of op het gebied van kredietverstrekking, verzekering, individuele pensioenen, beleggingen en betalingen;
19� [4 ...]4
20� aanbieder: iedere onderneming die optreedt als de contractuele verrichter van diensten op grond van overeenkomsten op afstand;
21� gezamenlijk aanbod: het aanbod waarbij de al dan niet kosteloze verkrijging van goederen of diensten gebonden is aan de verkrijging van andere goederen of diensten;
22� onrechtmatig beding: elk beding of elke voorwaarde in een overeenkomst tussen een onderneming en een consument die, alleen of in samenhang met een of meer andere bedingen of voorwaarden, een kennelijk onevenwicht schept tussen de rechten en plichten van de partijen ten nadele van de consument;
23� handelspraktijk: iedere handeling, omissie, gedraging, voorstelling van zaken of commerci�le communicatie, met inbegrip van reclame en marketing, van een onderneming, die rechtstreeks verband houdt met de verkoopbevordering, verkoop of levering van een product;
24� het economische gedrag van consumenten wezenlijk verstoren: een handelspraktijk gebruiken om het vermogen van de consument om een ge�nformeerd besluit te nemen merkbaar te beperken, waardoor de consument tot een transactie besluit waartoe hij anders niet had besloten;
25� professionele toewijding: het normale niveau van bijzondere vakkundigheid en zorgvuldigheid dat redelijkerwijs van een onderneming in haar activiteitsdomein ten aanzien van de consument mag worden verwacht, overeenkomstig de eerlijke handelsgebruiken;
26� uitnodiging tot aankoop: een commerci�le boodschap die de kenmerken en de prijs van het product op een aan het gebruikte medium aangepaste wijze vermeldt en de consument aldus in staat stelt een aankoop te doen;
27� ongepaste be�nvloeding: het uitbuiten van een machtspositie ten aanzien van de consument om, zelfs zonder gebruik van of dreiging met fysiek geweld, druk uit te oefenen op een wijze die het vermogen van de consument om een ge�nformeerd besluit te nemen, aanzienlijk beperkt;
28� besluit over een transactie: elk door een consument genomen besluit over de vraag of, en, zo ja, hoe en op welke voorwaarden hij een product koopt, geheel of gedeeltelijk betaalt, behoudt of van de hand doet, of een contractueel recht uitoefent in verband met het product, ongeacht of de consument wel of niet tot handelen overgaat;
29� collectieve consumentenovereenkomst: een akkoord dat afgesloten wordt binnen de [2 bijzondere raadgevende commissie Verbruik]2 tussen de consumentenorganisaties en de beroepsorganisaties, en die de relaties regelt tussen ondernemingen en consumenten wat betreft goederen of diensten of categorie�n van goederen of diensten;
30� volgens specificaties van de consument vervaardigde goederen: goederen die niet geprefabriceerd zijn en die worden vervaardigd op basis van een individuele keuze of beslissing van de consument;
31� buiten verkoopruimten gesloten overeenkomst: iedere overeenkomst tussen de onderneming en de consument:
```

### economic-law-code-2013 p-225c6129bd1ec0e7c707cc0c (cited by lk-c2bbe524-2668-4e03-b520-33d2b4285f01)

```text
a) die wordt gesloten in gelijktijdige fysieke aanwezigheid van de onderneming en de consument op een andere plaats dan de verkoopruimten van de onderneming; of
b) waarvoor een aanbod werd gedaan door de consument onder dezelfde omstandigheden als bedoeld onder a); of
c) die gesloten wordt in de verkoopruimten van de onderneming of met behulp van een techniek voor communicatie op afstand, onmiddellijk nadat de consument persoonlijk en individueel is aangesproken op een plaats die niet de verkoopruimte van de onderneming is, in gelijktijdige fysieke aanwezigheid van de onderneming en de consument; of
d) die gesloten wordt tijdens een excursie die door de onderneming is georganiseerd met als doel of effect de promotie en de verkoop van goederen of diensten aan de consument.
32� verkoopruimten:
a) iedere onverplaatsbare ruimte voor detailhandel waar de onderneming op permanente basis zijn activiteiten uitvoert; of
b) iedere verplaatsbare ruimte voor detailhandel waar de onderneming gewoonlijk zijn activiteiten uitvoert;
33� verkoopsovereenkomst: iedere overeenkomst waarbij de onderneming de eigendom van goederen aan de consument overdraagt of zich ertoe verbindt deze over te dragen en de consument de prijs daarvan betaalt of zich ertoe verbindt de prijs daarvan te betalen, met inbegrip van elke overeenkomst die zowel goederen als diensten betreft;
34� [6 dienstenovereenkomst: iedere andere overeenkomst dan een verkoopovereenkomst, waarbij de onderneming de consument een dienst, met inbegrip van een digitale dienst, levert of zich ertoe verbindt deze te leveren en de consument de prijs daarvan betaalt of zich ertoe verbindt de prijs te betalen;]6
35� [6 digitale inhoud: gegevens die in digitale vorm worden geproduceerd en geleverd;]6
36� openbare veiling: een verkoopmethode waarbij goederen of diensten door de onderneming worden aangeboden aan consumenten die persoonlijk aanwezig zijn of de mogelijkheid krijgen om persoonlijk aanwezig te zijn op de veiling, door middel van een transparante competitieve biedprocedure, onder leiding van een ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen, en waarbij de winnende bieder verplicht is de goederen of diensten af te nemen;
37� commerci�le garantie: iedere verbintenis van de onderneming of een producent om boven hetgeen hij wettelijk verplicht is uit hoofde van het recht op conformiteit, aan de consument de betaalde prijs terug te betalen of de goederen op enigerlei wijze te vervangen, herstellen of onderhouden, wanneer die niet voldoen aan de specificaties of aan enige andere vereisten die geen verband houden met de conformiteit, die vermeld zijn in de garantieverklaring of in de desbetreffende reclameboodschappen ten tijde van of v��r de sluiting van de overeenkomst;
38� aanvullende overeenkomst: een overeenkomst waarbij een consument goederen of diensten verwerft in verband met een overeenkomst, en deze goederen of diensten door de onderneming worden geleverd of door een derde partij op basis van een afspraak tussen die derde partij en de onderneming;]1
[5 39� onderneming : iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen;]5
[6 40� digitale dienst:
a) een dienst die de consument in staat stelt gegevens in digitale vorm te cre�ren, te verwerken of op te slaan, of toegang tot die gegevens te krijgen; of
b) een dienst die voorziet in de mogelijkheid van het delen van gegevens of andere interactie met gegevens in digitale vorm die door de consument of door andere gebruikers van die dienst worden ge�pload of gecre�erd;
41� onlinemarktplaats: een dienst die gebruiktmaakt van software, waaronder een website, een deel van een website, of een applicatie, beheerd door of namens de onderneming, die consumenten in staat stelt op afstand overeenkomsten te sluiten met andere ondernemingen of consumenten;
42� aanbieder van een onlinemarktplaats: iedere onderneming die consumenten een onlinemarktplaats aanbiedt;
43� compatibiliteit: het vermogen van de digitale inhoud of digitale dienst om te functioneren met hardware of software waarmee digitale inhoud of digitale diensten van hetzelfde type gewoonlijk worden gebruikt, zonder de noodzaak om de digitale inhoud of digitale dienst te converteren;
```

### economic-law-code-2013 p-4da9f3fe8c3d51afedf4682c (context by lk-c2bbe524-2668-4e03-b520-33d2b4285f01)

```text
44� functionaliteit: het vermogen van [9 de goederen,]9 de digitale inhoud of digitale dienst om zijn functies te vervullen met betrekking tot het doel ervan;
45� interoperabiliteit: het vermogen van de digitale inhoud of digitale dienst om te functioneren met hardware of software die verschilt van die waarmee digitale inhoud of digitale diensten van hetzelfde type gewoonlijk worden gebruikt;
46� rangschikking: het relatieve belang dat wordt gegeven aan producten zoals gepresenteerd, georganiseerd of meegedeeld door de onderneming, ongeacht de voor die presentatie, organisatie of mededeling gebruikte technologische middelen;
47� product: goederen, diensten, onroerende goederen, digitale diensten, digitale inhoud, rechten en verplichtingen;]6
[7 48� "Bel me niet meer!"-lijst: de lijst waarin de nummers zijn opgenomen waarvoor de abonnees en de gebruikers hun recht op verzet, overeenkomstig VI.110, � 2, hebben uitgeoefend]7;
[8 49� online interface: alle software, waaronder een website, een deel van een website of een applicatie, die door of namens een onderneming wordt beheerd en als middel dient om consumenten toegang te geven tot de goederen of diensten van die onderneming;]8
[9 50� milieuclaim: een boodschap of voorstelling die niet verplicht is uit hoofde van het Europese Unie- of het nationale recht, in welke vorm ook, met inbegrip van tekst, beeldende, grafische of symbolische voorstellingen, zoals labels, merknamen, bedrijfsnamen of productnamen, in de context van een commerci�le communicatie, waarin wordt gesteld of ge�mpliceerd dat een product, productcategorie, merk of onderneming een positief effect of geen effect op het milieu heeft, dan wel minder schadelijk voor het milieu is dan andere producten, productcategorie�n, merken of ondernemingen, of dit effect in de loop der tijd is verbeterd;
51� generieke milieuclaim: een schriftelijk of mondeling, waaronder via audiovisuele media, gedane milieuclaim die niet in een duurzaamheidskeurmerk is opgenomen, en waarbij de specificatie van de claim niet in duidelijke en in het oog springende bewoordingen op hetzelfde medium is aangeboden;
52� duurzaamheidskeurmerk: een vrijwillig betrouwbaarheidskeurmerk, kwaliteitskeurmerk of gelijkwaardig keurmerk, publiek of privaat, dat tot doel heeft een product, een proces of een bedrijfsactiviteit te onderscheiden en te promoten door verwijzing naar de milieu- of sociale kenmerken ervan of beide, met uitsluiting van verplichte keurmerken die Europese Unie- of nationaalrechtelijk vereist zijn;
53� certificeringsregeling: een verificatieregeling van een derde waarmee wordt gecertificeerd dat een product, proces of bedrijfsactiviteit aan bepaalde vereisten voldoet, op grond waarvan een overeenkomstig duurzaamheidskeurmerk mag worden gebruikt, en waarvan de voorwaarden, met inbegrip van de vereisten van de regeling, openbaar beschikbaar zijn en aan de volgende criteria voldoen:
a) de regeling staat op grond van transparante, eerlijke en niet-discriminerende voorwaarden open voor alle ondernemingen die bereid en in staat zijn om aan de vereisten van de regeling te voldoen;
b) de vereisten van de regeling worden in overleg met deskundigen en belanghebbenden ter zake uitgewerkt door de eigenaar van de regeling;
c) de regeling omvat procedures voor het aanpakken van niet-naleving van de vereisten van de regeling en voorziet in de intrekking of schorsing van het gebruik door de onderneming van het duurzaamheidskeurmerk in geval van niet-naleving van de vereisten van de regeling; en
d) het toezicht op de naleving van de vereisten van de regeling door de onderneming is onderworpen aan een objectieve procedure door een derde wiens bekwaamheid en onafhankelijkheid van zowel de eigenaar van de regeling als de onderneming berusten op internationale, Europese Unie- of nationale normen en procedures;
54� erkende voortreffelijke milieuprestaties: milieuprestaties die in overeenstemming zijn met Verordening (EG) nr. 66/2010 van het Europees Parlement en de Raad van 25 november 2009 betreffende de EU-milieukeur of met nationale of regionale EN ISO 14024 type I-milieukeurregelingen die officieel erkend zijn in de lidstaten, of de hoogste milieuprestaties in overeenstemming met ander toepasselijk Europees Unierecht;
55� duurzaamheid: duurzaamheid in de zin van artikel 1649bis, 12�, van het oud Burgerlijk Wetboek;
56� software-update: een gratis update, met inbegrip van een beveiligingsupdate, die noodzakelijk is om de conformiteit van de goederen met digitale elementen, digitale inhoud en digitale diensten te behouden overeenkomstig de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek;
57� verbruiksgoed: een component van een goed dat herhaaldelijk wordt verbruikt en dat moet worden vervangen of aangevuld om het goed naar behoren te laten functioneren;
58� commerci�le levensduurgarantie: een commerci�le levensduurgarantie van de producent bedoeld in artikel 1649septies van het oud Burgerlijk Wetboek, op grond waarvan de producent gedurende de volledige looptijd van de commerci�le levensduurgarantie rechtstreeks jegens de consument aansprakelijk is voor reparatie of vervanging van de goederen overeenkomstig de in artikel 1649quinquies, � 3, van het oud Burgerlijk Wetboek uiteengezette voorwaarden, indien de goederen hun duurzaamheid niet behouden;
59� producent: producent in de zin van artikel 1649bis, 3�, van het oud Burgerlijk Wetboek;
```

### economic-law-code-2013 p-e35ad3d33ff697a9944c7565 (context by lk-c3301086-5185-43af-b64d-f4f8ec1b7d4a, lk-c8dd987b-551c-4930-bcc2-3ea594dae6a9)

```text
Art. XI.166. [1 � 1. Na het overlijden van de auteur blijft het auteursrecht gedurende zeventig jaar bestaan ten voordele van de persoon die hij daartoe heeft aangewezen of, indien dat niet is gebeurd, ten voordele van zijn erfgenamen, overeenkomstig artikel XI.171.
� 2. Onverminderd het tweede en het derde lid van deze paragraaf, wanneer een werk door twee of meer personen samen is gemaakt, genieten al hun rechtverkrijgenden het auteursrecht tot zeventig jaar na de dood van de langstlevende der auteurs.
De beschermingstermijn van een audiovisueel werk verstrijkt zeventig jaar na de dood van de langstlevende van de volgende personen : de hoofdregisseur, de scenarioschrijver, de tekstschrijver en de auteur van muziekwerken met of zonder woorden die speciaal voor het werk zijn gemaakt.
De beschermingstermijn van een muziekwerk met tekst bedraagt zeventig jaar na de dood van de langstlevende van de volgende personen, ongeacht of zij al dan niet als coauteur zijn aangewezen : de tekstschrijver en de componist van het muziekwerk, mits hun beider bijdragen specifiek zijn gecre�erd voor het respectieve muziekwerk met tekst.
� 3. Voor anonieme of pseudonieme werken bedraagt de duur van de rechten van de auteur zeventig jaar vanaf het tijdstip waarop het werk op geoorloofde wijze voor het publiek toegankelijk is gemaakt.
Indien evenwel het door de auteur aangenomen pseudoniem geen enkele twijfel over zijn identiteit laat of de auteur zijn identiteit tijdens de in het eerste lid vermelde termijn kenbaar maakt, geldt de in paragraaf 1 vastgestelde beschermingstermijn.
Voor anonieme of pseudonieme werken die niet binnen zeventig jaar na hun totstandkoming op geoorloofde wijze voor het publiek toegankelijk zijn gemaakt, vervalt de bescherming bij de uitputting van die termijn.
� 4. Voor werken die in verschillende banden, delen, nummers of afleveringen gepubliceerd zijn en waarvan de termijn van zeventig jaar ingaat op het tijdstip waarop het werk voor het publiek toegankelijk is gemaakt, loopt de beschermingstermijn voor elk onderdeel afzonderlijk.
� 5. De beschermingstermijn van foto's die oorspronkelijk zijn, in de zin dat zij een eigen intellectuele schepping van de auteur zijn, wordt vastgesteld overeenkomstig de voorgaande paragrafen.
� 6. Een ieder die na het verstrijken van de auteursrechtelijke bescherming een niet eerder gepubliceerd werk voor het eerst op geoorloofde wijze publiceert of op geoorloofde wijze aan het publiek meedeelt, geniet een bescherming die gelijkwaardig is met die van de vermogensrechten van de auteur. De beschermingstermijn van deze rechten bedraagt vijfentwintig jaar vanaf het tijdstip waarop het werk voor het eerst op geoorloofde wijze gepubliceerd of op geoorloofde wijze aan het publiek meegedeeld is.
� 7. De in dit artikel gestelde termijnen worden berekend vanaf 1 januari van het jaar dat volgt op het feit dat de rechten doet ontstaan.]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
```

### economic-law-code-2013 p-553d4ab3628f061ff4b3e3c3 (cited by lk-c3301086-5185-43af-b64d-f4f8ec1b7d4a, lk-c8dd987b-551c-4930-bcc2-3ea594dae6a9)

```text
Art. XI.167.[1 � 1. De vermogensrechten zijn roerende rechten die overgaan bij erfopvolging en vatbaar zijn voor gehele of gedeeltelijke overdracht, volgens de bepalingen van het Burgerlijk Wetboek. Zij kunnen onder meer worden [2 overgedragen]2 of in een gewone of exclusieve licentie worden ondergebracht.
Ten aanzien van de auteur worden alle contracten schriftelijk bewezen.
De contractuele bedingen met betrekking tot het auteursrecht en de exploitatiewijzen ervan moeten restrictief worden ge�nterpreteerd. De overdracht van het voorwerp dat een werk omvat, leidt niet tot het recht om het werk te exploiteren; met het oog op de uitoefening van zijn vermogensrechten moet de auteur op een redelijke manier toegang tot zijn werk behouden.
Voor elke exploitatiewijze moeten de vergoeding voor de auteur, de reikwijdte en de duur van de overdracht [2 of de licentie]2 uitdrukkelijk worden bepaald.
[2 De persoon aan wie de rechten werden overgedragen of de licentienemer]2 moet het werk overeenkomstig de eerlijke beroepsgebruiken exploiteren.
[2 De overdracht van de rechten of de verlening van een licentie betreffende nog onbekende exploitatievormen is nietig, niettegenstaande enige daarmee strijdige bepaling.]2
� 2. [2 De overdracht of de licentie van de vermogensrechten betreffende toekomstige werken geldt slechts voor een beperkte tijd en voor zover het genre van de werken waarop de overdracht of de licentie betrekking heeft, bepaald is.]2
� 3. [2 Wanneer een auteur werken tot stand brengt ter uitvoering van een arbeidsovereenkomst of een statuut, kunnen de vermogensrechten worden overgedragen of in licentie gegeven aan de werkgever voor zover uitdrukkelijk in die overdracht of licentieverlening van rechten is voorzien en voor zover de creatie van het werk binnen het toepassingsgebied van de overeenkomst of het statuut valt.
Wanneer een auteur werken tot stand brengt ter uitvoering van een bestelling, kunnen de vermogensrechten worden overgedragen of in licentie gegeven aan degene die de bestelling heeft geplaatst voor zover deze laatste een activiteit uitoefent in de niet-culturele sector of in de reclamewereld, voor zover het werk bestemd is voor die activiteit en uitdrukkelijk in die overdracht of licentieverlening van rechten is voorzien.
In die gevallen zijn paragraaf 1, vierde tot zesde lid, en paragraaf 2 niet van toepassing.]2]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
(2)<W 2022-06-19/03, art. 4, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/1. [1 Wanneer een auteur zijn exclusieve rechten voor de exploitatie van zijn werken heeft overgedragen of in licentie heeft gegeven in het kader van een exploitatieovereenkomst, behoudt hij het recht om een passende en evenredige vergoeding te ontvangen.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 5, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/2. [1 Wanneer een auteur zijn exclusieve rechten voor de exploitatie van zijn werken overdraagt of in licentie geeft in het kader van een exploitatieovereenkomst, bezorgt de persoon aan wie de rechten werden overgedragen of de licentienemer binnen een redelijke termijn na het plaatsvinden van de betrokken exploitatie, op regelmatige basis en ten minste eenmaal per jaar aan de auteur, rekening houdend met de specifieke kenmerken van elke sector, actuele, relevante en volledige informatie betreffende de exploitatie van zijn werken, met name wat betreft de exploitatiewijzen, alle voortgebrachte inkomsten en de verschuldigde vergoeding.
In behoorlijk gemotiveerde gevallen, waarbij de administratieve lasten voortvloeiende uit de transparantieplicht van de persoon aan wie de rechten werden overgedragen of de licentienemer, zoals bedoeld in het eerste lid, onevenredig zijn in het licht van de bij de exploitatie van het werk voortgebrachte inkomsten, kan de transparantieplicht bedoeld in het eerste lid beperkt worden tot het soort en niveau van informatie die in dergelijke gevallen redelijkerwijs mag worden verwacht in de desbetreffende sector.
Het eerste en het tweede lid zijn niet van toepassing wanneer de bijdrage van de auteur niet significant is, gelet op het geheel van het werk, tenzij de auteur aantoont dat hij de informatie nodig heeft om zijn rechten uit hoofde van artikel XI.167/3 uit te oefenen en hij met dat doel om de informatie verzoekt.
Teneinde zijn rechten bedoeld in artikel XI.167/3 uit te oefenen, behoudt de auteur evenwel steeds het recht om de in het eerste lid bedoelde informatie op te vragen bij een aangetekende zending met ontvangstbewijs of bij wijze geregeld bij collectieve overeenkomst.
```

### economic-law-code-2013 p-d119447efe3cdd8b4085ac34 (context by lk-c3301086-5185-43af-b64d-f4f8ec1b7d4a, lk-c8dd987b-551c-4930-bcc2-3ea594dae6a9)

```text
Wanneer de persoon aan wie de rechten werden overgedragen of de licentienemer de bedoelde rechten vervolgens overgedragen heeft of in licentie heeft gegeven aan derden, en hij niet alle informatie bezit die nodig is om te voldoen aan de verplichting bedoeld in het eerste lid, kan de auteur, of zijn vertegenwoordiger, bij een aangetekende zending met ontvangstbewijs aanvullende informatie betreffende de exploitatie van zijn werken vragen aan deze derde of aan de persoon aan wie de rechten werden overgedragen of de licentienemer, die het verzoek van de auteur of zijn vertegenwoordiger doorgeeft aan de derde. Wanneer de auteur of zijn vertegenwoordiger rechtstreeks zijn verzoek wil richten aan de derde, bezorgt de persoon aan wie de rechten werden overgedragen of de licentienemer informatie over de identiteit van de derde aan de auteur of zijn vertegenwoordiger.
De collectieve overeenkomsten bedoeld in artikel XI.167/5 kunnen bepalen of de auteur of zijn vertegenwoordiger zich rechtstreeks moet richten tot de derde of hij zich moet richten tot de persoon aan wie de rechten werden overgedragen of de licentienemer.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 6, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/3. [1 Bij gebrek aan toepasselijke collectieve overeenkomst, zoals bepaald in artikel XI.167/5, die voorziet in een mechanisme dat vergelijkbaar is met het in dit artikel bedoelde mechanisme, kan de auteur, of zijn vertegenwoordiger, van de persoon aan wie de rechten werden overgedragen of van de licentienemer, in het kader van een exploitatieovereenkomst, een aanvullende, passende en billijke vergoeding vorderen wanneer de oorspronkelijk overeengekomen vergoeding onevenredig laag blijkt te zijn in vergelijking met alle relevante daaropvolgende inkomsten die voortvloeien uit de exploitatie van het werk.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 7, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/4. [1 In het kader van een exploitatieovereenkomst moet de persoon aan wie de rechten werden overgedragen of de licentienemer deze exclusieve rechten exploiteren binnen de overeengekomen termijn. Deze termijn mag niet strijdig zijn met de eerlijke beroepsgebruiken, tenzij deze een hogere beschermingsgraad biedt aan de auteur.
Indien de overeenkomst deze termijn niet vaststelt, dan wordt die bepaald overeenkomstig de eerlijke beroepsgebruiken voor het betrokken soort werken. De collectieve overeenkomsten bedoeld in artikel XI.167/5 kunnen deze beroepsgebruiken bepalen.
Indien de persoon aan wie de rechten werden overgedragen of de licentienemer zijn verplichting tot exploitatie niet nakomt binnen de in het eerste en tweede lid gestelde termijnen en daarvoor geen wettige reden van verschoning heeft, kan de auteur zijn overgedragen of in exclusieve licentie gegeven rechten geheel of gedeeltelijk terugnemen of de exclusiviteit van de licentie be�indigen, indien binnen een redelijke termijn of binnen de termijn bepaald in de collectieve overeenkomst zoals bedoeld in artikel XI.167/5 geen gevolg is gegeven aan een ingebrekestelling die bij een aangetekende zending met ontvangstbewijs is opgestuurd.
Het eerste tot het derde lid zijn niet van toepassing:
1� indien het gebrek aan exploitatie van de rechten voornamelijk te wijten is aan omstandigheden waarvan redelijkerwijs verwacht kan worden dat die door de auteur kunnen worden opgelost;
2� indien het werk of de prestatie een bijdrage omvat van meer dan ��n auteur of uitvoerende kunstenaar, waarbij de individuele bijdrage van de auteur die het herroepingsrecht wil uitoefenen van relatief belang is en de bijdragen en de rechtmatige belangen van alle auteurs en uitvoerende kunstenaars die worden getroffen door de toepassing van het herroepingsmechanisme nadeel zouden ondervinden van de uitoefening van dit recht;
3� indien de auteur het werk tot stand heeft gebracht ter uitvoering van een arbeidsovereenkomst of een statuut en voor zover de creatie van het werk binnen het toepassingsgebied van de overeenkomst of het statuut valt;
4� indien de auteur het werk tot stand heeft gebracht ter uitvoering van een bestelling waarbij degene die de bestelling heeft geplaatst een activiteit uitoefent in de niet-culturele sector of in de reclamewereld en voor zover het werk bestemd is voor die activiteit;
5� indien een collectieve overeenkomst, zoals bedoeld in artikel XI.167/5, het herroepingsrecht regelt.
Elke contractuele bepaling die afwijkt van wat in dit artikel wordt bepaald, is alleen afdwingbaar als zij voortvloeit uit een collectieve overeenkomst, zoals bedoeld in artikel XI.167/5.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 8, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/5. [1 Bij collectieve overeenkomst kunnen onder meer worden bepaald:
```

### economic-law-code-2013 p-a87f52802d4aa10f5e07cfe3 (cited by lk-c3301086-5185-43af-b64d-f4f8ec1b7d4a, lk-c8dd987b-551c-4930-bcc2-3ea594dae6a9)

```text
1� de strekking van de overdracht of van de licentieverlening van rechten;
2� de wijze waarop de overdracht of de licentieverlening van rechten plaatsvindt;
3� de nadere regels met betrekking tot de vergoeding voor de overdracht of licentieverlening;
4� de nadere regels met betrekking tot de transparantieplicht bedoeld in artikel XI.167/2;
5� de nadere regels met betrekking tot het mechanisme van aanpassing van contracten bedoeld in artikel XI.167/3;
6� het herroepingsrecht bedoeld in artikel XI.167/4;
7� methodes van alternatieve geschillenbeslechting.
Bij collectieve overeenkomsten wordt steeds een billijk evenwicht tussen de rechten en belangen van elk van de partijen nagestreefd.
De Koning kan, onder de voorwaarden en de procedure die Hij bepaalt, de collectieve overeenkomsten verbindend verklaren ten aanzien van rechthebbenden en gebruikers van dezelfde categorie als deze die de desbetreffende overeenkomsten hebben gesloten. In dit geval gaat Hij na of de partijen bij de overeenkomst paritair vertegenwoordigd waren en of de overeenkomst niet indruist tegen de geldende regelgeving. Indien de Koning vaststelt dat de overeenkomst niet voldoet aan deze voorwaarden, informeert Hij de partijen bij de collectieve overeenkomst over de redenen van deze beslissing.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 9, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/6. [1 De artikelen XI.167 tot XI.167/5 zijn van dwingend recht.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 10, 113; Inwerkingtreding : 01-08-2022>
```

### economic-law-code-2013 p-3d3428f59f6ccf91b30eca45 (context by lk-c3301086-5185-43af-b64d-f4f8ec1b7d4a, lk-c8dd987b-551c-4930-bcc2-3ea594dae6a9)

```text
Art. XI.168.[1 Wanneer het auteursrecht onverdeeld is [2 , en onverminderd artikel XI.245/1, � 2,]2 wordt de uitoefening ervan bij overeenkomst geregeld. Bij gebreke van een overeenkomst mag geen van de auteurs het recht afzonderlijk uitoefenen, behoudens rechterlijke beslissing in geval van onenigheid.
Iedere auteur blijft echter vrij om, in zijn naam en zonder tussenkomst van de andere auteurs, wegens inbreuk op het auteursrecht een rechtsvordering in te stellen en voor zijn deel schadevergoeding te eisen.
De rechter kan te allen tijde de machtiging tot publicatie van het werk afhankelijk stellen van de maatregelen die hij nuttig acht; hij kan, op verzoek van de auteur die zich tegen de publicatie verzet, beslissen dat deze niet zal delen in de kosten en baten van de exploitatie of dat zijn naam niet op het werk zal voorkomen.]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
(2)<W 2015-07-20/15, art. 5, 027; Inwerkingtreding : 03-09-2015>
```

### economic-law-code-2013 p-942f8df7963940869fc0d5dc (context by lk-cad78813-3bb0-4f30-8a43-4154193728be)

```text
Art. III.24.
<Opgeheven bij W 2018-04-15/14, art. 57, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-028a82c90564cea435384db8 (cited by lk-cad78813-3bb0-4f30-8a43-4154193728be)

```text
Art. III.25.[1 Alle akten, facturen, aankondigingen, bekendmakingen, brieven, orders en andere stukken uitgaande van [3 inschrijvingsplichtige ondernemingen]3 dienen steeds het ondernemingsnummer te vermelden.
[4 Deze documenten moeten eveneens de domicili�ring en het nummer vermelden van ten minste ��n betaalrekening waarvan de inschrijvingsplichtige onderneming houdster is bij een kredietinstelling gevestigd in de Europese Economische Ruimte en waarop de Richtlijn (EU) 2015/2366 van het Europees Parlement en de Raad van 25 november 2015 betreffende betalingsdiensten in de interne markt, houdende wijziging van de Richtlijnen 2002/65/EG, 2009/110/EG en 2013/36/EU en Verordening (EU) nr. 1093/2010 en houdende intrekking van Richtlijn 2007/64/EG van toepassing is.]4
De voor de uitoefening van [3 de economische activiteit van de inschrijvingsplichtige onderneming]3 gebruikte [3 ...]3 marktkramen, evenals de vervoermiddelen, die hoofdzakelijk worden gebruikt in het kader van de uitoefening [3 van ambulante activiteiten]3, of, in het geval van werkgevers, in het kader van een activiteit van burgerlijke of utiliteitsbouw of een activiteit van reinigen van het interieur van gebouwen, dragen op zichtbare wijze het ondernemingsnummer.
De Koning kan, bij een besluit vastgesteld na overleg in de ministerraad, de in het kader van het derde lid vermelde activiteiten waarvoor de gebruikte vervoermiddelen op zichtbare wijze het ondernemingsnummer dragen, wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2016-10-25/04, art. 170, 039; Inwerkingtreding : 28-11-2016>
(3)<W 2018-04-15/14, art. 58, 059; Inwerkingtreding : 01-11-2018>
(4)<W 2022-09-25/14, art. 3, 120; Inwerkingtreding : 26-01-2023>
```

### economic-law-code-2013 p-ebd0b2bd575fc65ff663caf8 (context by lk-cad78813-3bb0-4f30-8a43-4154193728be)

```text
Art. III.26.[1 � 1. Elk op verzoek van een [2 inschrijvingsplichtige onderneming]2 betekend deurwaardersexploot vermeldt steeds het ondernemingsnummer.
[2 Bij gebreke aan vermelding van het ondernemingsnummer op het deurwaardersexploot, verleent de rechtbank uitstel aan de inschrijvingsplichtige onderneming om haar inschrijving in de Kruispuntbank van Ondernemingen te bewijzen of om zich in te schrijven in de Kruispuntbank van Ondernemingen.]2
[2 Indien de inschrijvingsplichtige onderneming haar inschrijving in deze hoedanigheid in de Kruispuntbank van Ondernemingen op de datum van het inleiden van haar vordering niet bewijst of niet is ingeschreven binnen de door de rechtbank gestelde termijn in de Kruispuntbank van Ondernemingen, verklaart de rechtbank van ambtswege de vordering van de inschrijvingsplichtige onderneming onontvankelijk.]2
� 2. [3 ...]3]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 59, 059; Inwerkingtreding : 01-11-2018>
(3)<W 2019-05-02/22, art. 2, 072; Inwerkingtreding : 27-05-2019>
```

### economic-law-code-2013 p-c90c1cbf88a52dc463d115b9 (context by lk-cad78813-3bb0-4f30-8a43-4154193728be)

```text
Art. III.48.
<Opgeheven bij W 2015-12-26/03, art. 54, 031; Inwerkingtreding : 01-01-2016>
Hoofdstuk 2. [1 Inschrijvingsplichtige ondernemingen.]1
----------
(1)<W 2018-04-15/14, art. 69, 059; Inwerkingtreding : 01-05-2018>
Afdeling 1. [1 Verplichting tot inschrijving.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
```

### economic-law-code-2013 p-6ce933cc0af238dc7f24bf87 (cited by lk-cad78813-3bb0-4f30-8a43-4154193728be)

```text
Art. III.49.[1 � 1. [2 Vooraleer haar activiteiten te starten, is elke onderneming gehouden zich bij een ondernemingsloket naar keuze in te schrijven in de Kruispuntbank van Ondernemingen in de hoedanigheid van inschrijvingsplichtige onderneming. Deze inschrijving moet uitgevoerd worden voor zover de activiteiten worden uitgeoefend in of vanuit een vestigingseenheid.]2
� 2. In afwijking van paragraaf 1, zijn niet verplicht zich in te schrijven in de hoedanigheid van inschrijvingsplichtige ondernemingen :
1� [2 ...]2
2� de natuurlijke personen die enkel in de Kruispuntbank van Ondernemingen ingeschreven zijn met als enige hoedanigheid deze van werkgever van huispersoneel;
3� de beroepsverenigingen;
4� de inrichtende machten van het gesubsidieerde onderwijs;
5� publiekrechtelijke rechtspersonen, die niet de vorm van een vennootschap of een andere rechtspersoon naar privaat recht hebben aangenomen;
6� de natuurlijke persoon waarvan de zelfstandige beroepsactiviteit bestaat uit het uitoefenen van ��n of meerdere bestuursmandaten;
7� de verenigingen van mede-eigenaars;
8� de representatieve werknemersorganisaties;
9� natuurlijke personen die in Belgi� een activiteit uitoefenen die inkomsten als bedoeld in artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992 genereren, voor de activiteit verbonden met die inkomsten, zolang die inkomsten niet voldoen aan de voorwaarden van artikel 37bis, � 2, van het Wetboek van de inkomstenbelastingen 1992;
10� andere ondernemingen bepaald door de Koning.
� 3. De inschrijving in de Kruispuntbank van Ondernemingen met de hoedanigheid van inschrijvingsplichtige onderneming vormt, behoudens tegenbewijs, een vermoeden van de hoedanigheid van onderneming.]1
----------
(1)<W 2018-04-15/14, art. 70, 059; Inwerkingtreding : 01-11-2018, en wat betreft vzw's : onbepaald >
(2)<W 2024-02-09/19, art. 14, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-0b76b14ed0fe6e1fcdd45978 (context by lk-cad78813-3bb0-4f30-8a43-4154193728be)

```text
Art. III.50.[1 � 1. De Koning stelt het bedrag vast van het inschrijvingsrecht voor de Kruispuntbank van Ondernemingen als [2 inschrijvingsplichtige onderneming]2.
Hij kan hierbij een onderscheid maken op basis van de juridische aard van de onderneming.
De aldus vastgestelde bedragen kunnen op 1 januari worden aangepast aan de procentuele verandering van het gemiddelde indexcijfer van de consumptieprijzen indien het ge�ndexeerde bedrag minstens 0,5 euro hoger is dan het van toepassing zijnde bedrag. Het bedrag van de verhoging wordt naar beneden toe afgerond op een veelvoud van 0,5 euro.]1
[2 � 2. In afwijking van paragraaf 1 zijn de verenigingen zonder winstoogmerk, de internationale verenigingen zonder winstoogmerk en de stichtingen, bepaald in de wet van 27 juni 1921 betreffende de verenigingen zonder winstoogmerk, de stichtingen en de Europese politieke partijen en stichtingen, vrijgesteld van het betalen van het inschrijvingsrecht voor de Kruispuntbank van Ondernemingen.]2
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 71, 059; Inwerkingtreding : 01-11-2018, en wat betreft vzw's : onbepaald >
Afdeling 2. [1 Verplichting tot wijziging.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 4, 007; Inwerkingtreding : 09-05-2014>
```

### economic-law-code-2013 p-dac090bb612c628e4e235156 (context by lk-cbb67386-b115-4279-83b3-a1cab49fe0e4)

```text
Art. XVI.3. [1 De onderneming reageert zo snel mogelijk op de in artikel XVI.2, bedoelde klachten en stelt alles in het werk om een bevredigende oplossing te vinden.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-f83418f0ad020a68b910c4bf (cited by lk-cbb67386-b115-4279-83b3-a1cab49fe0e4)

```text
Art. XVI.4.[1 � 1. Wanneer een onderneming door een wettelijke of reglementaire bepaling, door een gedragscode die ze heeft onderschreven, als gevolg van het lidmaatschap van een handelsvereniging, een beroepsorganisatie of een beroepsorde of op grond van een bepaling uit haar eigen algemene of bijzondere verkoopsvoorwaarden gehouden is tot buitengerechtelijke regeling van consumentengeschillen, brengt zij de consument hiervan op de hoogte op een heldere, begrijpelijke en makkelijk toegankelijke manier.
� 2. De inlichtingen bedoeld in de vorige paragraaf geven aan hoe gedetailleerde informatie kan worden verkregen over de kenmerken en de toepassingsvoorwaarden van deze buitengerechtelijke regeling van consumentengeschillen en vermelden de contactgegevens en het adres van de website van de betrokken gekwalificeerde entiteit.
Desgevallend worden deze inlichtingen hernomen op de website en in de algemene verkoopsvoorwaarden van de onderneming.
� 3. Wanneer een consumentengeschil binnen een redelijke termijn geen oplossing krijgt in toepassing van artikel XVI.3, verstrekt de onderneming op eigen initiatief aan de consument de inlichtingen bedoeld in de paragrafen 1 en 2 en vermeldt hierbij of zij gebonden is tot dan wel bereid is beroep te doen op een buitenrechtelijke regeling van het consumentengeschil met vermelding van de co�rdinaten van de bevoegde entiteit. Er wordt tevens meegedeeld of deze entiteit een gekwalificeerde entiteit is. [2 Wanneer de entiteit niet gekwalificeerd is, worden de co�rdinaten van de Consumentenombudsdienst, bedoeld in artikel XVI.5, meegedeeld.]2
Deze inlichtingen worden schriftelijk of op een andere duurzame gegevensdrager verstrekt.
� 4. De onderneming heeft de plicht aan te tonen dat er aan de eisen voorzien in de artikelen [3 XVI.2 tot XVI.4, �� 1 tot 3, en in artikel 14 van de Verordening (EU) nr. 524/2013 van het Europees Parlement en de Raad van 21 mei 2013 betreffende onlinebeslechting van consumentengeschillen en tot wijziging van Verordening (EG) nr. 2006/2004 en Richtlijn 2009/22/EG]3 is voldaan en dat de verstrekte informatie juist is.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
(2)<W 2015-10-26/06, art. 65, 028; Inwerkingtreding : 09-11-2015>
(3)<W 2017-04-18/03, art. 32, 046; Inwerkingtreding : 04-05-2017>
Titel 3. [1 : De Consumentenombudsdienst]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
Hoofdstuk 1. [1 Oprichting en opdrachten]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-51a9e6359ff32a10e3ddfc7d (context by lk-cbb67386-b115-4279-83b3-a1cab49fe0e4)

```text
Art. XVI.5. [1 Er wordt een autonome openbare dienst met rechtspersoonlijkheid opgericht, de "Consumentenombudsdienst" genaamd, bestaande uit een contactpunt en een dienst voor de buitengerechtelijke regeling van consumentengeschillen.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 3, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-6665efdb0307821166abeb74 (cited by lk-cbb67386-b115-4279-83b3-a1cab49fe0e4)

```text
Art. I.19.[1 Voor de toepassing van Boek XVI gelden de volgende definities :
1� handelsvereniging, beroepsorde of organisatie : vereniging die uitsluitend of hoofdzakelijk het bestuderen, het beschermen en het bevorderen van de professionele of interprofessionele belangen van zijn leden tot doel heeft;
2� consumentengeschil : elk geschil tussen een consument en een onderneming met betrekking tot de uitvoering van een verkoop- of dienstenovereenkomst of tot het gebruik van een product;
3� buitengerechtelijke regeling van consumentengeschillen : elke tussenkomst van een door de overheid opgerichte entiteit of van een onafhankelijke private entiteit die een oplossing voorstelt of oplegt of die partijen bijeenbrengt met het oog op de regeling van het consumentengeschil;
4� gekwalificeerde entiteit : elke private of door een publieke overheid opgerichte entiteit die aan buitengerechtelijke regeling van consumentengeschillen doet en die voorkomt op de lijst die de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie opstelt en notificeert aan de Europese Commissie in uitvoering van de Richtlijn 2013/11/EU van het Europees Parlement en de Raad van 21 mei 2013 betreffende alternatieve beslechting van consumentengeschillen en tot wijziging van Verordening (EG) nr. 2006/2004 en Richtlijn 2009/22/EG.]1
5� [3 ...]3
[4 6� onderneming : iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen.]4
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 2, 018; Inwerkingtreding : 13-05-2014>
(2)<W 2015-10-26/06, art. 4, 028; Inwerkingtreding : 09-11-2015>
(3)<W 2018-09-20/14, art. 4, 067; Inwerkingtreding : 20-10-2018>
(4)<W 2018-04-15/14, art. 45, 059; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 12. [1 - Definities eigen aan boek XV]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 3, 007; Inwerkingtreding : 09-05-2014>
```

### economic-law-code-2013 p-f3e06a942ee6a664367fe072 (context by lk-cbb67386-b115-4279-83b3-a1cab49fe0e4)

```text
Art. I.20.[1 Voor de toepassing van boek XV gelden de volgende definities :
1� persoonsgegevens : informatie over een ge�dentificeerde of identificeerbare natuurlijke persoon in overeenstemming met de definitie van artikel 1, � 1, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens;
2� verantwoordelijke voor de verwerking : de natuurlijke persoon of de rechtspersoon, de feitelijke vereniging of het openbaar bestuur die alleen of samen met anderen het doel en de middelen voor de verwerking van persoonsgegevens bepaalt;
3� verwerking : elke bewerking of elk geheel van bewerkingen met betrekking tot persoonsgegevens, al dan niet uitgevoerd met behulp van geautomatiseerde proced�s, zoals het verzamelen, vastleggen, ordenen, bewaren, bijwerken, wijzigen, opvragen, raadplegen, gebruiken, verstrekken door middel van doorzending, verspreiden of op enigerlei andere wijze ter beschikking stellen, samenbrengen, met elkaar in verband brengen, alsmede het afschermen, uitwissen of vernietigen van persoonsgegevens;
4� federale co�rdinator : de natuurlijke persoon benoemd binnen de Federale Overheidsdienst Economie, om in het kader van de administratieve samenwerking, bepaald in de artikelen XV.35 tot XV.48, het aanspreekpunt te zijn tussen de Europese Commissie en de bevoegde Belgische autoriteiten;
5� waarschuwingsco�rdinator : de natuurlijke persoon of personen die op federaal niveau is of zijn aangewezen om de andere lidstaten en de Europese Commissie in kennis te stellen van ernstige specifieke handelingen of omstandigheden met betrekking tot een dienstenactiviteit, die ernstige schade aan de gezondheid of veiligheid van personen of aan het milieu kunnen veroorzaken;]1
[2 6� Bank : de Nationale Bank van Belgi�;]2
[3 7� onderneming : iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen;
8� inschrijvingsplichtige onderneming : elke entiteit die zich dient in te schrijven krachtens artikel III.49;]3
[4 9� klager in de landbouw- en voedselvoorzieningsketen: elke leverancier van landbouw- en voedingsproducten, elke producentenorganisatie, elke organisatie van leveranciers, elke organisatie waar een producent of leverancier lid van is, elke vereniging van organisaties waar een leverancier lid van is en elke andere organisatie die een rechtmatig belang heeft bij de vertegenwoordiging van leveranciers voor zover het een onafhankelijke rechtspersoon zonder winstoogmerk betreft, die geconfronteerd wordt met een afnemer van landbouw- en voedingsproducten van wie wordt vermoed dat hij zich schuldig maakt aan een inbreuk op de in artikel XV.83, 15� /1, bedoelde bepalingen;]4
[5 10� schade aan de collectieve belangen van consumenten: daadwerkelijke of mogelijke schade aan de belangen van een aantal consumenten die nadeel ondervinden van inbreuken;]5
[6 11� grensoverschrijdende inbreuk: de gevallen waarin:
a) de inbreuk haar oorsprong vindt of plaatsvindt in een ander land dan Belgi�;
b) degene die schade ondervindt ingevolge de inbreuk, zich in een ander land dan Belgi� bevindt;
c) de onderneming die de inbreuk pleegt, gevestigd is in een ander land dan Belgi�;
d) bewijsmateriaal of vermogensbestanddelen van de onderneming met betrekking tot de inbreuk gevonden kunnen worden in een ander land dan Belgi�;]6
[7 12 �Cyberbeveiligingsverordening: Verordening (EU) 2019/881 van het Europees Parlement en de Raad van 17 april 2019 inzake ENISA (het Agentschap van de Europese Unie voor cyberbeveiliging), en inzake de certificering van de cyberbeveiliging van informatie- en communicatietechnologie en tot intrekking van Verordening (EU) nr. 526/2013;]7
[8 13� online interface: alle software, waaronder een website, een deel van een website of een applicatie, die door of voor rekening van een onderneming wordt beheerd en als middel dient om consumenten toegang te geven tot de goederen of diensten die de onderneming aanbiedt;]8
[10 13� marktdeelnemer: fabrikant, gemachtigde, importeur, distributeur of dienstverlener.]10
[9 14� Verordening 2022/868: Verordening 2022/868 van 30 mei 2022 betreffende Europese datagovernance en tot wijziging van Verordening (EU) 2018/1724;
```

