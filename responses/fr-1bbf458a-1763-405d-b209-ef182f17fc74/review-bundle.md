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

## lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5

- inputSha256: `ba3533f411b093bfad6790875fcdd3ed32b60830d332bcb36569a1376baa9a86`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (context), flemish-vlarel-2010/p-1e03ca8c1abbf1919ae5aab1 (cited), flemish-vlarel-2010/p-1020ee5bc78e63a4e05c73a1 (context), flemish-dabm-decree-1995/p-ca6d3938a4e0cf3048fc10b2 (context), flemish-dabm-decree-1995/p-0128c32a44cf25f3683d516c (cited), flemish-dabm-decree-1995/p-1b704643deced24823b3b0cd (context), flemish-dabm-decree-1995/p-0b802a5822ce916ea7113438 (context), flemish-dabm-decree-1995/p-7e8eff7bd9138c8a1c61406c (cited), flemish-dabm-decree-1995/p-d37322f1abba79f7b0b5e380 (context), flemish-dabm-decree-1995/p-4d126f591b7c502832ded422 (context), flemish-dabm-decree-1995/p-cfa6b7df65da7899d31c0aee (cited), flemish-dabm-decree-1995/p-4f857b82e234371549086bb4 (context), flemish-dabm-decree-1995/p-cbeb6b395b31cc6ea6619737 (context), flemish-dabm-decree-1995/p-9bc854bf58775971295099e9 (cited), flemish-dabm-decree-1995/p-d1db74dd11ecb1e09e6a66ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0fb26cb0-9963-40f9-b1b5-8ba6678275f5","kind":"reference","title":"VLAREL art. 58 still refers for supervision, administrative enforcement and safety measures to chapters III, IV and VII of title XVI of the decree of 5 April 1995, whose articles the Codex shows without text from 1 April 2026, except art. 16.4.19 on the enforcement college","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"ART. 58. (vanaf 2011-01-01)"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-0128c32a44cf25f3683d516c","versionStart":"2026-04-01","quote":"ART. 16.3.1. (vanaf 2026-04-01)\n..."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-7e8eff7bd9138c8a1c61406c","versionStart":"2026-04-01","quote":"ART. 16.4.1. (vanaf 2026-04-01)\n..."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-cfa6b7df65da7899d31c0aee","versionStart":"2026-04-01","quote":"ART. 16.7.1. (vanaf 2026-04-01)\n..."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-9bc854bf58775971295099e9","versionStart":"2026-04-01","versionEnd":"2999-12-31","quote":"Er wordt een handhavingscollege opgericht."}],"actor":{"text":"The supervisors and enforcement authorities for VLAREL. Which authorities these are since 1 April 2026 is UNKNOWN here.","evidenceIds":["e1"]},"action":{"text":"Art. 58 says that supervision and administrative enforcement are carried out, and safety measures taken, under chapters III, IV and VII of title XVI of the decree of 5 April 1995. From 1 April 2026 those chapters no longer hold these rules in the archived consolidation of that decree.","evidenceIds":["e1","e3","e4","e5"]},"timing":[{"text":"The archived text of art. 58 is dated from 1 January 2011 and shows no end date.","evidenceIds":["e2"]},{"text":"From 1 April 2026 the archived consolidation of the decree of 5 April 1995 shows the articles of chapters III, IV and VII of title XVI without text; arts. 16.3.1, 16.4.1 and 16.7.1 are quoted as examples. Art. 16.4.19 on the enforcement college keeps its text.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Which rules replace the emptied chapters for VLAREL is UNKNOWN. How art. 58 works beside the Flemish enforcement framework decree of 14 July 2023 and the enforcement decree of 23 May 2025 was not verified. Do not rely on this record for current powers or sanctions.","Some articles of chapter IV lost their text before 1 April 2026. The consolidation also shows versions of arts. 16.4.7 and 16.4.19 dated from 1 January 3000; what that date means is not explained in the text read.","Read in the archived text of Codex Vlaanderen. The Official Gazette text and later amendments were not read.","Split on 23 December 2026 from lk-631d9121-aeec-4d2e-9507-653e896cea07; this record states only the enforcement rules that VLAREL art. 58 refers to.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-631d9121-aeec-4d2e-9507-653e896cea07","evidenceIds":["e1"],"note":"Atomic successor: the enforcement rules that VLAREL art. 58 refers to."}]}
```

## lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd

- inputSha256: `62dcda6afb8e3e57512db9d2a82285b1adb0e26910d64754aa7d170d11c2caaf`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-d28563fbd22cdab8c909bdcd (context), economic-law-code-2013/p-4cd6bfec28816eb40214cf42 (cited), economic-law-code-2013/p-eecbf18074f3cb448e70b4e7 (context), economic-law-code-2013/p-b05c39d340e12e38068c6d59 (cited), economic-law-code-2013/p-dae2b42cdcf402eb7ff8b534 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd","kind":"obligation","title":"Code of Economic Law, art. VII.134, § 1: how a mortgage credit agreement is signed, by hand or electronically, with an extra statement by the consumer for certain credits with a movable purpose","actor":{"text":"The lender, the consumer and any other party to a mortgage credit agreement.","evidenceIds":["e1"]},"action":{"text":"Conclude the credit agreement by the handwritten or electronic signature of all contracting parties, on a durable medium that contains all contract terms and the statements of the article.","evidenceIds":["e1","e2"]},"conditions":[{"text":"An electronic signature is a qualified electronic signature or a qualified electronic seal within Regulation (EU) No 910/2014, or another electronic signature that ensures the identity of the parties, their consent to the content of the agreement and its integrity.","evidenceIds":["e3","e4"]},{"text":"In a dispute the lender proves that the other electronic signature actually does this.","evidenceIds":["e5"]},{"text":"For a credit line with a movable purpose that is subject to the right of withdrawal, the consumer writes before the signature \"Gelezen en goedgekeurd voor... euro op krediet\", with the amount of the credit.","evidenceIds":["e6"]},{"text":"For any other credit agreement with a movable purpose that is subject to the right of withdrawal, the consumer writes before the signature \"Gelezen en goedgekeurd voor... euro terug te betalen\", with the total amount to be repaid.","evidenceIds":["e7"]},{"text":"In both of these cases the consumer states the date and the exact address where the contract is signed.","evidenceIds":["e8"]},{"text":"Every contracting party with a distinct interest receives a copy of the agreement.","evidenceIds":["e9"]}],"timing":[{"text":"The present article applies from 1 December 2016 (Act of 22 April 2016). The wording on qualified signatures and other electronic signatures applies from 4 May 2017 (Act of 18 April 2017).","evidenceIds":["e10","e11"]}],"limitations":["The King may set criteria for the other electronic signature. No such royal decree was found in the texts read, so whether criteria exist is UNKNOWN.","Which credits are subject to the right of withdrawal was not examined.","This is a rule for mortgage credit. It is not a general rule for contracts or for the confirmation of works, and it does not show what the signature of a construction customer proves.","Read in the archived Dutch consolidation of the Code, updated to 4 August 2026. The Official Gazette texts and later amendments were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"duurzame gegevensdrager]3 die het geheel van alle contractuele voorwaarden en vermeldingen bedoeld in dit artikel bevat."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Bij een kredietopening met een roerende bestemming en onderworpen aan het herroepingsrecht, laat de consument zijn handtekening voorafgaan door de vermelding van het kredietbedrag : \"Gelezen en goedgekeurd voor... euro op krediet.\""},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Bij alle overige kredietovereenkomsten met een roerende bestemming en onderworpen aan het herroepingsrecht laat de consument zijn handtekening voorafgaan door de vermelding van het totale door de consument terug te betalen bedrag : \"Gelezen en goedgekeurd voor... euro terug te betalen.\""},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"In beide gevallen vermeldt de consument de datum en het juiste adres van de ondertekening van het contract."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-b05c39d340e12e38068c6d59","quote":"(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-b05c39d340e12e38068c6d59","quote":"(2)<W 2017-04-18/03, art. 11, 046; Inwerkingtreding : 04-05-2017>"}],"authorityType":"LEGISLATION"}
```

## lk-3b7c1a2b-16c3-4d21-9b5f-8bb0c3dba488

