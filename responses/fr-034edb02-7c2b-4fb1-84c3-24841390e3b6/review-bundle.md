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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at d2df53afb6fead07ef2df400852e67676921ab30"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at d2df53afb6fead07ef2df400852e67676921ab30"
 }
]
```

## lk-114e576b-95e3-44c8-9d69-bb2584b846f1

- inputSha256: `4c7ef4b117b11d48178f1247106ef46edda65366508979104dc6d97face95f02`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-3bc4777ca9ec8fd289f150cf (context), eu-ai-act-regulation-2024-1689/p-3bc31c3def1d257afeaf7bcd (cited), eu-ai-act-regulation-2024-1689/p-b7ba3d47d672815bd23ab72c (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-114e576b-95e3-44c8-9d69-bb2584b846f1","kind":"obligation","title":"High-risk AI instructions: human oversight and log mechanisms","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc31c3def1d257afeaf7bcd","quote":"de in artikel 14 bedoelde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van de AI-systemen met een hoog risico door gebruiksverantwoordelijken te vergemakkelijken;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc31c3def1d257afeaf7bcd","quote":"in voorkomend geval, een beschrijving van de mechanismen in het AI-systeem met een hoog risico die gebruiksverantwoordelijken in staat stellen de logs naar behoren te verzamelen, op te slaan en te interpreteren overeenkomstig artikel 12."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Provider preparing the instructions under article 13.","evidenceIds":["e1"]},"action":{"text":"Describe human oversight measures and technical measures facilitating output interpretation.","evidenceIds":["e1"]},"conditions":[{"text":"Where applicable, describe mechanisms enabling deployers to collect, store and interpret logs properly under article 12.","evidenceIds":["e2"]}],"limitations":["Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e3","e4","e5"],"note":"Future rule. Article 13 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"SPLIT","reason":"Art. 13(3)(d) and (f) are separate items of the minimum content of the instructions for use; (f) applies only where applicable. Successors: lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0 (human oversight measures, art. 13(3)(d)); lk-1ec25fc7-7832-45f1-b4fd-655390489b0c (log mechanisms, art. 13(3)(f)).","successorIds":["lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0","lk-1ec25fc7-7832-45f1-b4fd-655390489b0c"]}}
```

## lk-1ec25fc7-7832-45f1-b4fd-655390489b0c

- inputSha256: `cbf2c5f27e45f915c1450ac728dd24685b498a46b87449ebc49a597f949fe36a`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-eb2bbbc00ded8eca79a25f1b (context), eu-ai-act-regulation-2024-1689/p-3bc4777ca9ec8fd289f150cf (cited), eu-ai-act-regulation-2024-1689/p-3bc31c3def1d257afeaf7bcd (cited), eu-ai-act-regulation-2024-1689/p-b7ba3d47d672815bd23ab72c (context), eu-ai-act-regulation-2024-1689/p-82ba88da3531e9da3a7030a8 (context), eu-ai-act-regulation-2024-1689/p-9c31354c79407ae58bee5cbb (cited), eu-ai-act-regulation-2024-1689/p-1aaf89203c2be396e0ded12f (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ec25fc7-7832-45f1-b4fd-655390489b0c","kind":"obligation","title":"AI Act art. 13(3)(f): where applicable, the instructions for use of a high-risk AI system describe the mechanisms that let deployers properly collect, store and interpret the logs in accordance with art. 12 (from 2 December 2027 for Annex III systems and from 2 August 2028 for art. 6(1) systems under Annex I Section A; not for art. 6(1) systems under Annex I Section B)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc4777ca9ec8fd289f150cf","quote":"AI-systemen met een hoog risico gaan vergezeld van gebruiksinstructies in een passend digitaal of ander formaat dat beknopte, volledige, juiste en duidelijke informatie bevat die relevant, toegankelijk en begrijpelijk is voor gebruiksverantwoordelijken."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc4777ca9ec8fd289f150cf","quote":"De gebruiksinstructies bevatten ten minste de volgende gegevens:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc31c3def1d257afeaf7bcd","quote":"in voorkomend geval, een beschrijving van de mechanismen in het AI-systeem met een hoog risico die gebruiksverantwoordelijken in staat stellen de logs naar behoren te verzamelen, op te slaan en te interpreteren overeenkomstig artikel 12."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"Aanbieders van AI-systemen met een hoog risico:"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"zorgen ervoor dat hun AI-systemen met een hoog risico in overeenstemming zijn met de eisen van afdeling 2;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e15","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e16","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e17","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"The provider of a high-risk AI system: art. 13 is worded as a requirement of the system, and art. 16(a) obliges providers to ensure that their high-risk systems comply with the requirements of Chapter III, Section 2, which includes art. 13.","evidenceIds":["e4","e5"]},"action":{"text":"Where applicable, include in the instructions for use a description of the mechanisms included within the high-risk AI system that allow deployers to properly collect, store and interpret the logs in accordance with art. 12.","evidenceIds":["e3"]},"conditions":[{"text":"The AI system is high-risk. It must be accompanied by instructions for use in an appropriate digital or other format with concise, complete, correct and clear information that is relevant, accessible and comprehensible to deployers (art. 13(2)); this item is one of the minimum contents of those instructions listed in art. 13(3).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Does not apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B: to those, only art. 6(1), art. 60a and arts. 102 to 112 apply (art. 2(2)), so not art. 13. Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21).","evidenceIds":["e6","e7","e8"]},{"text":"For systems that are high-risk under art. 6(1), the requirements and obligations of arts. 9 to 15 and 17 to 25, art. 13 included, may be limited where and in so far as the Annex I Section A legislation contains requirements or obligations with an equivalent or higher level of protection of health, safety or fundamental rights and the limitation does not affect the general level of protection of the Regulation; the Commission is to specify this in delegated acts by 2 August 2027 (art. 2(13)). No such delegated act is archived, so whether art. 13 is limited for a given system is unknown.","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under art. 6(1) and Annex I (art. 113, third paragraph, point (c)); of the latter, only systems related to products under the Annex I Section A legislation are covered, as art. 2(2) excludes those under Section B. Not yet applicable on 26 December 2026.","evidenceIds":["e13","e14","e15","e6"]},{"text":"High-risk systems placed on the market or put into service before the Chapter III application date of art. 113 are covered only if their design changes significantly from that date; providers and deployers of high-risk systems intended to be used by public authorities take the necessary steps to comply by 2 August 2030 (art. 111(2)).","evidenceIds":["e16","e17"]}],"limitations":["Read in the archived Dutch consolidated text of Regulation (EU) 2024/1689 of 27 July 2026, which incorporates Regulation (EU) 2026/1744 (M1); the authentic Official Journal texts and later amendments were not read. Whether a given system is high-risk (art. 6) is not decided here, and no classification of Flie as high-risk is inferred.","Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-114e576b-95e3-44c8-9d69-bb2584b846f1","evidenceIds":["e3"],"note":"Atomic successor: art. 13(3)(f), log mechanisms in the instructions for use."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e13","e14","e15","e6"],"note":"Future rule. Art. 13 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Section 2. Under Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744, Chapter III, Sections 1 to 3, apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), the rule does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers Annex III systems and Annex I Section A systems, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38

- inputSha256: `ebac69153ee99bdeac4187114c3873dc576c6e901e6824e99e7f8f5400290526`
- dependencyDigests: `{"lk-6c5dc037-b705-427f-8f03-b11022e533e9": "823fe4d6ad0f296b8372dbd86d2cf4a0fe80c73a507a93028fdc1e3b10398cca", "lk-cdaeb6f4-2a51-4a61-bc7d-521946c9dd08": "4914885ba6a8a1965959d0095ea6124027fcbceef46a22b868e3c33c7029e997"}`
- passages: eu-ai-act-regulation-2024-1689/p-9ec2b25be323a5c69b79e1f6 (context), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (cited), eu-ai-act-regulation-2024-1689/p-1c95c6f70291caf1e55973c9 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38","kind":"exception","title":"AI Act art. 10(6): for high-risk AI systems developed without AI-model training techniques, the data-governance and quality rules of art. 10(2) to (4) apply only to the testing datasets (from 2 December 2027 for Annex III systems and from 2 August 2028 for art. 6(1) systems under Annex I Section A; not for art. 6(1) systems under Annex I Section B)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1e646a810cbb6185380a119d","quote":"Voor de ontwikkeling van AI-systemen met een hoog risico die geen technieken voor de training van AI-modellen gebruiken, zijn de leden 2, 3 en 4 van dit artikel en artikel 4 bis, lid 1, uitsluitend van toepassing op de datasets voor tests."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"Providers developing high-risk AI without AI-model training techniques.","evidenceIds":["e1"]},"action":{"text":"Apply the specified data-governance and quality provisions only to test datasets under article 10(6).","evidenceIds":["e1"]},"exceptions":[{"text":"Does not apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B: to those, only art. 6(1), art. 60a and arts. 102 to 112 apply (art. 2(2)), so not art. 10(6). Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21).","evidenceIds":["e5","e6","e7"]},{"text":"For systems that are high-risk under art. 6(1), the requirements and obligations of arts. 9 to 15 and 17 to 25, art. 10(6) included, may be limited where and in so far as the Annex I Section A legislation contains requirements or obligations with an equivalent or higher level of protection of health, safety or fundamental rights and the limitation does not affect the general level of protection of the Regulation; the Commission is to specify this in delegated acts by 2 August 2027 (art. 2(13)). No such delegated act is archived, so whether art. 10(6) is limited for a given system is unknown.","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under art. 6(1) and Annex I (art. 113, third paragraph, point (c)); of the latter, only systems related to products under the Annex I Section A legislation are covered, as art. 2(2) excludes those under Section B. Not yet applicable on 26 December 2026.","evidenceIds":["e2","e3","e4","e5"]},{"text":"High-risk systems placed on the market or put into service before the Chapter III application date of art. 113 are covered only if their design changes significantly from that date; providers and deployers of high-risk systems intended to be used by public authorities take the necessary steps to comply by 2 August 2030 (art. 111(2)).","evidenceIds":["e12","e13"]}],"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. No legal classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-cdaeb6f4-2a51-4a61-bc7d-521946c9dd08","evidenceIds":["e1"],"note":"Art. 10(6) limits the data governance practices of art. 10(2) to the testing datasets for systems developed without AI-model training techniques."},{"type":"EXCEPTION_TO","target":"lk-6c5dc037-b705-427f-8f03-b11022e533e9","evidenceIds":["e1"],"note":"Art. 10(6) limits the dataset quality criteria of art. 10(3) to the testing datasets for systems developed without AI-model training techniques."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4","e5"],"note":"Future rule. Art. 10(6) of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Section 2. Under Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744, Chapter III, Sections 1 to 3, apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), the rule does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers Annex III systems and Annex I Section A systems, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-33dc535b-f958-4ccc-a8f2-4c1460202898