- inputSha256: `59f47b969be8ae43af58495f528a45f304aca6b8f4f21e0fdd47869f04fe6a63`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (context), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b7c1a2b-16c3-4d21-9b5f-8bb0c3dba488","kind":"exception","title":"Permit-free acts decree art. 2.1, 7°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed for closed fences up to 1 metre high in the front garden; art. 2.2, 1°, does not name item 7° in its 30 m radius list; no permit-bound change of function is made and the number of dwelling units stays unchanged","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the landscaper or builder placing the fence or gate.","evidenceIds":["e1","e2"]},"action":{"text":"May place closed fences up to 1 metre high in the front garden without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Closed fences up to 1 metre high in the front garden.","evidenceIds":["e2"]},{"text":"The 30 m radius of art. 2.2, 1°, lists items 1° to 5°, 8° to 9°, 11° to 14° and 16° of art. 2.1 and does not name item 7°.","evidenceIds":["e3"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e4"]}],"quantities":[{"text":"1 metre high.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 2.1 from 5 September 2026 and of art. 2.2 from 1 March 2026, each with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-24: split from lk-21e600f4-8555-4b25-b593-7dc30712ca3a, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a3e832f6bd45509df9e81ed2) both found joined separately listed items of the article with distinct triggers and conditions (ATOMICITY). This record states art. 2.1, 7° (closed fences in the front garden) only. Quotations re-checked against the archived Justel text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-21e600f4-8555-4b25-b593-7dc30712ca3a","evidenceIds":["e2"],"note":"Atomic successor: art. 2.1, 7° (closed fences in the front garden)."}]}
```

## lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b

- inputSha256: `318bf40e0f5f256c96ce61dfe0ddce9f6455c09bbb95ad7faee10cd5c1de2f15`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (context), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context), flemish-permit-free-acts-decree-2010-07-16/p-8875e1801c927d596c64b197 (context), flemish-permit-free-acts-decree-2010-07-16/p-cc97b77cfc8a04a3df02d513 (cited), flemish-permit-free-acts-decree-2010-07-16/p-5e852954790032a399c3d2f7 (context), flemish-permit-free-acts-decree-2010-07-16/p-51fa6ccb0346625a154e420b (context), flemish-permit-free-acts-decree-2010-07-16/p-2a12e8585c34d665e399bc17 (cited), flemish-permit-free-acts-decree-2010-07-16/p-4e6044e291c217e782837ec3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b","kind":"exception","title":"Permit-free acts decree art. 2.1, 9°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed to place in the front garden the strictly necessary access and driveway to the building, if the rainwater falling on it is not drained off the property; the exemption does not cover covering or piping ditches and watercourses, except covering or piping a road ditch (baangracht) referred to in art. 12/1.3; the acts are carried out entirely within 30 m of the dwelling, with no permit-bound change of function and no change in the number of dwelling units","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-cc97b77cfc8a04a3df02d513","quote":"[4 3° /0 baangracht: een gracht die parallel loopt met een weg en als prioriteit heeft het hemelwater van de weg [5 ...]5 op te vangen, te infiltreren en af te voeren en die geen ingedeelde waterloop is;]4"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2a12e8585c34d665e399bc17","quote":"Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter. De lengtebeperking geldt niet als de overwelving gebeurt ten behoeve van de aanleg van vrijliggende fietspaden."}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the landscaper or builder laying the access or driveway.","evidenceIds":["e1","e2"]},"action":{"text":"May lay the strictly necessary front-garden access and driveway without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only the strictly necessary access to and driveway to the building, in the front garden; the rainwater falling on it is not drained off the property.","evidenceIds":["e2"]},{"text":"Carried out entirely within a radius of 30 m of the mainly permitted or deemed-permitted residential dwelling or business dwelling concerned (art. 2.2, 1°).","evidenceIds":["e3"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e4"]}],"exceptions":[{"text":"The exemption does not apply to covering or piping ditches and watercourses, except covering or piping a road ditch (baangracht) referred to in art. 12/1.3; a road ditch is a ditch running parallel to a road whose priority is to collect, infiltrate and drain the road's rainwater and that is not a classified watercourse (art. 1.1, 3°/0). Art. 12/1.3 exempts at most one covering or piping of a road ditch per property, at most five metres long (the length limit does not apply when the covering serves the construction of separate cycle paths), with a minimum internal diameter of 400 millimetres.","evidenceIds":["e2","e5","e6"]}],"quantities":[{"text":"30 m radius.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 2.1 from 5 September 2026 and of art. 2.2 from 1 March 2026, each with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-44311a43-16ed-4519-bd6e-ccdd6460d09f, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 2.1 (items 5° to 11°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 2.1, 9° (front-garden access and driveway). Quotations re-checked against the archived Justel text. The original keeps its text and history.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-a, package lp-a3e832f6bd45509df9e81ed2), the road-ditch carve-back now states the limits of art. 12/1.3 (one covering or piping per property, at most 5 m long except for separate cycle paths, at least 400 mm internal diameter), checked against the archived Justel text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44311a43-16ed-4519-bd6e-ccdd6460d09f","evidenceIds":["e2"],"note":"Atomic successor: art. 2.1, 9° (front-garden access and driveway)."}]}
```

## lk-842279bd-850a-4375-a146-ceba09eb904b