- inputSha256: `4155e64221285fe5085be66d2ca03136363d4d30f7d226db9496a90b3493a635`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-3584ce917fd06725bb032aae (context), eu-ai-act-regulation-2024-1689/p-d2d279a1ace58a9a1f4728e4 (cited), eu-ai-act-regulation-2024-1689/p-9ec2b25be323a5c69b79e1f6 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33dc535b-f958-4ccc-a8f2-4c1460202898","kind":"obligation","title":"High-risk AI testing before market placement or use","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d2d279a1ace58a9a1f4728e4","quote":"Het testen van AI-systemen met een hoog risico vindt, zoals passend, in de loop van het ontwikkelingsproces plaats en in ieder geval voordat het systeem in de handel wordt gebracht of in gebruik wordt gesteld. Er wordt getest aan de hand van vooraf vastgestelde beoordelingsmaatstaven en probabilistische drempels die passend zijn voor het beoogde doel van het AI-systeem met een hoog risico."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast"}],"actor":{"text":"High-risk AI providers.","evidenceIds":["e1"]},"action":{"text":"Test against predefined evaluation metrics and probabilistic thresholds appropriate to intended purpose.","evidenceIds":["e1"]},"timing":[{"text":"As appropriate during development and in every case before market placement or putting into service.","evidenceIds":["e1"]}],"limitations":["Scope: under art. 2(2) of Regulation (EU) 2024/1689 as amended, only art. 6(1), art. 60a and arts. 102 to 112 apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B, so this rule (Article 9) does not apply to them. Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21). For art. 6(1) systems the rule concerns only those related to products under the Annex I Section A legislation.","Under art. 2(13), for systems that are high-risk under art. 6(1), the requirements and obligations of arts. 9 to 15 and 17 to 25, Article 9 included, may be limited where and in so far as the Annex I Section A legislation contains requirements or obligations with an equivalent or higher level of protection of health, safety or fundamental rights and the limitation does not affect the general level of protection of the Regulation; the Commission is to specify this in delegated acts by 2 August 2027. No such delegated act is archived, so whether Article 9 is limited for a given system is unknown.","Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. No legal classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4","e5","e6","e7","e10","e11","e12","e13"],"note":"Future rule. Article 9 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Section 2. Under Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744, Chapter III, Sections 1 to 3, apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), Article 9 does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers Annex III systems (from 2 December 2027) and Annex I Section A systems (from 2 August 2028), so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027. Under Article 2(13), delegated acts that the Commission is to adopt by 2 August 2027 may limit the requirements of Articles 9 to 15 and 17 to 25 for Article 6(1) high-risk systems where the Annex I Section A legislation gives an equivalent or higher level of protection; none is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"transitional":[{"text":"High-risk systems placed on the market or put into service before the Chapter III application date of art. 113 are covered only if their design changes significantly from that date; providers and deployers of high-risk systems intended to be used by public authorities take the necessary steps to comply by 2 August 2030 (art. 111(2)).","evidenceIds":["e8","e9"]}],"verifiedOn":"2026-12-26"}}
```

## lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371

- inputSha256: `98edfd14f1929e83347602d5ece6685723cb00a6c3a3c66cdceb3d64e1fdf78e`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-1aaf89203c2be396e0ded12f (context), eu-ai-act-regulation-2024-1689/p-f07ed3fdc290e2c8ed5ad87b (cited), eu-ai-act-regulation-2024-1689/p-accce67ba9f052c8780ac4f1 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371","kind":"obligation","title":"AI Act art. 17(1): providers of high-risk AI systems put in place a documented quality management system (from 2 December 2027 for Annex III systems and from 2 August 2028 for art. 6(1) systems under Annex I Section A; not for art. 6(1) systems under Annex I Section B)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-f07ed3fdc290e2c8ed5ad87b","quote":"Aanbieders van AI-systemen met een hoog risico voorzien in een systeem voor kwaliteitsbeheer dat de naleving van deze verordening waarborgt. Dit systeem wordt op systematische en ordelijke wijze gedocumenteerd in de vorm van schriftelijke beleidslijnen, procedures en instructies en omvat ten minste de volgende aspecten:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-f07ed3fdc290e2c8ed5ad87b","quote":"procedures voor het inspecteren, testen en valideren die vóór, tijdens en na de ontwikkeling van het AI-systeem met een hoog risico moeten worden uitgevoerd en de regelmaat waarmee zij moeten worden uitgevoerd;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"High-risk AI providers.","evidenceIds":["e1"]},"action":{"text":"Put in place a quality management system that ensures compliance with the Regulation, documented in a systematic and orderly manner as written policies, procedures and instructions, and covering at least the aspects listed in art. 17(1), among them procedures for examination, testing and validation to be carried out before, during and after development, and their frequency (point (d)).","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Does not apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B: to those, only art. 6(1), art. 60a and arts. 102 to 112 apply (art. 2(2)), so not art. 17(1). Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21).","evidenceIds":["e6","e7","e8"]},{"text":"For systems that are high-risk under art. 6(1), the requirements and obligations of arts. 9 to 15 and 17 to 25, art. 17(1) included, may be limited where and in so far as the Annex I Section A legislation contains requirements or obligations with an equivalent or higher level of protection of health, safety or fundamental rights and the limitation does not affect the general level of protection of the Regulation; the Commission is to specify this in delegated acts by 2 August 2027 (art. 2(13)). No such delegated act is archived, so whether art. 17(1) is limited for a given system is unknown.","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under art. 6(1) and Annex I (art. 113, third paragraph, point (c)); of the latter, only systems related to products under the Annex I Section A legislation are covered, as art. 2(2) excludes those under Section B. Not yet applicable on 26 December 2026.","evidenceIds":["e3","e4","e5","e6"]},{"text":"High-risk systems placed on the market or put into service before the Chapter III application date of art. 113 are covered only if their design changes significantly from that date; providers and deployers of high-risk systems intended to be used by public authorities take the necessary steps to comply by 2 August 2030 (art. 111(2)).","evidenceIds":["e13","e14"]}],"limitations":["Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e3","e4","e5","e6"],"note":"Future rule. Art. 17(1) of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Section 3. Under Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744, Chapter III, Sections 1 to 3, apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), the rule does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers Annex III systems and Annex I Section A systems, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-43d1c2f8-674e-4b72-999b-bc955423dce0

- inputSha256: `83f164e1283d6f9d580d5fc7b9391439d4bcff01ecddc88533219f5791bbb87d`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-e1d4c65904881baeaa2683e4 (context), eu-ai-act-regulation-2024-1689/p-4cfa1daa6fa530628ca47eb0 (cited), eu-ai-act-regulation-2024-1689/p-ea07c7ee4295aafeca91bfb8 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43d1c2f8-674e-4b72-999b-bc955423dce0","kind":"deadline","title":"Provider retention of high-risk AI logs","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4cfa1daa6fa530628ca47eb0","quote":"Aanbieders van AI-systemen met een hoog risico bewaren de in artikel 12, lid 1, bedoelde logs die automatisch worden gegenereerd door hun AI-systemen met een hoog risico voor zover dergelijke logs onder hun controle vallen."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4cfa1daa6fa530628ca47eb0","quote":"van ten minste zes maanden, tenzij anders is bepaald in het toepasselijke Unie- of nationaal recht"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet."},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast"}],"actor":{"text":"Providers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Keep automatically generated article 12(1) logs to the extent under their control.","evidenceIds":["e1"]},"exceptions":[{"text":"Applicable Union or national law may provide otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"At least six months, appropriate to intended purpose, unless applicable law provides otherwise.","evidenceIds":["e2"]}],"limitations":["Scope: under art. 2(2) of Regulation (EU) 2024/1689 as amended, only art. 6(1), art. 60a and arts. 102 to 112 apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B, so this rule (Article 19) does not apply to them. Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21). For art. 6(1) systems the rule concerns only those related to products under the Annex I Section A legislation.","Under art. 2(13), for systems that are high-risk under art. 6(1), the requirements and obligations of arts. 9 to 15 and 17 to 25, Article 19 included, may be limited where and in so far as the Annex I Section A legislation contains requirements or obligations with an equivalent or higher level of protection of health, safety or fundamental rights and the limitation does not affect the general level of protection of the Regulation; the Commission is to specify this in delegated acts by 2 August 2027. No such delegated act is archived, so whether Article 19 is limited for a given system is unknown.","Archived consolidated text of 27 July 2026. Verify article 113 staggered application dates, role, article 2 scope, article 6 classification, applicable annexes and amendments before any product rule; no high-risk classification inferred.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e3","e4","e5","e6","e7","e8","e11","e12","e13","e14"],"note":"Future rule. Article 19 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Section 3. Under Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744, Chapter III, Sections 1 to 3, apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), Article 19 does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers Annex III systems (from 2 December 2027) and Annex I Section A systems (from 2 August 2028), so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027. Under Article 2(13), delegated acts that the Commission is to adopt by 2 August 2027 may limit the requirements of Articles 9 to 15 and 17 to 25 for Article 6(1) high-risk systems where the Annex I Section A legislation gives an equivalent or higher level of protection; none is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"transitional":[{"text":"High-risk systems placed on the market or put into service before the Chapter III application date of art. 113 are covered only if their design changes significantly from that date; providers and deployers of high-risk systems intended to be used by public authorities take the necessary steps to comply by 2 August 2030 (art. 111(2)).","evidenceIds":["e9","e10"]}],"verifiedOn":"2026-12-26"}}
```

## lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c

- inputSha256: `43953dd64faae9d5d7160ebd1aa16d3511a27ac5867dd61f96db60cdc103a1f2`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-3bc31c3def1d257afeaf7bcd (context), eu-ai-act-regulation-2024-1689/p-b7ba3d47d672815bd23ab72c (cited), eu-ai-act-regulation-2024-1689/p-6932832199de00227f990e5a (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c","kind":"obligation","title":"High-risk AI human oversight by design","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b7ba3d47d672815bd23ab72c","quote":"AI-systemen met een hoog risico worden zodanig ontworpen en ontwikkeld, met inbegrip van passende mens-machine-interface-instrumenten, dat hierop tijdens de periode dat zij worden gebruikt, op doeltreffende wijze toezicht kan worden uitgeoefend door natuurlijke personen."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast"}],"actor":{"text":"Providers designing and developing high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Design and develop systems so natural persons can exercise effective oversight while in use.","evidenceIds":["e1"]},"limitations":["Scope: under art. 2(2) of Regulation (EU) 2024/1689 as amended, only art. 6(1), art. 60a and arts. 102 to 112 apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B, so this rule (Article 14) does not apply to them. Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21). For art. 6(1) systems the rule concerns only those related to products under the Annex I Section A legislation.","Under art. 2(13), for systems that are high-risk under art. 6(1), the requirements and obligations of arts. 9 to 15 and 17 to 25, Article 14 included, may be limited where and in so far as the Annex I Section A legislation contains requirements or obligations with an equivalent or higher level of protection of health, safety or fundamental rights and the limitation does not affect the general level of protection of the Regulation; the Commission is to specify this in delegated acts by 2 August 2027. No such delegated act is archived, so whether Article 14 is limited for a given system is unknown.","Archived consolidated text of 27 July 2026. Verify article 113 staggered application dates, role, article 2 scope, article 6 classification, applicable annexes and amendments before any product rule; no high-risk classification inferred.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4","e5","e6","e7","e10","e11","e12","e13"],"note":"Future rule. Article 14 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Section 2. Under Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744, Chapter III, Sections 1 to 3, apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), Article 14 does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers Annex III systems (from 2 December 2027) and Annex I Section A systems (from 2 August 2028), so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027. Under Article 2(13), delegated acts that the Commission is to adopt by 2 August 2027 may limit the requirements of Articles 9 to 15 and 17 to 25 for Article 6(1) high-risk systems where the Annex I Section A legislation gives an equivalent or higher level of protection; none is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"transitional":[{"text":"High-risk systems placed on the market or put into service before the Chapter III application date of art. 113 are covered only if their design changes significantly from that date; providers and deployers of high-risk systems intended to be used by public authorities take the necessary steps to comply by 2 August 2030 (art. 111(2)).","evidenceIds":["e8","e9"]}],"verifiedOn":"2026-12-26"}}
```

## lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0

- inputSha256: `5c7ef7005f44fd1f0690df389ba21b507d313e82dfaa8d651bff06978ff9d9f9`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-eb2bbbc00ded8eca79a25f1b (context), eu-ai-act-regulation-2024-1689/p-3bc4777ca9ec8fd289f150cf (cited), eu-ai-act-regulation-2024-1689/p-3bc31c3def1d257afeaf7bcd (cited), eu-ai-act-regulation-2024-1689/p-b7ba3d47d672815bd23ab72c (context), eu-ai-act-regulation-2024-1689/p-82ba88da3531e9da3a7030a8 (context), eu-ai-act-regulation-2024-1689/p-9c31354c79407ae58bee5cbb (cited), eu-ai-act-regulation-2024-1689/p-1aaf89203c2be396e0ded12f (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0","kind":"obligation","title":"AI Act art. 13(3)(d): the instructions for use of a high-risk AI system describe the human oversight measures of art. 14, including the technical measures that help deployers interpret its output (from 2 December 2027 for Annex III systems and from 2 August 2028 for art. 6(1) systems under Annex I Section A; not for art. 6(1) systems under Annex I Section B)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc4777ca9ec8fd289f150cf","quote":"AI-systemen met een hoog risico gaan vergezeld van gebruiksinstructies in een passend digitaal of ander formaat dat beknopte, volledige, juiste en duidelijke informatie bevat die relevant, toegankelijk en begrijpelijk is voor gebruiksverantwoordelijken."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc4777ca9ec8fd289f150cf","quote":"De gebruiksinstructies bevatten ten minste de volgende gegevens:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc31c3def1d257afeaf7bcd","quote":"de in artikel 14 bedoelde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van de AI-systemen met een hoog risico door gebruiksverantwoordelijken te vergemakkelijken;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"Aanbieders van AI-systemen met een hoog risico:"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"zorgen ervoor dat hun AI-systemen met een hoog risico in overeenstemming zijn met de eisen van afdeling 2;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e15","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e16","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e17","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"The provider of a high-risk AI system: art. 13 is worded as a requirement of the system, and art. 16(a) obliges providers to ensure that their high-risk systems comply with the requirements of Chapter III, Section 2, which includes art. 13.","evidenceIds":["e4","e5"]},"action":{"text":"Include in the instructions for use the human oversight measures referred to in art. 14, including the technical measures put in place to facilitate the interpretation of the outputs of the high-risk AI system by the deployers.","evidenceIds":["e3"]},"conditions":[{"text":"The AI system is high-risk. It must be accompanied by instructions for use in an appropriate digital or other format with concise, complete, correct and clear information that is relevant, accessible and comprehensible to deployers (art. 13(2)); this item is one of the minimum contents of those instructions listed in art. 13(3).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Does not apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B: to those, only art. 6(1), art. 60a and arts. 102 to 112 apply (art. 2(2)), so not art. 13. Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21).","evidenceIds":["e6","e7","e8"]},{"text":"For systems that are high-risk under art. 6(1), the requirements and obligations of arts. 9 to 15 and 17 to 25, art. 13 included, may be limited where and in so far as the Annex I Section A legislation contains requirements or obligations with an equivalent or higher level of protection of health, safety or fundamental rights and the limitation does not affect the general level of protection of the Regulation; the Commission is to specify this in delegated acts by 2 August 2027 (art. 2(13)). No such delegated act is archived, so whether art. 13 is limited for a given system is unknown.","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under art. 6(1) and Annex I (art. 113, third paragraph, point (c)); of the latter, only systems related to products under the Annex I Section A legislation are covered, as art. 2(2) excludes those under Section B. Not yet applicable on 26 December 2026.","evidenceIds":["e13","e14","e15","e6"]},{"text":"High-risk systems placed on the market or put into service before the Chapter III application date of art. 113 are covered only if their design changes significantly from that date; providers and deployers of high-risk systems intended to be used by public authorities take the necessary steps to comply by 2 August 2030 (art. 111(2)).","evidenceIds":["e16","e17"]}],"limitations":["Read in the archived Dutch consolidated text of Regulation (EU) 2024/1689 of 27 July 2026, which incorporates Regulation (EU) 2026/1744 (M1); the authentic Official Journal texts and later amendments were not read. Whether a given system is high-risk (art. 6) is not decided here, and no classification of Flie as high-risk is inferred.","Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-114e576b-95e3-44c8-9d69-bb2584b846f1","evidenceIds":["e3"],"note":"Atomic successor: art. 13(3)(d), human oversight measures in the instructions for use."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e13","e14","e15","e6"],"note":"Future rule. Art. 13 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Section 2. Under Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744, Chapter III, Sections 1 to 3, apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), the rule does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers Annex III systems and Annex I Section A systems, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0

- inputSha256: `54d093e6dcaab5da3cd97a5d039694e098bc98b4711cb4746cd0d9aade9dec47`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-f07ed3fdc290e2c8ed5ad87b (context), eu-ai-act-regulation-2024-1689/p-accce67ba9f052c8780ac4f1 (cited), eu-ai-act-regulation-2024-1689/p-e1d4c65904881baeaa2683e4 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0","kind":"obligation","title":"High-risk AI quality management proportionate to provider size","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-accce67ba9f052c8780ac4f1","quote":"De uitvoering van de in lid 1 bedoelde aspecten is evenredig aan de omvang van de organisatie van de aanbieder, met name als de aanbieder een kmo is, met inbegrip van een start-up, of een kleine midcaponderneming. Aanbieders voldoen hoe dan ook aan de striktheid en het beschermingsniveau die nodig zijn om te garanderen dat hun AI-systemen met een hoog risico aan deze verordening voldoen."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast"}],"actor":{"text":"High-risk AI providers, especially SMEs, start-ups and small mid-caps.","evidenceIds":["e1"]},"action":{"text":"Implement quality-management aspects proportionately to organisation size while maintaining required rigour and protection.","evidenceIds":["e1"]},"limitations":["Scope: under art. 2(2) of Regulation (EU) 2024/1689 as amended, only art. 6(1), art. 60a and arts. 102 to 112 apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B, so this rule (Article 17) does not apply to them. Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21). For art. 6(1) systems the rule concerns only those related to products under the Annex I Section A legislation.","Under art. 2(13), for systems that are high-risk under art. 6(1), the requirements and obligations of arts. 9 to 15 and 17 to 25, Article 17 included, may be limited where and in so far as the Annex I Section A legislation contains requirements or obligations with an equivalent or higher level of protection of health, safety or fundamental rights and the limitation does not affect the general level of protection of the Regulation; the Commission is to specify this in delegated acts by 2 August 2027. No such delegated act is archived, so whether Article 17 is limited for a given system is unknown.","Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4","e5","e6","e7","e10","e11","e12","e13"],"note":"Future rule. Article 17 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Section 3. Under Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744, Chapter III, Sections 1 to 3, apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), Article 17 does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers Annex III systems (from 2 December 2027) and Annex I Section A systems (from 2 August 2028), so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027. Under Article 2(13), delegated acts that the Commission is to adopt by 2 August 2027 may limit the requirements of Articles 9 to 15 and 17 to 25 for Article 6(1) high-risk systems where the Annex I Section A legislation gives an equivalent or higher level of protection; none is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"transitional":[{"text":"High-risk systems placed on the market or put into service before the Chapter III application date of art. 113 are covered only if their design changes significantly from that date; providers and deployers of high-risk systems intended to be used by public authorities take the necessary steps to comply by 2 August 2030 (art. 111(2)).","evidenceIds":["e8","e9"]}],"verifiedOn":"2026-12-26"}}
```

## lk-938b197c-c68d-42b8-822b-144ee1d31549

- inputSha256: `632a5951e95f97fe54f36e18b0e6c983064b480d6927074de5c13891319abf63`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (cited), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-2badf32b04757d45c65b3390 (context), eu-clp-regulation-1272-2008/p-7a0d20632333fecef5936a43 (cited), eu-clp-regulation-1272-2008/p-eaaa084eba524abb879fbe98 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (cited), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (context), eu-clp-regulation-1272-2008/p-85de53858830bd1745a1ecdb (context), eu-clp-regulation-1272-2008/p-6ae08652bf14fa74f23b7ef7 (context), eu-clp-regulation-1272-2008/p-3511dbd00ad5bf8f8be37f67 (cited), eu-clp-regulation-1272-2008/p-c859798c1e2c414a4bada513 (cited), eu-clp-regulation-1272-2008/p-c106d4462bde3b3b7daf2d45 (cited), eu-clp-regulation-1272-2008/p-a2526581a2cfc5e15500786a (cited), eu-clp-regulation-1272-2008/p-af061e7486246415e5db77f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-938b197c-c68d-42b8-822b-144ee1d31549","kind":"reference","title":"CLP Annex IV: P305 + P351 + P338 is the eye-contact response statement for skin corrosion category 1, 1A, 1B or 1C, serious eye damage category 1 and eye irritation category 2","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1\nOogirritatie (afdeling 3.3) | 2"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7a0d20632333fecef5936a43","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P305 + P351 + P338 P310 | P305 + P351 + P338 P337 + P313"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016"},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9c820443c607e016e306e9c1","quote":"Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3511dbd00ad5bf8f8be37f67","quote":"De in artikel 17 bedoelde voorschriften inzake etiketteringselementen behoeven wat betreft de gevarenaanduidingen en de voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën niet te worden nageleefd:"},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3511dbd00ad5bf8f8be37f67","quote":"bij pakketten met een inhoud van ten hoogste 125 ml, wanneer"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3511dbd00ad5bf8f8be37f67","quote":"irriterend voor de ogen, categorie 2;"},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c859798c1e2c414a4bada513","quote":"De bij artikel 17 voorgeschreven etiketteringselementen mogen van oplosbare verpakkingen voor eenmalig gebruik worden weggelaten:"},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c859798c1e2c414a4bada513","quote":"bij oplosbare verpakkingen met een inhoud van ten hoogste 25 ml;"},{"id":"e16","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c859798c1e2c414a4bada513","quote":"wanneer de inhoud van de oplosbare verpakking in uitsluitend een of meer van de bij punt 1.5.2.1.1, onder b), 1.5.2.1.2, onder b), of 1.5.2.1.3, onder b), vermelde gevarencategorieën is ingedeeld, en"},{"id":"e17","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"wanneer de oplosbare verpakkingen in een buitenverpakking zit die volledig aan de eisen van artikel 17 voldoet."},{"id":"e18","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:"},{"id":"e19","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"huidcorrosie, categorie 1, alle subcategorieën;"},{"id":"e20","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"ernstig oogletsel, categorie 1;"},{"id":"e21","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven."},{"id":"e22","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7a0d20632333fecef5936a43","quote":"Wanneer een chemische stof is ingedeeld in subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie), kan de etikettering voor ernstig oogletsel/oogirritatie worden weggelaten, aangezien deze informatie al is opgenomen in gevarenaanduiding voor categorie 1 (huidcorrosie) (H314)."},{"id":"e23","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c106d4462bde3b3b7daf2d45","quote":"Punt 1.5.2.2 is niet van toepassing op stoffen of mengsels die onder Richtlijn 91/414/EEG of Richtlijn 98/8/EG vallen."},{"id":"e24","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a2526581a2cfc5e15500786a","quote":"Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"Annex IV part 1 lists the combined statement P305 + P351 + P338 (in case of eye contact: rinse cautiously with water for several minutes; remove contact lenses, if possible; continue rinsing) for the three class and category sets in the conditions. The supplier uses it on the label where the statement is selected for the product, subject to the exceptions.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The product is classified for skin corrosion (section 3.2) category 1, 1A, 1B or 1C, or for serious eye damage/eye irritation (section 3.3) category 1, or for eye irritation (section 3.3) category 2. Annex I table 3.3.5 also lists the statement for both categories of section 3.3.","evidenceIds":["e1","e4","e5"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Where not all label information can be given as required by Art. 29(1) (packaging whose shape or size makes the Art. 31 label impossible), the label information may be limited under Annex I section 1.5.2 (Art. 29(2)). For packaging of at most 125 ml, the hazard statements and precautionary statements linked to eye irritation category 2 need not be given (Annex I 1.5.2.1.1, point (b)(13)); this does not cover skin corrosion or serious eye damage category 1.","evidenceIds":["e10","e11","e12","e13"]},{"text":"Label elements may be omitted from soluble single-use packaging of at most 25 ml whose contents are classified only in hazard categories listed in Annex I 1.5.2.1.1(b), 1.5.2.1.2(b) or 1.5.2.1.3(b) (eye irritation category 2 is among them), where the soluble packaging is in outer packaging that fully meets Art. 17 (Annex I 1.5.2.2; Art. 29(2)). Not for substances or mixtures covered by Directive 91/414/EEC or Directive 98/8/EC (Annex I 1.5.2.3).","evidenceIds":["e10","e14","e15","e16","e17","e13","e23"]},{"text":"Label elements need not appear on inner packaging of not more than 10 ml in the cases of Annex I 1.5.2.4.1 (Art. 29(2)); the cases in points (b) and (c) are not available for a product classified for skin corrosion category 1 (all subcategories) or serious eye damage category 1. Not for substances or mixtures covered by Regulation (EC) No 1107/2009 or Regulation (EU) No 528/2012 (Annex I 1.5.2.5).","evidenceIds":["e10","e18","e19","e20","e24"]},{"text":"No more than six precautionary statements appear on the label, unless more are needed to reflect the nature and severity of the hazards (Art. 28(3)).","evidenceIds":["e21"]},{"text":"Where a substance is classified for skin corrosion category 1 or subcategory 1A, 1B or 1C, the labelling for serious eye damage/eye irritation may be omitted, because that information is already in hazard statement H314 (note (1) to Annex I table 3.3.5); the skin corrosion classification itself also carries this statement.","evidenceIds":["e22","e1"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e8","e9"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2016/918 (M12, published 14 June 2016). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3

- inputSha256: `ee0b8d4ca5d2cde33ad55ceb49126cea722b4809aaf73fad8a1ae608077b22c4`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d2d279a1ace58a9a1f4728e4 (context), eu-ai-act-regulation-2024-1689/p-9ec2b25be323a5c69b79e1f6 (cited), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3","kind":"obligation","title":"High-risk AI training and validation data governance","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9ec2b25be323a5c69b79e1f6","quote":"AI-systemen met een hoog risico die technieken gebruiken die het trainen van AI-modellen met data omvatten, worden ontwikkeld op basis van datasets voor training, validatie en tests die voldoen aan de in de leden 2, 3 en 4 van dit artikel en de in artikel 4 bis, lid 1, bedoelde kwaliteitscriteria, telkens wanneer dergelijke datasets worden gebruikt."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9ec2b25be323a5c69b79e1f6","quote":"processen voor dataverzameling en de oorsprong van de data en, in het geval van persoonsgegevens, het oorspronkelijke doel van de dataverzameling;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Providers developing high-risk AI using data-trained AI models.","evidenceIds":["e1"]},"action":{"text":"Use training, validation and test datasets meeting referenced quality criteria whenever used.","evidenceIds":["e1"]},"conditions":[{"text":"Data governance must address collection processes, data origin and original collection purpose for personal data.","evidenceIds":["e2"]}],"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. No legal classification of Flie is inferred.","Research proposition reviewed by Opus against the saved texts, not validated, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e3","e4","e5"],"note":"Future rule. Article 10 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"SPLIT","reason":"Art. 10(1) (datasets meeting the quality criteria, for systems trained with data) and art. 10(2) (data governance practices, points (a) to (h)) are separate paragraphs with their own scope. Successors: lk-b6562e50-16b5-4290-ab82-115fab315151 (art. 10(1)); lk-cdaeb6f4-2a51-4a61-bc7d-521946c9dd08 (art. 10(2)).","successorIds":["lk-b6562e50-16b5-4290-ab82-115fab315151","lk-cdaeb6f4-2a51-4a61-bc7d-521946c9dd08"]}}
```

## lk-b6562e50-16b5-4290-ab82-115fab315151

- inputSha256: `3d557866dae796e1fb38760de3d6313fe52e83ed3df1ae8d9e1e1b3804a38e96`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d2d279a1ace58a9a1f4728e4 (context), eu-ai-act-regulation-2024-1689/p-9ec2b25be323a5c69b79e1f6 (cited), eu-ai-act-regulation-2024-1689/p-1e646a810cbb6185380a119d (context), eu-ai-act-regulation-2024-1689/p-82ba88da3531e9da3a7030a8 (context), eu-ai-act-regulation-2024-1689/p-9c31354c79407ae58bee5cbb (cited), eu-ai-act-regulation-2024-1689/p-1aaf89203c2be396e0ded12f (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6562e50-16b5-4290-ab82-115fab315151","kind":"obligation","title":"AI Act art. 10(1): high-risk AI systems that use techniques involving the training of AI models with data are developed on the basis of training, validation and testing datasets that meet the quality criteria of art. 10(2) to (4) and art. 4a(1) (from 2 December 2027 for Annex III systems and from 2 August 2028 for art. 6(1) systems under Annex I Section A; not for art. 6(1) systems under Annex I Section B)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9ec2b25be323a5c69b79e1f6","quote":"AI-systemen met een hoog risico die technieken gebruiken die het trainen van AI-modellen met data omvatten, worden ontwikkeld op basis van datasets voor training, validatie en tests die voldoen aan de in de leden 2, 3 en 4 van dit artikel en de in artikel 4 bis, lid 1, bedoelde kwaliteitscriteria, telkens wanneer dergelijke datasets worden gebruikt."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"Aanbieders van AI-systemen met een hoog risico:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9c31354c79407ae58bee5cbb","quote":"zorgen ervoor dat hun AI-systemen met een hoog risico in overeenstemming zijn met de eisen van afdeling 2;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-222f08e18c23360bf25d3be9","quote":"Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e15","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"The provider of a high-risk AI system: art. 10 is worded as a requirement of the system and its datasets, and art. 16(a) obliges providers to ensure that their high-risk systems comply with the requirements of Chapter III, Section 2, which includes art. 10.","evidenceIds":["e2","e3"]},"action":{"text":"Develop the system on the basis of training, validation and testing datasets that meet the quality criteria referred to in art. 10(2) to (4) and art. 4a(1), whenever such datasets are used.","evidenceIds":["e1"]},"conditions":[{"text":"The high-risk AI system uses techniques involving the training of AI models with data.","evidenceIds":["e1"]}],"exceptions":[{"text":"Does not apply to systems that are high-risk under art. 6(1) and related to products covered by the Union harmonisation legislation in Annex I Section B: to those, only art. 6(1), art. 60a and arts. 102 to 112 apply (art. 2(2)), so not art. 10. Annex I Section B includes Regulation (EU) 2023/1230 on machinery (point 21).","evidenceIds":["e4","e5","e6"]},{"text":"For systems that are high-risk under art. 6(1), the requirements and obligations of arts. 9 to 15 and 17 to 25, art. 10 included, may be limited where and in so far as the Annex I Section A legislation contains requirements or obligations with an equivalent or higher level of protection of health, safety or fundamental rights and the limitation does not affect the general level of protection of the Regulation; the Commission is to specify this in delegated acts by 2 August 2027 (art. 2(13)). No such delegated act is archived, so whether art. 10 is limited for a given system is unknown.","evidenceIds":["e7","e8","e9","e10"]}],"timing":[{"text":"Applies from 2 December 2027 to systems that are high-risk under art. 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under art. 6(1) and Annex I (art. 113, third paragraph, point (c)); of the latter, only systems related to products under the Annex I Section A legislation are covered, as art. 2(2) excludes those under Section B. Not yet applicable on 26 December 2026.","evidenceIds":["e11","e12","e13","e4"]},{"text":"High-risk systems placed on the market or put into service before the Chapter III application date of art. 113 are covered only if their design changes significantly from that date; providers and deployers of high-risk systems intended to be used by public authorities take the necessary steps to comply by 2 August 2030 (art. 111(2)).","evidenceIds":["e14","e15"]}],"limitations":["Read in the archived Dutch consolidated text of Regulation (EU) 2024/1689 of 27 July 2026, which incorporates Regulation (EU) 2026/1744 (M1); the authentic Official Journal texts and later amendments were not read. Whether a given system is high-risk (art. 6) is not decided here, and no classification of Flie as high-risk is inferred.","Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3","evidenceIds":["e1"],"note":"Atomic successor: art. 10(1), datasets meeting the quality criteria."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e11","e12","e13","e4"],"note":"Future rule. Art. 10 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Section 2. Under Article 113, third paragraph, point (c), as changed by Regulation (EU) 2026/1744, Chapter III, Sections 1 to 3, apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. Under Article 2(2), the rule does not apply to Article 6(1) high-risk systems related to products under the Annex I Section B legislation, so the 2 August 2028 date concerns only those under Section A. The record covers Annex III systems and Annex I Section A systems, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-3bc4777ca9ec8fd289f150cf (cited by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0)

```text
Artikel 13
Transparantie en informatieverstrekking aan gebruiksverantwoordelijken
1.
AI-systemen met een hoog risico worden op zodanige wijze ontworpen en ontwikkeld dat de werking ervan voldoende transparant is om gebruiksverantwoordelijken in staat te stellen de output van een systeem te interpreteren en op passende wijze te gebruiken. Een passende soort en mate van transparantie wordt gewaarborgd met het oog op de naleving van de relevante verplichtingen van de aanbieder en de gebruiksverantwoordelijke zoals uiteengezet in afdeling 3.
2.
AI-systemen met een hoog risico gaan vergezeld van gebruiksinstructies in een passend digitaal of ander formaat dat beknopte, volledige, juiste en duidelijke informatie bevat die relevant, toegankelijk en begrijpelijk is voor gebruiksverantwoordelijken.
3.
De gebruiksinstructies bevatten ten minste de volgende gegevens:
a)
de identiteit en de contactgegevens van de aanbieder en, in voorkomend geval, van zijn gemachtigde;
b)
de kenmerken, capaciteiten en beperkingen van de prestaties van het AI-systeem met een hoog risico, waaronder:
i)
het beoogde doel;
ii)
de mate van nauwkeurigheid, waaronder de beoordelingsmaatstaven, robuustheid en cyberbeveiliging als bedoeld in artikel 15 waarop het AI-systeem met een hoog risico is getest en gevalideerd en die kan worden verwacht, en eventuele bekende en te voorziene omstandigheden die een effect kunnen hebben op die verwachte mate van nauwkeurigheid, robuustheid en cyberbeveiliging;
iii)
eventuele bekende of te voorziene omstandigheden in verband met het gebruik van het AI-systeem met een hoog risico in overeenstemming met het beoogde doel ervan of in een situatie van redelijkerwijs te voorzien misbruik, die kunnen leiden tot risico’s voor de gezondheid en veiligheid of de grondrechten als bedoeld in artikel 9, lid 2;
iv)
in voorkomend geval, de technische capaciteiten en kenmerken van het AI-systeem met een hoog risico om informatie te verstrekken die relevant is om de output ervan toe te lichten;
```

### eu-ai-act-regulation-2024-1689 p-3bc31c3def1d257afeaf7bcd (cited by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0)

```text
v)
in voorkomend geval, zijn prestaties met betrekking tot specifieke personen of groepen personen voor wie het systeem moet worden gebruikt;
vi)
in voorkomend geval, specificaties voor de inputdata of eventuele andere relevante informatie met betrekking tot de gebruikte datasets voor training, validatie en tests, rekening houdend met het beoogde doel van het AI-systeem met een hoog risico;
vii)
in voorkomend geval, informatie om de gebruiksverantwoordelijken in staat te stellen de output van het AI-systeem met een hoog risico te interpreteren en op passende wijze te gebruiken;
c)
de wijzigingen van het AI-systeem met een hoog risico en de prestaties ervan die vooraf door de aanbieder zijn bepaald op het moment van de eerste conformiteitsbeoordeling, indien van toepassing;
d)
de in artikel 14 bedoelde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van de AI-systemen met een hoog risico door gebruiksverantwoordelijken te vergemakkelijken;
e)
de benodigde rekenkracht en hardware, de verwachte levensduur van het AI-systeem met een hoog risico en eventuele noodzakelijke maatregelen — en de frequentie daarvan — voor onderhoud en verzorging ter waarborging van de goede werking van dat AI-systeem, ook in verband met software-updates;
f)
in voorkomend geval, een beschrijving van de mechanismen in het AI-systeem met een hoog risico die gebruiksverantwoordelijken in staat stellen de logs naar behoren te verzamelen, op te slaan en te interpreteren overeenkomstig artikel 12.
```

### eu-ai-act-regulation-2024-1689 p-b7ba3d47d672815bd23ab72c (cited by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0)

```text
Artikel 14
Menselijk toezicht
1.
AI-systemen met een hoog risico worden zodanig ontworpen en ontwikkeld, met inbegrip van passende mens-machine-interface-instrumenten, dat hierop tijdens de periode dat zij worden gebruikt, op doeltreffende wijze toezicht kan worden uitgeoefend door natuurlijke personen.
2.
Het menselijk toezicht is gericht op het voorkomen of beperken van de risico’s voor de gezondheid, veiligheid of grondrechten die zich kunnen voordoen wanneer een AI-systeem met een hoog risico wordt gebruikt in overeenstemming met het beoogde doel ervan of in een situatie van redelijkerwijs te voorzien misbruik, met name wanneer dergelijke risico’s blijven bestaan ondanks de toepassing van andere eisen van deze afdeling.
3.
De toezichtmaatregelen staan in verhouding met de risico’s, de mate van autonomie en de gebruikscontext van het AI-systeem met een hoog risico en worden gewaarborgd door middel van een of alle van de volgende soorten maatregelen:
a)
door de aanbieder bepaalde maatregelen die waar technisch haalbaar in het AI-systeem met een hoog risico worden ingebouwd voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld;
b)
door de aanbieder bepaalde maatregelen voordat het AI-systeem met een hoog risico in de handel wordt gebracht of in gebruik wordt gesteld en die passend zijn om door de gebruiksverantwoordelijke te worden uitgevoerd.
4.
Met het oog op de uitvoering van de leden 1, 2 en 3 wordt het AI-systeem met een hoog risico zodanig aan de gebruiksverantwoordelijke verstrekt dat natuurlijke personen die verantwoordelijk zijn voor het menselijk toezicht, in staat worden gesteld om waar passend en evenredig:
a)
de relevante capaciteiten en beperkingen van het AI-systeem met een hoog risico goed te begrijpen en de werking ervan naar behoren te kunnen monitoren, onder meer met het oog op het opsporen en aanpakken van onregelmatigheden, storingen en onverwachte prestaties;
b)
zich bewust te blijven van de mogelijke neiging om automatisch of te veel te vertrouwen op de output van een AI-systeem met een hoog risico (de zogenaamde „automation bias”), met name voor AI-systemen met een hoog risico die worden gebruikt om informatie of aanbevelingen te verstrekken voor beslissingen die door natuurlijke personen moeten worden genomen;
c)
de output van het AI-systeem met een hoog risico juist te interpreteren, bijvoorbeeld de beschikbare instrumenten en methoden voor interpretatie;
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (cited by lk-114e576b-95e3-44c8-9d69-bb2584b846f1, lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### eu-ai-act-regulation-2024-1689 p-eb2bbbc00ded8eca79a25f1b (context by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0)

```text
d)
de identificatie van de natuurlijke personen die betrokken zijn bij de verificatie van de resultaten, zoals bedoeld in artikel 14, lid 5.
```

### eu-ai-act-regulation-2024-1689 p-82ba88da3531e9da3a7030a8 (context by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Artikel 15
Nauwkeurigheid, robuustheid en cyberbeveiliging
1.
AI-systemen met een hoog risico worden op zodanige wijze ontworpen en ontwikkeld dat deze een passend niveau van nauwkeurigheid, robuustheid en cyberbeveiliging bieden, alsook consistente prestaties gedurende de levensduur met betrekking tot deze aspecten.
2.
Ter verduidelijking van de technische aspecten van de meting van het passende niveau van nauwkeurigheid en robuustheid als bedoeld in lid 1 en andere relevante prestatiestatistieken, moedigt de Commissie, in samenwerking met relevante belanghebbenden en organisaties, zoals metrologie- en benchmarkingautoriteiten, waar passend, de ontwikkeling van benchmarks en meetmethoden aan.
3.
De niveaus van nauwkeurigheid en de relevante maatstaven voor de nauwkeurigheid van AI-systemen met een hoog risico worden vermeld in de bijbehorende gebruiksaanwijzingen.
4.
AI-systemen met een hoog risico zijn zo goed mogelijk bestand tegen fouten en onregelmatigheden die zich binnen het systeem of de omgeving waarin het systeem wordt gebruikt, kunnen voordoen, met name als gevolg van de interactie ervan met natuurlijke personen of andere systemen. In dat opzicht worden technische en organisatorische maatregelen genomen.
De robuustheid van AI-systemen met een hoog risico kan worden gerealiseerd door middel van technische oplossingen voor redundantie, die plannen voor de back-up of de veiligheid bij defecten kunnen omvatten.
AI-systemen met een hoog risico die blijven leren nadat ze in de handel zijn gebracht of in gebruik zijn gesteld, worden op zodanige wijze ontwikkeld dat het risico op beïnvloeding van toekomstige operaties door gebruik van vertekende outputs als input („feedback loops”) wordt weggenomen of zo veel mogelijk worden beperkt en dat elke dergelijke feedback loop naar behoren wordt aangepakt met behulp van passende beperkende maatregelen.
5.
AI-systemen met een hoog risico zijn bestand tegen pogingen van ongeautoriseerde derden om het gebruik, de outputs of de prestaties ervan te wijzigen door gebruik te maken van de kwetsbaarheden van het systeem.
De technische oplossingen die gericht zijn op het waarborgen van de cyberbeveiliging van AI-systemen met een hoog risico sluiten aan op de relevante omstandigheden en risico’s.
De technische oplossingen voor het aanpakken van AI-specifieke kwetsbaarheden omvatten, waar passend, maatregelen voor het voorkomen, traceren, reageren op, oplossen en beheersen van aanvallen waarmee een poging wordt gedaan tot het manipuleren van de dataset voor de training (de zogenaamde „datavervuiling”), van vooraf getrainde componenten die in de training zijn gebruikt (de zogenaamde „modelvervuiling”), van input die is gecreëerd om fouten van het model te veroorzaken (zogenaamde „vijandige voorbeelden” of „modelontwijking”), van aanvallen om vertrouwelijke gegevens te bemachtigen of van tekortkomingen van het model.
AFDELING 3
Verplichtingen van aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico en andere partijen
```

### eu-ai-act-regulation-2024-1689 p-9c31354c79407ae58bee5cbb (cited by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Artikel 16
Verplichtingen van aanbieders van AI-systemen met een hoog risico
Aanbieders van AI-systemen met een hoog risico:
a)
zorgen ervoor dat hun AI-systemen met een hoog risico in overeenstemming zijn met de eisen van afdeling 2;
b)
vermelden op het AI-systeem met een hoog risico of, wanneer dit niet mogelijk is, op de verpakking of in de bij het product gevoegde documentatie, naargelang het geval, hun naam, geregistreerde handelsnaam of geregistreerd merk en hun contactadres;
c)
beschikken over een systeem voor kwaliteitsbeheer dat in overeenstemming is met artikel 17;
d)
bewaren de in artikel 18 bedoelde documentatie;
e)
bewaren de in artikel 19 bedoelde logs die automatisch door hun AI-systemen met een hoog risico zijn gegenereerd, wanneer zij hierover de controle hebben;
f)
zorgen ervoor dat voor het AI-systeem met een hoog risico de desbetreffende in artikel 43 bedoelde conformiteitsbeoordelingsprocedure wordt uitgevoerd voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld;
g)
stellen een EU-conformiteitsverklaring op, in overeenstemming met artikel 47;
h)
brengen de CE-markering aan op het AI-systeem met een hoog risico of, wanneer dit niet mogelijk is, op de verpakking of in de bij het product gevoegde documentatie, om aan te geven dat aan deze verordening is voldaan, overeenkomstig artikel 48;
i)
```

### eu-ai-act-regulation-2024-1689 p-1aaf89203c2be396e0ded12f (context by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
leven de registratieverplichtingen als bedoeld in artikel 49, lid 1, na;
j)
nemen de noodzakelijke corrigerende maatregelen en verstrekken de uit hoofde van artikel 20 vereiste informatie;
k)
tonen op een met redenen omkleed verzoek van een nationale bevoegde autoriteit de overeenstemming aan van het AI-systeem met een hoog risico met de eisen van afdeling 2;
l)
zorgen ervoor dat het AI-systeem met een hoog risico voldoet aan de toegankelijkheidseisen overeenkomstig de Richtlijnen (EU) 2016/2102 en (EU) 2019/882.
```

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (context by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op:
a)
aanbieders die AI-systemen in de Unie in de handel brengen of in gebruik stellen, of AI-modellen voor algemene doeleinden in de handel brengen, ongeacht of deze aanbieders in de Unie of in een derde land zijn gevestigd of er zich bevinden;
b)
gebruiksverantwoordelijken van AI-systemen die in de Unie zijn gevestigd of er zich bevinden;
c)
aanbieders en gebruiksverantwoordelijken van AI-systemen die in een derde land zijn gevestigd of er zich bevinden, indien de output van het AI-systeem in de Unie wordt gebruikt;
d)
importeurs en distributeurs van AI-systemen;
e)
fabrikanten van producten die samen met hun product en onder hun eigen naam of merk een AI-systeem in de handel brengen of in gebruik stellen;
f)
gemachtigden van aanbieders die niet in de Unie gevestigd zijn;
g)
getroffen personen die zich in de Unie bevinden.
▼M1
2.
```

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie.
▼B
3.
Deze verordening is niet van toepassing op gebieden die buiten het toepassingsgebied van het Unierecht vallen en doet in geen geval afbreuk aan de bevoegdheden van de lidstaten op het gebied van nationale veiligheid, ongeacht het soort entiteit dat door de lidstaten is belast met de uitvoering van taken in verband met die bevoegdheden.
Deze verordening is niet van toepassing op AI-systemen wanneer en in zover die uitsluitend in de handel worden gebracht, in gebruik worden gesteld of, al dan niet gewijzigd, worden gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
Deze verordening is niet van toepassing op AI-systemen die niet in de Unie in de handel worden gebracht of in gebruik worden gesteld en waarvan de output in de Unie uitsluitend wordt gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
4.
Deze verordening is niet van toepassing op overheidsinstanties in derde landen of internationale organisaties die op grond van lid 1 binnen het toepassingsgebied van deze verordening vallen, wanneer deze instanties of organisaties AI-systemen gebruiken in het kader van internationale samenwerking of overeenkomsten met de Unie of een of meer lidstaten op het gebied van rechtshandhaving en justitie, op voorwaarde dat een dergelijk derde land of internationale organisatie passende waarborgen biedt met betrekking tot de bescherming van de grondrechten en fundamentele vrijheden van natuurlijke personen.
5.
Deze verordening laat de toepassing van de bepalingen inzake de aansprakelijkheid van aanbieders van tussenhandelsdiensten als vastgelegd in hoofdstuk II van Verordening (EU) 2022/2065 onverlet.
6.
Deze verordening is niet van toepassing op AI-systemen of AI-modellen, met inbegrip van hun output, die specifiek zijn ontwikkeld en in gebruik gesteld met wetenschappelijk onderzoek en wetenschappelijke ontwikkeling als enig doel.
▼M1
7.
Het Unierecht inzake de bescherming van persoonsgegevens, de privacy en de vertrouwelijkheid van communicatie is van toepassing op persoonsgegevens die worden verwerkt in verband met de rechten en verplichtingen die in deze verordening zijn vastgelegd. Onverminderd artikel 4 bis en artikel 59 van deze verordening laat deze verordening de Verordeningen (EU) 2016/679 of (EU) 2018/1725, of de Richtlijnen 2002/58/EG of (EU) 2016/680 onverlet.
▼B
8.
Deze verordening is niet van toepassing op onderzoeks-, test- of ontwikkelingsactiviteiten met betrekking tot AI-systemen of AI-modellen voor zij in de handel worden gebracht of in gebruik worden gesteld. Dergelijke activiteiten worden uitgevoerd in overeenstemming met het toepasselijke Unierecht. Testen onder reële omstandigheden vallen niet onder die uitsluiting.
9.
Deze verordening doet geen afbreuk aan de regels die zijn vastgelegd in andere rechtshandelingen van de Unie betreffende consumentenbescherming en productveiligheid.
```

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (cited by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
10.
Deze verordening is niet van toepassing op verplichtingen van gebruiksverantwoordelijken die natuurlijke personen zijn die AI-systemen gebruiken in het kader van een louter persoonlijke niet-professionele activiteit.
11.
Deze verordening belet de Unie of de lidstaten niet om wettelijke of bestuursrechtelijke bepalingen te handhaven of in te voeren die gunstiger zijn voor werknemers wat betreft de bescherming van hun rechten met betrekking tot het gebruik van AI-systemen door werkgevers, of om de toepassing van voor werknemers gunstigere collectieve overeenkomsten aan te moedigen of toe te staan.
12.
Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt.
▼M1
13.
Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:
a)
de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en
b)
een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet.
Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast om deze verordening aan te vullen door de betrokken AI-systemen met een hoog risico, de eisen of verplichtingen die kunnen worden beperkt, de voorwaarden waaronder een dergelijke beperking van toepassing is en de reikwijdte van de beperking nader te bepalen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-4c42de263b20eef7e80a0c15 (cited by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
13. Verordening (EG) nr. 300/2008 van het Europees Parlement en de Raad van 11 maart 2008 inzake gemeenschappelijke regels op het gebied van de beveiliging van de burgerluchtvaart en tot intrekking van Verordening (EG) nr. 2320/2002 (PB L 97 van 9.4.2008, blz. 72)
14. Verordening (EU) nr. 168/2013 van het Europees Parlement en de Raad van 15 januari 2013 betreffende de goedkeuring van en het markttoezicht op twee- of driewielige voertuigen en vierwielers (PB L 60 van 2.3.2013, blz. 52)
15. Verordening (EU) nr. 167/2013 van het Europees Parlement en de Raad van 5 februari 2013 inzake de goedkeuring van en het markttoezicht op landbouw- en bosbouwvoertuigen (PB L 60 van 2.3.2013, blz. 1)
16. Richtlijn 2014/90/EU van het Europees Parlement en de Raad van 23 juli 2014 inzake uitrusting van zeeschepen en tot intrekking van Richtlijn 96/98/EG van de Raad (PB L 257 van 28.8.2014, blz. 146)
17. Richtlijn (EU) 2016/797 van het Europees Parlement en de Raad van 11 mei 2016 betreffende de interoperabiliteit van het spoorwegsysteem in de Europese Unie (PB L 138 van 26.5.2016, blz. 44)
18. Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG (PB L 151 van 14.6.2018, blz. 1)
19. Verordening (EU) 2019/2144 van het Europees Parlement en de Raad van 27 november 2019 betreffende de voorschriften voor de typegoedkeuring van motorvoertuigen en aanhangwagens daarvan en van systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd wat de algemene veiligheid ervan en de bescherming van de inzittenden van voertuigen en kwetsbare weggebruikers betreft, tot wijziging van Verordening (EU) 2018/858 van het Europees Parlement en de Raad en tot intrekking van de Verordeningen (EG) nr. 78/2009, (EG) nr. 79/2009 en (EG) nr. 661/2009 van het Europees Parlement en de Raad en de Verordeningen (EG) nr. 631/2009, (EU) nr. 406/2010, (EU) nr. 672/2010, (EU) nr. 1003/2010, (EU) nr. 1005/2010, (EU) nr. 1008/2010, (EU) nr. 1009/2010, (EU) nr. 19/2011, (EU) nr. 109/2011, (EU) nr. 458/2011, (EU) nr. 65/2012, (EU) nr. 130/2012, (EU) nr. 347/2012, (EU) nr. 351/2012, (EU) nr. 1230/2012 en (EU) 2015/166 van de Commissie (PB L 325 van 16.12.2019, blz. 1)
20. Verordening (EU) 2018/1139 van het Europees Parlement en de Raad van 4 juli 2018 inzake gemeenschappelijke regels op het gebied van burgerluchtvaart en tot oprichting van een Agentschap van de Europese Unie voor de veiligheid van de luchtvaart, en tot wijziging van de Verordeningen (EG) nr. 2111/2005, (EG) nr. 1008/2008, (EU) nr. 996/2010, (EU) nr. 376/2014 en de Richtlijnen 2014/30/EU en 2014/53/EU van het Europees Parlement en de Raad, en tot intrekking van de Verordeningen (EG) nr. 552/2004 en (EG) nr. 216/2008 van het Europees Parlement en de Raad en Verordening (EEG) nr. 3922/91 van de Raad (PB L 212 van 22.8.2018, blz. 1), voor zover het gaat om het ontwerp, de productie en het in de handel brengen van luchtvaartuigen als bedoeld in artikel 2, lid 1, punten a) en b), wat betreft onbemande luchtvaartuigen, en hun motoren, propellers, onderdelen en apparatuur om het luchtvaartuig op afstand te besturen.
▼M1
21. Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad (PB L 165 van 29.6.2023, blz. 1, ELI: http://data.europa.eu/eli/reg/2023/1230/oj).
▼B
BIJLAGE II
Lijst van in artikel 5, lid 1, eerste alinea, punt h), iii), bedoelde strafbare feiten
Strafbare feiten als bedoeld in artikel 5, lid 1, eerste alinea, punt e), iii):
—
terrorisme,
—
mensenhandel,
—
seksuele uitbuiting van kinderen en kinderpornografie,
```