- inputSha256: `4d961602ca9067cab09e3de7a79cd5180e2240b90358f9ed34a69f291406056a`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (context), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (cited), foreign-workers-act-1999-recopy-2026-12/p-49e98d93287c3eaf2b61b0dc (context), flemish-foreign-workers-government-decree-2018/p-13ebbbbe1f5eb66517b2b217 (context), flemish-foreign-workers-government-decree-2018/p-b31f4a643ff5b5be15228409 (cited), flemish-foreign-workers-government-decree-2018/p-7183f99049c5bc4a8e593de3 (cited), flemish-foreign-workers-government-decree-2018/p-6bd4a50fcc4d1aa1a226334c (cited), flemish-foreign-workers-government-decree-2018/p-9095e199873daac2cc1033a8 (context), flemish-foreign-workers-amendment-2025-11-28/p-88847a971819fdff33d935a8 (context), flemish-foreign-workers-amendment-2025-11-28/p-616c26cb9ca9badcb08aaee4 (cited), flemish-foreign-workers-amendment-2025-11-28/p-1cb06ef3ec676e4edf2e9a00 (context), flemish-foreign-workers-amendment-2025-11-28/p-5533ae5c89863ea47011bbd6 (context), flemish-foreign-workers-amendment-2025-11-28/p-47b1d0ee248eade9acd388ac (cited), flemish-foreign-workers-amendment-2025-11-28/p-1eb848b5d239b28d6db44e24 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-842279bd-850a-4375-a146-ceba09eb904b","kind":"financial","title":"Flemish fee for work authorisation applications in the combined procedure: due for every application under chapter 9 of the decree of 7 December 2018 (art. 81/1, from 1 September 2026), at most EUR 250 before indexation; the application is closed if the fee is not fully paid within 15 days","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"De administratieve kosten voor de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen in het kader van de gecombineerde aanvraagprocedure kunnen het voorwerp uitmaken van een forfaitaire vergoeding die de aanvrager betaalt aan de bevoegde overheid."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"Het bedrag mag niet hoger zijn dan 250 euro per aanvraag."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar, met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"(1)<DVR 2025-12-19/56, art. 125, 023; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"De Vlaamse Regering legt het bedrag van de forfaitaire vergoeding, vermeld in het eerste lid, vast, de wijze waarop de forfaitaire vergoeding wordt geïnd en de gevolgen van niet-betaling of onvolledige betaling."},{"id":"e6","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-b31f4a643ff5b5be15228409","versionId":"1535543","versionStart":"2026-09-01","quote":"Voor elke aanvraag voor een toelating tot arbeid die is ingediend conform hoofdstuk 9, wordt een retributie betaald."},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-7183f99049c5bc4a8e593de3","versionId":"1535543","versionStart":"2026-09-01","quote":"Als de betaling van de retributie, vermeld in paragraaf 1, niet of onvolledig is uitgevoerd binnen de termijn van 15 dagen conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018, wordt de aanvraag afgesloten zonder gevolg."},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-7183f99049c5bc4a8e593de3","versionId":"1535543","versionStart":"2026-09-01","quote":"Geen enkele terugbetaling van de retributie, vermeld in paragraaf 1, is mogelijk."},{"id":"e9","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6bd4a50fcc4d1aa1a226334c","versionId":"1535543","versionStart":"2026-09-01","quote":"De minister legt het bedrag van de retributie, vermeld in paragraaf 1, vast."},{"id":"e10","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-616c26cb9ca9badcb08aaee4","versionId":"1535470","versionStart":"2026-01-01","quote":"met uitzondering van de artikelen 9, 13 en 15, die in werking treden op een datum die de Vlaamse minister, bevoegd voor werk, bepaalt."},{"id":"e11","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-47b1d0ee248eade9acd388ac","versionId":"1535468","versionStart":"2026-09-01","quote":"wordt een hoofdstuk 12/1, dat bestaat uit artikel 81/1, ingevoegd"},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-7183f99049c5bc4a8e593de3","versionId":"1535543","versionStart":"2026-09-01","quote":"Een aanvraag zonder of met onvolledige betaling van de retributie, vermeld in paragraaf 1, kan aangevuld worden conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018."}],"actor":{"text":"Applicant (employer or third-country national) for a work authorisation in the combined application procedure in Flanders.","evidenceIds":["e1"]},"action":{"text":"Pays a fee for every application for a work authorisation filed under chapter 9 (the combined procedure) of the Flemish Government decree of 7 December 2018. The Act allows a flat-rate fee and lets the Flemish Government set its amount, collection and the consequences of non-payment; art. 81/1 of the decree makes the fee due and has the minister set the amount.","evidenceIds":["e1","e5","e6","e9"]},"conditions":[{"text":"An application without payment or with incomplete payment can be completed under art. 19, § 2 of the cooperation agreement of 2 February 2018. If the fee is not paid, or not fully paid, within the 15-day period of that article, the application is closed without effect.","evidenceIds":["e12","e7"]},{"text":"No refund of the fee is possible.","evidenceIds":["e8"]}],"timing":[{"text":"The Flemish wording of art. 8, § 3 of the Act applies from 1 January 2026 (decree of 19 December 2025).","evidenceIds":["e4"]},{"text":"Art. 81/1 was inserted by art. 15 of the decree of 28 November 2025, which takes effect on a date set by the Flemish minister for work. The archived Codex text dates art. 81/1 from 1 September 2026.","evidenceIds":["e6","e10","e11"]},{"text":"A missing or incomplete payment must be put right within 15 days under art. 19, § 2 of the cooperation agreement of 2 February 2018.","evidenceIds":["e7"]}],"quantities":[{"text":"At most EUR 250 per application, indexed every 1 January on the average consumer price index of the previous year (base 1 January 2026), rounded up to the euro.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 8 (§1 to §3).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The Flemish Region variant (Art. X_VLAAMS_GEWEST) of the Act is the text read; federal, Walloon and German-speaking variants differ. The federal variant's EUR 12 cap does not apply in Flanders.","The amount set by the minister is UNKNOWN here: no ministerial decree on the fee or on the start date of art. 81/1 is among the texts read. The start of the 15-day period follows from the cooperation agreement of 2 February 2018, which was not read for this record.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77

- inputSha256: `9499573caae25454eafc986f9abfab3b2cfc2c8239700260fe623315ce91e3d3`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-permit-free-acts-decree-2010-07-16/p-a849d529521069655837167a (cited), flemish-permit-free-acts-decree-2010-07-16/p-b230a92c460bcded3c909a33 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8a1a9646209826ab67b87e4e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77","kind":"exception","title":"Permit-free acts decree art. 6.1, 5° (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed to fell tall trees that are not part of a forest, by or at the request of the pipeline or network operator (leidingbeheerder), in the protected or reserved zone on either side of existing underground transport installations for gas or liquid, in the 25 m safety strip on either side of existing overhead high-voltage lines or in the five-metre safety strip on either side of existing underground high-voltage lines","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"5° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de leidingbeheerder:\na) in de beschermde of voorbehouden zone aan weerszijden van bestaande ondergrondse vervoersinstallaties voor gas of vloeistof;\nb) in de veiligheidsstrook van 25 meter aan weerszijden van bestaande bovengrondse hoogspanningslijnen;\nc) in de veiligheidsstrook van vijf meter aan weerszijden van bestaande ondergrondse hoogspanningslijnen;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-a849d529521069655837167a","quote":"[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b230a92c460bcded3c909a33","quote":"(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>"}],"actor":{"text":"The pipeline or network operator (leidingbeheerder), or whoever fells the trees at its request.","evidenceIds":["e2"]},"action":{"text":"May fell the trees described in this item without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The trees are not part of a forest and are felled by or at the request of the operator, in one of: the protected or reserved zone on either side of existing underground gas or liquid transport installations; the 25 m safety strip on either side of existing overhead high-voltage lines; the five-metre safety strip on either side of existing underground high-voltage lines.","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel footnotes, the definition of tall tree in art. 6.1, second paragraph, dates from the amendment marked (4), in force on 24 August 2024.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Tall tree (hoogstammige boom): a tree with a trunk circumference of one metre at a height of one metre above ground level (art. 6.1, second paragraph).","evidenceIds":["e3"]},{"text":"Safety strips of 25 m (overhead lines) and 5 m (underground lines) on either side.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex Vlaanderen consolidation lists the version of art. 6.1 from 1 March 2026 with no end date and no future article version; whether the quoted text is the one in force on 23 December 2026 was not otherwise verified.","Forest, nature and species-protection rules (Forest Decree, Nature Decree, breeding-season restrictions), the definition of forest and municipal tree regulations were not researched and may still apply.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition lk-37e9d586-bb62-4535-84c5-998610ba3c5e.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf, which a blind Opus final review (claude-w25-rev-a, package lp-073f2869fc68b86ade3d5ddd) found joined seven exemptions of art. 6.1 (items 1° to 7°) with distinct triggers and separately amended wording; the other blind Opus final review (claude-w25-rev-b) accepted the grouping. The protocol gives a distinct trigger or independently amendable consequence its own record. This record states art. 6.1, 5° (pipeline and high-voltage strips, by or at the request of the operator). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-dc8a2a02-aa06-4e78-a633-7ba36b355ddf","evidenceIds":["e2"],"note":"Atomic successor: art. 6.1, 5° (pipeline and high-voltage strips, by or at the request of the operator)."}]}
```

## lk-c2687d0a-492a-4e32-97b2-782ba483e9da

- inputSha256: `25b2ee7ba4ff9fa99dfa7a25db7477bee2b9da6b26c2d5c6f9e77a1eacc736de`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-477e9be3f82bd2897ab5a1a6 (context), flemish-permit-free-acts-decree-2010-07-16/p-f52c36f1694baf6daa770830 (cited), flemish-permit-free-acts-decree-2010-07-16/p-0b1acf7eddd53505303ef8b3 (cited), flemish-permit-free-acts-decree-2010-07-16/p-aa137cd6d2f0c5231ed05703 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-f3dd292e2fedd6f569638292 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c76b5aa119c5162bef01dd2b (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-1b0e006bf276bf16a4b3df62 (context), vcro-codex/p-261f462533f1b4e97905c671 (context), vcro-codex/p-cbd7e860d2a5a3d63def2606 (cited), vcro-codex/p-18adde10734ce595d8e147f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2687d0a-492a-4e32-97b2-782ba483e9da","kind":"exception","title":"Permit-free acts decree arts. 8.1 and 8.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for re-arranging, in line with their function, only the following sites, whether or not fenced: public cemeteries; public parks, public green zones and publicly accessible zoos; recreation grounds, public or not; public railway domain if the number of tracks is not increased or tracks are re-arranged within existing track bundles; public carpool and park-and-ride car parks and Hoppin points; sports grounds; water-treatment sites including their installations; sites with underground or above-ground installations for producing, transporting and distributing drinking water, electricity or natural gas; airports if the take-off or landing runway is not changed; and motorway service areas; if no covered constructions over 100 m² or buildings over 40 m² are erected; only if the existing sites, buildings and pavements are mainly permitted, the site is not extended and existing buffer and green zones are kept, there is no permit-bound change of function, no demolition of buildings except under chapter 13, no spatially vulnerable area other than parks, no deforestation, significant relief change or change of water bodies, and rainwater falling on the buildings, constructions and pavements is not drained off the site; the 100 m² and 40 m² limits apply from 1 March 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"is niet nodig voor de herinrichting van de volgende [1 al dan niet omheinde]1 terreinen, als er [4 geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter]4 opgericht worden en als de herinrichting eigen is aan de functie van het terrein :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"6° terreinen voor waterzuivering, met inbegrip van de installaties;\n7° terreinen [1 ondergrondse of bovengrondse]1 met installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0b1acf7eddd53505303ef8b3","quote":"1° de bestaande terreinen, gebouwen, constructies en verhardingen zijn hoofdzakelijk vergund of vergund geacht;\n2° het terrein wordt niet uitgebreid en de [7 bestaande buffer- en groenzones rond het terrein blijven behouden]7;\n3° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;\n4° [4 de handelingen betreffen niet het slopen of verwijderen van gebouwen, met uitzondering van het slopen of verwijderen, vermeld in hoofdstuk 13]4;\n5° de handelingen zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;\n6° de handelingen gaan niet gepaard met een ontbossing, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.\n7° [3 [5 het hemelwater dat op de gebouwen, constructies en verhardingen valt, [6 wordt niet afgevoerd van het eigen terrein]6 ]5]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0b1acf7eddd53505303ef8b3","quote":"(7)<BVR 2026-02-06/03, art. 17, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"1° openbare begraafplaatsen,\n2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;\n3° al dan niet openbare terreinen voor recreatie;\n4° [4 openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat]4;\n[3 4° /1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;]3\n5° sportterreinen;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"8° luchthavens als de start- of landingsbaan niet gewijzigd wordt;\n[1 9° dienstenzones langs autosnelwegen.]1"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f52c36f1694baf6daa770830","quote":"(4)<BVR 2026-02-06/03, art. 16, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e8","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-c76b5aa119c5162bef01dd2b","versionId":"1539342","versionStart":"2026-03-01","quote":"1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;"},{"id":"e9","sourceId":"vcro-codex","passageId":"p-cbd7e860d2a5a3d63def2606","versionId":"1548759","versionStart":"2026-08-20","quote":"10° ruimtelijk kwetsbare gebieden :\na) de volgende gebieden, aangewezen op plannen van aanleg :"},{"id":"e10","sourceId":"vcro-codex","passageId":"p-cbd7e860d2a5a3d63def2606","versionId":"1548759","versionStart":"2026-08-20","quote":"11) parkgebieden,"}],"actor":{"text":"Manager or owner of the listed sites (for example a utility, water-treatment or sports site) and the contractor re-arranging it.","evidenceIds":["e1","e2"]},"action":{"text":"May re-arrange the site in line with its function without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e5"]},"conditions":[{"text":"No covered constructions over 100 m² and no buildings over 40 m²; the re-arrangement is proper to the site's function.","evidenceIds":["e1"]},{"text":"Existing sites, buildings, constructions and pavements mainly permitted or deemed permitted; site not extended; existing buffer and green zones kept; no permit-bound change of function; no demolition of buildings except under chapter 13; not in a spatially vulnerable area other than parks; no deforestation, significant relief change or change of water bodies; rainwater falling on the buildings, constructions and pavements not drained off the site. 'Spatially vulnerable area' is not defined in art. 1.1 of this decree; the Flemish Spatial Planning Code defines 'ruimtelijk kwetsbare gebieden' in art. 1.1.2, 10°, for the application of that codex, and its list of areas designated on plans of aanleg includes park areas (parkgebieden). That the decree uses this definition is a reading, not stated in the decree.","evidenceIds":["e3","e9","e10"]},{"text":"Site-specific qualifications of art. 8.1: public railway domain only if the number of tracks is not increased or the tracks are re-arranged within existing track bundles; airports only if the take-off or landing runway is not changed. The listed site categories, fenced or not, are exhaustive: public cemeteries; public parks, green zones and publicly accessible zoos; recreation grounds, public or not; public railway domain; public carpool and park-and-ride car parks and Hoppin points; sports grounds; water-treatment sites; sites with installations for drinking water, electricity or natural gas; airports; motorway service areas.","evidenceIds":["e5","e2","e6","e1"]}],"timing":[{"text":"The buffer-zone wording of art. 8.2, 2°, dates from an amendment in force on 1 March 2026.","evidenceIds":["e4"]},{"text":"The limits of 100 m² for covered constructions and 40 m² for buildings in the opening words of art. 8.1, and the current wording of item 4°, apply from 1 March 2026 (art. 16 of the decree of 6 February 2026); before, the opening words read 'geen gebouwen' (no buildings).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Covered constructions up to 100 m², buildings up to 40 m².","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Art. 8.1 (p-f52c36f1694baf6daa770830) is outside this batch's assigned passages and is cited as context for its conditions in art. 8.2. Whether a given site falls within a listed category (for example 'sites with installations for the production, transport and distribution of drinking water, electricity or natural gas') is a question of fact; the categories are not to be extended to other utility or sports sites.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723) and two blind Opus reviews (claude-w25-rev-a, claude-w25-rev-b), verified against arts. 8.1 and 8.2 and art. 16 of the decree of 6 February 2026: restored the railway alternative (re-arrangement within existing track bundles), Hoppin points, the airport runway condition and motorway service areas, the rainwater wording of art. 8.2, 7°, and the 1 March 2026 date of the 100 m² / 40 m² limits and of item 4°.","LR5 improvement 2026-12-23: after two blind Opus final reviews (claude-w25-rev-a, claude-w25-rev-b), the title now states the art. 8.1 list as exhaustive, with 'whether or not fenced' (al dan niet omheinde) and recreation grounds 'public or not' (al dan niet openbare); the definition of spatially vulnerable areas in VCRO art. 1.1.2, 10° (archived vcro-codex, p-cbd7e860d2a5a3d63def2606), which lists park areas, is added as context for the second condition.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-fe943985-511c-4fdb-a958-933ecbef7313

- inputSha256: `003abd90ca572742e09897ed73f5ee8d8da699c8884c90f1035b7fc5049b21bf`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-aa6658824a85dd3ab06c5467 (cited), foreign-workers-act-1999-recopy-2026-12/p-ba817bd23ce901aabde72907 (cited), foreign-workers-act-1999-recopy-2026-12/p-4013ee0ce472ff1674aa093f (context), foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (context), flemish-chain-liability-page/p-78fbcd76e7e7ca52d4a9e20e (context), flemish-chain-liability-page/p-f96f22644bdd902bb6d1be4d (cited), flemish-chain-liability-page/p-8048b88b1fe9b1be568ec636 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe943985-511c-4fdb-a958-933ecbef7313","kind":"obligation","title":"Chain-liability data under Flemish art. 12/4: each party is a GDPR controller; personal data kept no longer than needed and at most ten years after the appointment ends","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679"},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e7","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"2° [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e10","sourceId":"flemish-chain-liability-page","passageId":"p-f96f22644bdd902bb6d1be4d","quote":"U houdt de documenten bij voor inzage door de inspectiediensten, en dit tot vijf jaar na de samenwerking."},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op"}],"actor":{"text":"The principal, the contractor, the intermediate contractor and the direct contractor or subcontractor, each for the due-diligence data. A natural person who uses a contractor for exclusively private purposes is not covered.","evidenceIds":["e11","e1","e5"]},"action":{"text":"Each acts as controller under GDPR art. 4(7) for the personal data supplied (personal, residence and employment data of the subcontractor's foreign workers and self-employed).","evidenceIds":["e1","e11","e4"]},"conditions":[{"text":"The due-diligence duty for which the data are collected applies where the direct contractor or subcontractor belongs to the risk sectors or risk activities.","evidenceIds":["e9"]}],"exceptions":[{"text":"Art. 12/4, § 1, including the controller and retention rules, does not apply to a principal who is a natural person and uses a contractor for exclusively private purposes.","evidenceIds":["e5"]}],"timing":[{"text":"Keep the data only as long as necessary for the due-diligence purposes, with a maximum of ten years after the appointment of the contractor or subcontractor ends.","evidenceIds":["e2"]},{"text":"This wording applies from 1 January 2026: the decree of 27 June 2025 took effect on that date, and art. 6 of the decree of 27 October 2023, which introduced the retention rule, was postponed from 1 January 2025 to 1 January 2026.","evidenceIds":["e6","e7","e8","e3"]},{"text":"Guidance, not law: the Flemish chain-liability page says that the documents are kept for inspection until five years after the cooperation ends. The Act itself sets only the ten-year maximum.","evidenceIds":["e10","e2"]}],"quantities":[{"text":"Maximum retention: 10 years after the end of the appointment.","evidenceIds":["e2"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 12/4, §1, ninth and tenth paragraphs (the version that applies from 1 January 2026).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","Justel still prints this version of art. 12/4 under the heading 'TOEKOMSTIG RECHT' (e3), although its notes date it from 1 January 2026. A later amendment, by the decree of 19 June 2026 (from 19 July 2026), concerns the risk sectors and activities; which ones the Flemish Government lists is not recorded here.","The Flemish Region variant (Art. X_VLAAMS_GEWEST) is the text read; federal, Walloon and German-speaking variants differ. Directly relevant to Flie's retention design: a ten-year maximum, not a minimum. The legal basis for processing (art. 6 GDPR) and data-subject information duties were not read.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (context by lk-3b7c1a2b-16c3-4d21-9b5f-8bb0c3dba488, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-3b7c1a2b-16c3-4d21-9b5f-8bb0c3dba488, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (context by lk-3b7c1a2b-16c3-4d21-9b5f-8bb0c3dba488, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen;
[2 14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.]2
----------
(1)<BVR 2014-01-17/15, art. 2, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 666, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 38, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>
(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-3b7c1a2b-16c3-4d21-9b5f-8bb0c3dba488, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 2.2.De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° [3 ...]3
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
[5 6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5.
----------
(1)<BVR 2014-01-17/15, art. 3, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 7, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2024-06-07/26, art. 4, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 3. - Handelingen in, aan en bij andere gebouwen dan woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-3b7c1a2b-16c3-4d21-9b5f-8bb0c3dba488, lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 3.1.[2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :
1° [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;
2° [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
2/1° [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;
3° [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]6;
4° [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [1 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]1
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
[1 7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1
[5 7° /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5
8° [5 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [6 vermeld in artikel 12/1.3 van dit besluit]6]5]3;
[5 8° /1 het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken;
[1 10° [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5. [6 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]6;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### flemish-permit-free-acts-decree-2010-07-16 p-8875e1801c927d596c64b197 (context by lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### flemish-permit-free-acts-decree-2010-07-16 p-cc97b77cfc8a04a3df02d513 (cited by lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Artikel 1.1.In dit besluit wordt verstaan onder :
1° achtergevel : gevel die geen voorgevel of zijgevel is;
2° achtertuin : tuingedeelte van het goed dat geen voortuin of zijtuin is;
[1 2° /1. afgebakend zeehavengebied: gebied binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;]1
3° agrarisch gebied in de ruime zin : elk gebied, hoofdzakelijk bestemd voor de landbouw, ook als het onderworpen is aan bijzondere voorwaarden;
[4 3° /0 baangracht: een gracht die parallel loopt met een weg en als prioriteit heeft het hemelwater van de weg [5 ...]5 op te vangen, te infiltreren en af te voeren en die geen ingedeelde waterloop is;]4
3° /1. [5 erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid]5;
[3 3° /2. gebied met middelgrote kans op overstromingen: het als dusdanig vastgestelde gebied, in bijlage IV en V bij het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;]3
4° het goed : het kadastrale perceel of de kadastrale percelen waarop de handelingen betrekking hebben, of, voor de percelen zonder kadastraal nummer, de grond of de gronden waarop de handelingen betrekking hebben;[4 Hierbij worden de aangrenzende kadastrale percelen, die dezelfde eigenaar hebben, beschouwd als deel uitmakend van het goed]4;
5° industriegebied in de ruime zin : elk gebied, bestemd voor industrie en [5 bedrijvigheid]5, ook als het onderworpen is aan bijzondere voorwaarden;
6° niet-overdekte constructies : constructies zonder bouwvolume waarvan de hoogte beperkt is tot 1,5 meter boven het maaiveld;
7° [4 ...]4;
8° open afsluiting : afsluiting in draad of draadgaas;
[5 8° /1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;]5
[3 ...]3
9° Ramsargebied : een gebied dat aangewezen is krachtens de overeenkomst inzake watergebieden die van internationale betekenis zijn, opgemaakt in Ramsar op 2 februari 1971;
10° schuilhok : een eenvoudige constructie, waarin een of meer weidedieren tijdelijk kunnen verblijven. Schuilhokken zijn geenszins uitgerust zoals stallen, die bestemd zijn om dieren permanent te huisvesten;
11° [5 voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels]5;
12° voorgevellijn : de lijn die gevormd wordt door de voorgevel of voorgevels door te trekken tot op de zijgrenzen van het goed;
13° voortuin : gedeelte van het goed dat voor de voorgevellijn [5 of voorgevellijnen]5 van het hoofdgebouw ligt;
```