### eu-ai-act-regulation-2024-1689 p-a6f60ca74e8f210cb43997ed (context by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
—
illegale handel in verdovende middelen of psychotrope stoffen,
—
illegale handel in wapens, munitie of explosieven,
—
moord, zware mishandeling,
—
illegale handel in menselijke organen of weefsels,
—
illegale handel in nucleaire of radioactieve stoffen,
—
ontvoering, wederrechtelijke vrijheidsberoving of gijzeling,
—
misdrijven die onder de rechtsmacht van het Internationaal Strafhof vallen,
—
kaping van vliegtuigen of schepen,
—
verkrachting,
—
milieucriminaliteit,
```

### eu-ai-act-regulation-2024-1689 p-c6cc145a980745bb25482c9a (context by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
„AI-systeem”: een op een machine gebaseerd systeem dat is ontworpen om met verschillende niveaus van autonomie te werken en dat na het inzetten ervan aanpassingsvermogen kan vertonen, en dat, voor expliciete of impliciete doelstellingen, uit de ontvangen input afleidt hoe output te genereren zoals voorspellingen, inhoud, aanbevelingen of beslissingen die van invloed kunnen zijn op fysieke of virtuele omgevingen;
2)
„risico”: de combinatie van de kans op schade en de ernst van die schade;
3)
„aanbieder”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem of een AI-model voor algemene doeleinden ontwikkelt of laat ontwikkelen en dat systeem of model in de handel brengt of het AI-systeem in gebruik stelt onder de eigen naam of merk, al dan niet tegen betaling;
4)
„gebruiksverantwoordelijke”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem onder eigen verantwoordelijkheid gebruikt, tenzij het AI-systeem wordt gebruikt in het kader van een persoonlijke niet-beroepsactiviteit;
5)
„gemachtigde”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een schriftelijke machtiging heeft gekregen en aanvaard van een aanbieder van een AI-systeem of een AI-model voor algemene doeleinden om namens die aanbieder de verplichtingen en procedures van deze verordening respectievelijk na te komen en uit te voeren;
6)
„importeur”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een AI-systeem in de handel brengt dat de naam of het merk van een in een derde land gevestigde natuurlijke of rechtspersoon draagt;
7)
„distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de aanbieder of de importeur, die een AI-systeem in de Unie op de markt aanbiedt;
8)
„operator”: een aanbieder, productfabrikant, gebruiksverantwoordelijke, gemachtigde, importeur of distributeur;
9)
```

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-1ec25fc7-7832-45f1-b4fd-655390489b0c, lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c, lk-6ce202fb-cc1a-4c7b-8e9f-61dcf35c16f0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

### eu-ai-act-regulation-2024-1689 p-9ec2b25be323a5c69b79e1f6 (cited by lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Artikel 10
Data en datagovernance
▼M1
1.
AI-systemen met een hoog risico die technieken gebruiken die het trainen van AI-modellen met data omvatten, worden ontwikkeld op basis van datasets voor training, validatie en tests die voldoen aan de in de leden 2, 3 en 4 van dit artikel en de in artikel 4 bis, lid 1, bedoelde kwaliteitscriteria, telkens wanneer dergelijke datasets worden gebruikt.
▼B
2.
Datasets voor training, validatie en tests worden onderworpen aan praktijken op het gebied van databeheer die stroken met het beoogde doel van het AI-systeem met een hoog risico. Deze praktijken hebben in het bijzonder betrekking op:
a)
de relevante ontwerpkeuzes;
b)
processen voor dataverzameling en de oorsprong van de data en, in het geval van persoonsgegevens, het oorspronkelijke doel van de dataverzameling;
c)
relevante verwerkingsactiviteiten voor datavoorbereiding, zoals annotatie, labelen, opschoning, actualisatie, verrijking en aggregatie;
d)
het opstellen van aannames, met name met betrekking tot de informatie die de data moeten meten en vertegenwoordigen;
e)
een beoordeling van de beschikbaarheid, kwantiteit en geschiktheid van de datasets die nodig zijn;
f)
een beoordeling met het oog op mogelijke vooringenomenheid die waarschijnlijk gevolgen heeft voor de gezondheid en de veiligheid van personen, nadelige effecten heeft op de grondrechten, of leidt tot discriminatie die op grond van het Unierecht verboden is, vooral wanneer data-outputs invloed hebben op inputs voor toekomstige operaties;
```

### eu-ai-act-regulation-2024-1689 p-1e646a810cbb6185380a119d (cited by lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
g)
en passende maatregelen om mogelijke overeenkomstig punt f) vastgestelde vertekeningen op te sporen, te voorkomen en te beperken;
h)
het identificeren van relevante leemten of tekortkomingen in de data die naleving van deze verordening in de weg staan, en de manier waarop deze leemten en tekortkomingen kunnen worden aangepakt.
3.
Datasets voor training, validatie en tests zijn relevant, voldoende representatief, en zoveel mogelijk foutenvrij en volledig met het oog op het beoogde doel. De datasets hebben bovendien de passende statistische kenmerken, onder meer, waar van toepassing, met betrekking tot de personen of groepen personen ten aanzien van wie de AI-systemen met een hoog risico moeten worden gebruikt. Deze kenmerken van de datasets kunnen op het niveau van de afzonderlijke datasets of combinatie daarvan worden verwezenlijkt.
4.
Ten aanzien van datasets wordt, voor zover vereist gezien het beoogde doel hiervan, rekening gehouden met de eigenschappen of elementen die specifiek zijn voor een bepaalde geografische, contextuele, functionele of gedragsomgeving waarin het AI-systeem met een hoog risico moet worden gebruikt.
▼M1 —————
▼M1
6.
Voor de ontwikkeling van AI-systemen met een hoog risico die geen technieken voor de training van AI-modellen gebruiken, zijn de leden 2, 3 en 4 van dit artikel en artikel 4 bis, lid 1, uitsluitend van toepassing op de datasets voor tests.
▼B
```

### eu-ai-act-regulation-2024-1689 p-1c95c6f70291caf1e55973c9 (context by lk-258c5c53-e10e-43ba-ade5-fcbe0531ca38)

```text
Artikel 11
Technische documentatie
1.
De technische documentatie van een AI-systeem met een hoog risico wordt opgesteld voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld, en wordt geactualiseerd.
▼M1
Die technische documentatie wordt op zodanige wijze opgesteld dat wordt aangetoond dat het AI-systeem met een hoog risico in overeenstemming is met de eisen van deze afdeling en dat nationale bevoegde autoriteiten en aangemelde instanties over de noodzakelijke, op heldere en begrijpelijke wijze gestelde informatie beschikken om de overeenstemming van het AI-systeem met deze voorschriften te kunnen beoordelen. De documentatie omvat ten minste de in bijlage IV uiteengezette elementen. Kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, kunnen de elementen van de in bijlage IV gespecificeerde technische documentatie op vereenvoudigde wijze verstrekken. Daartoe stelt de Commissie een vereenvoudigd formulier voor technische documentatie op dat is afgestemd op de behoeften van kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen. Kmo’s, met inbegrip van start-ups, of kleine midcapondernemingen die ervoor kiezen de in bijlage IV vereiste informatie op vereenvoudigde wijze te verstrekken, gebruiken het in dit lid bedoelde formulier. Aangemelde instanties aanvaarden het formulier met het oog op de conformiteitsbeoordeling.
▼B
2.
Wanneer een AI-systeem met een hoog risico dat verband houdt met een product dat valt onder de in bijlage I, afdeling A, opgenomen harmonisatiewetgeving van de Unie in de handel wordt gebracht of in gebruik wordt gesteld, wordt een enkel technisch document opgesteld dat alle informatie bevat zoals uiteengezet in lid 1, alsook de informatie die vereist is op grond van die rechtshandelingen.
3.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om, waar nodig, bijlage IV te wijzigen om, in het licht van de technische vooruitgang, te waarborgen dat in de technische documentatie alle noodzakelijke informatie wordt verstrekt om de overeenstemming van het systeem met de eisen van deze afdeling te kunnen beoordelen.
```

### eu-ai-act-regulation-2024-1689 p-3584ce917fd06725bb032aae (context by lk-33dc535b-f958-4ccc-a8f2-4c1460202898)

```text
Artikel 9
Systeem voor risicobeheer
1.
Met betrekking tot AI-systemen met een hoog risico wordt een systeem voor risicobeheer vastgesteld, uitgevoerd, gedocumenteerd en in stand gehouden.
2.
Onder het systeem voor risicobeheer wordt verstaan een tijdens de gehele levensduur van een AI-systeem met een hoog risico doorlopend en gepland iteratief proces, dat periodieke systematische toetsing en actualisering vereist. Het omvat de volgende stappen:
a)
het vaststellen en analyseren van de bekende en de redelijkerwijs te voorziene risico’s die het AI-systeem met een hoog risico kan inhouden voor de gezondheid, veiligheid of grondrechten indien het AI-systeem met een hoog risico in overeenstemming met het beoogde doel ervan wordt gebruikt;
b)
het inschatten en evalueren van de risico’s die zich kunnen voordoen wanneer het AI-systeem met een hoog risico wordt gebruikt in overeenstemming met het beoogde doel ervan en in een situatie van redelijkerwijs te voorzien misbruik;
c)
het evalueren van andere risico’s die zich kunnen voordoen op basis van de analyse van de data die zijn verzameld door het systeem voor monitoring na het in de handel brengen, als bedoeld in artikel 72;
d)
het vaststellen van gepaste en gerichte risicobeheersmaatregelen om de op grond van punt a) vastgestelde risico’s aan te pakken.
3.
De in dit artikel bedoelde risico’s omvatten uitsluitend risico’s die redelijkerwijs kunnen worden beperkt of weggenomen via het ontwikkelen of ontwerpen van het AI-systeem met een hoog risico of de verstrekking van adequate technische informatie.
4.
Ten aanzien van de in lid 2, punt d), bedoelde risicobeheersmaatregelen wordt naar behoren rekening gehouden met de effecten en mogelijke wisselwerking die voortvloeien uit de gecombineerde toepassing van de in deze afdeling uiteengezette eisen, teneinde de risico’s doeltreffender tot een minimum te beperken en tegelijkertijd een passend evenwicht te bereiken bij de uitvoering van de maatregelen ter vervulling van de voorschriften.
5.
De in lid 2, punt d), bedoelde risicobeheersmaatregelen zijn zodanig dat het desbetreffende restrisico in verband met elk gevaar en het totale restrisico van de AI-systemen met een hoog risico aanvaardbaar wordt geacht.
```

### eu-ai-act-regulation-2024-1689 p-d2d279a1ace58a9a1f4728e4 (cited by lk-33dc535b-f958-4ccc-a8f2-4c1460202898, lk-98b5fbe3-1c94-4ecf-8d94-8e7c7fd102d3, lk-b6562e50-16b5-4290-ab82-115fab315151)