### flemish-permit-free-acts-decree-2010-07-16 p-5e852954790032a399c3d2f7 (context by lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
14° woongebied in de ruime zin : elk gebied, bestemd voor de oprichting van residentiële woningen, ook als het onderworpen is aan bijzondere voorwaarden;
15° [5 zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw]5;
16° zijtuin : gedeelte van het goed dat ter hoogte van een zijgevel ligt;
[5 16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan]5.
----------
(1)<BVR 2016-07-15/42, art. 1, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2019-04-26/48, art. 95, 014; Inwerkingtreding : 01-01-2019>
(3)<BVR 2022-11-25/07, art. 17, 018; Inwerkingtreding : 01-01-2023>
(4)<BVR 2024-06-07/26, art. 1, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 1, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-51fa6ccb0346625a154e420b (context by lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 12/1.2. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van elektrische laadpalen op of aan bestaande, hoofdzakelijk vergunde of vergund geachte verhardingen.]1
----------
(1)<Ingevoegd bij BVR 2024-06-07/26, art. 20, 021; Inwerkingtreding : 24-08-2024>
```

### flemish-permit-free-acts-decree-2010-07-16 p-2a12e8585c34d665e399bc17 (cited by lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 12/1.3. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter. De lengtebeperking geldt niet als de overwelving gebeurt ten behoeve van de aanleg van vrijliggende fietspaden.]1
----------
(1)<Ingevoegd bij BVR 2026-02-06/03, art. 25, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-4e6044e291c217e782837ec3 (context by lk-47bf749a-49b6-4c09-8f06-f17ebaf9013b)

```text
Art. 12/1.4. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het plaatsen van jachtkansels voor zover aan een van volgende voorwaarden voldaan:
1° plaatsing buiten woongebied;
2° plaatsing op minstens 500 meter verwijderd van een verspreide of geclusterde bewoning buiten woongebied.]1
----------
(1)<Ingevoegd bij BVR 2026-02-06/03, art. 25, 023; Inwerkingtreding : 01-03-2026>
```

### foreign-workers-act-1999-recopy-2026-12 p-dec522fca0e66c93a5707fad (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
Art. 7. De Koning kan, bij een in Ministerraad overlegd besluit de categorieën van buitenlandse werknemers die Hij bepaalt, vrijstellen van de verplichting een arbeidskaart te verkrijgen.
De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen.
Art. 7_DUITSTALIGE_GEMEENSCHAP.
[1 De Regering kan de door haar bepaalde categorieën van buitenlandse werknemers vrijstellen van de verplichting een arbeidskaart te verkrijgen.]1
De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen.
----------
(1)<DDG 2016-04-25/10, art. 50,1°, 006; Inwerkingtreding : 01-01-2016>
HOOFDSTUK IV. - Voorwaarden en nadere regelen tot verkrijging van de arbeidsvergunningen en de arbeidskaarten.
```

### foreign-workers-act-1999-recopy-2026-12 p-4594972da054853359396096 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
Art. 8. § 1. De Koning bepaalt, bij een in Ministerraad overlegd besluit, de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
Hij kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
§ 2. De Koning stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
Hij stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking van de arbeidsvergunningen en van de arbeidskaarten.
§ 3. Het bedrag van de kosten met betrekking tot de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen alsmede het bedrag van de kosten met betrekking tot hun aflevering kunnen het voorwerp uitmaken van forfaitaire vergoedingen te betalen door de aanvrager aan de overheden die respectievelijk belast zijn met de verrichtingen van behandeling en aflevering.
De bedragen van deze forfaitaire vergoedingen worden bepaald door de Koning zonder dat elk van deze bedragen meer mag bedragen dan maximum (12 EUR). <KB 2000-07-20/66, art. 2, 002; Inwerkingtreding : 01-01-2002>
Art. 8_VLAAMS_GEWEST.
§ 1. De Koning bepaalt, bij een in Ministerraad overlegd besluit, de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
Hij kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
§ 2. De Koning stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
Hij stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking van de arbeidsvergunningen en van de arbeidskaarten.
§ 3. [1 De administratieve kosten voor de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen in het kader van de gecombineerde aanvraagprocedure kunnen het voorwerp uitmaken van een forfaitaire vergoeding die de aanvrager betaalt aan de bevoegde overheid.
De Vlaamse Regering legt het bedrag van de forfaitaire vergoeding, vermeld in het eerste lid, vast, de wijze waarop de forfaitaire vergoeding wordt geïnd en de gevolgen van niet-betaling of onvolledige betaling. Het bedrag mag niet hoger zijn dan 250 euro per aanvraag.
Het bedrag van 250 euro, vermeld in het tweede lid, wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar, met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond.
In het eerste lid wordt onder gecombineerde aanvraagprocedure verstaan: elke procedure op basis van een gecombineerde aanvraag die door een onderdaan van een derde land of zijn werkgever wordt ingediend om te worden gemachtigd om op het Belgische grondgebied te verblijven en er te werken, en die tot een beslissing in verband met deze aanvraag leidt]1.
----------
(1)<DVR 2025-12-19/56, art. 125, 023; Inwerkingtreding : 01-01-2026>
Art. 8_DUITSTALIGE_GEMEENSCHAP.
§ 1. [1 De Regering bepaalt]1 de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
[3 Zij]3 kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
```

### foreign-workers-act-1999-recopy-2026-12 p-49e98d93287c3eaf2b61b0dc (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§ 2. [3 De Regering]3 stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
[3 Zij]3 stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking de arbeidsvergunningen en van de arbeidskaarten.
§ 3. Het bedrag van de kosten met betrekking tot de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen alsmede het bedrag van de kosten met betrekking tot hun aflevering kunnen het voorwerp uitmaken van forfaitaire vergoedingen te betalen door de aanvrager aan de overheden die respectievelijk belast zijn met de verrichtingen van behandeling en aflevering.
De bedragen van deze forfaitaire vergoedingen worden bepaald door [3 de Regering]3 zonder dat elk van deze bedragen meer mag bedragen dan maximum [1 200 euro]1.
----------
(1)<DDG 2016-04-25/10, art. 52,1°,7°, 006; Inwerkingtreding : 01-01-2016>
(3)<DDG 2016-04-25/10, art. 41, 006; Inwerkingtreding : 01-01-2016>
HOOFDSTUK V. - Beroep.
```

### flemish-foreign-workers-government-decree-2018 p-13ebbbbe1f5eb66517b2b217 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§ 3. De bezoldiging van de buitenlandse werknemer die met toepassing van artikel 8, § 1, tweede lid, toegelaten wordt tot arbeid voor een periode langer dan een jaar, wordt jaarlijks aangepast conform paragraaf 1, eerste lid, of artikel 17, eerste lid, 1° en 2°, artikel 21, 2°, of artikel 26, 4°.
```

### flemish-foreign-workers-government-decree-2018 p-b31f4a643ff5b5be15228409 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§1. Voor elke aanvraag voor een toelating tot arbeid die is ingediend conform hoofdstuk 9, wordt een retributie betaald.
```

### flemish-foreign-workers-government-decree-2018 p-7183f99049c5bc4a8e593de3 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§2. Een aanvraag zonder of met onvolledige betaling van de retributie, vermeld in paragraaf 1, kan aangevuld worden conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018.
Als de betaling van de retributie, vermeld in paragraaf 1, niet of onvolledig is uitgevoerd binnen de termijn van 15 dagen conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018, wordt de aanvraag afgesloten zonder gevolg.
Geen enkele terugbetaling van de retributie, vermeld in paragraaf 1, is mogelijk.
```

### flemish-foreign-workers-government-decree-2018 p-6bd4a50fcc4d1aa1a226334c (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§3. De minister legt het bedrag van de retributie, vermeld in paragraaf 1, vast. Dat bedrag wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond.
De minister deelt het bedrag van de retributie mee aan de Vlaamse Regering.
```