```text
Bij het vaststellen van de passendste risicobeheersmaatregelen wordt het volgende gewaarborgd:
a)
uitsluiting of beperking van op grond van lid 2 vastgestelde en geëvalueerde risico’s voor zover technisch haalbaar door middel van een adequaat ontwerp en ontwikkeling van het AI-systeem met een hoog risico;
b)
waar passend worden adequate maatregelen voor beperking en controle genomen voor het aanpakken van risico’s die niet kunnen worden uitgesloten;
c)
verstrekking van op grond van artikel 13 vereiste informatie en waar passend opleiding voor gebruiksverantwoordelijken.
Teneinde de risico’s in verband met het gebruik van het AI-systeem met een hoog risico weg te nemen of te beperken, wordt naar behoren aandacht besteed aan de te verwachten technische kennis, ervaring, scholing en opleiding van de gebruiksverantwoordelijke en de vermoedelijke context waarin het systeem dient te worden gebruikt.
6.
AI-systemen met een hoog risico worden getest met het oog op het vaststellen van de passendste en gerichte risicobeheersmaatregelen. De tests zorgen ervoor dat AI-systemen met een hoog risico consistent presteren ten aanzien van het beoogde doel ervan en in overeenstemming zijn met de eisen van deze afdeling.
7.
De testprocedures kunnen onder meer bestaan in testen onder reële omstandigheden overeenkomstig artikel 60.
8.
Het testen van AI-systemen met een hoog risico vindt, zoals passend, in de loop van het ontwikkelingsproces plaats en in ieder geval voordat het systeem in de handel wordt gebracht of in gebruik wordt gesteld. Er wordt getest aan de hand van vooraf vastgestelde beoordelingsmaatstaven en probabilistische drempels die passend zijn voor het beoogde doel van het AI-systeem met een hoog risico.
9.
Bij de uitvoering van het in de leden 1 tot en met 7 bepaalde systeem voor risicobeheer houden aanbieders rekening met de vraag of het beoogde doel van het AI-systeem met een hoog risico waarschijnlijk negatieve gevolgen zal hebben voor personen jonger dan 18 jaar en, in voorkomend geval, voor andere kwetsbare groepen.
10.
Voor aanbieders van AI-systemen met een hoog risico die onderworpen zijn aan eisen met betrekking tot interne risicobeheerprocessen uit hoofde van andere relevante bepalingen van het Unierecht, kunnen de in de leden 1 tot en met 9 bepaalde aspecten deel uitmaken van of gecombineerd worden met de op grond van dat recht vastgestelde risicobeheerprocedures.
```

### eu-ai-act-regulation-2024-1689 p-f07ed3fdc290e2c8ed5ad87b (cited by lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0)

```text
Artikel 17
Systeem voor kwaliteitsbeheer
1.
Aanbieders van AI-systemen met een hoog risico voorzien in een systeem voor kwaliteitsbeheer dat de naleving van deze verordening waarborgt. Dit systeem wordt op systematische en ordelijke wijze gedocumenteerd in de vorm van schriftelijke beleidslijnen, procedures en instructies en omvat ten minste de volgende aspecten:
a)
een strategie voor de naleving van de regelgeving, inclusief de naleving van de conformiteitsbeoordelingsprocedures en de procedures voor het beheer van de wijzigingen van het AI-systeem met een hoog risico;
b)
technieken, procedures en systematische maatregelen die moeten worden toegepast voor het ontwerp, de controle van het ontwerp en de verificatie van het ontwerp van het AI-systeem met een hoog risico;
c)
technieken, procedures en systematische maatregelen die moeten worden toegepast voor de ontwikkeling, de kwaliteitscontrole en de kwaliteitsborging van het AI-systeem met een hoog risico;
d)
procedures voor het inspecteren, testen en valideren die vóór, tijdens en na de ontwikkeling van het AI-systeem met een hoog risico moeten worden uitgevoerd en de regelmaat waarmee zij moeten worden uitgevoerd;
e)
technische specificaties, met inbegrip van normen, die moeten worden toegepast en, wanneer de relevante geharmoniseerde normen niet volledig worden toegepast of geen betrekking hebben op alle relevante eisen van afdeling 2, de middelen die worden gebruikt om ervoor te zorgen dat het AI-systeem met een hoog risico in overeenstemming is met deze eisen;
f)
systemen en procedures voor databeheer, met inbegrip van dataverwerving, -verzameling, -analyse, -labeling, -opslag, -zuivering, -aggregatie en -behoud en datamining en eventuele andere operaties met betrekking tot de data die worden uitgevoerd voorafgaand aan en met het oog op het in de handel brengen of in gebruik stellen van AI-systemen met een hoog risico;
g)
het systeem voor risicobeheer zoals bedoeld in artikel 9;
h)
het opzetten, toepassen en onderhouden van een systeem voor monitoring na het in de handel brengen, overeenkomstig artikel 72;
```

### eu-ai-act-regulation-2024-1689 p-accce67ba9f052c8780ac4f1 (cited by lk-3c7f54e5-29ba-4d4e-8608-1b78ec404371, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0)

```text
i)
procedures in verband met het melden van een ernstig incident in overeenstemming met artikel 73;
j)
de communicatie met nationale bevoegde autoriteiten, andere relevante autoriteiten, met inbegrip van autoriteiten die de toegang tot data verlenen of ondersteunen, aangemelde instanties, andere operatoren, klanten of andere belanghebbenden;
k)
systemen en procedures voor de registratie van alle relevante documentatie en informatie;
l)
het beheer van hulpmiddelen, met inbegrip van maatregelen in verband met de voorzieningszekerheid;
m)
een kader voor de verantwoording, waarin de verantwoordelijkheden van het management en ander personeel uiteen worden gezet met betrekking tot alle aspecten van dit lid.
▼M1
2.
De uitvoering van de in lid 1 bedoelde aspecten is evenredig aan de omvang van de organisatie van de aanbieder, met name als de aanbieder een kmo is, met inbegrip van een start-up, of een kleine midcaponderneming. Aanbieders voldoen hoe dan ook aan de striktheid en het beschermingsniveau die nodig zijn om te garanderen dat hun AI-systemen met een hoog risico aan deze verordening voldoen.
▼B
3.
Aanbieders van AI-systemen met een hoog risico die onderworpen zijn aan verplichtingen met betrekking tot kwaliteitsbeheersystemen of een gelijkwaardige functie uit hoofde van het desbetreffende sectorale Unierecht, kunnen de in lid 1 genoemde aspecten opnemen als onderdeel van de op grond van dat recht vastgestelde kwaliteitsbeheersystemen.
4.
Voor aanbieders die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het desbetreffende Unierecht inzake financiële diensten, wordt met uitzondering van lid 1, punten g), h) en i), van dit artikel de verplichting een systeem voor kwaliteitsbeheer in te voeren geacht te zijn vervuld door te voldoen aan de regels inzake interne governance, regelingen of processen uit hoofde van het desbetreffende Unierecht inzake financiële diensten. Daartoe wordt rekening gehouden met eventuele geharmoniseerde normen als bedoeld in artikel 40.
```

### eu-ai-act-regulation-2024-1689 p-e1d4c65904881baeaa2683e4 (context by lk-43d1c2f8-674e-4b72-999b-bc955423dce0, lk-8b8b2f3b-c3a2-4719-8be3-3fb26d3ff2b0)

```text
Artikel 18
Bewaring van documentatie
1.
De aanbieder houdt gedurende een periode van tien jaar nadat het AI-systeem met een hoog risico in de handel is gebracht of in gebruik is gesteld de volgende elementen ter beschikking van de nationale bevoegde autoriteiten:
a)
de technische documentatie als bedoeld in artikel 11;
b)
de documentatie betreffende het in artikel 17 bedoelde systeem voor kwaliteitsbeheer;
c)
in voorkomend geval de documentatie betreffende de door aangemelde instanties goedgekeurde wijzigingen;
d)
in voorkomend geval de besluiten en andere documenten die door de aangemelde instanties zijn afgegeven;
e)
de EU-conformiteitsverklaring als bedoeld in artikel 47.
2.
Elke lidstaat stelt de voorwaarden vast waaronder de in lid 1 bedoelde documentatie gedurende de in dat lid genoemde periode ter beschikking van de nationale bevoegde autoriteiten blijft voor de gevallen waarin een aanbieder of zijn op zijn grondgebied gevestigde gemachtigde failliet gaat of zijn activiteiten vóór het verstrijken van die termijn staakt.
3.
Aanbieders die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht voor financiële diensten, bewaren de technische documentatie als onderdeel van de documentatie die bewaard wordt krachtens het desbetreffende Unierecht inzake financiële diensten.
```

### eu-ai-act-regulation-2024-1689 p-4cfa1daa6fa530628ca47eb0 (cited by lk-43d1c2f8-674e-4b72-999b-bc955423dce0)

```text
Artikel 19
Automatisch gegenereerde logs
1.
Aanbieders van AI-systemen met een hoog risico bewaren de in artikel 12, lid 1, bedoelde logs die automatisch worden gegenereerd door hun AI-systemen met een hoog risico voor zover dergelijke logs onder hun controle vallen. Onverminderd het toepasselijke Unie- of nationale recht worden deze logs bewaard gedurende een periode, die passend is voor het beoogde doel van het AI-systeem met een hoog risico, van ten minste zes maanden, tenzij anders is bepaald in het toepasselijke Unie- of nationaal recht, met name het Unierecht inzake de bescherming van persoonsgegevens.
2.
Aanbieders die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, bewaren de automatisch door hun AI-systemen met een hoog risico gegenereerde logs, als onderdeel van de documentatie die bewaard wordt krachtens het desbetreffende recht inzake financiële diensten.
```

### eu-ai-act-regulation-2024-1689 p-ea07c7ee4295aafeca91bfb8 (context by lk-43d1c2f8-674e-4b72-999b-bc955423dce0)

```text
Artikel 20
Corrigerende maatregelen en mededelingsverplichting
1.
Aanbieders van AI-systemen met een hoog risico die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebracht of in gebruik gesteld AI-systeem met een hoog risico niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om dat systeem naargelang het geval in overeenstemming te brengen, uit de handel te nemen, te deactiveren of terug te roepen. Zij stellen de distributeurs van het betrokken AI-systeem met een hoog risico en, indien van toepassing, de gebruiksverantwoordelijken, de gemachtigden en importeurs dienovereenkomstig in kennis.
2.
Wanneer het AI-systeem met een hoog risico een risico vormt in de zin van artikel 79, lid 1, en de aanbieder kennis neemt van dat risico, onderzoekt hij onmiddellijk de oorzaken in samenwerking met, in voorkomend geval, de gebruiksverantwoordelijke die het risico heeft gemeld, informeert hij de markttoezichtautoriteiten die bevoegd zijn voor het betrokken AI-systeem met een hoog risico en, in voorkomend geval, de aangemelde instantie die een certificaat voor het AI-systeem met een hoog risico heeft afgegeven overeenkomstig artikel 44, met name over de aard van de non-conformiteit en over eventuele relevante getroffen corrigerende maatregelen.
```

### eu-ai-act-regulation-2024-1689 p-6932832199de00227f990e5a (context by lk-58fc3037-dff6-4e9a-b62b-33bb70e90b1c)

```text
d)
in alle specifieke situaties te kunnen besluiten om het AI-systeem met een hoog risico niet te gebruiken of de output van het AI-systeem met een hoog risico op andere wijze te negeren, door een andere beslissing te vervangen of terug te draaien;
e)
in te grijpen in de werking van het AI-systeem met een hoog risico of het systeem te onderbreken door middel van een stopknop of een vergelijkbare procedure waarmee het systeem op veilige wijze kan worden stopgezet.
5.
Voor AI-systemen met een hoog risico als bedoeld in bijlage III, punt 1, a), zijn de maatregelen als bedoeld in lid 3 van dit artikel zodanig dat zij waarborgen dat daarnaast door de gebruiksverantwoordelijke geen maatregelen worden getroffen of beslissingen worden genomen op basis van de identificatie door het systeem, tenzij deze identificatie door ten minste twee natuurlijke personen met de nodige bekwaamheid, opleiding en bevoegdheid apart zijn geverifieerd en bevestigd.
Het vereiste van een afzonderlijke verificatie door ten minste twee natuurlijke personen is niet van toepassing op AI-systemen met een hoog risico die gebruikt worden voor rechtshandhaving, migratie, grenstoezicht of asiel, in gevallen waarin het Unierecht of het nationale recht de toepassing van dit vereiste onevenredig acht.
```