### flemish-foreign-workers-government-decree-2018 p-9095e199873daac2cc1033a8 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
In dit besluit wordt verstaan onder:
1/1° aangetekend schrijven: een schrijven dat door de bevoegde overheid of de minister ter beschikking wordt gesteld via analoge dragers of via het gemeenschappelijk elektronisch platform als bedoeld in artikel 40 van het samenwerkingsakkoord van 2 februari 2018;
1° arbeidsmarkt: de arbeidsmarkt van het Vlaamse Gewest, het Waalse Gewest en het Brusselse Hoofdstedelijke Gewest, alsook de markt van de lidstaten van de Europese Economische Ruimte;
2° beroepssporters: de sportlui die aangeworven zijn met een arbeidsovereenkomst voor betaalde sportbeoefenaars conform de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars;
3° bevoegde overheid: de dienst economische migratie van het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie, vermeld in artikel 29/1 van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie;
4° detacheren: het tijdelijk uitzenden van de werknemer voor het verrichten van arbeidsprestaties in opdracht van de buitenlandse werkgever voor een gebruiker gevestigd in het Vlaamse Gewest, overeenkomstig artikel 2 van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan;
5° diploma van het hoger onderwijs: alle diploma's, getuigschriften of andere opleidingstitels die uitgereikt zijn door een bevoegde overheid, waarbij het succesvol beëindigen van een postsecundair programma voor hogere studies wordt aangetoond. Het postsecundair programma omvat een geheel van lessen, verstrekt door een onderwijsinstituut dat erkend is als hoger onderwijsinstelling door de staat waarin het instituut is gevestigd, op voorwaarde dat de studies die nodig zijn om het diploma van hoger onderwijs te behalen minstens geleid hebben tot kwalificatie niveau 5;
5° /1 internationaal docent: een persoon met ten minste kwalificatieniveau 7 die onderwijsactiviteiten uitvoert in een erkende hoger onderwijsinstelling;
6° erkende onderzoeksinstelling: de onderzoeksinstelling die erkend is conform titel II van het koninklijk besluit van 8 juni 2007 houdende de voorwaarden voor erkenning van de onderzoeksinstellingen die in het kader van onderzoeksprojecten gastovereenkomsten met onderzoekers uit niet-EU-landen willen afsluiten en tot vaststelling van de voorwaarden waaronder dergelijke gastovereenkomsten kunnen worden afgesloten;
7° gastovereenkomst: een overeenkomst die wordt afgesloten tussen een in België erkende onderzoeksinstelling en een onderzoeker, waarin de onderzoeker zich ertoe verbindt een onderzoeksproject uit te voeren en de onderzoeksinstelling zich ertoe verplicht de onderzoeker als gast te ontvangen;
8° gemiddeld bruto jaarloon: het twaalfvoud van het gemiddeld maandloon van een voltijds tewerkgestelde bediende in België, jaarlijks berekend op basis van gegevens van de Algemene Directie Statistiek van de FOD Economie, en bekendgemaakt door de bevoegde overheid;
9° groep van ondernemingen: het geheel van verbonden en/of geassocieerde vennootschappen als vermeld in artikel 11 en 12 van het Wetboek van vennootschappen;
10° kwalificatie: onderwijskwalificatie en/of beroepskwalificatie zoals bedoeld in hoofdstuk III, afdeling II van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, ingeschaald van niveau 1 tot en met 8 volgens het kwalificatieraamwerk overeenkomstig hoofdstuk IV, afdeling II, II/1 en III van dit decreet, of een kwalificatie uitgereikt na het succesvol beëindigen van een programma ingeschaald in de niveaus van de International Standard Classification of Education 2011;
11° leidinggevend personeel: een lid van het hogere personeel dat belast is met het dagelijks bestuur van de onderneming en gemachtigd is om de werkgever te vertegenwoordigen en te verbinden, en dat tevens leiding geeft aan de onderneming en toezicht houdt op de werkzaamheden van ondergeschikte werknemers;
12° minister: de Vlaamse minister, bevoegd voor het tewerkstellingsbeleid;
13° ...
14° opleiding: het onderricht waardoor kennis en vaardigheden worden verkregen met de bedoeling de brede inzetbaarheid van de werknemer op de arbeidsmarkt rechtstreeks of onrechtstreeks te verbeteren;
15° organisatie: de organisatie vermeld in artikel 3, eerste lid, 3° van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers;
16° samenwerkingsakkoord van 2 februari 2018: het samenwerkingsakkoord van 2 februari 2018 tussen de Federale Staat, het Waals Gewest, het Vlaams Gewest, het Brussels-Hoofdstedelijk Gewest en de Duitstalige Gemeenschap met betrekking tot de coördinatie tussen het beleid inzake de toelatingen tot arbeid en het beleid inzake de verblijfsvergunningen en inzake de normen betreffende de tewerkstelling en het verblijf van buitenlandse arbeidskrachten;
17° schouwspelartiest: de persoon die het beroep, vermeld in artikel 1bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, uitoefent;
```

### flemish-foreign-workers-amendment-2025-11-28 p-88847a971819fdff33d935a8 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
De aanvragen voor een toelating tot arbeid die zijn ingediend uiterlijk op 31 december 2025, worden beoordeeld conform de bepalingen van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, zoals van kracht vóór 1 januari 2026.
De toelatingen tot arbeid die toegekend zijn met toepassing van artikel 18, §1, van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers vóór 1 januari 2026, blijven geldig totdat ze verstrijken. Aanvragen tot hernieuwing van die toelating die zijn ingediend door dezelfde werkgever voor dezelfde functie, worden beoordeeld op basis van de bepalingen zoals van kracht vóór 1 januari 2026.
```

### flemish-foreign-workers-amendment-2025-11-28 p-616c26cb9ca9badcb08aaee4 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
Dit besluit treedt in werking op 1 januari 2026, met uitzondering van de artikelen 9, 13 en 15, die in werking treden op een datum die de Vlaamse minister, bevoegd voor werk, bepaalt.
```

### flemish-foreign-workers-amendment-2025-11-28 p-1cb06ef3ec676e4edf2e9a00 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-foreign-workers-amendment-2025-11-28 p-5533ae5c89863ea47011bbd6 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
Aan artikel 76, §2, van hetzelfde besluit wordt een tweede lid toegevoegd, dat luidt als volgt:
“Met toepassing van het eerste lid wordt een toelating tot arbeid voor een middengeschoolde functie uitgereikt op basis van artikel 18, als de werknemer niet ingeschaald wordt als ongeschoolde arbeidskracht.”.
```

### flemish-foreign-workers-amendment-2025-11-28 p-47b1d0ee248eade9acd388ac (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt een hoofdstuk 12/1, dat bestaat uit artikel 81/1, ingevoegd, dat luidt als volgt:
“Hoofdstuk 12/1. Retributie
Art. 81/1. §1. Voor elke aanvraag voor een toelating tot arbeid die is ingediend conform hoofdstuk 9, wordt een retributie betaald.
```

### flemish-foreign-workers-amendment-2025-11-28 p-1eb848b5d239b28d6db44e24 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§2. Een aanvraag zonder of met onvolledige betaling van de retributie, vermeld in paragraaf 1, kan aangevuld worden conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018.
Als de betaling van de retributie, vermeld in paragraaf 1, niet of onvolledig is uitgevoerd binnen de termijn van 15 dagen conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018, wordt de aanvraag afgesloten zonder gevolg.
Geen enkele terugbetaling van de retributie, vermeld in paragraaf 1, is mogelijk.
```

### flemish-permit-free-acts-decree-2010-07-16 p-3709dc3476f70a80f8c7b245 (context by lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77)

```text
Art. 5.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies, in agrarisch gebied in de ruime zin als aan al de volgende voorwaarden voldaan is:
1° de constructies staan in functie van de professionele teelt van landbouwgewassen of van de professionele veeteelt;
2° het betreft geen gebouwen [4 ...]4;
3° de constructies worden opgericht binnen een straal van dertig meter van een hoofdzakelijk vergund of vergund geacht landbouwbedrijfsgebouw;
4° de van vergunning vrijgestelde constructies zijn niet groter dan 100 vierkante meter per goed;
5° de constructies liggen op minstens vijf meter van de zijdelingse en achterste perceelsgrenzen;
6° de constructies zijn niet hoger dan tien meter;
7° de constructies liggen niet voor de rooilijn;
8° de handelingen gaan niet gepaard met een ontbossing;
9° [3 ...]3.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 16, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 12, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2024-06-07/26, art. 11, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 6. - Groen
```

### flemish-permit-free-acts-decree-2010-07-16 p-a849d529521069655837167a (cited by lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77)

```text
Art. 6.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor :
1° het vellen van hoogstammige bomen, op voorwaarde dat aan al de volgende vereisten voldaan is :
a) ze maken geen deel uit van een bos;
b) ze liggen in een woongebied in de ruime zin, in een agrarisch gebied in de ruime zin of in een industriegebied in de ruime zin, en niet in een woonparkgebied;
c) ze liggen binnen een straal van maximaal 15 meter rondom de vergunde woning, de vergunde landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de vergunde bedrijfswoning of bedrijfsgebouwen;
[3 d) ze liggen niet op openbaar domein;]3
2° het vellen van alleenstaande hoogstammige bomen of van enkele bomen in lijnverband omwille van acuut gevaar [5 voor gebouwen of voor derden door het risico op omvallen van de boom of bomen]5 en na voorafgaande schriftelijke instemming van [1 de burgemeester]1;
3° het vellen van hoogstammige bomen, gelegen op terreinen waarvoor een door de bevoegde overheid of bevoegde administratie(s) goedgekeurd beheersplan of beheersvisie bestaat op basis van de milieu- en natuurwetgeving, als het vellen van de hoogstammige bomen als activiteit in dat beheersplan of beheersvisie is opgenomen;
[1 4° het vellen van hoogstammige bomen die deel uitmaken van systemen voor grondgebruik waarbij de teelt van bomen wordt gecombineerd met landbouw op dezelfde grond, toegepast op een perceel landbouwgrond als vermeld in artikel 2, 12°, van het decreet van 22 december 2006 houdende inrichting van een gemeenschappelijke identificatie van landbouwers, exploitaties en landbouwgrond in het kader van het meststoffenbeleid en van het landbouwbeleid en waarvan de aanmelding via de verzamelaanvraag en het aanplanten van de bomen is gedaan na 1 juni 2012;
5° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de leidingbeheerder:
a) in de beschermde of voorbehouden zone aan weerszijden van bestaande ondergrondse vervoersinstallaties voor gas of vloeistof;
b) in de veiligheidsstrook van 25 meter aan weerszijden van bestaande bovengrondse hoogspanningslijnen;
c) in de veiligheidsstrook van vijf meter aan weerszijden van bestaande ondergrondse hoogspanningslijnen;
6° [4 het vellen van hoogstammige bomen die geen deel uitmaken van een bos, door of op verzoek van de spoorwegbeheerder, als de beplanting in strijd is met artikel 20 van de wet van 27 april 2018 op de politie van de spoorwegen]4;
7° het vellen van hoogstammige bomen die geen deel uitmaken van een bos, op openbaar domein, mits in de onmiddellijke omgeving in het eerstvolgende plantseizoen een heraanplanting gebeurt.]1
[4 In het eerste lid wordt verstaan onder hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft.]4
----------
(1)<BVR 2016-07-15/42, art. 17, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 671, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 13, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b230a92c460bcded3c909a33 (cited by lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77)

```text
(4)<BVR 2024-06-07/26, art. 12, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 12, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8a1a9646209826ab67b87e4e (context by lk-bcaa8a46-2b3d-4b19-be6b-36e92857ac77)