### eu-clp-regulation-1272-2008 p-258151f0bea1dd32bd5e8320 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼B
P370 + P376 | In geval van brand: het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M12
P370 + P378 | In geval van brand: blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot. … De fabrikant/leverancier moet geschikte middelen specificeren.
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen C, D, E, F
▼M12
P301 + P330 + P331 | NA INSLIKKEN: de mond spoelen. GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
P302 + P335 + P334 | BIJ CONTACT MET DE HUID: losse deeltjes van de huid afvegen. In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vaste stoffen (afdeling 2.10) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vaste stoffen
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | — alleen „In koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
P303 + P361 + P353 | BIJ CONTACT MET DE HUID (of het haar): verontreinigde kleding onmiddellijk uittrekken. Huid met water afspoelen [of afdouchen]. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — de tekst tussen vierkante haakjes moet worden opgenomen wanneer de fabrikant/leverancier dit van toepassing acht voor de specifieke chemische stof.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-b2b3ae4700b06d86d9453d8a (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M12 —————
▼M19
P370 + P380 + P375 | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 + P380 + P375 | In geval van grote brand en grote hoeveelheden: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P370 + P372 + P380 + P373 | In geval van brand: ontploffingsgevaar. Evacueren. NIET blussen wanneer het vuur de ontplofbare stoffen bereikt | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P370 + P380 + P375 + [P378] | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. [Blussen met …]. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B | — de tekst tussen vierkante haakjes moet gebruikt worden indien water het risico vergroot. …De fabrikant/leverancier moet geschikte middelen specificeren.
Organische peroxiden (afdeling 2.15) | Type B
▼B
Tabel 6.4
Voorzorgsmaatregelen i.v.m. opslag
```

### eu-clp-regulation-1272-2008 p-dc5fee5e8938c8fafc83f917 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Code | Voorzorgsmaatregelen i.v.m. opslag | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P401 | Overeenkomstig … bewaren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de toepasselijke plaatselijke/regionale/nationale/internationale voorschriften specificeren.
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P402 | Op een droge plaats bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M19
P403 | Op een goed geventileerde plaats bewaren. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
Oxiderende gassen (afdeling 2.4) | 1
Gassen onder druk (afdeling 2.5) | Samengeperst gas
Vloeibaar gemaakt gas
Sterk gekoeld vloeibaar gas
Opgelost gas
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — met uitzondering van temperatuurgereguleerde zelfontledende stoffen en mengsels of organische peroxiden aangezien condensatie en daaropvolgend bevriezing kan optreden.
Organische peroxiden (afdeling 2.15)
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien de stof of het mengsel vluchtig is en er daardoor een gevaarlijke omgeving kan ontstaan.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-2badf32b04757d45c65b3390 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
3.3.3.3.2. | Wanneer gegevens over de bestanddelen van een mengsel beschikbaar zijn, maar niet over het mengsel als geheel, wordt de indeling van het mengsel als ernstig oogletsel veroorzakend of als irriterend voor de ogen in het algemeen gebaseerd op de somtheorie, dat wil zeggen dat elk bestanddeel dat bijtend is voor de huid, ernstig oogletsel veroorzaakt of irriterend is voor de ogen naar rato van zijn potentie en concentratie bijdraagt tot de algehele eigenschappen van het mengsel wat ernstig oogletsel/oogirritatie betreft. Een wegingsfactor van 10 wordt toegepast voor bestanddelen die bijtend zijn voor de huid of ernstig oogletsel veroorzaken en die in een concentratie onder de algemene concentratiegrens voor indeling in categorie 1 aanwezig zijn, maar wel in een concentratie die bijdraagt tot de indeling van het mengsel als irriterend voor de ogen. Het mengsel wordt als ernstig oogletsel veroorzakend of als irriterend voor de ogen ingedeeld als de som van de concentraties van dergelijke bestanddelen een concentratiegrens overschrijdt.
3.3.3.3.3. | In tabel 3.3.3 zijn de algemene concentratiegrenzen vermeld voor de indeling van mengsels als ernstig oogletsel veroorzakend of als irriterend voor de ogen.
3.3.3.3.4.1. | Aan de indeling van bepaalde soorten mengsels, die stoffen als zuren en basen, anorganische zouten, aldehyden, fenolen en oppervlakteactieve stoffen bevatten, moet bijzondere zorg worden besteed. De aanpak die beschreven is in de punten 3.3.3.3.1 en 3.3.3.3.2, is mogelijk niet bruikbaar omdat dergelijke stoffen veelal ernstig oogletsel veroorzaken of irriterend zijn voor de ogen bij concentraties van minder dan 1 %.
3.3.3.3.4.2. | Voor mengsels die sterke zuren of basen bevatten, wordt de pH-waarde als indelingscriterium gebruikt (zie punt 3.3.3.1.2) omdat deze een betere indicator voor ernstig oogletsel is (op basis van de zuur-/alkalireserve) dan de algemene concentratiegrenzen in tabel 3.3.3.
3.3.3.3.4.3. | Een mengsel dat bestanddelen bevat die bijtend zijn voor de huid of ernstig oogletsel veroorzaken/irriterend voor de ogen zijn en dat niet volgens de somaanpak (tabel 3.3.3) kan worden ingedeeld omdat deze aanpak wegens chemische eigenschappen onwerkbaar is, wordt ingedeeld als ernstig oogletsel veroorzakend (categorie 1) als het voor ten minste 1 % bestaat uit een bestanddeel dat is ingedeeld als bijtend voor de huid of oogletsel veroorzakend en als irriterend voor de ogen (categorie 2) als het voor ten minste 3 % bestaat uit een bestanddeel dat irriterend is voor de ogen. De indeling van mengsels met bestanddelen waarvoor de aanpak van tabel 3.3.3 ongeschikt is, is samengevat in tabel 3.3.4.
3.3.3.3.5. | Het kan voorkomen dat betrouwbare gegevens uitwijzen dat de effecten van ernstig oogletsel/oogirritatie van een bestanddeel zich niet voordoen wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.3.3 en 3.3.4 in punt 3.3.3.3.6. In deze gevallen wordt het mengsel overeenkomstig die gegevens ingedeeld (zie ook de artikelen 10 en 11). In andere gevallen, wanneer verwacht wordt dat het gevaar voor huidcorrosie/-irritatie of de effecten van ernstig oogletsel/oogirritatie van een bestanddeel zich niet voordoen wanneer het bestanddeel aanwezig is in een hoeveelheid gelijk aan of boven de algemene concentratiegrenzen in de tabellen 3.3.3 en 3.3.4, moet worden overwogen het mengsel te testen. In deze gevallen wordt een gefaseerde aanpak op basis van bewijskracht gevolgd.
3.3.3.3.6. | Als er gegevens zijn waaruit blijkt dat een of meer bestanddelen bijtend voor de huid zijn of ernstig oogletsel veroorzaken/irriterend zijn voor de ogen bij een concentratie van minder dan 1 % (bijtend voor de huid of ernstig oogletsel veroorzakend) of minder dan 3 % (irriterend voor de ogen), wordt het mengsel dienovereenkomstig ingedeeld.
Tabel 3.3.3
Algemene concentratiegrenzen voor voor huidcorrosie (categorie 1, 1A, 1B of 1C) en/of ernstig oogletsel (categorie 1) of oogirritatie (categorie 2) ingedeelde bestanddelen die bepalen of het mengsel wordt ingedeeld voor ernstig oogletsel/oogirritatie, wanneer de somaanpak van toepassing is
Som van bestanddelen ingedeeld in: | Concentratie waarbij het mengsel wordt ingedeeld voor:
Ernstig oogletsel | Oogirritatie
Categorie 1 | Categorie 2
Subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) + ernstig oogletsel (categorie 1) () | ≥ 3 % | ≥ 1 % maar < 3 %
Oogirritatie (categorie 2) | | ≥ 10 %
10 × (Subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) + ernstig oogletsel (categorie 1)) + oogirritatie (categorie 2) | | ≥ 10 %
(1) Als een bestanddeel wordt ingedeeld in zowel subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie) als ernstig oogletsel (categorie 1), wordt de concentratie ervan slechts eenmaal opgenomen in de berekening.
Tabel 3.3.4
Algemene concentratiegrenzen voor bestanddelen die bepalen of het mengsel wordt ingedeeld voor ernstig oogletsel (categorie 1) of oogirritatie (categorie 2), wanneer de somaanpak niet van toepassing is
Bestanddeel | Concentratie | Mengsel wordt ingedeeld voor:
Zuur met pH ≤ 2 | ≥ 1 % | Ernstig oogletsel (categorie 1)
```

### eu-clp-regulation-1272-2008 p-7a0d20632333fecef5936a43 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Base met pH ≥ 11,5 | ≥ 1 % | Ernstig oogletsel (categorie 1)
Andere bestanddelen die zijn ingedeeld voor huidcorrosie (subcategorie 1A, 1B of 1C of categorie 1) of ernstig oogletsel (categorie 1) | ≥ 1 % | Ernstig oogletsel (categorie 1)
Andere bestanddelen die zijn ingedeeld voor oogirritatie (categorie 2) | ≥ 3 % | Oogirritatie (categorie 2)
3.3.4. Voorlichting over de gevaren
3.3.4.1. | Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 3.3.5 vermelde etiketteringselementen gebruikt. Tabel 3.3.5 Etiketteringselementen voor ernstig oogletsel/oogirritatie () Indeling | Categorie 1 | Categorie 2 GHS-pictogrammen | [image: image] | [image: image] Signaalwoord | Gevaar | Waarschuwing Gevarenaanduiding | H318: Veroorzaakt ernstig oogletsel | H319: Veroorzaakt ernstige oogirritatie Veiligheidsaanbevelingen i.v.m. preventie | P280 | P264 P280 Veiligheidsaanbevelingen i.v.m. reactie | P305 + P351 + P338 P310 | P305 + P351 + P338 P337 + P313 Veiligheidsaanbevelingen i.v.m. opslag Veiligheidsaanbevelingen i.v.m. verwijdering (1) Wanneer een chemische stof is ingedeeld in subcategorie 1A, 1B, 1C of categorie 1 (huidcorrosie), kan de etikettering voor ernstig oogletsel/oogirritatie worden weggelaten, aangezien deze informatie al is opgenomen in gevarenaanduiding voor categorie 1 (huidcorrosie) (H314).
▼B
3.4. Sensibilisatie van de luchtwegen of van de huid
3.4.1. Definities en algemene overwegingen
▼M19
3.4.1.1. Onder „sensibilisatie van de luchtwegen” wordt verstaan overgevoeligheid van de luchtwegen na inademing van een stof of mengsel.
3.4.1.2. Onder „sensibilisatie van de huid” wordt verstaan een allergische reactie die optreedt nadat de huid in contact komt met een stof of mengsel.
▼B
3.4.1.3. Voor de toepassing van punt 3.4 omvat de sensibilisatie twee fasen: de eerste fase betreft de inductie van een gespecialiseerd immunologisch geheugen bij een individu door blootstelling aan een allergeen. De tweede fase betreft de elicitatie, dat wil zeggen het opwekken van een celgemedieerde of antilichaamgemedieerde allergische reactie door blootstelling van een gesensibiliseerd individu aan een allergeen.
3.4.1.4. Het inductiepatroon waarop de elicitatiefase volgt, is voor sensibilisatie van de luchtwegen hetzelfde als voor huidsensibilisatie. Voor huidsensibilisatie is een inductiefase vereist waarin het immuunsysteem leert te reageren; vervolgens kunnen zich klinische symptomen voordoen wanneer de blootstelling voldoende is om een zichtbare huidreactie te bewerkstelligen (elicitatiefase). Voorspellende tests volgen dan ook gewoonlijk dit patroon, waarbij er eerst een inductiefase is, en vervolgens de respons op de inductie wordt gemeten in een genormaliseerde elicitatiefase, gewoonlijk met gebruikmaking van een patchtest. Een uitzondering hierop vormt de lokale lymfkliertest, waarbij de inductierespons rechtstreeks wordt gemeten. Bij mensen wordt de huidsensibilisatie gewoonlijk met een diagnostische patchtest gemeten.
3.4.1.5. Voor zowel huid- als luchtwegsensibilisatie zijn doorgaans lagere niveaus vereist voor de elicitatie dan voor de inductie. ►M2 Bijlage II, punt 2.8 ◄ bevat bepalingen betreffende het waarschuwen van gesensibiliseerde individuen voor de aanwezigheid van een bepaald allergeen in een mengsel.
3.4.1.6. De gevarenklasse sensibilisatie van de luchtwegen of van de huid is onderverdeeld in:
— sensibilisatie van de luchtwegen; ►M2 en ◄
— sensibilisatie van de huid.
▼M2
3.4.2. Indelingscriteria voor stoffen
```

### eu-clp-regulation-1272-2008 p-eaaa084eba524abb879fbe98 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
3.4.2.1. Inhalatieallergenen
3.4.2.1.1. Gevarencategorieën
3.4.2.1.1.1. | Inhalatieallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn.
3.4.2.1.1.2. | Als er wel voldoende gegevens zijn, worden inhalatieallergenen aan de hand van een verfijnde beoordeling overeenkomstig 3.4.2.1.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige inhalatieallergenen).
3.4.2.1.1.3. | De indeling van inhalatieallergenen wordt normaal gesproken gebaseerd op effecten bij mens of dier, met inachtneming van de bewijskracht. Stoffen kunnen subcategorie 1A of 1B worden ingedeeld aan de hand van de bewijskracht overeenkomstig de criteria in tabel 3.4.1 en op grond van betrouwbare, kwalitatief goede gegevens over gevallen bij mensen of epidemiologische studies en/of waarnemingen uit geschikte dierproeven.
3.4.2.1.1.4. | Stoffen worden op grond van de in tabel 3.4.1 aangegeven criteria als inhalatieallergenen ingedeeld: Tabel 3.4.1 Gevarencategorie en subcategorieën voor inhalatieallergenen Categorie | Criteria Categorie 1 | Stoffen worden op grond van de volgende criteria als inhalatieallergenen (categorie 1) ingedeeld indien er onvoldoende gegevens voor een indeling in een van de subcategorieën zijn: a) gegevens bij de mens dat de stof specifieke overgevoeligheid van de luchtwegen kan veroorzaken en/of b) positieve resultaten van een geschikte dierproef. Subcategorie 1A | Stoffen waarvoor sensibilisatie bij mensen in hoge frequentie optreedt of waarvoor de kans op sensibilisatie op grond van dierproeven of andere tests groot wordt geacht (*1). De ernst van de reactie kan ook in aanmerking worden genomen. Subcategorie 1B | Stoffen waarvoor sensibilisatie bij mensen met lage tot matige frequentie optreedt of waarvoor de kans op sensibilisatie op grond van dierproeven of andere tests laag tot matig wordt geacht (*1). De ernst van de reactie kan ook in aanmerking worden genomen. (*1) Momenteel zijn geen erkende en gevalideerde diermodellen beschikbaar voor het testen van overgevoeligheid van de luchtwegen. Onder bepaalde omstandigheden kunnen gegevens uit dierproeven nuttige informatie opleveren bij een beoordeling op basis van de bewijskracht.
3.4.2.1.2. Gegevens bij de mens
3.4.2.1.2.1. | Gegevens dat een stof tot specifieke overgevoeligheid van de luchtwegen kan leiden, zullen gewoonlijk gebaseerd zijn op waarnemingen bij de mens. In deze context wordt bij overgevoeligheid doorgaans aan astma gedacht, maar ook andere overgevoeligheidsreacties, zoals rinitis/conjunctivitis en alveolitis, moeten in beschouwing worden genomen. De aandoening moet het klinisch karakter van een allergische reactie hebben. Immunologische mechanismen behoeven echter niet te worden aangetoond.
3.4.2.1.2.2. | Bij de evaluatie van de gegevens over de mens moet, alvorens een beslissing wordt genomen over de indeling van de stof, ook rekening worden gehouden met: a) de omvang van de blootgestelde populatie; b) de mate van blootstelling. Het gebruik van gegevens over de mens wordt behandeld in de punten 1.1.1.3, 1.1.1.4 en 1.1.1.5.
3.4.2.1.2.3. | Met bovengenoemde gegevens wordt bedoeld: a) klinische voorgeschiedenis en resultaten van geschikte longfunctieproeven met betrekking tot de blootstelling aan de stof, bevestigd door aanvullende bewijzen zoals: i) immunologische in-vivotests (bv. huidprikken); ii) immunologische in-vitrotests (bv. serologische analyse); iii) wanneer immunologische werkingsmechanismen niet zijn aangetoond, studies die wijzen op andere specifieke overgevoeligheidsreacties, bv. irritatie bij herhaalde toediening in lage concentratie, farmacologisch genedieerde effecten; iv) een chemische structuur die verwant is aan de structuur van stoffen waarvan bekend is dat zij overgevoeligheid van de luchtwegen veroorzaken; b) resultaten van een of meer positieve bronchiale provocatietests met de stof, verricht overeenkomstig aanvaarde richtsnoeren voor de bepaling van specifieke overgevoeligheidsreacties.
3.4.2.1.2.4. | De klinische voorgeschiedenis omvat zowel het medische als het beroepsverleden, zodat het verband kan worden vastgesteld tussen de blootstelling aan een specifieke stof en het ontstaan van overgevoeligheid van de luchtwegen. Tot de relevante informatie behoren eveneens verergerende factoren thuis en op het werk, het begin en het verloop van de ziekte, familiale voorgeschiedenis en medische voorgeschiedenis van de patiënt. In de medische voorgeschiedenis wordt ook vermeld of er vanaf de kinderjaren andere allergische reacties of aandoeningen van de luchtwegen zijn voorgekomen en of men roker is (geweest).
3.4.2.1.2.5. | De resultaten van positieve bronchiale provocatietests worden op zich als voldoende bewijs voor de indeling beschouwd. In de praktijk zullen echter al een groot aantal van bovengenoemde tests zijn verricht.
3.4.2.1.3. Dierproeven
▼M19
3.4.2.1.3.1. | Tot de gegevens van passende dierproeven ( 15 ) die indicatief kunnen zijn voor mogelijke overgevoeligheidsreacties van de mens ( 16 ) bij inademing, behoren de resultaten van: a) metingen van immunoglobuline E (IgE) en andere specifieke immunologische parameters, bijvoorbeeld bij muizen; b) specifieke pulmonaire reacties bij cavia's.
▼M2
3.4.2.2. Huidallergenen
3.4.2.2.1. Gevarencategorieën
3.4.2.2.1.1. | Huidallergenen worden in categorie 1 ingedeeld als er onvoldoende gegevens voor een nadere indeling in een van de subcategorieën zijn.
3.4.2.2.1.2. | Als er wel voldoende gegevens zijn, worden huidallergenen aan de hand van een verfijnde beoordeling overeenkomstig punt 3.4.2.2.1.3 ingedeeld in subcategorie 1A (sterke allergenen) of 1B (overige huidallergenen).
```

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Artikel 23
Afwijkingen van de van de etiketteringsvoorschriften in bijzondere gevallen
De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:
a) verplaatsbare gasflessen;
b) gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;
c) aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld;
d) metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten;
e) ontplofbare stoffen als bedoeld in bijlage I, punt 2.1, die in de handel worden gebracht met het oog op hun explosieve of pyrotechnische eigenschappen;
▼M12
f) stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of ernstig oogletsel (categorie 1);
▼M37
g) munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad ( 3 ), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
▼B
```

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### eu-clp-regulation-1272-2008 p-85de53858830bd1745a1ecdb (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
Artikel 30
Aanpassing van de informatie op het etiket
1. In geval van een wijziging van de indeling of etikettering van een stof of een mengsel, die leidt tot de toevoeging van een nieuwe gevarenklasse of een strengere indeling, of die nieuwe aanvullende informatie op het etiket overeenkomstig artikel 25 vereist, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen zes maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
2. Indien een andere dan de in lid 1 van dit artikel bedoelde wijziging van de indeling of etikettering van een stof of mengsel vereist is, zorgt de leverancier van die stof of dat mengsel ervoor dat het etiket wordt bijgewerkt zonder onnodige vertraging en in elk geval uiterlijk binnen 18 maanden nadat de resultaten van de in artikel 15, lid 4, bedoelde nieuwe evaluatie zijn verkregen door, of zijn meegedeeld aan, die leverancier.
3. De leden 1 en 2 zijn niet van toepassing wanneer een wijziging van de indeling en etikettering van een stof of mengsel het gevolg is van een geharmoniseerde indeling en etikettering van een stof in een op grond van artikel 37, lid 5, vastgestelde gedelegeerde handeling of van een bepaling in een op grond van artikel 53, lid 1, vastgestelde gedelegeerde handeling. In dergelijke gevallen zorgt de leverancier ervoor dat het etiket wordt bijgewerkt op de datum die in de desbetreffende gedelegeerde handeling is vastgesteld.
4. De leverancier van een stof die of een mengsel dat onder het toepassingsgebied van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012 valt, werkt het etiket bij overeenkomstig die verordeningen.
▼B
HOOFDSTUK 2
Aanbrengen van etiketten
```