```text
Art. 6.2.[1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor volgende handelingen:
1° [7 het aanleggen, vervangen of herinrichten van perceelsopritten, met inbegrip van de eventueel daarvoor strikt noodzakelijke overwelving of inbuizing van grachten met een maximum van één overwelving of inbuizing per goed of landbouwgoed. De lengte van de overwelving of inbuizing bedraagt maximaal tien meter, als de aanliggende weg een rijbaanbreedte heeft die kleiner is dan vier meter, en maximaal 7,50 meter in de andere gevallen. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter]7;]5
2° [5 ...]5 [6 het aanleggen [7 ...]7, openleggen, herprofileren of geheel of gedeeltelijk dempen van grachten, als de bodem van de gracht die wordt aangelegd niet dieper is dan 1,5 meter, gemeten vanaf het maaiveld. [7 ...]7;]6
3° het uitvoeren van reliëfwijzigingen van minder dan een meter [6 hoogte]6 [4 ...]4;
4° het plaatsen of herinrichten van kleinschalige toeristisch-recreatieve infrastructuur zoals zitbanken, picknicktafels, vuilbakken, fietsenrekken, speeltoestellen, infopanelen en infokiosken;
5° het plaatsen of herinrichten van kleinschalige faunavoorzieningen;
6° het aanleggen of herinrichten van infiltratie- of buffervoorzieningen met een maximale oppervlakte van 100 vierkante meter;
7° het aanleggen of herinrichten van poelen in functie van natuur- of landschapsbeheer met een maximale oppervlakte van 100 vierkante meter [6 ;]6
[6 8° het plaatsen of wijzigen van open afsluitingen.]6
De vrijstelling, vermeld in het eerste lid, geldt alleen voor handelingen ter uitvoering van:
1° een ingesteld landinrichtingsproject als vermeld in artikel 3.1.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
2° een ingesteld natuurinrichtingsproject als vermeld in artikel 47 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
3° een vastgestelde inrichtingsnota als vermeld in artikel 4.2.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
4° een project als vermeld in artikel 7.2.5 van het decreet van 28 maart 2014 betreffende de landinrichting;
5° een nuttig verklaarde ruilverkaveling met toepassing van artikel 11 van de wet van 22 juli 1970 op de ruilverkaveling van landeigendommen uit kracht van de wet;
6° een ingestelde gebruiksruil of daarop volgende ruilverkaveling met toepassing van artikel 2 van de wet van 12 juli 1976 houdende bijzondere maatregelen inzake ruilverkaveling van landeigendommen uit kracht van de wet bij de uitvoering van grote infrastructuurwerken;
7° een nuttig verklaarde ruilverkaveling met toepassing van artikel 14 van de wet van 10 januari 1978 houdende bijzondere maatregelen inzake ruilverkaveling van landeigendommen in der minne;
8° een goedgekeurd beheersplan op basis van artikel 43 van het Bosdecreet van 13 juni 1990;
9° een goedgekeurd beheersplan op basis van artikel 34 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
10° een goedgekeurd beheersplan zoals bedoeld in artikel 8.1.1. of artikel 8.1.3. van het Onroerenderfgoeddecreet van 12 juli 2013;]1
```

### flemish-permit-free-acts-decree-2010-07-16 p-477e9be3f82bd2897ab5a1a6 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 7.5.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het tijdelijk gebruiken van een terrein om op te kamperen in het kader van een evenement of door georganiseerde groepen kampeerders die onder toezicht van een of meer begeleiders staan als aan al de volgende voorwaarden is voldaan:
1° een maximale duur van vier periodes van dertig aaneengesloten dagen per kalenderjaar wordt niet overschreden. Op de eerste dag van het gebruik begint de periode van dertig dagen te lopen, ongeacht of het gebruik de volle dertig dagen gebeurt. De periodes van dertig dagen kunnen aaneengesloten zijn, maar overlappen elkaar niet;
2° het terrein ligt niet in een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
3° het gebruik brengt de verwezenlijking van de algemene bestemming van het gebied niet in het gedrang;
4° het gebruik gaat niet gepaard met een ontbossing, een wijziging van vegetatie of kleine landschapselementen, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 23, 008; Inwerkingtreding : 01-04-2017>
(2)<BVR 2018-09-28/07, art. 17, 012; Inwerkingtreding : 22-11-2018>
HOOFDSTUK 8. - Wijzigingen van al ingerichte terreinen
```

### flemish-permit-free-acts-decree-2010-07-16 p-f52c36f1694baf6daa770830 (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.1.Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de herinrichting van de volgende [1 al dan niet omheinde]1 terreinen, als er [4 geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter]4 opgericht worden en als de herinrichting eigen is aan de functie van het terrein :
1° openbare begraafplaatsen,
2° openbare parken, openbare groenzones en publiek toegankelijke dierentuinen;
3° al dan niet openbare terreinen voor recreatie;
4° [4 openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat]4;
[3 4° /1 openbare carpoolparkings, park-and-ride parkings en Hoppinpunten;]3
5° sportterreinen;
6° terreinen voor waterzuivering, met inbegrip van de installaties;
7° terreinen [1 ondergrondse of bovengrondse]1 met installaties voor de productie, het transport en de distributie van drinkwater, elektriciteit of aardgas;
8° luchthavens als de start- of landingsbaan niet gewijzigd wordt;
[1 9° dienstenzones langs autosnelwegen.]1
----------
(1)<BVR 2016-07-15/42, art. 24, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 677, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2024-06-07/26, art. 15, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 16, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-0b1acf7eddd53505303ef8b3 (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.2.De vrijstelling, vermeld in artikel 8.1, geldt alleen als de handelingen voldoen aan de volgende voorwaarden :
1° de bestaande terreinen, gebouwen, constructies en verhardingen zijn hoofdzakelijk vergund of vergund geacht;
2° het terrein wordt niet uitgebreid en de [7 bestaande buffer- en groenzones rond het terrein blijven behouden]7;
3° er wordt geen vergunningsplichtige functiewijziging uitgevoerd;
4° [4 de handelingen betreffen niet het slopen of verwijderen van gebouwen, met uitzondering van het slopen of verwijderen, vermeld in hoofdstuk 13]4;
5° de handelingen zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
6° de handelingen gaan niet gepaard met een ontbossing, een aanmerkelijke reliëfwijziging of een wijziging van waterlichamen.
7° [3 [5 het hemelwater dat op de gebouwen, constructies en verhardingen valt, [6 wordt niet afgevoerd van het eigen terrein]6 ]5]3
8° [3 ...]3
----------
(1)<BVR 2014-01-17/15, art. 8, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 25, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2018-09-28/07, art. 18, 012; Inwerkingtreding : 22-11-2018>
(5)<BVR 2023-02-10/14, art. 17, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 16, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 17, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-aa137cd6d2f0c5231ed05703 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Art. 8.3.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor het optrekken van installaties en gebouwen van militair strategisch belang in gebieden die op de plannen van aanleg of op de uitvoeringsplannen aangegeven zijn als militair domein.
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de aanleg van leidingen van militair strategisch belang en hun aanhorigheden.]2
[3 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het optrekken van installaties van militair strategisch belang, door of in opdracht van de militaire overheid, gericht op de verdediging van belangrijke infrastructuur.]3
----------
(1)<BVR 2015-11-27/29, art. 679, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2018-09-28/07, art. 19, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 18, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-f3dd292e2fedd6f569638292 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 7.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 28 september 2018 en gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “handelingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
2° in het tweede lid worden tussen de woorden “van vergunning vrijgestelde” en het woord “verbouwingen” de woorden “of niet vergunningsplichtige“ ingevoegd;
3° in het tweede lid, 2°, worden na de woorden “vrijgesteld zijn van vergunning” de woorden “of niet vergunningsplichtig zijn“ ingevoegd.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c76b5aa119c5162bef01dd2b (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 8.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 17 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in de aanhef worden de woorden “geen gebouwen” vervangen door de woorden “geen overdekte constructies, groter dan 100 vierkante meter of gebouwen, groter dan 40 vierkante meter”;
2° punt 4° wordt vervangen door wat volgt:
“4° openbaar spoorwegdomein, als het aantal sporen niet vermeerderd wordt of als het om de herinrichting van sporen binnen bestaande spoorbundels gaat;“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-1b0e006bf276bf16a4b3df62 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
In artikel 8.2, 2°, van hetzelfde besluit worden de woorden “bestaande bufferzones blijven behouden” vervangen door de woorden “bestaande buffer- en groenzones rond het terrein blijven behouden”.
```

### vcro-codex p-261f462533f1b4e97905c671 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
Voor de toepassing van deze codex wordt verstaan onder :
1° afschrift : een fotokopie of een digitale kopie;
2° ...
3° beveiligde zending : één van de hiernavolgende betekeningswijzen :
a) een aangetekend schrijven,
b) een afgifte tegen ontvangstbewijs,
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
4° departement: het Departement Omgeving;
4°/0 dienst bevoegd voor veiligheidsrapportage: de administratie, vermeld in artikel 4/1.1.1, eerste lid, 2°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
4° /1 effectbeoordeling : de effectonderzoeken en effectrapportages die noodzakelijk zijn om een ruimtelijk uitvoeringsplan te onderbouwen, of als ondersteuning voor de te nemen beslissingen;
4° /2 erkennings-, rangschikkings- en beschermingsbesluiten inzake onroerend erfgoed : de erkennings-, rangschikkings- en beschermingsbesluiten, genomen met toepassing van de wet van 7 augustus 1931 op het behoud van monumenten en landschappen, het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg en het Onroerenderfgoeddecreet van 12 juli 2013;
5° functie : het feitelijk gebruik van een onroerend goed of een gedeelte daarvan;
6° grondruilplan : het grondruilplan, vermeld in artikel 2.1.65 van het decreet van 28 maart 2014 betreffende de landinrichting;
7° handelingen : werkzaamheden, wijzigingen of activiteiten met ruimtelijke implicaties;
8° herverkaveling uit kracht van wet met planologische ruil : de herverkaveling uit kracht van wet met planologische ruil, vermeld in artikel 2.1.61 van het decreet van 28 maart 2014 betreffende de landinrichting;
8°/1 kwaliteitsbeoordeling:
a) in geval van een milieueffectrapportage: de beoordeling van het milieueffectrapport door het Vlaams expertisecentrum m.e.r., waarin wordt beoordeeld of het milieueffectrapport voldoet aan de essentiële kenmerken, vermeld in artikel 4.2.1, tweede lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, door over de inhoudsafbakening van het milieueffect-rapport te adviseren en het milieueffectrapport daaraan te toet-sen;
b) in geval van een veiligheidsrapportage: de beoordeling van de vei-ligheidsrapportage door de dienst, bevoegd voor veiligheidsrappor-tage, waarin wordt beoordeeld of de veiligheidsrapportage voldoet aan de essentiële kenmerken, vermeld in artikel 4/1.1.3, tweede lid, van het voormelde decreet, door:
1) vast te stellen dat geen ruimtelijk veiligheidsrapport vereist is;
2) de inhoudsafbakening van het ruimtelijk veiligheidsrapport te bepalen en het ruimtelijk veiligheidsrapport daaraan te toetsen;
```

### vcro-codex p-cbd7e860d2a5a3d63def2606 (cited by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
8° /2 landcommissie: een landcommissie als vermeld in artikel 2.2.1 van het decreet van 28 maart 2014 betreffende de landinrichting;
9° plan van aanleg : een gewestplan, een algemeen plan van aanleg of een bijzonder plan van aanleg;
9° /1 projectbesluit : een besluit als vermeld in artikel 2, 10°, van het decreet van 25 april 2014 betreffende complexe projecten;
9° /2 rooilijn: de scheiding tussen de openbare weg en de aangelande eigendommen, vermeld in het decreet van 8 mei 2009 houdende vaststelling en realisatie van de gewestelijke rooilijnen en het decreet van 3 mei 2019 houdende de gemeentewegen;
9° /3 rooilijnplan: een plan houdende de vaststelling van de rooilijn als vermeld in het decreet van 8 mei 2009 houdende vaststelling en realisatie van de gewestelijke rooilijnen en het decreet van 3 mei 2019 houdende de gemeentewegen;
10° ruimtelijk kwetsbare gebieden :
a) de volgende gebieden, aangewezen op plannen van aanleg :
1) agrarische gebieden met ecologisch belang,
2) agrarische gebieden met ecologische waarde,
3) bosgebieden,
4) brongebieden,
5) groengebieden,
6) natuurgebieden,
7) natuurgebieden met wetenschappelijke waarde,
8) natuurontwikkelingsgebieden,
9) natuurreservaten,
10) overstromingsgebieden,
11) parkgebieden,
12) valleigebieden,
b) de volgende gebieden, aangewezen op ruimtelijke uitvoeringsplannen:
```

### vcro-codex p-18adde10734ce595d8e147f5 (context by lk-c2687d0a-492a-4e32-97b2-782ba483e9da)

```text
1) gebieden sorterend onder de categorie van gebiedsaanduiding bos;
2) gebieden sorterend onder de subcategorie van gebiedsaanduiding parkgebied;
3) gebieden sorterend onder de categorie van gebiedsaanduiding reservaat en natuur;
4) agrarische gebieden met ecologisch belang
c) het Vlaams Ecologisch Netwerk, bestaande uit de gebiedscategorieën Grote Eenheden Natuur en Grote Eenheden Natuur in Ontwikkeling, vermeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu,
d) de beschermde duingebieden en de voor het duingebied belangrijke landbouwgebieden, aangeduid krachtens artikel 52, § 1, van de wet van 12 juli 1973 op het natuurbehoud;
11° stedenbouwkundige ambtenaar : de gewestelijke, de provinciale of de gemeentelijke stedenbouwkundige ambtenaar die bevoegd is voor het geografische gebied waarop zijn taken vermeld in deze codex betrekking hebben;
12° ...;
13° stedenbouwkundig voorschrift: een reglementaire bepaling, opgenomen in:
a) een ruimtelijk uitvoeringsplan;
b) een plan van aanleg;
c) een stedenbouwkundige verordening, of een bouwverordening vastgelegd op grond van het decreet betreffende de ruimtelijke ordening, gecoördineerd op 22 oktober 1996;
d) het herkenbare onderdeel van een projectbesluit dat geldt als ruimtelijk uitvoeringsplan;
14° strategische adviesraad : de strategische adviesraad, opgericht bij het decreet van 10 maart 2006 houdende de oprichting van de strategische adviesraad Ruimtelijke Ordening - Onroerend Erfgoed;
15° (sub)categorie van gebiedsaanduiding : een generieke gebiedsbestemming, vermeld in artikel 2.2.6, § 2;
16° Vlaamse Belastingdienst : de gewestelijke administratie, bevoegd voor de inning en invordering van de Vlaamse belastingen;
16°/1 Vlaams expertisecentrum m.e.r.: het Vlaams expertisecentrum m.e.r., vermeld in artikel 4.1.1, 19°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
17° Vlaamse Grondenbank : afdeling van de Vlaamse Landmaatschappij, opgericht volgens het decreet van 16 juni 2006 betreffende de oprichting van de Vlaamse Grondenbank en houdende wijziging van diverse bepalingen.
18° voorkeursbesluit : een besluit als vermeld in artikel 2, 19°, van het decreet van 25 april 2014 betreffende complexe projecten;
19° woonreservegebied: een gebied dat ressorteert onder:
```

### foreign-workers-act-1999-recopy-2026-12 p-aa6658824a85dd3ab06c5467 (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313; excerpt; retrieve the complete passage with source.passages)

```text
[... 1575 characters before]
 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2° de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1° [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. [5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorieën van gegevens aanbrengen door de rechtstreekse [4 aannemer of]4 onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8°, van het voormelde decreet.]3
```

### foreign-workers-act-1999-recopy-2026-12 p-ba817bd23ce901aabde72907 (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, spreken [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4.
[4 De opdrachtgever, de aannemer en de intermediaire aannemer]4 die voldoen aan de voorwaarden, vermeld in het tweede lid, 1° en 2°, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden.]4
§ 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
§ 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, § 1, en artikel 12/2 van deze wet, en in artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een vergoeding ten bedrage van het loon dat de seizoenarbeider had moeten ontvangen.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 73, 020; Inwerkingtreding : 16-04-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-4013ee0ce472ff1674aa093f (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 12/5_VLAAMS_GEWEST.[1 § 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van één maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van één maand tot drie jaar.
§ 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
§ 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
§ 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 § 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van één maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van één maand tot drie jaar.
§ 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
§ 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
§ 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-641e02ebc1b9fee0abafb6a3 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1° de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten de aannemer en de intermediaire aannemer de volgende categorieën van gegevens aanbrengen door de rechtstreekse onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8°, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1° en 2°, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de onderaannemer.]3
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-chain-liability-page p-78fbcd76e7e7ca52d4a9e20e (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Controleer of het niet om duidelijk vervalste documenten gaat en kijk de geldigheidsdatum na
U hoeft de authenticiteit van de documenten niet te beoordelen. Wel maakt u de inschatting of het om echte documenten gaat (en geen duidelijke vervalsingen) en kijkt u de geldigheidsdatum na. Overduidelijke vervalsingen of ongeldige documenten worden gelijkgesteld met het ontbreken van die documenten.
Stap 6
```

### flemish-chain-liability-page p-f96f22644bdd902bb6d1be4d (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Bewaar de documenten tot vijf jaar na samenwerking
U houdt de documenten bij voor inzage door de inspectiediensten, en dit tot vijf jaar na de samenwerking.
Stap 7
```

### flemish-chain-liability-page p-8048b88b1fe9b1be568ec636 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Meld ontbrekende, duidelijk vervalste of ongeldige documenten
Ontbreken bepaalde documenten of gaat het om duidelijk vervalste of ongeldige documenten? Neem dan contact op met uw (onder)aannemer om de correcte documenten te bezorgen.
Reageert uw (onder)aannemer niet op uw vraag? Meld dit dan bij de Vlaamse Sociale Inspectie via het meldloket. Enkel zo hebt u voldaan aan de zorgvuldigheidsplicht en kunt u niet langer aansprakelijk worden gesteld.
Voldoen aan de zorgvuldigheidsplicht is niet verplicht, maar wordt sterk aangeraden. Wanneer u erop vertrouwt dat uw (onder)aannemer geen inbreuken zal plegen, kunt u ervoor kiezen om niets op te vragen. U bent dan wel aansprakelijk als uw rechtstreekse (onder)aannemer wordt betrapt op het tewerkstellen van illegaal verblijvende derdelanders. In dat geval riskeert u een strafrechtelijke vervolging of een administratieve geldboete.
Voldoen aan de zorgvuldigheidsplicht heeft als voordeel dat u uw aansprakelijkheid vermijdt, de eerlijke concurrentie wordt bevorderd en u uw steentje bijdraagt in de strijd tegen illegale tewerkstelling.
```