### eu-clp-regulation-1272-2008 p-6ae08652bf14fa74f23b7ef7 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
▼B
1.4. Verzoek tot gebruik van een andere chemische naam
1.4.1. Verzoeken tot gebruik van een andere chemische naam uit hoofde van artikel 24 kunnen alleen worden ingewilligd wanneer
I) voor deze stof in de Gemeenschap geen blootstellingsgrens voor de werkplek is vastgesteld en
II) de fabrikant, importeur of downstreamgebruiker kan aantonen dat met het gebruik van een andere chemische naam wordt voldaan aan de eis om voldoende informatie te verstrekken opdat de nodige voorzorgsmaatregelen op het gebied van gezondheid en veiligheid op de werkplek kunnen worden genomen, en aan de eis dat de risico's die uit de verwerking van het mengsel voortvloeien, kunnen worden beheerst; en tevens
III) de stof uitsluitend in een of meerdere van de volgende gevarencategorieën is ingedeeld:
a) een van de gevarencategorieën vermeld in deel 2 van deze bijlage;
b) acute toxiciteit, categorie 4;
c) huidcorrosie/-irritatie, categorie 2;
d) ernstig oogletsel/oogirritatie, categorie 2;
e) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 2 of 3;
f) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2;
g) gevaar voor het aquatisch milieu, chronisch, categorie 3 of 4.
1.4.2. De keuze van de chemische naam (namen) voor mengsels die voor de geur- of reukstoffensector zijn bestemd
Voor stoffen die in de natuur voorkomen, kan een chemische naam of kunnen chemische namen van het type „etherische olie van …” of „extract van …” worden gebruikt in plaats van de chemische namen van de bestanddelen van die etherische olie of dat extract bedoeld in artikel 18, lid 3, onder b).
1.5. Vrijstelling van de etiketterings- en verpakkingsvoorschriften
▼M37
1.5.1. Vrijstelling van artikel 31 overeenkomstig artikel 29, lid 1
1.5.1.1. Indien artikel 29, lid 1, van toepassing is, kunnen de etiketteringselementen zoals bedoeld in artikel 17 aangebracht worden op een hangkaartje of op een buitenverpakking.
1.5.1.2. Indien punt 1.5.1.1 van toepassing is, staan op het etiket van een binnenverpakking ten minste de gevarenpictogrammen, de signaalwoorden, de in artikel 18, lid 2, bedoelde productidentificatie voor stoffen of de in artikel 18, lid 3, punt a), bedoelde handelsnaam of benaming voor mengsels, alsmede de naam en het telefoonnummer van de leveranciers van de stof of het mengsel vermeld.
```

### eu-clp-regulation-1272-2008 p-3511dbd00ad5bf8f8be37f67 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
1.5.2. Vrijstelling van artikel 17 overeenkomstig artikel 29, lid 2
▼B
1.5.2.1. Etikettering van pakketten met een totale inhoud van ten hoogste 125 ml
1.5.2.1.1. De in artikel 17 bedoelde voorschriften inzake etiketteringselementen behoeven wat betreft de gevarenaanduidingen en de voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën niet te worden nageleefd:
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) oxiderende gassen van categorie 1;
2) gassen onder druk
3) ontvlambare vloeistoffen van categorie 2 of 3;
4) ontvlambare vaste stoffen van categorie 1 of 2;
5) zelfontledende stof of mengsel, type C tot en met F;
6) voor zelfverhitting vatbare stof of mengsel van categorie 2
7) stoffen en mengsels die in contact met water ontvlambare gassen van categorie 1, 2 of 3 ontwikkelt;
8) oxiderende vloeistoffen van categorie 2 of 3;
9) oxiderende vaste stoffen van categorie 2 of 3;
10) organische peroxiden, types C tot en met F;
11) acuut toxische stoffen van categorie 4, indien de stoffen of mengsels niet aan het publiek worden aangeboden;
12) irriterend voor de huid, categorie 2;
13) irriterend voor de ogen, categorie 2;
14) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 2 of 3, indien de stof of het mengsel niet aan het publiek wordt aangeboden;
```

### eu-clp-regulation-1272-2008 p-c859798c1e2c414a4bada513 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
15) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2, indien de stof of het mengsel niet aan het publiek wordt aangeboden;
16) acuut gevaar voor het aquatisch milieu, categorie 1;
17) chronisch gevaar voor het aquatisch milieu, categorie 1 of 2.
De vrijstellingen van Richtlijn 75/324/EEG, op grond waarvan kleine pakketten van aërosolen niet als ontvlambaar hoeven te worden geëtiketteerd, is van toepassing op spuitbussen.
1.5.2.1.2. De voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën mogen uit de bij artikel 17 voorgeschreven etiketteringselementen worden weggelaten:
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) ontvlambare gassen van categorie 2;
2) giftig voor de voortplanting; effecten op of via lactatie.
3) chronisch gevaar voor het aquatisch milieu, categorie 3 of 4.
1.5.2.1.3. ►M2 De pictogrammen, signaalwoorden, gevarenaanduidingen en voorzorgsmaatregelen die aan de volgende gevarencategorieën verbonden zijn, mogen uit de krachtens artikel 17 vereiste etiketteringselementen worden weggelaten: ◄
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) bijtend voor metalen.
1.5.2.2. Etikettering van oplosbare verpakkingen voor eenmalig gebruik
De bij artikel 17 voorgeschreven etiketteringselementen mogen van oplosbare verpakkingen voor eenmalig gebruik worden weggelaten:
a) bij oplosbare verpakkingen met een inhoud van ten hoogste 25 ml;
▼M2
b) wanneer de inhoud van de oplosbare verpakking in uitsluitend een of meer van de bij punt 1.5.2.1.1, onder b), 1.5.2.1.2, onder b), of 1.5.2.1.3, onder b), vermelde gevarencategorieën is ingedeeld, en
▼B
```

### eu-clp-regulation-1272-2008 p-c106d4462bde3b3b7daf2d45 (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
c) wanneer de oplosbare verpakkingen in een buitenverpakking zit die volledig aan de eisen van artikel 17 voldoet.
1.5.2.3. Punt 1.5.2.2 is niet van toepassing op stoffen of mengsels die onder Richtlijn 91/414/EEG of Richtlijn 98/8/EG vallen.
▼M4
1.5.2.4. Etikettering van binnenverpakkingen met een totale inhoud van ten hoogste 10 ml
▼M37
1.5.2.4.1. De in artikel 17 voorgeschreven etiketteringselementen hoeven niet op de binnenverpakking te staan wanneer de binnenverpakking niet meer dan 10 ml bevat en een of meer van de volgende zaken van toepassing is:
a) de stof of het mengsel wordt in de handel gebracht voor levering aan een distributeur of een downstreamgebruiker voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling of voor analyses ten behoeve van kwaliteitscontrole en de binnenverpakking zit in een buitenverpakking die aan de voorschriften van artikel 17 voldoet;
b) de stof of het mengsel behoeft overeenkomstig de delen 1 of 2 van bijlage II niet te worden geëtiketteerd en is niet ingedeeld in een van de volgende gevarenklassen en -categorieën:
i) acute toxiciteit, alle categorieën;
ii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorieën 1 en 2;
iii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv) huidcorrosie, categorie 1, alle subcategorieën;
v) ernstig oogletsel, categorie 1;
vi) sensibilisatie van de luchtwegen, alle categorieën;
vii) aspiratiegevaar;
viii) mutageniteit in geslachtscellen, alle categorieën;
ix) kankerverwekkendheid, alle categorieën;
x) voortplantingstoxiciteit, alle categorieën;
xi) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
c) de stof of het mengsel moet overeenkomstig de delen 1 of 2 van bijlage II worden geëtiketteerd, maar is niet ingedeeld in een van de in punt b) van dit punt bedoelde gevarenklassen en -categorieën, en heeft een binnenverpakking die in een buitenverpakking zit die voldoet aan de voorschriften van artikel 17.
```

### eu-clp-regulation-1272-2008 p-a2526581a2cfc5e15500786a (cited by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
▼M4
1.5.2.4.2. Niettegenstaande de punten 1.5.1.2 en 1.5.2.4.1 moet(en) de productidentificatie en in voorkomend geval de gevarenpictogrammen „GHS01”, „GHS05”, „GHS06” en/of „GHS08” op het etiket van de binnenverpakking staan. Indien meer dan twee pictogrammen zijn toegewezen, krijgen „GHS06” en „GHS08” voorrang op „GHS01” en „GHS05”.
1.5.2.5. | Punt 1.5.2.4 is niet van toepassing op stoffen of mengsels die onder Verordeningen (EG) nr. 1107/2009 of (EU) nr. 528/2012 vallen.
▼M37
1.6. Etiketteringselementen waarvan het is toegestaan dat zij alleen op een digitaal etiket worden verstrekt
Aanvullende informatie zoals bedoeld in artikel 25, lid 3.
▼B
2. DEEL 2: FYSISCHE GEVAREN
2.1. Ontplofbare stoffen
2.1.1. Definities
2.1.1.1. Onder de klasse ontplofbare stoffen vallen:
a) ontplofbare stoffen en mengsels;
b) ontplofbare voorwerpen, met uitzondering van apparatuur die ontplofbare stoffen of mengsels in zodanige hoeveelheid of van zodanige aard bevat dat onopzettelijke of accidentele ontsteking of inleiding ervan geen effecten buiten die apparatuur teweegbrengt door scherfwerking, brand, rook, warmte of lawaai; en tevens
▼M19
c) niet onder a) en b) hierboven vermelde stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
▼B
2.1.1.2. Voor de toepassing van deze verordening wordt verstaan onder:
„ontplofbare stoffen of mengsels”: vaste of vloeibare stoffen of mengsels van stoffen die als zodanig door een chemische reactie gassen kunnen ontwikkelen met een zodanige temperatuur en druk, en met zodanige snelheid dat schade aan de omgeving wordt toegebracht. Hieronder vallen ook pyrotechnische stoffen die geen gassen ontwikkelen;
„pyrotechnische stoffen of mengsels”: stoffen of mengsels van stoffen bestemd om als gevolg van niet-detonatieve, zichzelf onderhoudende exotherme chemische reacties een effect te veroorzaken in de vorm van warmte, licht, geluid, gas of rook of een combinatie daarvan;
„instabiele ontplofbare stoffen”: ontplofbare stoffen of mengsels die thermisch instabiel zijn en/of te gevoelig zijn om normaal te worden behandeld, vervoerd en gebruikt;
```

### eu-clp-regulation-1272-2008 p-af061e7486246415e5db77f0 (context by lk-938b197c-c68d-42b8-822b-144ee1d31549)

```text
„ontplofbare voorwerpen”: voorwerpen die een of meer ontplofbare stoffen of mengsels bevatten;
„pyrotechnische voorwerpen”: voorwerpen die een of meer pyrotechnische stoffen of mengsels bevatten;
„intentionele ontplofbare stoffen”: stoffen, mengsels en voorwerpen die vervaardigd zijn om een praktisch explosief of pyrotechnisch effect teweeg te brengen.
2.1.2. Indelingscriteria
2.1.2.1. Stoffen, mengsels en voorwerpen van deze klasse worden als instabiele ontplofbare stoffen ingedeeld op basis van de flowchart in figuur 2.1.2. ►M4 De testmethoden staan beschreven in deel I van de UN RTDG, Manual of Tests and Criteria. ◄
2.1.2.2. Stoffen, mengsels en voorwerpen van deze klasse die niet als instabiele ontplofbare stof zijn ingedeeld, worden aan de hand van het soort gevaar dat zij opleveren in een van de volgende subklassen ingedeeld:
a) Subklasse 1.1 stoffen, mengsels en voorwerpen met gevaar voor massa-explosie (een massa-explosie is een explosie die vrijwel onmiddellijk nagenoeg de volledige aanwezige hoeveelheid treft);
b) Subklasse 1.2 stoffen, mengsels en voorwerpen met gevaar voor scherfwerking, maar zonder gevaar voor massa-explosie;
c) Subklasse 1.3 stoffen, mengsels en voorwerpen met gevaar voor brand en hetzij een gering gevaar voor luchtdrukwerking, hetzij een gering gevaar voor scherfwerking, of beide, maar zonder gevaar voor massa-explosie:
i) waarvan de verbranding aanzienlijke warmtestraling oplevert; of
ii) die een voor een uitbranden, waarbij een geringe luchtdruk- of scherfwerking, of beide, optreden;
d) Subklasse 1.4 stoffen, mengsels en voorwerpen die geen groot gevaar opleveren:
— stoffen, mengsels en voorwerpen die slechts een gering gevaar opleveren bij ontsteking of inleiding. De gevolgen blijven in hoofdzaak beperkt tot de verpakking en er valt geen scherfwerking van enige omvang of reikwijdte te verwachten. Een van buitenaf inwerkende brand mag niet leiden tot een vrijwel onmiddellijke ontploffing van nagenoeg de gehele inhoud van de verpakking;
e) Subklasse 1.5 zeer weinig gevoelige stoffen of mengsels met gevaar voor massa-explosie:
— stoffen en mengsels met gevaar voor massa-explosie, maar die zo weinig gevoelig zijn dat er onder normale omstandigheden een zeer geringe kans bestaat op inleiding of op de overgang van verbranding naar detonatie;
▼M19
f) Subklasse 1.6 extreem weinig gevoelige voorwerpen zonder gevaar voor massa-explosie:
— voorwerpen die voornamelijk extreem weinig gevoelige stoffen of mengsels bevatten;
— en een verwaarloosbare kans op een onbedoelde inleiding of voortplanting vertonen.
▼B
```

