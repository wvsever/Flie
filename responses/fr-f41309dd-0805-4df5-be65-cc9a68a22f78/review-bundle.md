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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.8,
  "detail": "run by the remote factory executor at 684b9cb4c91efdb5796a8a50e1e8b9128d15709d"
 }
]
```

## lk-b636b679-6f08-4a16-9a81-e49b400eae3a

- inputSha256: `1c1f995f6aa0af2318702f4751c4c2f085030945cb1712bab57d6133f01507ff`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8ebe76771f44c018cc6fdc8b (context), brussels-air-climate-energy-code-2013/p-e68e9180300eee005e8492eb (cited), brussels-air-climate-energy-code-2013/p-a3fdfda5975c777093816190 (context), brussels-air-climate-energy-code-2013-fr/p-3ac7daaed4d8b9b369237f28 (context), brussels-air-climate-energy-code-2013-fr/p-eac69ef811439443caf84182 (cited), brussels-air-climate-energy-code-2013-fr/p-3d517999403e87f817b438e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b636b679-6f08-4a16-9a81-e49b400eae3a","kind":"obligation","title":"COBRACE art. 2.4.2 § 3, first paragraph: where works are carried out for the account of a public administration, the new EPB units meet the 'zero energy' EPB requirements since 1 January 2019","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e68e9180300eee005e8492eb","quote":"Wanneer de persoon voor wiens rekening de werken worden uitgevoerd een openbaar bestuur is, beantwoorden de nieuwe EPB-eenheden vanaf 1 januari 2019 aan de EPB-eisen van \" zero energieverbruik \"."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-eac69ef811439443caf84182","quote":"Lorsque la personne pour le compte de laquelle les travaux sont effectués est un pouvoir public, les unités PEB neuves répondent aux exigences PEB de consommation"}],"actor":{"text":"The public administration for whose account the works are carried out; in practice also the design and build teams that execute them.","evidenceIds":["e1"]},"action":{"text":"New EPB units meet the 'zero energy' EPB requirements.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The person for whose account the works are carried out is a public administration.","evidenceIds":["e1"]}],"timing":[{"text":"From 1 January 2019.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.4.2 § 3. Later amendments were not verified. The archived French text of the same paragraph was compared on 25 December 2026 and gives the same date and requirement.","Split on 25 December 2026 from lk-2c6ed5b4-f27d-4102-8512-fc59d313b443, which joined two duties of art. 2.4.2 § 3 with a different trigger and start date.","The paragraph does not say whether the date of the permit application or the completion date counts.","For new EPB units belonging to, used by or intended for public authorities, the zero-emission and solar duty starts on 31 December 2026 (lk-f25ce7c3-2973-400f-b31a-165310e8423d). The article does not say that the zero-energy duty ends then. The general zero-energy duty for all new EPB units is in lk-ac1f7adc-23b8-4030-bc88-006026a6590b.","Relevant to public tenders; Flie stores no EPB values and must not mark a project as compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c6ed5b4-f27d-4102-8512-fc59d313b443","evidenceIds":["e1"],"note":"Art. 2.4.2 § 3, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e1"],"note":"Start date stated in the paragraph itself."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text states no end date for this paragraph."},"verifiedOn":"2026-12-25"}}
```

## lk-f25ce7c3-2973-400f-b31a-165310e8423d

- inputSha256: `ad390eb9a9f5194cc76fc9bb65bb7dc137fd95bde91c0273f77b70d6caabdf2d`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8ebe76771f44c018cc6fdc8b (context), brussels-air-climate-energy-code-2013/p-e68e9180300eee005e8492eb (cited), brussels-air-climate-energy-code-2013/p-a3fdfda5975c777093816190 (context), brussels-air-climate-energy-code-2013-fr/p-3ac7daaed4d8b9b369237f28 (context), brussels-air-climate-energy-code-2013-fr/p-eac69ef811439443caf84182 (cited), brussels-air-climate-energy-code-2013-fr/p-3d517999403e87f817b438e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f25ce7c3-2973-400f-b31a-165310e8423d","kind":"obligation","title":"COBRACE art. 2.4.2 § 3, second paragraph, starting on 31 December 2026: new EPB units that belong to, are used by or are intended for public authorities must meet the zero-emission EPB requirements and be equipped with appropriate solar energy production systems","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e68e9180300eee005e8492eb","quote":"Vanaf 31 december 2026 moeten nieuwe EPB-eenheden die toebehoren aan de overheden, of worden gebruikt door één of meerdere overheden of daarvoor zijn bestemd, voldoen aan de EPB-eisen zero-emissie en met passende productiesystemen van zonne-energie zijn uitgerust.]1"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-eac69ef811439443caf84182","quote":"A partir du 31 décembre 2026, les unités PEB neuves appartenant aux pouvoirs publics ou occupées ou destinées à être occupées par un ou plusieurs pouvoirs publics répondent aux exigences PEB zéro émission et sont équipées de systèmes de production d'énergie solaire appropriés."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e68e9180300eee005e8492eb","quote":"(1)<ORD 2024-03-07/16, art. 48, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"Public authorities that own, use or will use new EPB units in Brussels; in practice also the clients and the design and build teams of those units. The paragraph does not name who bears the duty.","evidenceIds":["e1"]},"action":{"text":"New EPB units must meet the zero-emission EPB requirements and be equipped with appropriate solar energy production systems.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The new EPB units belong to public authorities, are used by one or more public authorities, or are intended for that use.","evidenceIds":["e1","e2"]}],"timing":[{"text":"From 31 December 2026. The ordinance of 7 March 2024 (art. 48) inserted the paragraph, in force on 1 April 2024.","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.4.2 § 3. Later amendments were not verified. The archived French text of the same paragraph was compared on 25 December 2026 and gives the same date and requirement.","Split on 25 December 2026 from lk-2c6ed5b4-f27d-4102-8512-fc59d313b443, which joined two duties of art. 2.4.2 § 3 with a different trigger and start date.","Justel amendment markers such as ']1' are part of the quoted text.","The paragraph does not say whether the date of the permit application or the completion date counts, and the article does not define which solar production systems are appropriate.","The zero-energy duty for works for the account of a public administration, since 1 January 2019, is in lk-b636b679-6f08-4a16-9a81-e49b400eae3a. The general zero-emission duty for new EPB units starts on 31 December 2029 (lk-ac1f7adc-23b8-4030-bc88-006026a6590b).","Relevant to public tenders; Flie stores no EPB values and must not mark a project as compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c6ed5b4-f27d-4102-8512-fc59d313b443","evidenceIds":["e1"],"note":"Art. 2.4.2 § 3, second paragraph."}],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e3"],"note":"Justel marker of art. 48 of the ordinance of 7 March 2024, which inserted the paragraph."},"applicationFrom":{"status":"KNOWN","value":"2026-12-31","evidenceIds":["e1"],"note":"Start date stated in the paragraph itself. The duty does not apply before that day."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text states no end date for this paragraph."},"verifiedOn":"2026-12-25"}}
```

## lk-ee4e19a5-f825-4235-ad51-65e974d3039a

- inputSha256: `7873f5ff1239d4f124d2ab58992d150aefb81cb1c885c3f98bbf636bd6f189ec`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-b7ba3d47d672815bd23ab72c (cited), eu-ai-act-regulation-2024-1689/p-6932832199de00227f990e5a (cited), eu-ai-act-regulation-2024-1689/p-82ba88da3531e9da3a7030a8 (context), eu-ai-act-regulation-2024-1689/p-3bc31c3def1d257afeaf7bcd (context), eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (cited), eu-ai-act-regulation-2024-1689/p-20153e11ac2ce5ce0a22e222 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee4e19a5-f825-4235-ad51-65e974d3039a","kind":"obligation","title":"AI Act Article 14(4)(d) and (e), not yet applicable (from 2 December 2027 for Annex III systems, 2 August 2028 for Annex I systems): providers must enable human overseers of high-risk AI to override its output and stop it safely","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6932832199de00227f990e5a","quote":"in alle specifieke situaties te kunnen besluiten om het AI-systeem met een hoog risico niet te gebruiken of de output van het AI-systeem met een hoog risico op andere wijze te negeren, door een andere beslissing te vervangen of terug te draaien;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6932832199de00227f990e5a","quote":"in te grijpen in de werking van het AI-systeem met een hoog risico of het systeem te onderbreken door middel van een stopknop of een vergelijkbare procedure waarmee het systeem op veilige wijze kan worden stopgezet."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b7ba3d47d672815bd23ab72c","quote":"Met het oog op de uitvoering van de leden 1, 2 en 3 wordt het AI-systeem met een hoog risico zodanig aan de gebruiksverantwoordelijke verstrekt dat natuurlijke personen die verantwoordelijk zijn voor het menselijk toezicht, in staat worden gesteld om waar passend en evenredig:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"Provider implementing human oversight measures under article 14(4).","evidenceIds":["e1","e3"]},"action":{"text":"From 2 December 2027 (Annex III systems) or 2 August 2028 (Article 6(1) and Annex I systems): provide the high-risk AI system in such a way that human oversight personnel can decide not to use it, disregard, override or reverse its output, and intervene in or safely interrupt its operation.","evidenceIds":["e1","e2","e3","e9","e10","e11"]},"conditions":[{"text":"Only where appropriate and proportionate, as part of implementing article 14(1) to (3); the system is provided to the deployer so that the persons responsible for oversight can do so.","evidenceIds":["e3"]},{"text":"The AI system is high-risk: under Article 6(1) when both product-related conditions are met, or under Article 6(2) when it is listed in Annex III, unless the Article 6(3) derogation applies. An Annex III system that profiles natural persons is always high-risk.","evidenceIds":["e4","e5","e6","e7"]}],"exceptions":[{"text":"Article 14 does not apply to Article 6(1) high-risk systems related to products under the legislation in Annex I, Section B: only Articles 6(1), 60a and 102 to 112 apply to them.","evidenceIds":["e8"]}],"timing":[{"text":"Not yet applicable. Chapter III, Sections 1 to 3 (which include Article 14) apply from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I.","evidenceIds":["e9","e10","e11"]},{"text":"For high-risk systems placed on the market or put into service before the application date of Chapter III, operators are covered only if the design is significantly changed from that date (Article 111(2); the large-scale IT systems of Article 111(1) have their own rule). Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e12","e13"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only. The authentic Official Journal acts and any change after 27 July 2026 are not in the archive. Whether a particular system is high-risk is a separate question under Article 6 with Annex I or III; no classification of Flie or of any company system is inferred. The other exclusions of Article 2 are not stated here.","Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e9","e10","e11"],"note":"Future rule. Article 14 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-eec69d00-0933-4633-a142-a1ddb95bf4ae

- inputSha256: `6481de0f1b0a266147364ae7334d11bf89058d77c28ab3cb43d6118da38d1db4`
- dependencyDigests: `{"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5": "dc594cda3adf666db9f9846a2af19456ea8a35dc7ac4b10001e065d327d740fa"}`
- passages: eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (context), eu-ai-act-regulation-2024-1689/p-656e652d721d92eb40fd8512 (cited), eu-ai-act-regulation-2024-1689/p-05c4f8219beb25e4e766c489 (cited), eu-ai-act-regulation-2024-1689/p-7703580785ce574fb8a401e5 (context), eu-ai-act-regulation-2024-1689/p-bdeef1367d5a51839c3aade9 (cited), eu-ai-act-regulation-2024-1689/p-b7b97e893121fd2b1f539379 (context), eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context), eu-ai-act-regulation-2024-1689/p-b082dc361adc270efaf212cf (cited), eu-ai-act-regulation-2024-1689/p-0d6e21b258d8a0e163a3f02d (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eec69d00-0933-4633-a142-a1ddb95bf4ae","kind":"deadline","title":"AI Act Article 73(4): in the event of a person's death, the report must be made immediately once a causal link with the high-risk AI system is established or suspected, and at the latest ten days after awareness of the serious incident","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"het overlijden van een persoon of ernstige schade voor de gezondheid van een persoon;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b082dc361adc270efaf212cf","quote":"In afwijking van artikel 73 melden aanbieders van AI-systemen met een hoog risico die op grond van lid 1 van dit artikel onder de bevoegdheid van het AI-bureau vallen, elk ernstig incident aan het AI-bureau. Artikel 73, leden 2 tot en met 9, is van overeenkomstige toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Provider of a high-risk AI system placed on the Union market.","evidenceIds":["e1"]},"action":{"text":"Reports it to the market surveillance authority of the Member State where the incident occurred.","evidenceIds":["e2","e1"]},"conditions":[{"text":"A person has died; death is a serious incident when an incident or malfunction of the AI system directly or indirectly leads to it (Article 3(49)(a)).","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Annex III systems whose provider is subject to Union legal instruments with equivalent reporting duties: reporting of serious incidents is limited to incidents under Article 3(49)(c), breach of Union-law obligations protecting fundamental rights (Article 73(9)). A death as such is then not reportable under this article.","evidenceIds":["e5","e6"]},{"text":"Systems that are safety components of devices, or are themselves devices, under Regulations (EU) 2017/745 and (EU) 2017/746: reporting is likewise limited to Article 3(49)(c) incidents and goes to the national competent authority designated for that purpose (Article 73(10)). A death as such is then not reportable under this article.","evidenceIds":["e7","e6"]},{"text":"Provider of a high-risk system for which the AI Office is competent under Article 75(1): it reports every serious incident to the AI Office instead; Article 73(2) to (9), including this time limit, applies accordingly (Article 75(1 bis)).","evidenceIds":["e8"]},{"text":"High-risk systems under Article 6(1) related to products under Annex I, section B: Article 73 is not among the provisions that apply to them (Article 2(2)).","evidenceIds":["e9"]}],"timing":[{"text":"Immediately after the provider or the deployer has established a causal link between the high-risk AI system and the serious incident, or as soon as it suspects one.","evidenceIds":["e2"]},{"text":"At the latest ten days after the date on which the provider or, where applicable, the deployer becomes aware of the serious incident.","evidenceIds":["e2"]},{"text":"Where necessary to ensure timely reporting, an initial incomplete report may be made, followed by a complete report (Article 73(5)).","evidenceIds":["e10"]},{"text":"The Regulation applies in general from 2 August 2026, and Article 73 is not among the listed exceptions. The high-risk classification rules of Article 6 apply only from 2 December 2027 (Annex III) or 2 August 2028 (Annex I) (Article 113).","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Serious harm to a person's health without death is also within Article 3(49)(a) but is not covered by paragraph 4. Reporting duties under other law, for example on accidents at work, are separate and were not examined.","UNKNOWN: how Article 73 operates before the classification rules of Article 6 apply to a system. Article 113 does not say so expressly; no conclusion is drawn here.","The general duty and the 15-day limit are in lk-3cda3b61-f1c4-474f-8cea-5184bca443e5; the staged dates in lk-a0e931a9-797c-4080-8aa1-289a836b9dc2. Article 73(6) (investigation after the report), Article 60(7) (testing in real-world conditions) and the deployer duty to inform the provider in Article 26(5) are not restated. The Commission guidance announced in Article 73(7) was not found in the archive or read. The text counts in days and does not say here how the period is calculated.","Read in the archived Dutch consolidated text of 27 July 2026 (source eu-ai-act-regulation-2024-1689). The amending Regulation (EU) 2026/1744 was read only through its effect in that text (mark M1); the authentic Official Journal texts are not archived and were not read. No classification of Flie is inferred.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): created as an atomic successor of lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f, which joined the two accelerated reporting deadlines. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f","evidenceIds":["e2"],"note":"Successor for Article 73(4): ten-day limit in the event of death."},{"type":"EXCEPTION_TO","target":"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5","evidenceIds":["e2"],"note":"Same report as in that record; this time limit applies notwithstanding the general limit of Article 73(2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e12","e13","e14"],"note":"Future rule. Article 73 itself applies from the general date, 2 August 2026 (Article 113, second paragraph), but this duty needs a high-risk AI system, and the rules that classify systems as high-risk apply only from 2 December 2027 (Annex III systems) and 2 August 2028 (Annex I systems). The record covers both groups, so the later date is given: for Annex III systems the duty already applies from 2 December 2027. Whether Article 73 has any effect before then is uncertain; Article 113 does not say so."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0

- inputSha256: `3bbeff9d41549ff07917826f8a4bbf2621fe49f5f3318d868fb746125b7b9e42`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-8c8d8f6790acb369c67243e9 (context), eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (cited), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (context), eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (cited), eu-ai-act-regulation-2024-1689/p-20153e11ac2ce5ce0a22e222 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0","kind":"obligation","title":"AI Act Article 26(1), not yet applicable (from 2 December 2027 for Annex III systems, 2 August 2028 for Annex I systems): deployers must take measures to use high-risk AI systems in accordance with the instructions for use","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-ba4b2e26fc3a9074923d25ce","quote":"Gebruiksverantwoordelijken van AI-systemen met een hoog risico nemen passende technische en organisatorische maatregelen om te waarborgen dat zij dergelijke systemen gebruiken in overeenstemming met de gebruiksaanwijzingen die bij de systemen zijn gevoegd, op grond van de leden 3 en 6."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"Deployers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"From 2 December 2027 (Annex III systems) or 2 August 2028 (Article 6(1) and Annex I systems): take appropriate technical and organisational measures to ensure that the systems are used in accordance with the accompanying instructions for use, pursuant to paragraphs 3 and 6.","evidenceIds":["e1","e7","e8","e9"]},"conditions":[{"text":"The AI system is high-risk: under Article 6(1) when both product-related conditions are met, or under Article 6(2) when it is listed in Annex III, unless the Article 6(3) derogation applies. An Annex III system that profiles natural persons is always high-risk.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"Article 26 does not apply to Article 6(1) high-risk systems related to products under the legislation in Annex I, Section B: only Articles 6(1), 60a and 102 to 112 apply to them.","evidenceIds":["e6"]}],"timing":[{"text":"Not yet applicable. Chapter III, Sections 1 to 3 (which include Article 26) apply from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I.","evidenceIds":["e7","e8","e9"]},{"text":"For high-risk systems placed on the market or put into service before the application date of Chapter III, operators are covered only if the design is significantly changed from that date (Article 111(2); the large-scale IT systems of Article 111(1) have their own rule). Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e10","e11"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only. The authentic Official Journal acts and any change after 27 July 2026 are not in the archive. Whether a particular system is high-risk is a separate question under Article 6 with Annex I or III; no classification of Flie or of any company system is inferred. The other exclusions of Article 2 are not stated here.","Research proposition, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e7","e8","e9"],"note":"Future rule. Article 26 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127

- inputSha256: `1589cec8a240b1013baf10e7163751c888f79ea2f130364d678fa943aaab71a1`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a8fe715aecd682c2e244ff4c (context), eu-ai-act-regulation-2024-1689/p-a541e76706b7ad19b0997f8e (cited), eu-ai-act-regulation-2024-1689/p-4cc7f8aff8b9a906be978915 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127","kind":"obligation","title":"AI Act affected person's right to individual decision explanation","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Elke getroffen persoon op wie een besluit van toepassing is dat door de gebruiksverantwoordelijke wordt genomen op basis van de output van een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van systemen die in punt 2 van die bijlage zijn vermeld, en dat rechtsgevolgen heeft voor die persoon, of op deze op vergelijkbare wijze aanzienlijke invloed heeft die hij of zij als nadelige gevolgen voor zijn of haar gezondheid, veiligheid of grondrechten beschouwt, heeft het recht om van de gebruiksverantwoordelijke duidelijke, inhoudelijke uitleg te verkrijgen bij de rol van het AI-systeem in de besluitvormingsprocedure en de voornaamste elementen van het genomen besluit."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Lid 1 is niet van toepassing op het gebruik van AI-systemen waarvoor uitzonderingen op of beperkingen van de verplichting krachtens dat lid voortvloeien uit het Unierecht of het nationale recht in naleving van het Unierecht."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Dit artikel is enkel van toepassing voor zover het Unierecht niet anderszins in het in lid 1 bedoelde recht voorziet."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"}],"actor":{"text":"Affected person subject to a deployer decision within article 86; deployer supplies the explanation.","evidenceIds":["e1"]},"action":{"text":"Entitled to clear meaningful explanation of the AI system's role and the main elements of the decision.","evidenceIds":["e1"]},"conditions":[{"text":"Decision based on Annex III high-risk AI output, excluding point 2; legal effects or similarly significant influence perceived as adverse to health, safety or fundamental rights.","evidenceIds":["e1"]}],"exceptions":[{"text":"Exceptions or limitations under Union law or compatible national law.","evidenceIds":["e2"]},{"text":"Applies only to extent Union law does not otherwise provide this right.","evidenceIds":["e3"]}],"limitations":["Archived consolidated text of 27 July 2026; verify articles 2, 3, 6, 113, annexes, authentic amendments and role-specific applicability. No classification of Flie as a high-risk AI system is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-02","evidenceIds":["e4","e5","e6"],"note":"Future rule. Article 86 itself applies from the general date, 2 August 2026 (Article 113, second paragraph), but the right concerns only Annex III high-risk systems, and the rules that classify those as high-risk (Article 6(2)) apply only from 2 December 2027. Whether the right has any effect before then is uncertain; Article 113 does not say so."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f9809a29-ef81-4a05-8d3b-9e86532a8643

- inputSha256: `191b0d5eab4ca1a1551af864197055898e297c4999003a405e772968b330c295`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-ba4b2e26fc3a9074923d25ce (context), eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (cited), eu-ai-act-regulation-2024-1689/p-00337c731c9b9f7c110fa370 (context), eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (cited), eu-ai-act-regulation-2024-1689/p-20153e11ac2ce5ce0a22e222 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9809a29-ef81-4a05-8d3b-9e86532a8643","kind":"obligation","title":"AI Act Article 26(12), not yet applicable (from 2 December 2027 for Annex III systems, 2 August 2028 for Annex I systems): deployers must cooperate with the competent authorities on measures concerning a high-risk AI system","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b50d2def93e06e82b41964b0","quote":"Gebruiksverantwoordelijken werken samen met de relevante bevoegde autoriteiten bij alle door deze autoriteiten genomen maatregelen met betrekking tot een AI-systeem met een hoog risico met het oog op de uitvoering van deze verordening."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."}],"actor":{"text":"High-risk AI deployers.","evidenceIds":["e1"]},"action":{"text":"From 2 December 2027 (Annex III systems) or 2 August 2028 (Article 6(1) and Annex I systems): cooperate with the relevant competent authorities on all measures these authorities take concerning a high-risk AI system in order to implement the Regulation.","evidenceIds":["e1","e7","e8","e9"]},"conditions":[{"text":"The AI system is high-risk: under Article 6(1) when both product-related conditions are met, or under Article 6(2) when it is listed in Annex III, unless the Article 6(3) derogation applies. An Annex III system that profiles natural persons is always high-risk.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"Article 26 does not apply to Article 6(1) high-risk systems related to products under the legislation in Annex I, Section B: only Articles 6(1), 60a and 102 to 112 apply to them.","evidenceIds":["e6"]}],"timing":[{"text":"Not yet applicable. Chapter III, Sections 1 to 3 (which include Article 26) apply from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I.","evidenceIds":["e7","e8","e9"]},{"text":"For high-risk systems placed on the market or put into service before the application date of Chapter III, operators are covered only if the design is significantly changed from that date (Article 111(2); the large-scale IT systems of Article 111(1) have their own rule). Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e10","e11"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only. The authentic Official Journal acts and any change after 27 July 2026 are not in the archive. Whether a particular system is high-risk is a separate question under Article 6 with Annex I or III; no classification of Flie or of any company system is inferred. The other exclusions of Article 2 are not stated here.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e7","e8","e9"],"note":"Future rule. Article 26 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, third paragraph, point (c), those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67

- inputSha256: `16b331bdc0f0f2e598829308ff03a7ee393fc5b1d50b0e4d398978e05b6c08a7`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-b7b42960d84f0e265c4c0031 (context), eu-construction-products-regulation-2024-3110/p-d280928a2a8c580ab0ff56da (cited), eu-construction-products-regulation-2024-3110/p-6c6e992fbe69df93d9286223 (context), eu-construction-products-regulation-2024-3110/p-7a3354b6acd775a90c590c84 (context), eu-construction-products-regulation-2024-3110/p-fc15bd1e9519519555fa95ef (cited), eu-construction-products-regulation-2024-3110/p-3eda4c6eea7433151e5a475c (context), eu-construction-products-regulation-2024-3110/p-fd76018dce66de853ca6dcf5 (context), eu-construction-products-regulation-2024-3110/p-debbcf01fb15645f3f0a356c (cited), eu-construction-products-regulation-2024-3110/p-cce3db6dd149c3db220fa211 (context), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67","kind":"deadline","title":"CPR Article 95(4): European assessment documents listed under Regulation (EU) No 305/2011 by 8 January 2026 remain valid until 9 January 2031 unless they lapse earlier; the effect of the date 9 January 2036 for products based on their European technical assessments is unresolved","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"4. Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen. Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d280928a2a8c580ab0ff56da","quote":"“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product of het voor het eerst op de Uniemarkt aanbieden van een gebruikt product na de de-installatie ervan;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-fc15bd1e9519519555fa95ef","quote":"Importeurs mogen alleen producten in de handel brengen die aan de voorschriften van deze verordening voldoen."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-debbcf01fb15645f3f0a356c","quote":"Omwille van de rechtszekerheid moet worden verduidelijkt hoelang producten die in de handel zijn gebracht op basis van Europese technische beoordelingen die zijn verstrekt overeenkomstig Europese beoordelingsdocumenten uit hoofde van Verordening (EU) nr. 305/2011, op de markt mogen worden aangeboden."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026"}],"actor":{"text":"Manufacturer or importer that places the product on the market (makes it available in the Union for the first time)","evidenceIds":["e1","e2","e3"]},"action":{"text":"A European assessment document (EAD) whose reference was in the list published under Article 22 of Regulation (EU) No 305/2011 by 8 January 2026 remains valid until 9 January 2031, unless it has lapsed for other reasons. The second sentence of Article 95(4) also bars placing products on the market on the basis of European technical assessments (ETAs) issued in accordance with those EADs, by reference to the date 9 January 2036. What that date limits is UNRESOLVED (see timing).","evidenceIds":["e1"]},"conditions":[{"text":"The reference number of the EAD was included, by 8 January 2026 at the latest, in the list published in accordance with Article 22 of Regulation (EU) No 305/2011.","evidenceIds":["e1"]}],"exceptions":[{"text":"Earlier end under Article 95(5): once a harmonised technical specification adopted under Article 5(8) or Article 6(1) covers the same product and the same intended use as a listed EAD, that EAD is no longer used for the Regulation, and products are not placed on the market on the basis of ETAs issued in accordance with it.","evidenceIds":["e4"]},{"text":"The EAD does not remain valid until 9 January 2031 if it has lapsed for other reasons.","evidenceIds":["e1"]}],"timing":[{"text":"Article 95 applies from 8 January 2026, the general date of application in Article 96; it is not among the provisions with another date.","evidenceIds":["e6"]},{"text":"EAD validity: until 9 January 2031, unless it has lapsed for other reasons.","evidenceIds":["e1"]},{"text":"9 January 2036, reading A (issue date): the bar covers only products based on ETAs issued after 9 January 2036. The Dutch word order allows this reading. It leaves the sentence almost without effect, because the EADs concerned are valid only until 9 January 2031.","evidenceIds":["e1"]},{"text":"9 January 2036, reading B (end date): after 9 January 2036 no product may be placed on the market on the basis of an ETA issued in accordance with those EADs, whenever the ETA was issued. Recital (109) points this way: it says that it must be made clear how long products placed on the market on the basis of such ETAs may be made available. The recital names no date and is not itself a rule.","evidenceIds":["e1","e5"]}],"limitations":["UNRESOLVED: the choice between reading A and reading B of the second sentence of Article 95(4). Only the Dutch text is archived; the other official language versions were not read. Until they are checked, derive no rule from either reading, and in particular do not treat an ETA as usable after 9 January 2036 because it was issued before that date.","The lists of references published under Regulation (EU) No 305/2011 were not read; whether a given EAD was listed by 8 January 2026 is unverified.","Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e6"],"note":"General date of application in Article 96, second paragraph, of Regulation (EU) 2024/3110; Article 95 is not among the exceptions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The transitional rule itself has no end date. The validity it gives to the listed European assessment documents ends on 9 January 2031, or earlier if they lapse; the archived text says \"tot 9 januari 2031\" and does not settle whether that day is included. Its second sentence works with the later date of 9 January 2036, whose effect is unresolved."},"verifiedOn":"2026-12-25"}}
```

## lk-e4426f80-5022-47a1-b895-15987bc028f6

- inputSha256: `cbde011499c53e4eb45d842da9b60dceccebb93bbb6e549731963111451d7d53`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4426f80-5022-47a1-b895-15987bc028f6","kind":"deadline","title":"CPR Article 96: Regulation (EU) 2024/3110 applies from 8 January 2026, some listed provisions already from 7 January 2025, and Article 92 (penalties) only from 8 January 2027","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Anyone who must establish from when a provision of Regulation (EU) 2024/3110 applies.","evidenceIds":["e1"]},"action":{"text":"Use 8 January 2026 as the general date of application; use 7 January 2025 for the provisions and annexes listed in Article 96 and 8 January 2027 for Article 92 (penalties).","evidenceIds":["e1"]},"timing":[{"text":"General date of application: 8 January 2026.","evidenceIds":["e1"]},{"text":"From 7 January 2025: Articles 1 to 4, Article 5(1) to (7), Article 7(1), Article 9, Article 10, Article 12(1), first subparagraph, Article 16(3), Article 37(4), Article 63, Article 89 and Article 90, and Annexes I, II, III, IV, VII, IX and X.","evidenceIds":["e1"]},{"text":"From 8 January 2027: Article 92 (penalties). It is a future rule until that day.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope and the Article 95 product-family transition and implementing acts require separate verification: a general date of application does not show from when a duty applies to a particular product family. No executable rule. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e1"],"note":"General date of application in Article 96, second paragraph. The listed early provisions apply from 7 January 2025; Article 92 (penalties) is a future rule until 8 January 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a

- inputSha256: `6533090bb66f418011be247276e1d8b106b32d9287a82ff2cbf86d1a4cac71f5`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-e2effd20b5787ca8a03789d9 (context), eu-construction-products-regulation-305-2011/p-14f1576c7bf586a06a2c96fe (cited), eu-construction-products-regulation-305-2011/p-b43477c1003a671fe14de012 (context), eu-construction-products-regulation-305-2011/p-bb28bd9c6c22d854474604c8 (context), eu-construction-products-regulation-305-2011/p-132c33e1951d9c7e51a577ba (cited), eu-construction-products-regulation-305-2011/p-0ecc13c86707b7afdf25a327 (cited), eu-construction-products-regulation-305-2011/p-2cded81e6f95a7d0fdb0b6fe (cited), eu-construction-products-regulation-305-2011/p-ec8a77e04073ce27ced9c91a (cited), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-305-2011/p-3fae0e2843764e1bc65203aa (context), eu-construction-products-regulation-305-2011/p-660343a3d5673f67601c8d5e (context), eu-construction-products-regulation-305-2011/p-8e1686134e6ec20da0b19ef3 (cited), eu-construction-products-regulation-305-2011/p-fe63ab735fc3d03de8f81ddd (context), eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (context), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (context), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (cited), eu-construction-products-regulation-305-2011/p-9c5563dd38db5551652f0c4f (context), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a","kind":"obligation","title":"Regulation 305/2011, Annex V point 1.5: under AVCP system 4 the manufacturer itself assesses performance and carries out factory production control, without a notified body (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Systeem 4"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"een beoordeling van de prestaties van het bouwproduct op basis van tests, berekening, getabelleerde waarden of een beschrijvende documentatie van dat product;"},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"de productiecontrole in de fabriek."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Er zijn geen taken waarvoor een beroep moet worden gedaan op aangemelde instanties."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-132c33e1951d9c7e51a577ba","quote":"De beoordeling en verificatie van de bestendigheid van de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken worden uitgevoerd volgens een van de in bijlage V beschreven systemen."},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-132c33e1951d9c7e51a577ba","quote":"De Commissie stelt bij gedelegeerde handelingen overeenkomstig artikel 60 en rekening houdend met in het bijzonder de gevolgen voor de gezondheid en de veiligheid van de mens en voor het milieu, vast welk systeem of welke systemen op een bepaald bouwproduct of bepaalde familie van bouwproducten, of op een bepaalde essentieel kenmerk van toepassing zijn, en kan deze herzien."},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Micro-ondernemingen die een bouwproduct vervaardigen dat onder een geharmoniseerde norm valt, kunnen de bepaling van het producttype op basis van een typeonderzoek volgens de systemen 3 en 4 van bijlage V, vervangen door methoden die verschillen van die in de toepasselijke geharmoniseerde norm."},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Die fabrikanten kunnen ook bouwproducten waarop systeem 3 van toepassing is, behandelen overeenkomstig de bepalingen die gelden voor systeem 4. Indien een fabrikant deze vereenvoudigde procedures toepast, dient hij met specifieke technische documentatie aan te tonen dat het bouwproduct voldoet aan de toepasselijke voorschriften en dat de toegepaste procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e12","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Aangemelde instanties die taken in het kader van de systemen 1+, 1, 3 en 3+ uitvoeren, alsook fabrikanten die taken in het kader van de systemen 2+ en 4 uitvoeren, moeten de voor het bouwproduct in kwestie afgegeven Europese technische beoordeling beschouwen als de beoordeling van de prestaties van dat product."},{"id":"e13","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Aangemelde instanties en fabrikanten voeren bijgevolg niet de taken uit die zijn vermeld in respectievelijk punt 1.1, b), i), punt 1.2, b), i), punt 1.3, a), i), punt 1.4, b), punt 1.4 bis), a), i), en punt 1.5, a), i)."},{"id":"e14","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e15","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-ec8a77e04073ce27ced9c91a","quote":"In verband met bouwproducten die onder een geharmoniseerde norm vallen en die afzonderlijk of als maatwerk worden vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk worden geïnstalleerd, kan de fabrikant de in bijlage V bedoelde prestatiebeoordeling van het toepasselijke systeem vervangen door specifieke technische documentatie waaruit blijkt dat het product aan de toepasselijke voorschriften voldoet en dat de gebruikte procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien."},{"id":"e16","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-8e1686134e6ec20da0b19ef3","quote":"„specifieke technische documentatie” : documentatie die aantoont dat methoden in het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid vervangen zijn door andere methoden, op voorwaarde dat de resultaten van die andere methoden gelijkwaardig zijn met die van de testmethoden van de betrokken geharmoniseerde norm;"},{"id":"e17","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0ecc13c86707b7afdf25a327","quote":"Bij het bepalen van het producttype mag de fabrikant het typeonderzoek of de typeberekening vervangen door een geëigende technische documentatie waaruit blijkt dat:"},{"id":"e18","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0ecc13c86707b7afdf25a327","quote":"voor een of meer essentiële kenmerken van het bouwproduct dat de fabrikant in de handel brengt, dat product geacht wordt een bepaald prestatieniveau of een bepaalde prestatieklasse te halen zonder tests of berekening of zonder verdere tests of berekening, overeenkomstig de voorwaarden die in de betrokken geharmoniseerde technische specificatie of in een besluit van de Commissie zijn vastgesteld;"},{"id":"e19","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0ecc13c86707b7afdf25a327","quote":"het bouwproduct dat onder een geharmoniseerde norm valt en dat de fabrikant in de handel brengt, in overeenstemming is met het producttype van een ander bouwproduct dat door een andere fabrikant is vervaardigd en al overeenkomstig de betrokken geharmoniseerde norm is getest. Indien deze voorwaarden zijn vervuld, heeft de fabrikant het recht de prestaties aan te geven op basis van alle of een deel van de testresultaten van dat andere product. De fabrikant kan de door een andere fabrikant verkregen testresultaten pas gebruiken als hij daarvoor de toestemming heeft gekregen van die andere fabrikant, die verantwoordelijk blijft voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van die testresultaten; of"},{"id":"e20","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0ecc13c86707b7afdf25a327","quote":"het bouwproduct dat onder een geharmoniseerde technische specificatie valt en dat de fabrikant in de handel brengt, een samenstel is van componenten die de fabrikant naar behoren samenvoegt volgens nauwkeurige instructies van de leverancier van dat samenstel of component ervan, die dat samenstel of die component al overeenkomstig de relevante geharmoniseerde technische specificatie op een of meer essentiële kenmerken heeft getest. Wanneer deze voorwaarden zijn vervuld, heeft de fabrikant het recht de prestaties aan te geven op basis van alle of een deel van de hem verstrekte testresultaten voor het samenstel of de component. De fabrikant kan de door een andere fabrikant of leverancier van het samenstel verkregen testresultaten pas gebruiken als hij daarvoor van die andere fabrikant of leverancier van het samenstel de toestemming heeft gekregen; deze laatste blijft verantwoordelijk voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van die testresultaten."},{"id":"e21","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0ecc13c86707b7afdf25a327","quote":"Als het in lid 1 bedoelde bouwproduct behoort tot een familie van bouwproducten waarvoor het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid systeem 1 + of 1 van bijlage V wordt uitgevoerd, wordt de in lid 1 bedoelde geëigende technische documentatie geverifieerd door een aangemelde productcertificatie-instantie als bedoeld in bijlage V."},{"id":"e22","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-ec8a77e04073ce27ced9c91a","quote":"Als het in lid 1 bedoelde bouwproduct behoort tot een familie van bouwproducten waarvoor het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid systeem 1 + of 1 van bijlage V is, wordt de specifieke technische documentatie geverifieerd door een aangemelde productcertificatie-instantie als bedoeld in bijlage V."},{"id":"e23","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:"},{"id":"e24","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct afzonderlijk of als maatwerk is vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk is geïnstalleerd door een fabrikant die verantwoordelijk is voor de veilige verwerking van het product in de bouwwerken, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen;"},{"id":"e25","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct op de bouwplaats is vervaardigd om in de betrokken bouwwerken te worden verwerkt, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen; of"},{"id":"e26","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct op een traditionele manier of met het oog op monumentenzorg in een niet-industrieel proces is vervaardigd voor de deugdelijke renovatie van bouwwerken die, overeenkomstig de toepasselijke nationale regels, als onderdeel van een geklasseerd gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn."},{"id":"e27","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-7af5ab6bd41d10bc9f74ef15","quote":"De fabrikant stelt de prestatieverklaring op en bepaalt het producttype op basis van de beoordelingen en verificaties van de prestatiebestendigheid die in het kader van de volgende systemen zijn uitgevoerd:"},{"id":"e28","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven."},{"id":"e29","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven."},{"id":"e30","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"10. Uiterlijk één jaar na de datum van toepassing van vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie zoals bedoeld in lid 9 van dit artikel, schrapt de Commissie de referentienummers van geharmoniseerde normen en Europese beoordelingsdocumenten of delen daarvan, die overeenkomstig artikel 17, lid 5, en artikel 22 van Verordening (EU) nr. 305/2011 zijn bekendgemaakt, uit het Publicatieblad van de Europese Unie indien ze betrekking hebben op dezelfde productfamilie of -categorie."},{"id":"e31","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Manufacturer of a construction product to which system 4 of Annex V applies","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must itself (i) assess the performance of the product on the basis of tests, calculation, tabulated values or descriptive documentation of the product, and (ii) carry out factory production control. System 4 has no tasks for which a notified body is needed. The performance assessment under (i) can be replaced or simplified in the cases listed as exceptions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"System 4 applies to the product, the product family or the essential characteristic concerned. The Commission determines the applicable system by delegated act under Article 28(2).","evidenceIds":["e1","e5","e6"]},{"text":"System 4 can also apply by choice of the manufacturer: a micro-enterprise that makes a product covered by a harmonised standard may treat a system 3 product under the system 4 provisions. It must then show with specific technical documentation that the product meets the applicable requirements and that its procedures are equivalent to those in the harmonised standards (Article 37).","evidenceIds":["e7","e8"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 (for how long, see timing). The articles of Regulation 305/2011 that remain, including Article 28, through which Annex V applies, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Where a European technical assessment has been issued for the product, the manufacturer must treat it as the assessment of the performance of the product and does not carry out the assessment in point 1.5(a)(i). Factory production control under point 1.5(a)(ii) remains (Annex V point 1.6).","evidenceIds":["e12","e13","e3"]},{"text":"Custom work (Article 38(1)): the manufacturer may replace the performance assessment of the applicable Annex V system by specific technical documentation if the product (a) is covered by a harmonised standard, (b) is made individually or to order in a non-series process in response to a specific order, and (c) is installed in one single identified construction work. The documentation must show that the product meets the applicable requirements and that the procedures used are equivalent to those in the harmonised standards. The text mentions only the performance assessment, not factory production control.","evidenceIds":["e15","e16"]},{"text":"Micro-enterprises (Article 37): a micro-enterprise that makes a product covered by a harmonised standard may, under system 4, replace the determination of the product type on the basis of type testing by methods that differ from those in the applicable harmonised standard. It must show with specific technical documentation that the product meets the applicable requirements and that the procedures used are equivalent to those in the harmonised standards.","evidenceIds":["e7","e8","e16"]},{"text":"Appropriate technical documentation (Article 36(1)): when determining the product type, the manufacturer may replace type testing or type calculation by appropriate technical documentation showing one of the following. (a) The product is deemed to reach a certain level or class for one or more essential characteristics without (further) testing or calculation, under the conditions in the harmonised technical specification or a Commission decision. (b) The product is covered by a harmonised standard and corresponds to the product type of another manufacturer's product that was already tested under that standard. (c) The product is covered by a harmonised technical specification and is a system of components that the manufacturer assembles properly following precise instructions of the supplier of the system or component, who has already tested it under that specification. Under (b) and (c) the test results may be used only with the permission of the other manufacturer or supplier, who remains responsible for them.","evidenceIds":["e17","e18","e19","e20"]},{"text":"For the documentation of Articles 36 and 38, verification by a notified product certification body is prescribed only where the applicable system is 1+ or 1, so not under system 4 (Articles 36(2) and 38(2)).","evidenceIds":["e21","e22"]},{"text":"Possible further derogation, UNKNOWN for system 4: where no Union or national provision requires the essential characteristics to be declared where the product is to be used, Article 5 lets the manufacturer refrain from drawing up a declaration of performance for a product covered by a harmonised standard that is (a) made individually or to order in a non-series process for a specific order and installed in one identified construction work by a manufacturer responsible for its safe incorporation, (b) made on the construction site for incorporation in the works, or (c) made in a traditional manner or a manner suited to heritage conservation, in a non-industrial process, for the renovation of officially protected works; the applicable national rules on responsibility or protection apply in each case. Annex V presents the assessment as the basis for the declaration of performance. The text does not say whether the system 4 tasks still have to be carried out when no declaration is drawn up.","evidenceIds":["e23","e24","e25","e26","e27"]}],"timing":[{"text":"Annex V is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040, so 7 January 2040 is the last day on which it applies (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e14"]},{"text":"A European assessment document on the Article 22 list by 8 January 2026 remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4), first sentence). UNKNOWN: what applies after that date to products on this route. Article 95(8) refers to products covered by the documents of Article 95(4) and does not itself require that the document is still valid.","evidenceIds":["e11","e9"]},{"text":"Separately, products are not placed on the market on the basis of European technical assessments issued under those documents after 9 January 2036 (Article 95(4), second sentence). In the archived Dutch text the date is attached to the issue of the assessment. UNKNOWN: whether it is also the last day for placing products on the market on the basis of earlier assessments.","evidenceIds":["e28"]},{"text":"The assessment-document route can end earlier: once a harmonised technical specification adopted under Article 5(8) or 6(1) of Regulation (EU) 2024/3110 covers the same product and the same intended use, the European assessment document is no longer used and products are not placed on the market on the basis of European technical assessments issued under it (Article 95(5)).","evidenceIds":["e29"]},{"text":"The Commission removes the references of legacy harmonised standards and European assessment documents from the Official Journal at the latest one year after the requirements of Regulation (EU) 2024/3110 start to apply to the same product family or category (Article 95(10)).","evidenceIds":["e30"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (the assessment and verification systems of its Annex IX). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family. From the entry into force of such a specification, economic operators may also choose to apply it earlier (Article 95(9)).","The Commission acts that assign systems to product families under Article 28(2) were not read, so which products have system 4 is not stated here.","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex V is limited to legacy products follows from its use through Article 28.","Not worked out here: an importer or distributor is treated as the manufacturer in the cases of Article 15; the emergency procedures of Articles 38a to 38d apply only to products designated as crisis-relevant goods during an activated internal market emergency mode; micro-enterprise is defined by reference to a Commission recommendation of 6 May 2003 that was not read for this record.","Saying that the manufacturer 'itself' does the assessment means that no notified body has a task under system 4. The text does not address whether the manufacturer may have tests carried out by a contractor.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e14","e9","e31"],"note":"Start of the present scope, legacy products only: Article 95(8) of Regulation (EU) 2024/3110 (Annex V through Article 28), which applies from 8 January 2026 because Article 96 does not list Article 95 among the exceptions. The rule itself is older; its first start date is not in the archived texts. The first exception (point 1.6) has the wording of Delegated Regulation (EU) 2024/2769 (marker M4), which is not archived; its own start is not verified."},"applicationUntil":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e14","e10","e11","e29"],"note":"Exclusive: 7 January 2040 is the last day. For a product it can end earlier, when the harmonised standard is withdrawn (Article 95(3)) or, for products under a European assessment document, under Article 95(4) and (5) (see timing)."},"repeal":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e14"],"note":"Article 94 of Regulation (EU) 2024/3110."},"verifiedOn":"2026-12-25"}}
```

## lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003

- inputSha256: `1750cdc2bd7c2cc3f391f10f734f16a289e5ee0dd76925d0bc930180a8276f75`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-fc423f2178b9677ffdab8c7d (context), eu-construction-products-regulation-305-2011/p-0d619f982065a3bb9535f9dd (cited), eu-construction-products-regulation-305-2011/p-fe1406cbad7490704ea03d0c (context), eu-construction-products-regulation-305-2011/p-ec8a77e04073ce27ced9c91a (context), eu-construction-products-regulation-305-2011/p-3fae0e2843764e1bc65203aa (cited), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003","kind":"prohibition","title":"Regulation 305/2011, Article 38 quater(5): from the day after the internal market emergency phase ends, no declaration of performance may be drawn up any more on the basis of the crisis standards or common specifications (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0d619f982065a3bb9535f9dd","quote":"Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt is het niet langer mogelijk om prestatieverklaringen op basis van de normen of gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandeling, op te stellen."},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-3fae0e2843764e1bc65203aa","quote":"De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende bouwproducten heeft vastgesteld."},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-3fae0e2843764e1bc65203aa","quote":"De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing op bouwproducten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-3fae0e2843764e1bc65203aa","quote":"De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0d619f982065a3bb9535f9dd","quote":"In afwijking van artikel 38 bis, lid 3, blijven de prestatieverklaringen voor bouwproducten die in overeenstemming met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties in de handel zijn gebracht, geldig na het verstrijken of de intrekking van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodsituatie op de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat bouwproducten die onder die normen of gemeenschappelijke specificaties vallen een risico voor de gezondheid of veiligheid van mensen vormen of de aangegeven prestaties niet leveren."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven."}],"actor":{"text":"Manufacturer of a construction product covered by standards or common specifications in a Commission implementing act under Article 38 quater(1)","evidenceIds":["e1"]},"action":{"text":"May no longer draw up declarations of performance on the basis of the standards or common specifications in the implementing act under Article 38 quater(1), once the internal market emergency phase has expired or been deactivated.","evidenceIds":["e1"]},"conditions":[{"text":"The Commission has adopted an implementing act on the basis of Article 28 of Regulation (EU) 2024/2747 for construction products covered by Regulation 305/2011 (Article 38 bis(1)).","evidenceIds":["e2"]},{"text":"The product has been designated as a crisis-relevant good under Article 18(4) of Regulation (EU) 2024/2747 (Article 38 bis(2)).","evidenceIds":["e3"]},{"text":"An internal market emergency phase was activated under Article 18 of Regulation (EU) 2024/2747; Articles 38 ter to 38 quinquies apply only during that phase (Article 38 bis(3)).","evidenceIds":["e4"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 (for how long, see timing). The articles of Regulation 305/2011 that remain, including Articles 36 to 40, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Declarations for products already placed on the market in accordance with those standards or common specifications stay valid after the phase ends, unless there is sufficient reason to believe that products covered by them present a risk to the health or safety of persons or do not deliver the declared performance (Article 38 quater(6)).","evidenceIds":["e8"]}],"timing":[{"text":"From the day after the internal market emergency phase expires or is deactivated.","evidenceIds":["e1"]},{"text":"Article 38 quater is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040, so 7 January 2040 is the last day on which it applies (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e9"]},{"text":"A European assessment document on the Article 22 list by 8 January 2026 remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4), first sentence). UNKNOWN: what applies after that date to products on this route. Article 95(8) refers to products covered by the documents of Article 95(4) and does not itself require that the document is still valid.","evidenceIds":["e7","e5"]},{"text":"Separately, products are not placed on the market on the basis of European technical assessments issued under those documents after 9 January 2036 (Article 95(4), second sentence). In the archived Dutch text the date is attached to the issue of the assessment. UNKNOWN: whether it is also the last day for placing products on the market on the basis of earlier assessments.","evidenceIds":["e10"]},{"text":"The assessment-document route can end earlier: once a harmonised technical specification adopted under Article 5(8) or 6(1) of Regulation (EU) 2024/3110 covers the same product and the same intended use, the European assessment document is no longer used and products are not placed on the market on the basis of European technical assessments issued under it (Article 95(5)).","evidenceIds":["e11"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (Article 87 for the emergency phase). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","No implementing act under Article 38 quater(1) and no activation of an emergency phase was found in the archive; whether one exists is UNKNOWN. Regulation (EU) 2024/2747 is not archived.","Article 38 quater(1)(a) also provides for products for which no harmonised standard has been published. How that fits the limit of Article 95(8) to products covered by legacy standards or assessment documents is not explained in the archived texts.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Article 38 quater was inserted by Regulation (EU) 2024/2748 (marker M5 in the archived consolidation), which is not archived, so its start is not proved. The archived consolidation that contains it is dated 29 May 2026; the start may therefore be later than 8 January 2026, the date from which Article 95(8) of Regulation (EU) 2024/3110 limits Articles 36 to 40 to legacy products."},"applicationUntil":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e9","e6","e7","e11"],"note":"Exclusive: 7 January 2040 is the last day. For a product it can end earlier, when the harmonised standard is withdrawn (Article 95(3)) or, for products under a European assessment document, under Article 95(4) and (5) (see timing)."},"repeal":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e9"],"note":"Article 94 of Regulation (EU) 2024/3110."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-air-climate-energy-code-2013 p-8ebe76771f44c018cc6fdc8b (context by lk-b636b679-6f08-4a16-9a81-e49b400eae3a, lk-f25ce7c3-2973-400f-b31a-165310e8423d)

```text
Art. 2.4.1.[2 § 1. De gewestelijke [3 en lokale]3 overheden kopen alleen gebouwen met een [3 "zero-energieverbruik" vóór 1 januari 2030 en zero-emissie gebouwen nss 1 januari 2030]3, voor zover dit in overeenstemming is met de kosteneffectiviteit, de economische haalbaarheid, de duurzaamheid in een breder verband, de technische geschiktheid, alsmede met de aanwezigheid van voldoende concurrentie [3 ...]3.]2
[3 De gewestelijke en lokale overheden kunnen van het eerste lid afwijken:
1° als ze binnen zeven jaar energiebesparende werkzaamheden uitvoeren om vóór 1 januari 2030 een "zero-energieverbruik" te bereiken en vanaf 1 januari 2030 de zero-emissie te bereiken;
2° wanneer ze van plan zijn het gebouw door te verkopen zonder het voor hun eigen doeleinden te gebruiken;
3° wanneer het gaat om een beschermd gebouw, een op de bewaarlijst ingeschreven gebouw, een gebouw dat deel uitmaakt van een beschermd(e) of op de bewaarlijst ingeschreven site of geheel, in overeenstemming met de bepalingen van titel V van het BWRO.]3
[2 § 2.]2 [3 De gewestelijke en lokale overheden huren alleen gebouwen met een "zero-energieverbruik" vóór 1 januari 2030 en zero-emissie gebouwen nss 1 januari 2030, voor zover dit in overeenstemming is met de kosteneffectiviteit en de technische geschiktheid, alsmede met de aanwezigheid van voldoende concurrentie.
De gewestelijke en lokale overheden kunnen van het eerste lid afwijken:
1° indien de huurovereenkomst als doel heeft binnen zeven jaar energiebesparende werkzaamheden uit te voeren om vóór 1 januari 2030 dit "zero-energieverbruik" te bereiken en vanaf 1 januari 2030 de zero-emissie te bereiken;
2° wanneer het gaat om een beschermd gebouw, een op de bewaarlijst ingeschreven gebouw, een gebouw dat deel uitmaakt van een beschermd(e) of op de bewaarlijst ingeschreven site of geheel, in overeenstemming met de bepalingen van titel V van het BWRO.
Deze paragraaf is van toepassing op huurovereenkomsten die na de inwerkingtreding van deze paragraaf worden gesloten]3.
[3 § 3. De naleving van het vereiste energieprestatieniveau wordt gecontroleerd door middel van de EPB-certificaten.]3
----------
(1)<ORD 2015-12-18/51, art. 6, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2015-12-18/51, art. 7, 004; Inwerkingtreding : 23-01-2016>
(3)<ORD 2024-03-07/16, art. 47, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-e68e9180300eee005e8492eb (cited by lk-b636b679-6f08-4a16-9a81-e49b400eae3a, lk-f25ce7c3-2973-400f-b31a-165310e8423d)

```text
Art. 2.4.2.§ 1. De Regering neemt de nodige maatregelen opdat [1 de gebouwen die behoren tot de overheden of]1 die worden gebruikt of bestemd zijn om door de overheden te worden gebruikt een voorbeeldrol zouden spelen op het vlak van energie- en milieuprestatie.
Hiertoe legt zij, voor de in het vorig lid bedoelde gebouwen, strengere EPB-eisen op dan die welke krachtens artikel 2.2.3 van onderhavig Wetboek van toepassing zijn voor de overige gebouwen [1 ...]1.
[1 In afwijking van artikel 2.2.3, § 2, voldoen de EPB-eenheden in de gebouwencategorie van bijlage 2.1, 5, a), en die toebehoren aan een openbaar vastgoedbeheerder minstens aan een primair energieverbruik dat lager ligt of gelijk is aan 150 kWh/m2 per jaar in 2040.
Onverminderd het derde lid, voldoen alle in dat lid bedoelde EPB-eenheden, met uitzondering van EPB-eenheden die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst, die behoren tot dezelfde openbaar vastgoedbeheerder, aan een minimaal primair energieverbruik van minder dan of gelijk aan 100 kWh/m2 per jaar in 2040.]1
§ 2. Zodra het beoordelingssysteem van de energie- en milieukwaliteit van de gebouwen bedoeld in artikel 2.2.19 van onderhavig Wetboek ingevoerd is, zal de Regering de energie- en milieuvereisten [1 op basis van dat beoordelingssysteem bepalen]1 van de nieuwe [1 , met nieuw gelijkgestelde gebouwen of]1 die zwaar gerenoveerd worden of door overheden gebruikt zullen worden op basis van dat beoordelingssysteem bepalen.
§ 3. Wanneer de persoon voor wiens rekening de werken worden uitgevoerd een openbaar bestuur is, beantwoorden de nieuwe EPB-eenheden vanaf 1 januari 2019 aan de EPB-eisen van " zero energieverbruik ".
[1 Vanaf 31 december 2026 moeten nieuwe EPB-eenheden die toebehoren aan de overheden, of worden gebruikt door één of meerdere overheden of daarvoor zijn bestemd, voldoen aan de EPB-eisen zero-emissie en met passende productiesystemen van zonne-energie zijn uitgerust.]1
----------
(1)<ORD 2024-03-07/16, art. 48, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-a3fdfda5975c777093816190 (context by lk-b636b679-6f08-4a16-9a81-e49b400eae3a, lk-f25ce7c3-2973-400f-b31a-165310e8423d)

```text
Art. 2.4.3.De overheden die aan de volgende voorwaarden beantwoorden, moeten een PLAGE uitvoeren overeenkomstig de artikelen 2.2.21 tot 2.2.25 :
a) ze zijn eigenaar en/of betrekken gebouwen die gelegen zijn op het grondgebied van het Gewest en;
b) ofwel vertegenwoordigen die gebouwen samen een totale [1 bruto]1 oppervlakte van 50.000 m2, ofwel zijn ze het bezit van en/of worden ze betrokken door een federale, gewestelijke of gemeenschapsinstantie.
Een van de acties in het kader van het PLAGE die de Regering aan de overheden kan opleggen is het treffen van maatregelen die specifiek de verbetering van de energieprestatie van hun gebouwen beogen en meer bepaald een renovatiepercentage.
----------
(1)<ORD 2024-03-07/16, art. 49, 017; Inwerkingtreding : 01-04-2024>
HOOFDSTUK 2. - Openbare verlichting
```

### brussels-air-climate-energy-code-2013-fr p-3ac7daaed4d8b9b369237f28 (context by lk-b636b679-6f08-4a16-9a81-e49b400eae3a, lk-f25ce7c3-2973-400f-b31a-165310e8423d)

```text
Art. 2.4.1.[2 § 1er. Les pouvoirs publics régionaux [3 et locaux]3 n'acquièrent que des bâtiments [3 à consommation " zéro énergie " avant le 1er janvier 2030 et des bâtiments zéro émission à partir du 1er janvier 2030]3, dans la mesure où cela est compatible avec l'efficacité par rapport au coût, la faisabilité économique, la durabilité au sens large, l'adéquation technique et un niveau de concurrence suffisant [3 ...]3.]2
[3 Les pouvoirs publics régionaux et locaux peuvent déroger à l'alinéa 1er:
1° s'ils réalisent dans les sept ans des travaux économiseurs d'énergie pour atteindre cette consommation " zéro énergie " avant le 1er janvier 2030 et atteindre le zéro émission à partir du 1er janvier 2030;
2° lorsqu'ils prévoient de revendre le bâtiment sans l'utiliser à leurs propres fins;
3° lorsqu'il s'agit d'un bien classé ou inscrit sur la liste de sauvegarde, ou faisant partie d'un site ou d'un ensemble classé ou inscrit sur la liste de sauvegarde, conformément aux dispositions du titre V du CoBAT.]3
[2 § 2.]2 [3 Les pouvoirs publics régionaux et locaux ne prennent en location que des bâtiments à consommation " zéro énergie " " avant le 1er janvier 2030 et des bâtiments zéro émission à partir du 1er janvier 2030, dans la mesure où cela est compatible avec l'efficacité par rapport au coût, l'adéquation technique et un niveau de concurrence suffisant.
Les pouvoirs publics régionaux et locaux peuvent déroger à l'alinéa 1er:
1° si le contrat de location a pour objet de réaliser dans les sept ans des travaux économiseurs d'énergie pour atteindre cette consommation " zéro énergie " avant le 1er janvier 2030 et atteindre le zéro émission à partir du 1er janvier 2030;
2° lorsqu'il s'agit d'un bien classé ou inscrit sur la liste de sauvegarde, ou faisant partie d'un site ou d'un ensemble classé ou inscrit sur la liste de sauvegarde, conformément aux dispositions du titre V du CoBAT.
Le présent paragraphe s'applique aux contrats de location conclus à dater de son entrée en vigueur.]3
[3 § 3. La conformité avec le niveau de performance énergétique exigé est vérifiée au moyen des certificats PEB.]3
----------
(1)<ORD 2015-12-18/51, art. 6, 004; En vigueur : 23-01-2016>
(2)<ORD 2015-12-18/51, art. 7, 004; En vigueur : 23-01-2016>
(3)<ORD 2024-03-07/16, art. 47, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-eac69ef811439443caf84182 (cited by lk-b636b679-6f08-4a16-9a81-e49b400eae3a, lk-f25ce7c3-2973-400f-b31a-165310e8423d)

```text
Art. 2.4.2.§ 1er. Le Gouvernement prend les mesures nécessaires pour que [1 les bâtiments qui appartiennent aux pouvoirs publics ou]1 qui sont occupés ou destinés à être occupés par les pouvoirs publics, jouent un rôle exemplaire en matière de performance énergétique et environnementale.
A cette fin, il fixe, pour les bâtiments visés à l'alinéa précédent, des exigences PEB plus strictes que celles applicables aux autres bâtiments en vertu de l'article 2.2.3 [1 ...]1.
[1 En dérogation à l'article 2.2.3, § 2, les unités PEB rentrant dans la catégorie de bâtiment visée à l'annexe 2.1, 5, a), et appartenant à un opérateur immobilier public répondent au minimum à une consommation d'énergie primaire inférieure ou égale à 150 kWh/m2 par an en 2040.
Sans préjudice de l'alinéa 3, l'ensemble des unités PEB visées dans cet alinéa, à l'exclusion des unités PEB classées ou inscrites à la liste de sauvegarde en vertu du CoBAT, appartenant à un même opérateur immobilier public, répondent au minimum à une consommation d'énergie primaire inférieure ou égale à 100 kWh/m2 par an en 2040.]1
§ 2. Dès la mise en place du système d'évaluation de la performance énergétique et environnementale des bâtiments visé à l'article 2.2.19, le Gouvernement détermine, sur la base de ce système d'évaluation, les exigences énergétiques et environnementales des nouveaux bâtiments [1 , assimilés à du neuf ou]1 qui font l'objet de travaux de rénovation lourde [1 , appartenant aux pouvoirs publics ou]1 occupés ou destinés à être occupés par des pouvoirs publics.
§ 3. Lorsque la personne pour le compte de laquelle les travaux sont effectués est un pouvoir public, les unités PEB neuves répondent aux exigences PEB de consommation " zéro énergie " à partir du 1er janvier 2019.
[1 A partir du 31 décembre 2026, les unités PEB neuves appartenant aux pouvoirs publics ou occupées ou destinées à être occupées par un ou plusieurs pouvoirs publics répondent aux exigences PEB zéro émission et sont équipées de systèmes de production d'énergie solaire appropriés.]1
----------
(1)<ORD 2024-03-07/16, art. 48, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-3d517999403e87f817b438e8 (context by lk-b636b679-6f08-4a16-9a81-e49b400eae3a, lk-f25ce7c3-2973-400f-b31a-165310e8423d)

```text
Art. 2.4.3.Sont tenus de mettre en oeuvre un PLAGE conformément aux articles 2.2.21 à 2.2.25, les pouvoirs publics qui répondent aux conditions suivantes :
a) ils sont propriétaires et/ou occupent des bâtiments situés sur le territoire de la Région et;
b) soit ces bâtiments représentent ensemble une superficie [1 brute]1 totale de 50.000 m2, soit ils sont détenus et/ou occupés par une autorité fédérale, régionale ou communautaire.
Parmi les actions à mettre en oeuvre dans le cadre du PLAGE, le Gouvernement peut imposer aux pouvoirs publics des mesures visant spécifiquement à améliorer la performance énergétique de leurs bâtiments et notamment un taux de rénovation.
----------
(1)<ORD 2024-03-07/16, art. 49, 017; En vigueur : 01-04-2024>
CHAPITRE 2. - Eclairage public
```

### eu-ai-act-regulation-2024-1689 p-b7ba3d47d672815bd23ab72c (cited by lk-ee4e19a5-f825-4235-ad51-65e974d3039a)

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

### eu-ai-act-regulation-2024-1689 p-6932832199de00227f990e5a (cited by lk-ee4e19a5-f825-4235-ad51-65e974d3039a)

```text
d)
in alle specifieke situaties te kunnen besluiten om het AI-systeem met een hoog risico niet te gebruiken of de output van het AI-systeem met een hoog risico op andere wijze te negeren, door een andere beslissing te vervangen of terug te draaien;
e)
in te grijpen in de werking van het AI-systeem met een hoog risico of het systeem te onderbreken door middel van een stopknop of een vergelijkbare procedure waarmee het systeem op veilige wijze kan worden stopgezet.
5.
Voor AI-systemen met een hoog risico als bedoeld in bijlage III, punt 1, a), zijn de maatregelen als bedoeld in lid 3 van dit artikel zodanig dat zij waarborgen dat daarnaast door de gebruiksverantwoordelijke geen maatregelen worden getroffen of beslissingen worden genomen op basis van de identificatie door het systeem, tenzij deze identificatie door ten minste twee natuurlijke personen met de nodige bekwaamheid, opleiding en bevoegdheid apart zijn geverifieerd en bevestigd.
Het vereiste van een afzonderlijke verificatie door ten minste twee natuurlijke personen is niet van toepassing op AI-systemen met een hoog risico die gebruikt worden voor rechtshandhaving, migratie, grenstoezicht of asiel, in gevallen waarin het Unierecht of het nationale recht de toepassing van dit vereiste onevenredig acht.
```

### eu-ai-act-regulation-2024-1689 p-82ba88da3531e9da3a7030a8 (context by lk-ee4e19a5-f825-4235-ad51-65e974d3039a)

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

### eu-ai-act-regulation-2024-1689 p-3bc31c3def1d257afeaf7bcd (context by lk-ee4e19a5-f825-4235-ad51-65e974d3039a)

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

### eu-ai-act-regulation-2024-1689 p-a08e2b4e68504d56169e7821 (context by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

```text
De bevoegde gerechtelijke instantie of onafhankelijke administratieve instantie, waarvan het besluit bindend is verleent de toestemming slechts wanneer zij op basis van objectief bewijs of duidelijke indicaties die aan haar zijn voorgelegd ervan overtuigd is dat het gebruik van het betreffende systeem voor biometrische identificatie op afstand in real time noodzakelijk is voor en evenredig is aan het bereiken van een van de in lid 1, eerste alinea, punt h), gespecificeerde doelstellingen, zoals genoemd in het verzoek en met name beperkt blijft tot wat strikt noodzakelijk is met betrekking tot de periode en de geografische en personele werkingssfeer. Bij haar beslissing over het verzoek houdt die instantie rekening met de in lid 2 bedoelde elementen. Een besluit dat nadelige rechtsgevolgen heeft voor een persoon mag niet uitsluitend worden genomen op basis van de output van het systeem voor biometrische identificatie op afstand in real time.
4.
Onverminderd lid 3 wordt elk gebruik van een systeem voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving gemeld bij de bevoegde markttoezichtautoriteit en de nationale gegevensbeschermingsautoriteit in overeenstemming met de in lid 5 bedoelde nationale regels. Die melding bevat ten minste de in lid 6 bepaalde informatie en bevat geen gevoelige operationele gegevens.
5.
Een lidstaat kan besluiten om te voorzien in de mogelijkheid om volledig of gedeeltelijk toestemming te verlenen voor het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving binnen de grenzen en onder de voorwaarden van lid 1, eerste alinea, punt h), en de leden 2 en 3. De betrokken lidstaten leggen in hun nationale recht de noodzakelijke gedetailleerde regels vast voor het verzoek om en de afgifte en het gebruik van, evenals het toezicht en verslaglegging in verband met, de in lid 3 bedoelde vergunningen. In deze regels wordt ook gespecificeerd voor welke doelstellingen van lid 1, eerste alinea, punt h), en voor welke strafbare feiten als bedoeld in punt h), iii), daarvan de bevoegde autoriteiten deze systemen mogen gebruiken met het oog op de rechtshandhaving. De lidstaten stellen de Commissie uiterlijk dertig dagen na de vaststelling van die regels in kennis. De lidstaten kunnen in overeenstemming met het Unierecht restrictievere wetgeving inzake het gebruik van systemen voor biometrische identificatie op afstand invoeren.
6.
Nationale markttoezichtautoriteiten en nationale gegevensbeschermingsautoriteiten van lidstaten die op grond van lid 4 in kennis zijn gesteld van het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, dienen bij de Commissie jaarverslagen over dat gebruik in. Daartoe verstrekt de Commissie de lidstaten en de nationale markttoezicht- en gegevensbeschermingsautoriteiten een sjabloon, met informatie over het aantal besluiten dat is genomen door bevoegde gerechtelijke instanties of een onafhankelijke administratieve instantie, waarvan het besluit bindend is overeenkomstig lid 3, alsook het resultaat van die besluiten.
7.
De Commissie publiceert jaarverslagen over het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, op basis van geaggregeerde gegevens in de lidstaten op basis van de in lid 6 bedoelde jaarverslagen. Die jaarverslagen bevatten geen gevoelige operationele gegevens van de gerelateerde rechtshandhavingsactiviteiten.
8.
Dit artikel doet geen afbreuk aan de verbodsbepalingen die van toepassing zijn wanneer een AI-praktijk een inbreuk vormt op het Unierecht.
HOOFDSTUK III
AI-SYSTEMEN MET EEN HOOG RISICO
AFDELING 1
Classificatie van AI-systemen als AI-systemen met een hoog risico
```

### eu-ai-act-regulation-2024-1689 p-d8a0aac205b4891fba2c60e7 (cited by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

```text
Artikel 6
Classificatieregels voor AI-systemen met een hoog risico
1.
Ongeacht of een AI-systeem los van in de punten a) en b) bedoelde producten in de handel wordt gebracht of in gebruik wordt gesteld, wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:
a)
het AI-systeem is bedoeld om te worden gebruikt als veiligheidscomponent van een product of het AI-systeem is zelf een product dat valt onder de in bijlage I opgenomen harmonisatiewetgeving van de Unie;
b)
voor het product waarvan het AI-systeem de veiligheidscomponent op grond van punt a) vormt of voor het AI-systeem als product zelf moet een conformiteits-beoordeling door een derde partij worden uitgevoerd met het oog op het in de handel brengen of in gebruik stellen van dat product op grond van de in bijlage I opgenomen harmonisatiewetgeving van de Unie.
▼M1
1 bis.
Voor de toepassing van deze verordening, met inbegrip van lid 1 van dit artikel, worden AI-systemen die uitsluitend worden gebruikt voor niet-veiligheidsgerelateerde aspecten van bijstand aan gebruikers, optimalisering van de prestaties, efficiëntie van de dienstverlening, automatisering of gemak of kwaliteitscontrole, niet als veiligheidscomponenten aangemerkt.
1 ter.
Niettegenstaande lid 1 bis worden AI-systemen waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid in gevaar zou brengen, beschouwd als veiligheidscomponenten.
1 quater.
Een product dat uitsluitend vanwege andere risico’s dan risico’s voor de gezondheid en veiligheid, met name risico’s in verband met de verdeling van het radiospectrum of elektromagnetische interferentie die geen gevolgen hebben voor de gezondheid en veiligheid, aan een conformiteitsbeoordeling door een derde partij moet worden onderworpen, wordt niet geacht aan de voorwaarde van lid 1, punt b), te voldoen.
▼B
2.
Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd.
3.
In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt, onder meer doordat het de uitkomst van de besluitvorming niet wezenlijk beïnvloedt.
```

### eu-ai-act-regulation-2024-1689 p-7aca8284f01699e612a0c91d (cited by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

```text
De eerste alinea is van toepassing wanneer aan een van de volgende voorwaarden is voldaan:
a)
het AI-systeem is bedoeld om een beperkte procedurele taak uit te voeren;
b)
het AI-systeem is bedoeld om het resultaat van een eerder voltooide menselijke activiteit te verbeteren;
c)
het AI-systeem is bedoeld om besluitvormingspatronen of afwijkingen van eerdere besluitvormingspatronen op te sporen en is niet bedoeld om de eerder voltooide menselijke beoordeling zonder behoorlijke menselijke toetsing te vervangen of te beïnvloeden, of
d)
het AI-systeem is bedoeld om een voorbereidende taak uit te voeren voor een beoordeling die relevant is voor de in bijlage III vermelde gebruiksgevallen.
Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert.
4.
Een aanbieder die van mening is dat een in bijlage III bedoeld AI-systeem geen hoog risico inhoudt, documenteert zijn beoordeling voordat dat systeem in de handel wordt gebracht of in gebruik wordt gesteld. Die aanbieder is onderworpen aan de registratieverplichting van artikel 49, lid 2. Op verzoek van de nationale bevoegde autoriteiten verstrekt de aanbieder de documentatie van de beoordeling.
5.
De Commissie verstrekt na raadpleging van de Europese raad voor artificiële intelligentie (de „AI-board”) en uiterlijk op 2 februari 2026 richtsnoeren voor de praktische uitvoering van dit artikel in overeenstemming met artikel 96, samen met een uitgebreide lijst van praktische voorbeelden van gebruiksgevallen van AI-systemen met een hoog risico en zonder hoog risico.
6.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om teneinde lid 3, tweede alinea, van dit artikel te wijzigen door nieuwe voorwaarden toe te voegen aan de daarin vastgelegde voorwaarden, of door hen te wijzigen, indien er concrete en betrouwbare bewijzen zijn voor het bestaan van AI-systemen die onder het toepassingsgebied van bijlage III vallen, maar die geen significant risico inhouden op schade voor de gezondheid, veiligheid of grondrechten van natuurlijke personen.
7.
De Commissie stelt overeenkomstig artikel 97 gedelegeerde handelingen vast om lid 3, tweede alinea, van dit artikel te wijzigen door de daarin vastgelegde voorwaarden te schrappen, indien er concrete en betrouwbare aanwijzingen zijn dat dit noodzakelijk is om het in deze verordening bepaalde niveau van bescherming van de gezondheid, de veiligheid en de grondrechten te behouden.
8.
Overeenkomstig de leden 6 en 7 van dit artikel vastgestelde wijzigingen van de in lid 3, tweede alinea, vastgelegde voorwaarden doen geen afbreuk aan het in deze verordening bepaalde algemene niveau van bescherming van de gezondheid, de veiligheid en de grondrechten, en zorgen voor samenhang met de op grond van artikel 7, lid 1, vastgestelde gedelegeerde handelingen en houdenrekening met markt- en technologische ontwikkelingen.
```

### eu-ai-act-regulation-2024-1689 p-20153e11ac2ce5ce0a22e222 (context by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

```text
Artikel 7
Wijzigingen in bijlage III
1.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen tot wijziging van bijlage III door hieraan gebruiksgevallen van AI-systemen met een hoog risico toe te voegen of te wijzigen wanneer aan beide van de volgende voorwaarden is voldaan:
a)
de AI-systemen zijn bedoeld om te worden gebruikt op een van de gebieden als bedoeld in bijlage III;
b)
de AI-systemen vormen een risico op schade voor de gezondheid en veiligheid, of nadelige effecten op de grondrechten, en dat risico is gelijk aan of groter dan het risico op schade of nadelige effecten dat wordt gevormd door de AI-systemen met een hoog risico die reeds zijn opgenomen in bijlage III.
2.
Bij de beoordeling van de voorwaarde van lid 1, punt b), houdt de Commissie rekening met de volgende criteria:
a)
het beoogde doel van het AI-systeem;
b)
de mate waarin een AI-systeem is gebruikt of waarschijnlijk zal worden gebruikt;
c)
de aard van en de hoeveelheid gegevens die het AI-systeem verwerkt en gebruikt, met name of bijzondere categorieën persoonsgegevens worden verwerkt;
d)
de mate waarin het AI-systeem autonoom handelt en de mogelijkheid voor een mens om beslissingen of aanbevelingen die tot schade kunnen leiden terzijde te schuiven;
e)
de mate waarin het gebruik van een AI-systeem reeds schade voor de gezondheid en veiligheid of nadelige effecten op de grondrechten heeft veroorzaakt of aanleiding heeft gegeven tot aanzienlijke zorgen in verband met de waarschijnlijkheid van dergelijke schade of nadelige effecten, zoals aangetoond bijvoorbeeld door verslagen of gedocumenteerde beweringen die zijn ingediend bij de nationale bevoegde autoriteiten of, in voorkomend geval, door andere verslagen;
```

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (context by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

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

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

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

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (context by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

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

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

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

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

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

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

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

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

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

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-ee4e19a5-f825-4235-ad51-65e974d3039a, lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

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

### eu-ai-act-regulation-2024-1689 p-f0bf8f68d9a2de96645ee720 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
Artikel 72
Monitoring door aanbieders na het in de handel brengen en plan voor monitoring na het in de handel brengen voor AI-systemen met een hoog risico
1.
Aanbieders moeten een systeem voor monitoring na het in de handel brengen vaststellen en documenteren op een manier die evenredig is aan de aard van de AI-technologieën en de risico’s van het AI-systeem met een hoog risico.
2.
Het systeem voor monitoring na het in de handel brengen verzamelt, documenteert en analyseert actief en systematisch relevante data die door gebruiksverantwoordelijken kunnen zijn verstrekt of via andere bronnen kunnen zijn verzameld, over de prestaties van AI-systemen met een hoog risico gedurende hun hele levensduur, en die de aanbieder in staat stellen na te gaan of AI-systemen blijvend voldoen aan de in hoofdstuk III, afdeling 2, vermelde voorschriften. In voorkomend geval omvat de monitoring na het in de handel brengen een analyse van de interactie met andere AI-systemen. Deze verplichting geldt niet voor gevoelige operationele gegevens van gebruiksverantwoordelijken die rechtshandhavingsinstanties zijn.
▼M1
3.
Het systeem voor monitoring na het in de handel brengen, is gebaseerd op een plan voor monitoring na het in de handel brengen. Het plan voor monitoring na het in de handel brengen, maakt deel uit van de in bijlage IV bedoelde technische documentatie. De Commissie stelt uiterlijk op 2 september 2027 richtsnoeren vast, met inbegrip van een model, voor het plan voor monitoring na het in de handel brengen en houdt daarbij zoveel mogelijk rekening met het advies van de AI-board.
▼B
4.
Voor AI-systemen met een hoog risico die onder de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie vallen, hebben aanbieders, indien er krachtens die wetgeving reeds een systeem en een plan voor monitoring na het in de handel brengen zijn vastgesteld, ten behoeve van de consistentie, ter vermijding van doublures en om extra lasten tot een minimum te beperken, de keuze om de noodzakelijke in de leden 1, 2 en 3 beschreven elementen te integreren, met gebruikmaking van het in lid 3 bedoelde model, in systemen en plannen die reeds bestaan op grond van die wetgeving, mits dat een gelijkwaardig beschermingsniveau garandeert.
De eerste alinea van dit lid is ook van toepassing op in punt 5 van bijlage III bedoelde aI-systemen met een hoog risico die in de handel worden gebracht of in gebruik worden gesteld door financiële instellingen waarvoor krachtens het Unierecht inzake financiële diensten vereisten met betrekking tot hun interne governance, regelingen of processen gelden.
AFDELING 2
Delen van informatie over ernstige incidenten
```

### eu-ai-act-regulation-2024-1689 p-656e652d721d92eb40fd8512 (cited by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
Artikel 73
Melding van ernstige incidenten
1.
Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden.
2.
De in lid 1 bedoelde melding wordt gedaan onmiddellijk nadat de aanbieder een oorzakelijk verband tussen het AI-systeem en het ernstige incident of de redelijke waarschijnlijkheid van een dergelijk verband heeft vastgesteld en in ieder geval uiterlijk 15 dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident.
Bij de in de eerste alinea bedoelde meldingstermijn wordt rekening gehouden met de ernst van het ernstige incident.
3.
Niettegenstaande lid 2 van dit artikel wordt bij een wijdverbreide inbreuk of een ernstig incident, zoals gedefinieerd in artikel 3, punt 49), b), de in lid 1 van dit artikel bedoelde melding onmiddellijk gedaan, doch uiterlijk twee dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van dat incident.
4.
Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident.
5.
Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding.
6.
Na de melding van een ernstig incident op grond van lid 1 verricht de aanbieder onverwijld het nodige onderzoek in verband met het ernstige incident en het betrokken AI-systeem. Dit omvat een risicobeoordeling van het incident en corrigerende maatregelen.
De aanbieder werkt tijdens het in de eerste alinea genoemde onderzoek samen met de bevoegde autoriteiten en, in voorkomend geval, met de betrokken aangemelde instantie, en verricht geen onderzoek waarbij het AI-systeem wordt gewijzigd op een wijze die van invloed kan zijn op de latere evaluatie van de oorzaken van het incident, zonder de bevoegde autoriteiten daarvan vooraf in kennis te stellen.
7.
Na ontvangst van een melding met betrekking tot een ernstig incident als bedoeld in artikel 3, punt 49), c), stelt de betrokken markttoezichtautoriteit de in artikel 77, lid 1, bedoelde nationale overheidsinstanties of -organen in kennis. De Commissie ontwikkelt specifieke richtsnoeren om nakoming van de in lid 1 van dit artikel vermelde verplichtingen te vergemakkelijken. Die richtsnoeren worden uiterlijk op 2 augustus 2025 uitgevaardigd en worden regelmatig geëvalueerd.
8.
De markttoezichtautoriteit neemt passende maatregelen, zoals bedoeld in artikel 19 van Verordening (EU) 2019/1020, binnen zeven dagen na de datum waarop zij de in lid 1 van dit artikel bedoelde kennisgeving heeft ontvangen, en volgt de kennisgevingsprocedures waarin die verordening voorziet.
```

### eu-ai-act-regulation-2024-1689 p-05c4f8219beb25e4e766c489 (cited by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
9.
Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten.
▼C2
10.
Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan.
11.
De nationale bevoegde autoriteiten stellen de Commissie onmiddellijk in kennis van elk ernstig incident, ongeacht of zij al dan niet maatregelen hebben getroffen, overeenkomstig artikel 20 van Verordening (EU) 2019/1020.
▼B
AFDELING 3
Handhaving
```

### eu-ai-act-regulation-2024-1689 p-7703580785ce574fb8a401e5 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
36)
„biometrische verificatie”: de geautomatiseerde één-op-éénverificatie, met inbegrip van de authenticatie, van de identiteit van natuurlijke personen door hun biometrische gegevens te vergelijken met eerder verstrekte biometrische gegevens;
37)
„bijzondere categorieën persoonsgegevens”: de categorieën persoonsgegevens als bedoeld in artikel 9, lid 1, van Verordening (EU) 2016/679, artikel 10 van Richtlijn (EU) 2016/680 en artikel 10, lid 1, van Verordening (EU) 2018/1725;
38)
„gevoelige operationele gegevens”: operationele gegevens met betrekking tot activiteiten op het gebied van preventie, opsporing, onderzoek of vervolging van strafbare feiten waarvan de openbaarmaking de integriteit van strafprocedures in het gedrang zou kunnen brengen;
39)
„systeem voor het herkennen van emoties”: een AI-systeem dat is bedoeld voor het vaststellen of afleiden van de emoties of intenties van natuurlijke personen op basis van hun biometrische gegevens;
40)
„systeem voor biometrische categorisering” een AI-systeem dat is bedoeld voor het indelen van natuurlijke personen in specifieke categorieën op basis van hun biometrische gegevens, tenzij dit een aanvulling vormt op een andere commerciële dienst en om objectieve technische redenen strikt noodzakelijk is;
41)
„systeem voor biometrische identificatie op afstand”: een AI-systeem dat is bedoeld voor het identificeren van natuurlijke personen, zonder dat zij daar actief bij betrokken zijn en doorgaans van een afstand, door middel van vergelijking van de biometrische gegevens van een persoon met de biometrische gegevens die zijn opgenomen in een referentiedatabank;
42)
„systeem voor biometrische identificatie op afstand in real time”: een systeem voor biometrische identificatie op afstand, waarbij het vastleggen van biometrische gegevens, de vergelijking en de identificatie zonder significante vertraging plaatsvinden, zowel wanneer de identificatie niet enkel onmiddellijk plaatsvindt, maar ook wanneer de identificatie met beperkte korte vertragingen plaatsvindt, om omzeiling te voorkomen;
43)
„systeem voor biometrische identificatie op afstand achteraf”: een ander biometrisch systeem voor de identificatie op afstand dan een systeem voor biometrische identificatie op afstand in real time;
44)
„openbare ruimte”: een fysieke plek die in publieke of private handen is en toegankelijk is voor een onbepaald aantal natuurlijke personen, ongeacht of bepaalde voorwaarden voor de toegang van toepassing zijn, en ongeacht eventuele capaciteitsbeperkingen;
45)
„rechtshandhavingsinstantie”:
```

### eu-ai-act-regulation-2024-1689 p-bdeef1367d5a51839c3aade9 (cited by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
a)
iedere overheidsinstantie die bevoegd is voor de voorkoming van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid, of
b)
ieder ander orgaan dat of iedere andere entiteit die krachtens het recht van de lidstaten is gemachtigd openbaar gezag en openbare bevoegdheden uit te oefenen met het oog op de voorkoming van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid;
46)
„rechtshandhaving”: activiteiten die worden verricht door of namens rechtshandhavings-instanties met het oog op de voorkoming van, het onderzoek naar, de opsporing of de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid;
47)
„AI-bureau”: de taak van de Commissie waarbij zij bijdraagt aan de uitvoering van, de monitoring van en het toezicht op AI-systemen en AI-modellen voor algemene doeleinden, en AI-governance, als bepaald in het besluit van de Commissie van 24 januari 2024; verwijzingen in deze verordening naar het AI-bureau worden begrepen als verwijzingen naar de Commissie;
48)
„nationale bevoegde autoriteit”: een aanmeldende autoriteit of een de markttoezichtautoriteit; wat betreft AI-systemen die door instellingen, organen en instanties van de EU in gebruik worden gesteld of worden gebruikt, worden verwijzingen naar nationale bevoegde autoriteiten of markttoezichtautoriteiten in deze verordening begrepen als verwijzingen naar de Europese Toezichthouder voor gegevensbescherming;
49)
„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:
a)
het overlijden van een persoon of ernstige schade voor de gezondheid van een persoon;
b)
een ernstige en onomkeerbare verstoring van het beheer of de exploitatie van kritieke infrastructuur;
c)
een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;
d)
ernstige schade aan eigendommen of het milieu;
```

### eu-ai-act-regulation-2024-1689 p-b7b97e893121fd2b1f539379 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
50)
„persoonsgegevens”: persoonsgegevens zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2016/679;
51)
„niet-persoonsgebonden gegevens”: andere gegevens dan persoonsgegevens zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2016/679;
52)
„profilering”: profilering zoals gedefinieerd in artikel 4, punt 4, van Verordening (EU) 2016/679;
53)
„plan voor testen onder reële omstandigheden”: een document waarin de doelstellingen, methode, geografische reikwijdte, betrokken personen, duur, monitoring, organisatie en wijze van uitvoering van een test onder reële omstandigheden worden omschreven;
54)
„testomgevingsplan”: tussen de deelnemende aanbieder en de bevoegde autoriteit overeengekomen document waarin de doelstellingen, de voorwaarden, het tijdschema, de methode en de vereisten voor de in de testomgeving uitgevoerde activiteiten worden beschreven;
55)
„AI-testomgeving voor regelgeving”: een door een bevoegde autoriteit opgezet gecontroleerd kader dat aanbieders of toekomstige aanbieders van AI-systemen de mogelijkheid biedt een innovatief AI-systeem te ontwikkelen, trainen, valideren en testen, zo nodig onder reële omstandigheden, volgens een testomgevingsplan, voor een beperkte periode en onder begeleiding van een toezichthouder;
56)
„AI-geletterdheid”: vaardigheden, kennis en begrip die aanbieders, gebruiksverantwoordelijken en betrokken personen, rekening houdend met hun respectieve rechten en plichten in het kader van deze verordening, in staat stellen geïnformeerd AI-systemen in te zetten en zich bewuster te worden van de kansen en risico’s van AI en de mogelijke schade die zij kan veroorzaken;
57)
„testen onder reële omstandigheden”: het tijdelijk testen van een AI-systeem voor zijn beoogde doel onder reële omstandigheden buiten een laboratorium of anderszins gesimuleerde omgeving teneinde betrouwbare en robuuste gegevens te verkrijgen, en te beoordelen en te verifiëren of het AI-systeem overeenstemt met de voorschriften van deze verordening en het wordt niet aangemerkt als het in de handel brengen of in gebruik stellen van het AI-systeem in de zin van deze verordening, mits aan alle in artikel 57 of artikel 60 vastgestelde voorwaarden is voldaan;
58)
„proefpersoon” in het kader van tests onder reële omstandigheden: een natuurlijk persoon die deelneemt aan een test onder reële omstandigheden;
59)
„geïnformeerde toestemming”: de vrijelijk gegeven, specifieke, ondubbelzinnige en vrijwillige uiting door een proefpersoon van zijn of haar bereidheid deel te nemen aan een bepaalde test onder reële omstandigheden, na geïnformeerd te zijn over alle aspecten van de test die van belang zijn voor zijn of haar beslissing om deel te nemen;
```

### eu-ai-act-regulation-2024-1689 p-719d45e30cefe37736a8ab6f (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
Artikel 74
Markttoezicht op en controle van AI-systemen op de markt van de Unie
1.
Verordening (EU) 2019/1020 is van toepassing op AI-systemen die onder deze verordening vallen. Ten behoeve van de doeltreffende handhaving van deze verordening geldt echter het volgende:
a)
verwijzingen naar een marktdeelnemer krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle in artikel 2, lid 1, van deze verordening geïdentificeerde operators;
b)
verwijzingen naar een product krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle AI-systemen die binnen het toepassingsgebied van deze verordening vallen.
2.
In het kader van hun rapportageverplichtingen krachtens artikel 34, lid 4, van Verordening (EU) 2019/1020 brengen de markttoezichtautoriteiten jaarlijks aan de Commissie en de bevoegde nationale mededingingsautoriteiten verslag uit over alle informatie die in het kader van markttoezichtactiviteiten is verkregen en die van belang kan zijn voor de toepassing van het Unierecht inzake mededingingsregels. Daarnaast brengen zij de Commissie jaarlijks verslag uit over het gebruik van verboden praktijken in de loop van dat jaar en over de maatregelen die genomen zijn.
3.
Voor AI-systemen met een hoog risico met betrekking tot producten waarop de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, is voor de toepassing van deze verordening de markttoezichtautoriteit de autoriteit die verantwoordelijk is voor markttoezichtactiviteiten uit hoofde van die rechtshandelingen.
In afwijking van de eerste alinea kunnen de lidstaten in passende omstandigheden een andere relevante autoriteit aanwijzen om als markttoezichtautoriteit op te treden, mits zij zorgen voor coördinatie met de relevante sectorale markttoezichtautoriteiten die verantwoordelijk zijn voor de handhaving van de in bijlage I vermelde harmonisatiewetgeving van de Unie.
4.
De in de artikelen 79 tot en met 83 van deze verordening bedoelde procedures zijn niet van toepassing op AI-systemen die verband houden met producten waarop in de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, indien de betrokken rechtshandelingen reeds voorzien in procedures die een gelijkwaardig niveau van bescherming waarborgen en hetzelfde doel hebben. In dergelijke gevallen zijn in plaats daarvan de betrokken sectorale procedures van toepassing.
5.
Onverminderd de bevoegdheden van markttoezichtautoriteiten krachtens artikel 14 van Verordening (EU) 2019/1020 kunnen markttoezichtautoriteiten met het oog op de doeltreffende handhaving van deze verordening de in artikel 14, lid 4, punten d) en j), van die verordening bedoelde bevoegdheden naargelang van het geval op afstand uitoefenen.
6.
Voor AI-systemen met een hoog risico die in de handel worden gebracht, in gebruik worden gesteld of worden gebruikt door financiële instellingen die onder het Unierecht inzake financiële diensten vallen, is de markttoezichtautoriteit voor de toepassing van deze verordening de relevante nationale autoriteit die verantwoordelijk is voor het financiële toezicht op die instellingen krachtens die wetgeving, voor zover het in de handel brengen, in gebruik stellen of gebruik van het AI-systeem rechtstreeks verband houdt met de verlening van die financiële diensten.
7.
```

### eu-ai-act-regulation-2024-1689 p-47bee2b7107ca9cea49bfb56 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
Artikel 75
▼M1
Markttoezicht en controle van AI-systemen en wederzijdse bijstand
1.
Het AI-bureau is exclusief bevoegd voor het toezicht op en de handhaving van de verplichtingen uit hoofde van deze verordening met betrekking tot de volgende AI-systemen:
a)
AI-systemen die gebaseerd zijn op AI-modellen voor algemene doeleinden wanneer het model en het systeem door dezelfde aanbieder zijn ontwikkeld, of door aanbieders die deel uitmaken van dezelfde onderneming als die aanbieder, met uitzondering van:
i)
AI-systemen die verband houden met producten die onder de in bijlage I vermelde harmonisatiewetgeving van de Unie vallen;
ii)
AI-systemen zoals bedoeld in bijlage III, punt 2;
iii)
AI-systemen die worden aangeboden door rechtshandhavingsinstanties, grensbeheerautoriteiten en financiële instellingen, voor zover die AI-systemen onder artikel 74, lid 6, vallen; en
iv)
AI-systemen zoals bedoeld in bijlage III, punt 8, wat betreft de rechtsbedeling;
b)
AI-systemen die een overeenkomstig Verordening (EU) 2022/2065 aangewezen zeer groot onlineplatform of zeer grote onlinezoekmachine vormen of daarin zijn geïntegreerd.
De exclusieve bevoegdheid zoals bedoeld in de eerste alinea is van toepassing op de aanbieders van die systemen. Zij is alleen op de gebruiksverantwoordelijken van die systemen van toepassing wanneer zij ook de aanbieder zijn of deel uitmaken van dezelfde onderneming als de aanbieder.
▼M1
1 bis.
```

### eu-ai-act-regulation-2024-1689 p-b082dc361adc270efaf212cf (cited by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
In afwijking van artikel 73 melden aanbieders van AI-systemen met een hoog risico die op grond van lid 1 van dit artikel onder de bevoegdheid van het AI-bureau vallen, elk ernstig incident aan het AI-bureau. Artikel 73, leden 2 tot en met 9, is van overeenkomstige toepassing. Het AI-bureau geeft de relevante informatie onverwijld door aan de markttoezichtautoriteit van de lidstaat op het grondgebied waarvan de aanbieder of zijn wettelijke vertegenwoordiger zich bevindt.
1 ter.
De autoriteiten die betrokken zijn bij de toepassing van deze verordening werken actief samen met het AI-bureau en bieden het AI-bureau de nodige bijstand voor de uitoefening van zijn bevoegdheden, met inbegrip van, in voorkomend geval, met betrekking tot inspecties of andere handhavingsmaatregelen die op het grondgebied van een lidstaat moeten worden uitgevoerd. Daartoe beschikken die autoriteiten over de bevoegdheden waarin wordt voorzien op grond van deze verordening en Verordening (EU) 2019/1020, en in voorkomend geval en beperkt tot wat nodig is om hun taken uit hoofde van dit lid te vervullen, overeenkomstig de toepasselijke nationale procedures.
1 quater.
Bij het nemen van onderzoeks- of handhavingsmaatregelen op het grondgebied van een lidstaat waarbij toegang tot de gegevens of het AI-systeem van een overheidsinstantie betrokken is, wordt het AI-bureau bijgestaan door de relevante markttoezichtautoriteit.
1 quinquies.
Alvorens een besluit te nemen dat tot gevolg zou hebben dat het op een nationale markt aanbieden of in gebruik stellen van het AI-systeem wordt verboden of beperkt, of een besluit om het AI-systeem uit de handel te nemen of terug te roepen van die markt, stelt het AI-bureau de voor die markt bevoegde markttoezichtautoriteit zonder onnodige vertraging in kennis van zijn voornemen om een dergelijk besluit te nemen. Het AI-bureau raadpleegt in voorkomend geval de bij de toepassing van deze verordening betrokken autoriteiten over alle aangelegenheden die verband houden met de toepassing en handhaving van deze verordening.
1 sexies.
Het AI-bureau is bevoegd voor conformiteitsbeoordelingen en tests ten aanzien van in lid 1 van dit artikel bedoelde AI-systemen als die zijn ingedeeld als AI-systemen met een hoog risico en onderworpen zijn aan conformiteitsbeoordelingen door derden op grond van artikel 43, voordat dergelijke AI-systemen in de handel worden gebracht of in gebruik worden gesteld. Bij deze tests en beoordelingen wordt nagegaan of de systemen voldoen aan de desbetreffende eisen van deze verordening en overeenkomstig deze verordening in de Unie in de handel mogen worden gebracht of in gebruik worden gesteld. De Commissie vertrouwt de uitvoering van deze tests of beoordelingen toe aan overeenkomstig deze verordening aangewezen aangemelde instanties, in welk geval de aangemelde instantie namens de Commissie optreedt. Indien een aangemelde instantie waaraan de Commissie uit hoofde van dit lid taken heeft gedelegeerd, deze taken niet naar behoren uitvoert, kan de Commissie de delegatie met onmiddellijke ingang intrekken.
De vergoedingen voor test- en beoordelingsactiviteiten worden opgelegd aan de aanbieder van een AI-systeem met een hoog risico die bij de Commissie een conformiteitsbeoordeling door een derde partij heeft aangevraagd. De aanbieder betaalt de kosten in verband met de diensten die de Commissie overeenkomstig dit artikel aan de aangemelde instanties toevertrouwt rechtstreeks aan de aangemelde instantie.
▼B
2.
Indien de relevante markttoezichtautoriteiten voldoende reden hebben om van mening te zijn dat AI-systemen voor algemene doeleinden die door gebruiksverantwoordelijken rechtstreeks kunnen worden gebruikt voor ten minste één doel dat op grond van deze verordening naar hoog risico is ingedeeld, niet in overeenstemming zijn met de voorschriften van deze verordening, werken zij samen met het AI-bureau om nalevingsevaluaties te verrichten, en stellen zij de AI-board en andere markttoezichtautoriteiten daarvan in kennis.
▼M1
2 bis.
Wanneer een markttoezichtautoriteit gegronde en voldoende redenen heeft om te vermoeden dat een aanbieder of gebruiksverantwoordelijke van een in lid 1 van dit artikel bedoeld AI-systeem inbreuk heeft gemaakt op deze verordening, kan zij het AI-bureau via het desbetreffende overeenkomstig artikel 70, lid 2, aangewezen centrale contactpunt verzoeken de zaak te beoordelen om de nodige toezichts- en handhavingsmaatregelen te nemen om een snelle naleving van deze verordening te waarborgen. Een dergelijk verzoek wordt terdege gemotiveerd en bevat ten minste het volgende:
a)
de naam van de betrokken aanbieder of gebruiksverantwoordelijke;
b)
een beschrijving van de relevante feiten, de bepalingen van deze verordening waarop inbreuk zou zijn gemaakt en alle gegronde en voldoende redenen om een inbreuk te vermoeden, waaronder in voorkomend geval een beschrijving van de negatieve gevolgen van de vermeende inbreuk;
```

### eu-ai-act-regulation-2024-1689 p-0d6e21b258d8a0e163a3f02d (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
c)
de markttoezichtautoriteit die het verzoek indient.
Het AI-bureau houdt zoveel mogelijk rekening met het verzoek en de markttoezichtautoriteit werkt actief samen met het AI-bureau en verleent het de nodige bijstand bij de uitoefening van zijn bevoegdheden overeenkomstig lid 1 bis.
Het AI-bureau stelt het centrale contactpunt zonder onnodige vertraging en in elk geval uiterlijk vier maanden na ontvangst van het verzoek in kennis van zijn voornemen om zijn bevoegdheden overeenkomstig artikel 75 bis uit te oefenen of van de redenen waarom het zijn bevoegdheden niet uitoefent. Indien het AI-bureau besluit zijn bevoegdheden overeenkomstig artikel 75 bis uit te oefenen, stelt het dat centrale contactpunt periodiek in kennis van belangrijke ontwikkelingen in de procedure en de uitkomst van die procedure, zonder vertrouwelijke informatie openbaar te maken.
▼B
3.
Indien een markttoezichtautoriteit haar onderzoek naar het AI-systeem met een hoog risico niet kan afronden omdat zij geen toegang heeft tot bepaalde informatie met betrekking tot het AI-model voor algemene doeleinden, hoewel zij al het nodige heeft gedaan om die informatie te verkrijgen, kan zij een met redenen omkleed verzoek indienen bij het AI-bureau, waarmee de toegang tot die informatie wordt afgedwongen. In dat geval verstrekt het AI-bureau de verzoekende autoriteit onverwijld, en in ieder geval binnen dertig dagen, alle informatie die het relevant acht om vast te stellen of een AI-systeem met een hoog risico non-conform is. Markttoezichtautoriteiten waarborgen dat de door hen verkregen informatie overeenkomstig artikel 78 van deze verordening vertrouwelijk wordt behandeld. De procedure van hoofdstuk VI van Verordening (EU) 2019/1020 is van overeenkomstige toepassing.
▼M1
```

### eu-ai-act-regulation-2024-1689 p-8c8d8f6790acb369c67243e9 (context by lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0)

```text
het bieden van gerichte technische toegang aan de nieuwe aanbieders, onder meer voor testen en validatie.
Dit lid is niet van toepassing in gevallen waarin de oorspronkelijke aanbieder duidelijk heeft aangegeven dat zijn AI-systeem niet mag worden gewijzigd in een AI-systeem met een hoog risico en derhalve niet onder de verplichting valt om samen te werken met de nieuwe aanbieders en om de documentatie te verstrekken.
▼B
3.
Bij AI-systemen met een hoog risico die veiligheidscomponenten van producten zijn die vallen onder de in bijlage I, afdeling A, genoemde harmonisatiewetgeving van de Unie, wordt de productfabrikant beschouwd als de aanbieder van het AI-systeem met een hoog risico en is hij onderworpen aan de verplichtingen krachtens artikel 16 in een van de volgende situaties:
a)
het AI-systeem met een hoog risico wordt samen met het product onder de naam of het merk van de productfabrikant in de handel gebracht;
b)
het AI-systeem met een hoog risico wordt onder de naam of het merk van de productfabrikant in gebruik gesteld nadat het product in de handel is gebracht.
▼M1
4.
De aanbieder van een AI-systeem met een hoog risico en de derde partij die een AI-systeem, een AI-model, instrumenten, diensten, onderdelen of processen levert die worden gebruikt of geïntegreerd in een AI-systeem met een hoog risico, preciseren in een schriftelijke overeenkomst de nodige informatie, capaciteiten, technische toegang en andere bijstand, op basis van de algemeen erkende stand van de techniek, om de aanbieder van het AI-systeem met een hoog risico in staat te stellen volledig te voldoen aan de verplichtingen van deze verordening. Dit lid is niet van toepassing op derden die andere instrumenten, diensten, processen of onderdelen dan AI-modellen voor algemene doeleinden onder een kosteloze en opensource licentie toegankelijk maken voor het publiek.
▼B
Het AI-bureau kan vrijwillige modelvoorwaarden ontwikkelen en aanbevelen voor contracten tussen aanbieders van AI-systemen met een hoog risico en derden die instrumenten, diensten, componenten of processen leveren die worden gebruikt of geïntegreerd in AI-systemen met een hoog risico. Bij de ontwikkeling van die vrijwillige modelvoorwaarden moet het AI-bureau rekening houden met de contractuele eisen die kunnen gelden in specifieke sectoren of businesscases. De vrijwillige modelvoorwaarden worden gepubliceerd en kosteloos beschikbaar gesteld in een gemakkelijk bruikbaar elektronisch formaat.
5.
De leden 2 en 3 doen geen afbreuk aan de noodzaak om intellectuele-eigendomsrechten, vertrouwelijke bedrijfsinformatie en bedrijfsgeheimen te eerbiedigen en te beschermen overeenkomstig het Unierecht en het nationale recht.
```

### eu-ai-act-regulation-2024-1689 p-ba4b2e26fc3a9074923d25ce (cited by lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

```text
Artikel 26
Verplichtingen van gebruiksverantwoordelijken van AI-systemen met een hoog risico
1.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico nemen passende technische en organisatorische maatregelen om te waarborgen dat zij dergelijke systemen gebruiken in overeenstemming met de gebruiksaanwijzingen die bij de systemen zijn gevoegd, op grond van de leden 3 en 6.
2.
Gebruiksverantwoordelijken dragen het menselijk toezicht op aan natuurlijke personen die over de nodige bekwaamheid, opleiding en autoriteit beschikken en de nodige ondersteuning krijgen.
3.
De verplichtingen van de leden 1 en 2 doen geen afbreuk aan andere verplichtingen van gebruiksverantwoordelijken op grond van het Unie- of nationaal recht en aan de vrijheid van gebruiksverantwoordelijken om hun eigen middelen en activiteiten te organiseren voor de uitvoering van de maatregelen inzake menselijk toezicht zoals aangegeven door de aanbieder.
4.
Onverminderd de leden 1 en 2 zorgt de gebruiksverantwoordelijke, voor zover hij controle heeft over de inputdata, ervoor dat de inputdata relevant en voldoende representatief zijn voor het beoogde doel van het AI-systeem met een hoog risico.
5.
Gebruiksverantwoordelijken monitoren de werking van het AI-systeem met een hoog risico op basis van de gebruiksaanwijzingen en stellen in voorkomend geval de aanbieders in kennis overeenkomstig artikel 72. Wanneer gebruiksverantwoordelijken redenen hebben om aan te nemen dat het gebruik overeenkomstig de gebruiksaanwijzingen ertoe kan leiden dat dat AI-systeem een risico vormt in de zin van artikel 79, lid 1, stellen zij de aanbieder of distributeur en de betreffende markttoezichtautoriteit hiervan zonder onnodige vertraging in kennis en onderbreken zij het gebruik van dat systeem. Wanneer gebruiksverantwoordelijke een ernstig incident vaststellen, stellen zij ook onmiddellijk eerst de aanbieder hiervan in kennis, en vervolgens de importeur of distributeur en de betreffende markttoezichtautoriteiten van dat incident. Wanneer de gebruiksverantwoordelijke de aanbieder niet kan bereiken, is artikel 73 mutatis mutandis van toepassing. Deze verplichting geldt niet voor gevoelige operationele gegevens van gebruiksverantwoordelijke van AI-systemen die de hoedanigheid van rechtshandhavingsinstanties hebben.
Voor gebruiksverantwoordelijke die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, wordt de monitoringsverplichting overeenkomstig de eerste alinea geacht te zijn vervuld door te voldoen aan de regels inzake interne governance, regelingen of processen en -mechanismen uit hoofde van het desbetreffende recht inzake financiële diensten.
6.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico bewaren de logs die automatisch worden gegenereerd door dat AI-systeem met een hoog risico voor zover dergelijke logs onder hun controle vallen gedurende een periode die passend is voor het beoogde doel van het AI-systeem met een hoog risico, of ten minste zes maanden, tenzij anders is bepaald in het toepasselijke Unie- of nationaal recht, meer in het bijzonder het Unierecht over de bescherming van persoonsgegevens.
Gebruiksverantwoordelijken die in de hoedanigheid van financiële instellingen onderworpen zijn aan eisen met betrekking tot hun interne governance, regelingen of processen uit hoofde van het Unierecht inzake financiële diensten, bewaren de logs als onderdeel van de documentatie die bewaard wordt krachtens het desbetreffende Unierecht inzake financiële diensten.
7.
Voordat een AI-systeem met een hoog risico op de werkplek in gebruik wordt gesteld of wordt gebruikt, delen gebruiksverantwoordelijken die werkgever zijn werknemersvertegenwoordigers en de betrokken werknemers mee dat zij zullen worden onderworpen aan het gebruik van het AI-systeem met een hoog risico. Deze informatie wordt, indien van toepassing, verstrekt in overeenstemming met de in het Unie- en nationaal recht vastgelegde regels en procedures en de praktijk inzake informatie van werknemers en hun vertegenwoordigers.
8.
Gebruiksverantwoordelijken van AI-systemen met een hoog risico die de hoedanigheid van overheidsinstanties of instellingen, organen of instanties van de Unie hebben, leven de in artikel 49 bedoelde registratieverplichtingen na. Wanneer deze gebruiksverantwoordelijke vaststellen dat het AI-systeem met een hoog risico dat zij voornemens zijn te gebruiken niet in de in artikel 71 bedoelde EU-databank is geregistreerd, gebruiken zij dat systeem niet en stellen zij de aanbieder of de distributeur daarvan in kennis.
```

### eu-ai-act-regulation-2024-1689 p-b50d2def93e06e82b41964b0 (cited by lk-f5a0d003-dc57-4b78-b36b-d8fdf61614d0, lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

```text
9.
Indien van toepassing, gebruiken gebruiksverantwoordelijken van AI-systemen met een hoog risico de informatie die op grond van artikel 13 van deze verordening wordt verstrekt om hun verplichting na te komen om een gegevensbeschermingseffectbeoordeling uit te voeren op grond van artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680.
10.
Onverminderd Richtlijn (EU) 2016/680 verzoekt de gebruiksverantwoordelijke van een AI-systeem met een hoog risico voor biometrische identificatie op afstand achteraf in het kader van een onderzoek waarbij gericht wordt gezocht naar een persoon die wordt verdacht van of veroordeeld is voor het plegen van een strafbaar feit, vooraf of zonder onnodige vertraging en uiterlijk 48 uur na het feit, om toestemming van een gerechtelijke instantie of administratieve instantie, van wie de beslissing bindend is en onderworpen is aan rechterlijke toetsing, voor het gebruik van dat systeem, behalve wanneer het wordt gebruikt voor de initiële identificatie van een potentiële verdachte op basis van objectieve en verifieerbare feiten die rechtstreeks verband houden met het strafbare feit. Elk gebruik wordt beperkt tot hetgeen strikt noodzakelijk is voor het onderzoek naar een specifiek strafbaar feit.
Indien de op grond van de eerste alinea verzochte toestemming wordt geweigerd, wordt het gebruik van het systeem voor biometrische identificatie op afstand achteraf dat verband houdt met de verzochte toestemming met onmiddellijke ingang stopgezet en worden de persoonsgegevens die verband houden met het gebruik van het AI-systeem met een hoog risico waarvoor de toestemming is gevraagd, gewist.
Een dergelijk AI-systeem met een hoog risico voor biometrische identificatie op afstand achteraf mag in geen geval op niet-gerichte wijze worden gebruikt voor rechtshandhavingsdoeleinden, zonder enig verband met een strafbaar feit, een strafrechtelijke procedure, een werkelijke en actuele of werkelijke en te verwachten dreiging van een strafbaar feit, of zoektocht naar een specifieke vermiste persoon. Er moet voor worden gezorgd dat rechtshandhavingsinstanties geen enkel besluit met nadelige rechtsgevolgen voor een persoon mogen nemen op basis van uitsluitend de output van dergelijke systemen voor biometrische identificatie op afstand achteraf.
Deze alinea doet geen afbreuk aan artikel 9 van Verordening (EU) 2016/679 en artikel 10 van Richtlijn (EU) 2016/680 voor de verwerking van biometrische gegevens.
Ongeacht het doel of de gebruiksverantwoordelijke wordt elk gebruik van dergelijke AI-systemen met een hoog risico gedocumenteerd in het desbetreffende politiedossier en op verzoek ter beschikking gesteld van de relevante markttoezichtautoriteit en de nationale gegevensbeschermingsautoriteit, met uitzondering van gevoelige operationele gegevens in verband met rechtshandhaving. Deze alinea doet geen afbreuk aan de bij Richtlijn (EU) 2016/680 aan de toezichthoudende autoriteiten verleende bevoegdheden.
Gebruiksverantwoordelijken dienen bij de relevante markttoezichtautoriteiten en de nationale gegevensbeschermingsautoriteiten jaarverslagen in over hun gebruik van systemen voor biometrische identificatie op afstand achteraf, met uitzondering van gevoelige operationele gegevens in verband met rechtshandhaving. De verslagen kunnen worden samengevoegd, zodat ze informatie bevatten over meerdere soorten van inzetten.
De lidstaten kunnen, in overeenstemming met het Unierecht, beperkendere wetgeving invoeren inzake het gebruik van systemen voor biometrische identificatie op afstand achteraf.
11.
Onverminderd artikel 50 van deze verordening informeren gebruiksverantwoordelijken van in bijlage III bedoelde AI-systemen met een hoog risico die beslissingen met betrekking tot natuurlijke personen nemen of helpen nemen, de natuurlijke personen dat het AI-systeem met een hoog risico op hen wordt toegepast. Op AI-systemen met een hoog risico die voor rechtshandhavingsdoeleinden worden gebruikt, is artikel 13 van Richtlijn (EU) 2016/680 van toepassing.
12.
Gebruiksverantwoordelijken werken samen met de relevante bevoegde autoriteiten bij alle door deze autoriteiten genomen maatregelen met betrekking tot een AI-systeem met een hoog risico met het oog op de uitvoering van deze verordening.
```

### eu-ai-act-regulation-2024-1689 p-a8fe715aecd682c2e244ff4c (context by lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 85
Recht om een klacht in te dienen bij een markttoezichtautoriteit
Onverminderd andere administratieve of gerechtelijke rechtsmiddelen kan elke natuurlijke of rechtspersoon die redenen heeft om van mening te zijn dat er inbreuk is gepleegd op de bepalingen van deze verordening, klachten indienen bij de relevante markttoezichtautoriteit.
Overeenkomstig Verordening (EU) 2019/1020 worden dergelijke klachten in aanmerking genomen ter uitvoering van markttoezichtactiviteiten en worden zij behandeld in overeenstemming met de specifieke procedures die de markttoezichtautoriteiten daartoe hebben vastgesteld.
```

### eu-ai-act-regulation-2024-1689 p-a541e76706b7ad19b0997f8e (cited by lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 86
Recht op uitleg bij individuele besluitvorming
1.
Elke getroffen persoon op wie een besluit van toepassing is dat door de gebruiksverantwoordelijke wordt genomen op basis van de output van een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van systemen die in punt 2 van die bijlage zijn vermeld, en dat rechtsgevolgen heeft voor die persoon, of op deze op vergelijkbare wijze aanzienlijke invloed heeft die hij of zij als nadelige gevolgen voor zijn of haar gezondheid, veiligheid of grondrechten beschouwt, heeft het recht om van de gebruiksverantwoordelijke duidelijke, inhoudelijke uitleg te verkrijgen bij de rol van het AI-systeem in de besluitvormingsprocedure en de voornaamste elementen van het genomen besluit.
2.
Lid 1 is niet van toepassing op het gebruik van AI-systemen waarvoor uitzonderingen op of beperkingen van de verplichting krachtens dat lid voortvloeien uit het Unierecht of het nationale recht in naleving van het Unierecht.
3.
Dit artikel is enkel van toepassing voor zover het Unierecht niet anderszins in het in lid 1 bedoelde recht voorziet.
```

### eu-ai-act-regulation-2024-1689 p-4cc7f8aff8b9a906be978915 (context by lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 87
Melding van inbreuken en bescherming van melders
Richtlijn (EU) 2019/1937 is van toepassing op het melden van inbreuken op deze verordening en op de bescherming van personen die dergelijke inbreuken melden.
AFDELING 5
Toezicht, onderzoek, handhaving en monitoring ten aanzien van aanbieders van AI-modellen voor algemene doeleinden
```

### eu-ai-act-regulation-2024-1689 p-00337c731c9b9f7c110fa370 (context by lk-f9809a29-ef81-4a05-8d3b-9e86532a8643)

```text
Artikel 27
Beoordeling van de gevolgen voor de grondrechten van AI-systemen met een hoog risico
1.
Voordat een AI-systeem met een hoog risico als bedoeld in artikel 6, lid 2, in gebruik wordt gesteld, met uitzondering van AI-systemen met een hoog risico die bedoeld zijn om te worden gebruikt op het in punt 2 van bijlage III vermelde gebied, voeren gebruiksverantwoordelijken die publiekrechtelijke organen zijn of particuliere entiteiten zijn die openbare diensten verlenen, en gebruiksverantwoordelijken van AI-systemen met een hoog risico als bedoeld in bijlage III, punt 5, b) en c), een beoordeling uit van de gevolgen voor de grondrechten die het gebruik van een dergelijk systeem kan opleveren. Daartoe voeren gebruiksverantwoordelijken een beoordeling uit die bestaat uit:
a)
een beschrijving van de processen van de gebruiksverantwoordelijke waarbij het AI-systeem met een hoog risico zal worden gebruikt in overeenstemming met het beoogde doel ervan;
b)
een beschrijving van de periode waarbinnen en de frequentie waarmee elk AI-systeem met een hoog risico zal worden gebruikt;
c)
categorieën van natuurlijke personen en groepen die naar verwachting gevolgen zullen ondervinden van het gebruik van het systeem in een specifieke context;
d)
de specifieke risico’s op schade die waarschijnlijk gevolgen zullen hebben voor de op grond van punt c) van dit lid geïdentificeerde categorieën natuurlijke personen of groepen personen, rekening houdend met de door de aanbieder op grond van artikel 13 verstrekte informatie;
e)
een beschrijving van de uitvoering van maatregelen voor menselijk toezicht, overeenkomstig de gebruiksaanwijzing;
f)
de maatregelen die moeten worden genomen wanneer die risico’s zich voordoen, met inbegrip van de regelingen voor interne governance en klachtenregelingen.
2.
De verplichting als neergelegd in lid 1 is van toepassing op het eerste gebruik van een AI-systeem met een hoog risico. De gebruiksverantwoordelijke kan in soortgelijke gevallen gebruik maken van eerder uitgevoerde effectbeoordelingen op het gebied van de grondrechten of bestaande effectbeoordelingen die door de aanbieder zijn uitgevoerd. Indien de gebruiksverantwoordelijke tijdens het gebruik van het AI-systeem met een hoog risico ziet dat een van de in lid 1 vermelde elementen is gewijzigd of niet langer actueel is, neemt de gebruiksverantwoordelijke de nodige maatregelen om de informatie te actualiseren.
3.
Zodra de in lid 1 van dit artikel bedoelde beoordeling is uitgevoerd, stelt de gebruiksverantwoordelijke de markttoezichtautoriteit in kennis van de resultaten ervan, en dient hij als onderdeel van de kennisgeving het in lid 5 van dit artikel bedoelde ingevulde sjabloon in. In het in artikel 46, lid 1, bedoelde geval kunnen gebruiksverantwoordelijken van de verplichting tot kennisgeving worden vrijgesteld.
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (cited by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67, lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67, lk-e4426f80-5022-47a1-b895-15987bc028f6, lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 95
Afwijkingen en overgangsbepalingen
1. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen productcontactpunten voor de bouw worden ook geacht te zijn aangewezen uit hoofde van deze verordening.
2. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen of aangemelde TBI’s en aangemelde instanties worden ook geacht te zijn aangewezen of aangemeld uit hoofde van deze verordening. Zij worden echter opnieuw beoordeeld en aangewezen door de aanwijzende lidstaten in overeenstemming met hun periodieke herbeoordelingscyclus en uiterlijk op 8 januari 2030. De bezwaarprocedure van artikel 51, lid 5, van deze verordening is van toepassing.
3. Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken.
4. Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen. Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven.
5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven.
6. Europese technische beoordelingen die zijn afgegeven op grond van Europese beoordelingsdocumenten waarvan de referentienummers op 8 januari 2026 niet in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, worden behandeld als verzoeken om Europese technische beoordeling in het kader van deze verordening. De administratieve overdracht vindt voor de fabrikant kosteloos plaats.
7. Certificaten, testverslagen en Europese technische beoordelingen die uit hoofde van Verordening (EU) nr. 305/2011 zijn afgegeven, kunnen worden gebruikt als technische basis om aan te tonen dat een product aan deze verordening voldoet wanneer het producttype overeenkomt met een producttype uit hoofde van deze verordening, en wanneer de vereisten en beoordelingsmethoden geldig zijn in het licht van de toepasselijke geharmoniseerde technische specificatie of het toepasselijke Europese beoordelingsdocument. Dergelijke documenten kunnen onder de voorwaarden van artikel 62 van deze verordening, die op overeenkomstige wijze worden toegepast, worden erkend.
8. Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen.
Voor de toepassing van artikel 5, lid 7, artikel 6, lid 1, en artikel 31, lid 2, van deze verordening worden geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die niet zijn ingetrokken, behandeld als geharmoniseerde prestatienormen.
9. De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt.
10. Uiterlijk één jaar na de datum van toepassing van vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie zoals bedoeld in lid 9 van dit artikel, schrapt de Commissie de referentienummers van geharmoniseerde normen en Europese beoordelingsdocumenten of delen daarvan, die overeenkomstig artikel 17, lid 5, en artikel 22 van Verordening (EU) nr. 305/2011 zijn bekendgemaakt, uit het Publicatieblad van de Europese Unie indien ze betrekking hebben op dezelfde productfamilie of -categorie.
```

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (cited by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67, lk-e4426f80-5022-47a1-b895-15987bc028f6, lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 96
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 27 november 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
BÓKA J.
(1) PB C 75 van 28.2.2023, blz. 159.
(2) Standpunt van het Europees Parlement van 10 april 2024 (nog niet in het Publicatieblad bekendgemaakt) en besluit van de Raad van 5 november 2024.
(3) Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (PB L 88 van 4.4.2011, blz. 5).
(4) PB C 474 van 24.11.2021, blz. 41.
(5) Richtlijn 2014/35/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen (PB L 96 van 29.3.2014, blz. 357).
(6) Richtlijn 2014/30/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake elektromagnetische compatibiliteit (PB L 96 van 29.3.2014, blz. 79).
(7) Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62).
(8) Richtlijn 2001/95/EG van het Europees Parlement en de Raad van 3 december 2001 inzake algemene productveiligheid (PB L 11 van 15.1.2002, blz. 4).
```

### eu-construction-products-regulation-2024-3110 p-b7b42960d84f0e265c4c0031 (context by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op bouwproducten, met inbegrip van gebruikte producten, en op:
a)
belangrijke onderdelen van producten; alsook
b)
onderdelen of materialen die bestemd zijn om te worden gebruikt voor onder deze verordening vallende producten, indien de fabrikant van die onderdelen of materialen daarom verzoekt.
2. Deze verordening is niet van toepassing op:
a)
liften die het voorwerp zijn van Richtlijn 2014/33/EU van het Europees Parlement en de Raad (21), roltrappen of componenten daarvan;
b)
vereisten of prestatiebeoordeling die onder Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad (22) vallen en die onder de in artikel 11, lid 8, van die richtlijn bedoelde gedelegeerde handelingen van de Commissie vallen.
3. De lidstaten kunnen binnen het toepassingsgebied van deze verordening vallende producten die in de handel worden gebracht in de ultraperifere gebieden van de Unie in de zin van artikel 349 VWEU, vrijstellen van de toepassing van deze verordening. De lidstaten stellen de Commissie en de andere lidstaten in kennis van de nationale wettelijke en bestuursrechtelijke bepalingen waarbij dergelijke vrijstellingen worden verleend. Zij zorgen ervoor dat vrijgestelde producten niet voorzien zijn van de in artikel 17 bedoelde CE-markering. Producten die op basis van die vrijstelling in de handel worden gebracht, worden niet geacht in de Unie in de handel te zijn gebracht in de zin van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-d280928a2a8c580ab0ff56da (cited by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“bouwproduct”: elk gevormd of vormloos fysiek item — met inbegrip van 3D-geprinte producten — dat of een kit die in de handel wordt gebracht, onder meer door levering op de bouwplaats, om blijvend te worden verwerkt in bouwwerken of delen daarvan, met uitzondering van items die eerst in een kit of ander bouwproduct moeten worden geïntegreerd voordat zij blijvend in bouwwerken worden verwerkt;
2)
“product”: een bouwproduct of ander item dat binnen het toepassingsgebied van deze verordening valt, zoals bepaald in artikel 2;
3)
“blijvend”: bedoeld om na voltooiing van het bouw- of renovatieproces deel te blijven uitmaken van het bouwwerk of delen daarvan;
4)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met het oog op distributie of gebruik op de markt van de Unie, ongeacht of dat in het kader van het verlenen van een dienst plaatsvindt;
5)
“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product of het voor het eerst op de Uniemarkt aanbieden van een gebruikt product na de de-installatie ervan;
6)
“prestaties”: de mate waarin een product bepaalde schaalbare essentiële kenmerken heeft;
7)
“essentiële kenmerken”: de kenmerken van het product die betrekking hebben op de in bijlage I vermelde fundamentele eisen voor bouwwerken, en de kenmerken die zijn opgenomen in de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II;
8)
“productvereiste”: een kenmerk zoals opgenomen in bijlage III dat een product moet hebben voordat het in de handel kan worden gebracht;
9)
```

### eu-construction-products-regulation-2024-3110 p-6c6e992fbe69df93d9286223 (context by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67)

```text
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur, de distributeur, de fulfilmentdienstverlener of een andere natuurlijke of rechtspersoon die onder deze verordening valt met betrekking tot de vervaardiging of herproductie van producten, met inbegrip van te hergebruiken producten, of het op de markt aanbieden van die producten, overeenkomstig deze verordening;
10)
“fabrikant”: een fabrikant zoals gedefinieerd in artikel 3, punt 8, van Verordening (EU) 2019/1020;
11)
“3D-dataset”: een reeks numerieke gegevens die de vorm van een object beschrijven aan de hand van de buitenafmetingen en de holten ervan;
12)
“bouwwerken”: gebouwen en civieltechnische werken die zich boven of in de grond of het water kunnen bevinden, met inbegrip van, maar niet beperkt tot, wegen, bruggen, tunnels, masten en andere voorzieningen voor het transport van elektriciteit, communicatiekabels, pijpleidingen, aquaducten, dammen, luchthavens, havens, waterwegen en installaties die de basis vormen voor spoorwegrails;
13)
“niveau”: het resultaat van de prestatiebeoordeling van een product, met betrekking tot de essentiële kenmerken daarvan, uitgedrukt in een numerieke waarde;
14)
“klasse”: een reeks niveaus voor de prestaties van een product, die wordt begrensd door een minimum- en een maximumprestatiewaarde;
15)
“drempelniveau”: een minimum- of maximumprestatieniveau van een product met betrekking tot een bepaald essentieel kenmerk;
16)
“belangrijk onderdeel”: een onderdeel dat wordt gebruikt als component of reserveonderdeel van een product en dat in een geharmoniseerde technische specificatie is gespecificeerd als essentieel voor de karakterisering, veiligheid of prestaties van een product;
17)
“kit”: een product dat door één marktdeelnemer in de handel wordt gebracht als een set van ten minste twee afzonderlijke items, die op zichzelf geen product hoeven te zijn, en die bedoeld zijn om samen in het bouwwerk te worden verwerkt;
18)
“Europees beoordelingsdocument” of “EBD”: een document dat door de organisatie van technischebeoordelingsinstanties is vastgesteld met het oog op afgifte van Europese technische beoordelingen;
19)
```

### eu-construction-products-regulation-2024-3110 p-7a3354b6acd775a90c590c84 (context by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67)

```text
c)
de fabrikant aan de eisen van artikel 22, leden 5, 6 en 7, heeft voldaan.
4. Wanneer een gemachtigde vaststelt dat er sprake is van een in lid 3 van dit artikel bedoelde non-conformiteit, verzoekt hij de fabrikant te handelen overeenkomstig artikel 22, leden 11 en 12.
```

### eu-construction-products-regulation-2024-3110 p-fc15bd1e9519519555fa95ef (cited by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67)

```text
Artikel 24
Verplichtingen van importeurs
1. Importeurs mogen alleen producten in de handel brengen die aan de voorschriften van deze verordening voldoen.
2. Alvorens een product in de handel te brengen, zorgt de importeur ervoor dat de naleving van de toepasselijke voorschriften door het product en de prestaties van het product met betrekking tot de relevante essentiële kenmerken overeenkomstig artikel 22, leden 1 en 2, door de fabrikant werden aangetoond.
De importeur zorgt ervoor dat:
a)
de fabrikant de in artikel 22, lid 3, bedoelde technische documentatie heeft opgesteld;
b)
het product voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;
c)
het product vergezeld gaat van de prestatie- en conformiteitsverklaring dan wel dat de verklaring beschikbaar is overeenkomstig artikel 16, lid 1 of 2, en
d)
de fabrikant aan de eisen van artikel 22, leden 5, 6 en 7, heeft voldaan.
3. De importeur controleert of het gebruik van het product door de fabrikant is aangegeven, en zorgt ervoor dat het product vergezeld gaat van de algemene productinformatie, een gebruiksaanwijzing en veiligheidsinformatie zoals vermeld in bijlage IV, in een door de betrokken lidstaat bepaalde taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen. De importeur toont de klanten, voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening of geharmoniseerde technische specificaties moet worden verstrekt, ook in het geval van verkoop op afstand.
4. Gedurende de periode dat een product onder zijn verantwoordelijkheid valt, zorgt de importeur ervoor dat de opslag- en vervoersomstandigheden de conformiteit met de prestatie- en conformiteitsverklaring of de naleving van andere voorschriften van deze verordening niet in het gedrang brengen.
5. Indien een importeur van mening is of redenen heeft om aan te nemen dat een product niet conform de prestatie- en conformiteitsverklaring is of niet voldoet aan andere toepasselijke voorschriften van deze verordening, brengt de importeur het product niet in de handel zolang het niet in overeenstemming is met de bijgevoegde prestatie- en conformiteitsverklaring en aan de andere toepasselijke voorschriften van deze verordening voldoet, of zolang de prestatie- en conformiteitsverklaring niet is gecorrigeerd. Wanneer het product een risico vertoont, brengt de importeur bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteit daarvan op de hoogte.
6. De importeur vermeldt zijn naam, geregistreerde handelsnaam of geregistreerde merknaam, vestigingsplaats, contactadres en, indien beschikbaar, elektronische communicatiemiddelen hetzij op het product, of wanneer dat niet mogelijk is, op de verpakking of in een bij het product gevoegd document.
7. De importeur onderzoekt klachten en houdt zo nodig een register bij van klachten, non-conforme producten en uit de handel genomen of teruggeroepen producten, en houdt de fabrikanten en distributeurs op de hoogte van dat toezicht.
8. Importeurs die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, nemen onmiddellijk de nodige corrigerende maatregelen om dat product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Wanneer het product een risico inhoudt, brengen importeurs bovendien de bevoegde nationale autoriteiten van de lidstaten waar zij het product op de markt hebben aangeboden daarvan onmiddellijk op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen uitvoerig beschrijven.
9. Importeurs die aan eindgebruikers verkopen, voldoen ook aan de verplichtingen die op distributeurs rusten.
```

### eu-construction-products-regulation-2024-3110 p-3eda4c6eea7433151e5a475c (context by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67)

```text
Artikel 25
Verplichtingen van distributeurs
1. Distributeurs die producten op de markt aanbieden, betrachten de nodige zorgvuldigheid in verband met de voorschriften van deze verordening.
2. Alvorens een product op de markt aan te bieden, controleren distributeurs of:
a)
het product indien vereist voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;
b)
het product indien vereist vergezeld gaat van een prestatie- en conformiteitsverklaring, dan wel of de verklaring beschikbaar is overeenkomstig artikel 16, lid 2;
c)
het product vergezeld gaat van de algemene productinformatie, een gebruiksaanwijzing en veiligheidsinformatie overeenkomstig artikel 22, lid 6, in een taal die de eindgebruikers in de lidstaat waar het product op de markt zal worden aangeboden, gemakkelijk kunnen begrijpen;
d)
de fabrikant en de importeur aan de eisen van artikel 22, leden 5 en 7, respectievelijk artikel 24, lid 6, hebben voldaan.
3. De distributeur toont de klanten voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden verstrekt, ook in het geval van verkoop op afstand.
4. Indien een distributeur van mening is of redenen heeft om aan te nemen dat een product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, biedt de distributeur het product niet op de markt aan zolang het niet conform de bijgevoegde prestatie- en conformiteitsverklaring is en niet aan de andere toepasselijke voorschriften van deze verordening voldoet. Wanneer het product een risico vertoont, brengt de distributeur bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteiten daarvan op de hoogte.
5. Gedurende de periode dat een product onder zijn verantwoordelijkheid valt, zorgt de distributeur ervoor dat de opslag- en vervoersomstandigheden de conformiteit van het product met zijn aangegeven prestaties en de naleving van andere toepasselijke voorschriften van deze verordening niet in het gedrang brengen.
6. Een distributeur die van mening is of redenen heeft om aan te nemen dat een door hem op de markt aangeboden product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, zorgt ervoor dat de nodige corrigerende maatregelen worden genomen om dat product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Wanneer het product een risico inhoudt, brengt de distributeur bovendien de bevoegde nationale autoriteiten van de lidstaten waar hij het product op de markt heeft aangeboden daarvan onmiddellijk op de hoogte, waarbij hij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen gedetailleerd beschrijft.
```

### eu-construction-products-regulation-2024-3110 p-fd76018dce66de853ca6dcf5 (context by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67; excerpt; retrieve the complete passage with source.passages)

```text
Om de machineleesbaarheid te verbeteren is het noodzakelijk een gemeenschappelijke data dictionary vast te stellen, op basis van Europese normen, een instrument voor het beheer en de bekendmaking van de gegevensstructuur en de betekenisvolle definities en beschrijvingen daarvan voor alle relevante bouwproducten. Voor elke productfamilie of -categorie moet de data dictionary alle essentiële kenmerken en andere eigenschappen bevatten die in de geharmoniseerde technische specificaties zijn vastgesteld, alsook andere informatie die op grond van deze verordening vereist is. Een op het niveau van de Unie geharmoniseerde data dictionary maakt de classificatie en het gebruik mogelijk van gestructureerde definities, zowel door de bevoegde nationale autoriteiten als bij de verdere digitalisering van de bouwsector, met name in bouwwerkinformatiemodellen, bouwlogboeken, digitale paspoorten en registers.
(93)
Om hun competentieniveau te verbeteren, hun besluitvorming te harmoniseren en een gelijk speelveld voor de marktdeelnemers te creëren, moeten opleidingen voor markttoezichtautoriteiten, productcontactpunten voor de bouw, aanwijzende autoriteiten, aanmeldende autoriteiten en vertegenwoordigers van aangemelde instanties en TBI’s worden georganiseerd. Dezelfde doelstellingen moeten ook worden nagestreefd door uitwisseling van personeel tussen de markttoezichtautoriteiten, aanmeldende autoriteiten en aangemelde instanties van twee of meer lidstaten.
(94)
Lidstaten beschikken niet altijd over de technische vakbekwaamheid om cumulatief voor alle productsectoren aan alle verplichtingen te voldoen die overeenkomstig de Uniewetgeving op hen rusten. Zij krijgen daarom informele steun van andere lidstaten. Aangezien dergelijke steun in sommige gevallen onvermijdelijk is, moeten in deze verordening de basisregels voor dergelijke steun worden vastgesteld, namelijk ter verduidelijking van de verantwoordelijkheden.
(95)
De bouwproductensector wordt langzaam maar zeker internationaler. Daarom doen zich situaties voor waarin non-conformiteit door buiten de Unie gevestigde marktdeelnemers moeten worden tegengegaan. Daarom moet in deze verordening in een aantal bepalingen inzake internationale samenwerking worden voorzien.
(96)
Een bepaald aantal derde landen past de productwetgeving van de Unie toe of erkent ten minste de overeenkomstig die wetgeving afgegeven certificaten, hetzij op basis van internationale overeenkomsten, hetzij unilateraal, welke grondslagen beide in het belang van de Unie zijn. Om die derde landen te stimuleren die praktijk voort te zetten en andere derde landen ertoe aan te zetten hetzelfde te doen, moeten per geval aan derde landen die de productwetgeving van de Unie toepassen of overeenkomstig die wetgeving afgegeven certificaten erkennen, bepaalde aanvullende mogelijkheden worden geboden. Om die reden moet het, na overleg met de lidstaten, mogelijk zijn die coöperatieve derde landen te ondersteunen door hen toe te staan deel te nemen aan bepaalde opleidingen en deel te nemen aan het systeem voor een digitaal productpaspoort voor de bouw, het informatiesysteem voor geharmoniseerde besluitvorming en de uitwisseling van informatie tussen autoriteiten. Om dezelfde reden moet het bovendien mogelijk zijn die coöperatieve derde landen te informeren over non-conforme of risicovolle producten.
(97)
Om het gebruik van duurzame bouwproducten te stimuleren, marktverstoringen te vermijden en in lijn te blijven met Verordening (EU) 2024/1781, moeten de door de lidstaten verstrekte stimulansen voor het gebruik van duurzame bouwproducten gericht zijn op de duurzaamste producten. De Commissie moet voorts de mogelijkheid hebben om stimulansen van de lidstaten te coördineren om de vraag naar bepaalde ecologisch duurzame producten te stimuleren. De lidstaten kunnen, met inachtneming van de regels inzake staatssteun, ook stimulansen bieden ter bevordering van milieuvriendelijke en duurzame bouwproducten die niet onder geharmoniseerde technische specificaties vallen.
(98)
Overheidsopdrachten vertegenwoordigen 14 % van het bbp van de Unie. Om het gebruik van duurzame bouwproducten te bevorderen en zo bij te dragen tot de doelstelling van klimaatneutraliteit, de energie- en hulpbronnenefficiëntie te verbeteren en de transitie te ondersteunen naar een circulaire economie die de volksgezondheid en biodiversiteit beschermt, alsook overeenstemming met Verordening (EU) 2024/1781 te waarborgen, moeten de praktijken van de lidstaten op het gebied van overheidsopdrachten voldoen aan de in gedelegeerde handelingen vastgestelde verplichte minimumeisen inzake ecologische duurzaamheid voor bouwproducten. De Commissie moet de aan te pakken essentiële kenmerken en de uitvoering ervan vaststellen in de vorm van een of meer van de volgende elementen: technische specificaties, selectiecriteria, contractuitvoeringsclausules of gunningscriteria. De verplichte minimumeisen inzake ecologische duurzaamheid hebben alleen betrekking op essentiële kenmerken en doen geen afbreuk aan de mogelijkheid voor de lidstaten om ambitieuzer te zijn in hun contracten door voor de relevante essentiële kenmerken betere prestaties te eisen, met inachtneming van de geharmoniseerde zone.
(99)
Aanbestedende diensten en aanbestedende instanties moeten indien passend worden verplicht hun aanbestedingen af te stemmen op specifieke criteria voor groene overheidsopdrachten, die moeten worden vastgesteld in de in deze verordening bedoelde gedelegeerde handelingen. Aan de criteria voor specifieke productfamilies of -categorieën moet worden voldaan wanneer opdrachten een verplichte minimale ecologische duurzaamheid voor bouwproducten vereisen met betrekking tot hun essentiële kenmerken die onder geharmoniseerde technische specificaties vallen. Die minimumeisen moeten worden vastgesteld op basis van transparante, objectieve en niet-discriminerende criteria. Bij het opstellen van gedelegeerde handelingen met betrekking tot groene overheidsopdrachten, moet de Commi
[... 5236 more characters]
```

### eu-construction-products-regulation-2024-3110 p-debbcf01fb15645f3f0a356c (cited by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67)

```text
Om eenvormige voorwaarden voor de uitvoering van deze verordening te waarborgen, moeten uitvoeringsbevoegdheden aan de Commissie worden toegekend. Die bevoegdheden moeten worden uitgeoefend overeenkomstig Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad (19).
(103)
De Commissie moet onmiddellijk toepasselijke uitvoeringshandelingen vaststellen, indien dat in naar behoren gemotiveerde gevallen in verband met de gezondheid en veiligheid van personen of de bescherming van het milieu om dwingende redenen van urgentie vereist is.
(104)
Verordening (EU) 2019/1020 stelt regels vast voor een horizontaal kader voor markttoezicht en controle van producten die in de Unie in de handel komen. Om ervoor te zorgen dat onder deze verordening vallende producten die onder het vrije verkeer van goederen binnen de Unie vallen, voldoen aan vereisten die een hoog niveau van bescherming van algemene belangen bieden, zoals de bescherming van de gezondheid en veiligheid van personen en de bescherming van het milieu, moet die verordening ook van toepassing zijn op producten die onder deze verordening vallen, voor zover er in deze verordening geen specifieke bepalingen met dezelfde doelstelling, dezelfde aard of hetzelfde effect aanwezig zijn.
(105)
Om de uitvoering van deze verordening efficiënter te maken en de lasten voor de marktdeelnemers te verminderen, moet het mogelijk zijn aanvragen en besluiten op papier of in een algemeen gebruikt elektronisch formaat in te dienen respectievelijk uit te vaardigen. Omwille van de rechtszekerheid mogen aanvragen en besluiten alleen geldig zijn indien de elektronische handtekening voldoet aan de vereisten van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad (20) en wanneer de ondertekenende persoon bevoegd is om de instantie of marktdeelnemer te vertegenwoordigen, overeenkomstig respectievelijk het recht van de lidstaten of het Unierecht.
(106)
Om de lasten voor de marktdeelnemers verder te verlichten, moet het mogelijk zijn documentatie in een algemeen gebruikt elektronisch formaat te verstrekken en standaard op elektronische wijze aan informatievereisten te voldoen.
(107)
Om voor een hoge mate van naleving van deze verordening te zorgen, moeten de lidstaten regels vaststellen inzake de sancties die op gevallen van non-conformiteit van toepassing zijn en ervoor zorgen dat die regels worden gehandhaafd. De vastgestelde sancties moeten doeltreffend, evenredig en afschrikkend zijn.
(108)
Omwille van de rechtszekerheid moet worden gespecificeerd of en hoelang de aanwijzing van productcontactpunten voor de bouw, TBI’s of aangemelde instanties alsook geharmoniseerde normen, Europese beoordelingsdocumenten, Europese technische beoordelingen en certificaten van aangemelde instanties of uit hoofde van Verordening (EU) nr. 305/2011 vastgestelde of afgegeven testverslagen de rechtsgevolgen uit hoofde van deze verordening behouden. De respectieve overgangsperioden moeten lang genoeg zijn om knelpunten met betrekking tot de aanwijzing van aangemelde instanties en TBI’s, alsook de vaststelling of afgifte van Europese beoordelingsdocumenten, Europese technische beoordelingen en certificaten of testverslagen van aangemelde instanties te voorkomen.
(109)
Omwille van de rechtszekerheid moet worden verduidelijkt hoelang producten die in de handel zijn gebracht op basis van Europese technische beoordelingen die zijn verstrekt overeenkomstig Europese beoordelingsdocumenten uit hoofde van Verordening (EU) nr. 305/2011, op de markt mogen worden aangeboden.
(110)
Zowel de essentiële kenmerken van bouwproducten als de beoordelingsmethoden ervan kunnen alleen worden bepaald aan de hand van geharmoniseerde technische specificaties die voor de verschillende productfamilies en -categorieën moeten worden ontwikkeld of aan de hand van Europese beoordelingsdocumenten. Bijgevolg mogen de voor de marktdeelnemers geldende vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie pas verplicht van toepassing zijn vanaf twaalf maanden na de inwerkingtreding van de geharmoniseerde technische specificatie voor de desbetreffende productfamilie of -categorie, tenzij een latere toepassingsdatum is gespecificeerd in de bekendmaking in het Publicatieblad van de Europese Unie.
(111)
Om een soepele invoering van toekomstige geharmoniseerde technische specificaties te vergemakkelijken en om rekening te houden met de tijd die nodig is voor het opstellen van de prestatie- en conformiteitsverklaring, moet het marktdeelnemers worden toegestaan te kiezen voor de vrijwillige toepassing van deze verordening vanaf de inwerkingtreding van die geharmoniseerde technische specificaties.
(112)
```

### eu-construction-products-regulation-2024-3110 p-cce3db6dd149c3db220fa211 (context by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67)

```text
Er moet worden vermeden dat marktdeelnemers de toepassing van deze verordening permanent kunnen omzeilen door de uit hoofde van Verordening (EU) nr. 305/2011 vastgestelde geharmoniseerde technische specificaties toe te passen. Daarom moet de Commissie de ter ondersteuning van Verordening (EU) nr. 305/2011 bekendgemaakte verwijzingen naar geharmoniseerde normen en Europese beoordelingsdocumenten die op een bepaalde productfamilie of -categorie betrekking hebben, uit het Publicatieblad van de Europese Unie schrappen uiterlijk op het moment dat de uit hoofde van deze verordening vastgestelde geharmoniseerde technische specificatie voor die respectieve productfamilie of -categorie van toepassing wordt.
(113)
Hoewel het concept van fundamentele eisen voor bouwwerken behouden blijft als het technisch noodzakelijke verband tussen bouwwerken en bouwproducten, moet expliciet worden gesteld dat zij geen verplichtingen vormen voor marktdeelnemers of lidstaten, aangezien het recht om bouwwerken te reguleren een bevoegdheid van de lidstaten is. Om de milieubeoordeling van bouwproducten te bestrijken en rekening te houden met de productvereisten die zelfs in huidige geharmoniseerde technische specificaties aanwezig zijn, moet een uitgebreidere bijlage I worden opgesteld, met inbegrip van een gedetailleerde lijst van vooraf bepaalde essentiële milieukenmerken in verband met de levenscyclusbeoordeling en een kader voor de productvereisten. Bij die gelegenheid moeten overlappingen tussen de fundamentele eisen voor bouwwerken worden weggenomen en verduidelijkingen worden aangebracht.
(114)
Om een minimale controle-intensiteit bij de beoordeling en verificatie van fabrikanten door aangemelde instanties te bereiken en een gelijk speelveld te creëren voor zowel fabrikanten als aangemelde instanties, moet bijlage IX betreffende de beoordelings- en verificatiesystemen de taken van fabrikanten en aangemelde instanties in het kader van verschillende mogelijke beoordelings- en verificatiesystemen nauwkeuriger en uitgebreider vaststellen. Bovendien moet in die bijlage worden bepaald welke beoordelingen en verificaties moeten worden uitgevoerd om de ecologische duurzaamheid van producten te verifiëren, in termen van productprestaties en productvereisten. Wanneer de Commissie het toepasselijke beoordelings- en verificatiesysteem voor een productfamilie of -categorie vaststelt, moeten continuïteit met Verordening (EU) nr. 305/2011 en samenhang tussen productfamilies de leidende beginselen zijn.
(115)
Daar de doelstellingen van deze verordening, te weten het waarborgen van het vrije verkeer van veilige en duurzame bouwproducten op de interne markt, het bijdragen aan de groene en digitale transitie en het beschermen van de gezondheid en veiligheid van personen alsook het beschermen van het milieu, niet voldoende door de lidstaten kunnen worden verwezenlijkt, aangezien de lidstaten geneigd zijn zeer uiteenlopende vereisten voor bouwproducten vast te stellen, met een ongelijk niveau van bescherming van de gezondheid en veiligheid van personen alsook een ongelijk niveau van bescherming van het milieu, maar vanwege de vaststelling van een geharmoniseerd beoordelingskader voor de prestaties van bouwproducten en bepaalde productvereisten voor de bescherming van de gezondheid en veiligheid van personen alsook voor de bescherming van het milieu beter door de Unie kunnen worden verwezenlijkt, kan de Unie, overeenkomstig het in artikel 5 van het Verdrag betreffende de Europese Unie (VEU) neergelegde subsidiariteitsbeginsel, maatregelen nemen. Overeenkomstig het in hetzelfde artikel neergelegde evenredigheidsbeginsel gaat deze verordening niet verder dan nodig is om die doelstellingen te verwezenlijken,
HEBBEN DE VOLGENDE VERORDENING VASTGESTELD:
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-construction-products-regulation-2024-3110 p-a15a9059c4e1af7f0f0083fe (context by lk-17bd01f4-20bc-4d93-b1f4-82cfb2bb1f67, lk-e4426f80-5022-47a1-b895-15987bc028f6, lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a; excerpt; retrieve the complete passage with source.passages)

```text
(9) Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende Europese normalisatie, tot wijziging van de Richtlijnen 89/686/EEG en 93/15/EEG van de Raad alsmede de Richtlijnen 94/9/EG, 94/25/EG, 95/16/EG, 97/23/EG, 98/34/EG, 2004/22/EG, 2007/23/EG, 2009/23/EG en 2009/105/EG van het Europees Parlement en de Raad en tot intrekking van Beschikking 87/95/EEG van de Raad en Besluit nr. 1673/2006/EG van het Europees Parlement en de Raad (PB L 316 van 14.11.2012, blz. 12).
(10) Besluit nr. 768/2008/EG van het Europees Parlement en de Raad van 9 juli 2008 betreffende een gemeenschappelijk kader voor het verhandelen van producten en tot intrekking van Besluit 93/465/EEG van de Raad (PB L 218 van 13.8.2008, blz. 82).
(11) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12).
(12) Verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG (PB L, 2024/1781, 28.6.2024, ELI: http://data.europa.eu/eli/reg/2024/1781/oj).
(13) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(14) Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en tot intrekking van Verordening (EEG) nr. 339/93 (PB L 218 van 13.8.2008, blz. 30).
(15) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(16) Verordening (EU) 2023/988 van het Europees Parlement en de Raad van 10 mei 2023 inzake algemene productveiligheid, tot wijziging van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad en Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad, en tot intrekking van Richtlijn 2001/95/EG van het Europees Parlement en de Raad en Richtlijn 87/357/EEG van de Raad (PB L 135 van 23.5.2023, blz. 1).
(17) PB L 123 van 12.5.2016, blz. 1.
(18) Verordening (EU) 2024/2748 van het Europees Parlement en de Raad van 9 oktober 2024 tot wijziging van de Verordeningen (EU) nr. 305/2011, (EU) 2016/424, (EU) 2016/425, (EU) 2016/426, (EU) 2023/988 en (EU) 2023/1230 inzake noodprocedures voor conformiteitsbeoordeling, vermoeden van conformiteit, vaststelling van gemeenschappelijke specificaties en markttoezicht in geval van noodsituaties op de interne markt (PB L, 2024/2748, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2748/oj).
(19) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
(20) Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG (PB L 257 van 28.8.2014, blz. 73).
(21) Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251).
(22) Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water (PB L 435 van 23.12.2020, blz. 1).
(23) Aanbeveling 2003/361/EG van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen (PB L 124 van 20.5.2003, blz. 36).
(24) Verordening (EU) 2024/2747 van het Europees Parlement en de Raad van 9 oktober 2024 tot vaststelling van een kader van maatregelen in verband met noodsituaties op de interne markt en met de veerkracht van de interne markt en tot wijziging van Verordening (EG) nr. 2679/98 van de Raad (Verordening inzake noodsituaties op de interne markt en veerkracht van de interne markt) (PB L, 2024/2747, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2747/oj).
(25) Verordening (EU) 2018/1724 van het Europees Parlement en de Raad van 2 oktober 2018 tot oprichting van één digitale toegangspoort voor informatie, procedures en diensten voor ondersteuning en probleemoplossing en houdende wijziging van Verordening (EU) nr. 1024/2012 (PB L 295 van 21.11.2018, blz. 1).
(26) Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij (PB L 241 van 17.9.2015, blz. 1).
(27) Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie (PB L 396 van 30.12.2006, blz. 1).
(28) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een een
[... 144 more characters]
```

### eu-construction-products-regulation-305-2011 p-e2effd20b5787ca8a03789d9 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
b)
Het aangemelde laboratorium beoordeelt de prestaties op basis van tests (op basis van bemonstering door de fabrikant), berekening, getabelleerde waarden of een beschrijvende documentatie van het bouwproduct.
▼M4
1.4 bis. Systeem 3+
a)
de fabrikant voert het volgende uit:
i)
de beoordeling van de prestaties van het product op basis van gegevensverzameling voor inputwaarden, aannamen en modellen;
ii)
de productiecontrole in de fabriek;
b)
de aangemelde instantie voor de validering van beoordelingen beslist over de afgifte, de beperking, de schorsing of de intrekking van het valideringsverslag van de prestatiebestendigheid van het bouwproduct op basis van de resultaten van de volgende door die instantie uitgevoerde beoordelingen en verificaties:
i)
de validering van de inputwaarden, de gemaakte aannamen en de naleving van de toepasselijke generieke of productcategoriespecifieke voorschriften;
ii)
de validering van de beoordeling van de fabrikant;
iii)
de validering van het bij de totstandbrenging van die beoordeling gehanteerde proces;
iv)
de validering van het correcte gebruik van software die geschikt is voor de beoordeling;
```

### eu-construction-products-regulation-305-2011 p-14f1576c7bf586a06a2c96fe (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
v)
de initiële inspectie van de productie-installatie ter validering van eventuele bedrijfsspecifieke gegevens.
▼M1
1.5. Systeem 4
a)
De fabrikant voert het volgende uit:
i)
een beoordeling van de prestaties van het bouwproduct op basis van tests, berekening, getabelleerde waarden of een beschrijvende documentatie van dat product;
ii)
de productiecontrole in de fabriek.
b)
Er zijn geen taken waarvoor een beroep moet worden gedaan op aangemelde instanties.
▼M4
1.6. Bouwproducten waarvoor een Europese technische beoordeling is afgegeven
Aangemelde instanties die taken in het kader van de systemen 1+, 1, 3 en 3+ uitvoeren, alsook fabrikanten die taken in het kader van de systemen 2+ en 4 uitvoeren, moeten de voor het bouwproduct in kwestie afgegeven Europese technische beoordeling beschouwen als de beoordeling van de prestaties van dat product. Aangemelde instanties en fabrikanten voeren bijgevolg niet de taken uit die zijn vermeld in respectievelijk punt 1.1, b), i), punt 1.2, b), i), punt 1.3, a), i), punt 1.4, b), punt 1.4 bis), a), i), en punt 1.5, a), i).
▼M1
2. INSTANTIES DIE BETROKKEN ZIJN BIJ DE BEOORDELING EN VERIFICATIE VAN DE PRESTATIEBESTENDIGHEID
De aangemelde instanties die bij de beoordeling en verificatie van de bestendigheid van de prestaties van bouwproducten betrokken zijn, kunnen op grond van hun taken als volgt worden ingedeeld:
1.
productcertificatie-instantie: een instantie die overeenkomstig hoofdstuk VII is aangemeld om de prestatiebestendigheid te certificeren;
```

### eu-construction-products-regulation-305-2011 p-b43477c1003a671fe14de012 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
2.
certificatie-instantie voor productiecontrole in de fabriek: een instantie die overeenkomstig hoofdstuk VII is aangemeld om de productiecontrole in de fabriek te certificeren;
3.
laboratorium: een instantie die overeenkomstig hoofdstuk VII is aangemeld om de prestaties van bouwproducten te meten, te onderzoeken, te testen, te berekenen of op andere wijze te beoordelen;
▼M4
4.
instantie voor de validering van beoordelingen: een instantie die overeenkomstig hoofdstuk VII is aangemeld om de beoordeling van de prestaties van bouwproducten te valideren.
▼M1
3. HORIZONTALE AANMELDINGEN: GEVALLEN VAN ESSENTIËLE KENMERKEN WAARIN NIET NAAR EEN TOEPASSELIJKE GEHARMONISEERDE TECHNISCHE SPECIFICATIE HOEFT TE WORDEN VERWEZEN
1.
Brandgedrag.
2.
Brandwerendheid.
3.
Gedrag bij een brand vanaf de buitenzijde.
4.
Akoestische prestaties.
5.
Gevaren door emissie van gevaarlijke stoffen.
▼M4
```

### eu-construction-products-regulation-305-2011 p-bb28bd9c6c22d854474604c8 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 27
Prestatieniveaus of -klassen
1.
De Commissie kan gedelegeerde handelingen overeenkomstig artikel 60 aannemen om prestatieklassen vast te stellen met betrekking tot de essentiële kenmerken van bouwproducten.
2.
Indien de Commissie prestatieklassen met betrekking tot de essentiële kenmerken van bouwproducten heeft vastgesteld, gebruiken de Europese normalisatie-instellingen deze klassen in geharmoniseerde normen. De organisatie van TBI’s gebruikt deze klassen waar relevant in de Europese beoordelingsdocumenten.
Indien de prestatieklassen met betrekking tot de essentiële kenmerken van bouwproducten niet door de Commissie worden vastgesteld, kunnen zij door de Europese normalisatie-instellingen op basis van een herzien mandaat in geharmoniseerde normen worden vastgesteld.
3.
Voor zover zulks in de betrokken mandaten is bepaald, stellen de Europese normalisatie-instellingen in geharmoniseerde normen drempelniveaus vast voor de essentiële kenmerken en, indien van toepassing, voor de beoogde gebruiken, waaraan bouwproducten in de lidstaten moeten voldoen.
4.
Indien de Europese normalisatie-instellingen in een geharmoniseerde norm prestatieklassen hebben vastgesteld, gebruikt de organisatie van TBI’s deze klassen in de Europese beoordelingsdocumenten, indien zij op het bouwproduct van toepassing zijn.
Indien dit passend wordt geacht, kan de organisatie van TBI’s met instemming van de Commissie en na raadpleging van het permanent comité voor de bouw, in het Europees beoordelingsdocument prestatieklassen en drempelniveaus vaststellen voor de essentiële kenmerken van het bouwproduct in het kader van het door de fabrikant bepaalde voorziene gebruik.
5.
De Commissie kan gedelegeerde handelingen overeenkomstig artikel 60 aannemen om vast te stellen onder welke voorwaarden een bouwproduct geacht wordt zonder tests of verdere tests aan een bepaald prestatieniveau of een bepaalde prestatieklasse te voldoen.
Indien de Commissie niet zulke voorwaarden vaststelt, kunnen zij op basis van een herzien mandaat in geharmoniseerde normen door de Europese normalisatie-instellingen worden vastgesteld.
6.
Indien de Commissie classificatiesystemen heeft vastgesteld overeenkomstig lid 1, kunnen de lidstaten de prestatieniveaus of -klassen waaraan bouwproducten met betrekking tot hun essentiële kenmerken moeten voldoen, alleen overeenkomstig die classificatiesystemen vaststellen.
7.
De Europese normalisatie-instellingen en de organisatie van TBI’s houden rekening met de regelgevingsbehoeften van de lidstaten wanneer zij drempelniveaus of prestatieklassen vaststellen.
```

### eu-construction-products-regulation-305-2011 p-132c33e1951d9c7e51a577ba (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 28
Beoordeling en verificatie van de prestatiebestendigheid
1.
De beoordeling en verificatie van de bestendigheid van de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken worden uitgevoerd volgens een van de in bijlage V beschreven systemen.
2.
De Commissie stelt bij gedelegeerde handelingen overeenkomstig artikel 60 en rekening houdend met in het bijzonder de gevolgen voor de gezondheid en de veiligheid van de mens en voor het milieu, vast welk systeem of welke systemen op een bepaald bouwproduct of bepaalde familie van bouwproducten, of op een bepaalde essentieel kenmerk van toepassing zijn, en kan deze herzien. De Commissie houdt daarbij ook rekening met de gedocumenteerde ervaring die de nationale markttoezichtautoriteiten doen toekomen.
De Commissie kiest het of de minst bezwarende systemen die verenigbaar zijn met de naleving van de fundamentele eisen voor bouwwerken.
3.
Het of de zo gekozen systemen worden vermeld in de mandaten voor geharmoniseerde normen en in de geharmoniseerde technische specificaties.
HOOFDSTUK V
TECHNISCHE BEOORDELINGSINSTANTIES
▼M6 —————
▼B
HOOFDSTUK VI
VEREENVOUDIGDE PROCEDURES
```

### eu-construction-products-regulation-305-2011 p-0ecc13c86707b7afdf25a327 (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 36
Gebruik van geëigende technische documentatie
1.
Bij het bepalen van het producttype mag de fabrikant het typeonderzoek of de typeberekening vervangen door een geëigende technische documentatie waaruit blijkt dat:
a)
voor een of meer essentiële kenmerken van het bouwproduct dat de fabrikant in de handel brengt, dat product geacht wordt een bepaald prestatieniveau of een bepaalde prestatieklasse te halen zonder tests of berekening of zonder verdere tests of berekening, overeenkomstig de voorwaarden die in de betrokken geharmoniseerde technische specificatie of in een besluit van de Commissie zijn vastgesteld;
b)
het bouwproduct dat onder een geharmoniseerde norm valt en dat de fabrikant in de handel brengt, in overeenstemming is met het producttype van een ander bouwproduct dat door een andere fabrikant is vervaardigd en al overeenkomstig de betrokken geharmoniseerde norm is getest. Indien deze voorwaarden zijn vervuld, heeft de fabrikant het recht de prestaties aan te geven op basis van alle of een deel van de testresultaten van dat andere product. De fabrikant kan de door een andere fabrikant verkregen testresultaten pas gebruiken als hij daarvoor de toestemming heeft gekregen van die andere fabrikant, die verantwoordelijk blijft voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van die testresultaten; of
c)
het bouwproduct dat onder een geharmoniseerde technische specificatie valt en dat de fabrikant in de handel brengt, een samenstel is van componenten die de fabrikant naar behoren samenvoegt volgens nauwkeurige instructies van de leverancier van dat samenstel of component ervan, die dat samenstel of die component al overeenkomstig de relevante geharmoniseerde technische specificatie op een of meer essentiële kenmerken heeft getest. Wanneer deze voorwaarden zijn vervuld, heeft de fabrikant het recht de prestaties aan te geven op basis van alle of een deel van de hem verstrekte testresultaten voor het samenstel of de component. De fabrikant kan de door een andere fabrikant of leverancier van het samenstel verkregen testresultaten pas gebruiken als hij daarvoor van die andere fabrikant of leverancier van het samenstel de toestemming heeft gekregen; deze laatste blijft verantwoordelijk voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van die testresultaten.
2.
Als het in lid 1 bedoelde bouwproduct behoort tot een familie van bouwproducten waarvoor het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid systeem 1 + of 1 van bijlage V wordt uitgevoerd, wordt de in lid 1 bedoelde geëigende technische documentatie geverifieerd door een aangemelde productcertificatie-instantie als bedoeld in bijlage V.
```

### eu-construction-products-regulation-305-2011 p-2cded81e6f95a7d0fdb0b6fe (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 37
Gebruik van vereenvoudigde procedures door micro-ondernemingen
Micro-ondernemingen die een bouwproduct vervaardigen dat onder een geharmoniseerde norm valt, kunnen de bepaling van het producttype op basis van een typeonderzoek volgens de systemen 3 en 4 van bijlage V, vervangen door methoden die verschillen van die in de toepasselijke geharmoniseerde norm. Die fabrikanten kunnen ook bouwproducten waarop systeem 3 van toepassing is, behandelen overeenkomstig de bepalingen die gelden voor systeem 4. Indien een fabrikant deze vereenvoudigde procedures toepast, dient hij met specifieke technische documentatie aan te tonen dat het bouwproduct voldoet aan de toepasselijke voorschriften en dat de toegepaste procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien.
```

### eu-construction-products-regulation-305-2011 p-ec8a77e04073ce27ced9c91a (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38
Andere vereenvoudigde procedures
1.
In verband met bouwproducten die onder een geharmoniseerde norm vallen en die afzonderlijk of als maatwerk worden vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk worden geïnstalleerd, kan de fabrikant de in bijlage V bedoelde prestatiebeoordeling van het toepasselijke systeem vervangen door specifieke technische documentatie waaruit blijkt dat het product aan de toepasselijke voorschriften voldoet en dat de gebruikte procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien.
2.
Als het in lid 1 bedoelde bouwproduct behoort tot een familie van bouwproducten waarvoor het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid systeem 1 + of 1 van bijlage V is, wordt de specifieke technische documentatie geverifieerd door een aangemelde productcertificatie-instantie als bedoeld in bijlage V.
▼M5
HOOFDSTUK VI bis
NOODPROCEDURES
```

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
```

### eu-construction-products-regulation-305-2011 p-3fae0e2843764e1bc65203aa (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a, lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 bis
Toepassing van noodprocedures
1.
De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing indien de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze verordening vallende bouwproducten heeft vastgesteld.
2.
De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing op bouwproducten die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De artikelen 38 ter tot en met 38 quinquies van deze verordening zijn alleen van toepassing tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
4.
De Commissie kan uitvoeringshandelingen vaststellen met betrekking tot de te nemen corrigerende of beperkende maatregelen, de te volgen procedures en de specifieke etiketterings- en traceerbaarheidsvoorschriften ten aanzien van bouwproducten die overeenkomstig artikel 38 ter en artikel 38 quater in de handel zijn gebracht. Die uitvoeringshandelingen worden volgens de in artikel 64, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-construction-products-regulation-305-2011 p-660343a3d5673f67601c8d5e (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1.
„bouwproduct” : elk product of kit dat wordt vervaardigd en in de handel wordt gebracht om blijvend te worden verwerkt in bouwwerken of delen ervan, en waarvan de prestaties gevolgen hebben voor de prestaties van het bouwwerk met betrekking tot de fundamentele eisen voor bouwwerken;
2.
„kit” : een bouwproduct dat door één fabrikant in de handel wordt gebracht met ten minste twee afzonderlijke componenten die gecombineerd moeten worden om in het bouwwerk te worden verwerkt;
3.
„bouwwerken” : bouwkundige en civieltechnische werken;
4.
„essentiële kenmerken” : kenmerken van het bouwproduct die verband houden met de fundamentele eisen voor bouwwerken;
5.
„prestaties van een bouwproduct” : de prestaties met betrekking tot de essentiële kenmerken, uitgedrukt in niveau of klasse of op beschrijvende wijze;
6.
„niveau” : het resultaat van de prestatiebeoordeling van een bouwproduct, met betrekking tot de essentiële kenmerken daarvan, uitgedrukt in een numerieke waarde;
7.
„klasse” : een reeks niveaus voor de prestaties van een bouwproduct, die wordt begrensd door een minimum- en een maximumprestatiewaarde;
8.
„drempelniveau” : een minimum- of maximumprestatieniveau van een essentieel kenmerk van een bouwproduct;
9.
```

### eu-construction-products-regulation-305-2011 p-8e1686134e6ec20da0b19ef3 (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
„producttype” : de reeks representatieve klassen of niveaus van de prestaties van een bouwproduct met betrekking tot de essentiële kenmerken ervan, dat is vervaardigd met een bepaalde combinatie van grondstoffen of andere elementen in een specifiek productieproces;
10.
„geharmoniseerde technische specificaties” : geharmoniseerde normen en Europese beoordelingsdocumenten;
11.
„geharmoniseerde norm” : een norm die door een van de in bijlage I bij Richtlijn 98/34/EG genoemde Europese normalisatie-instellingen is vastgesteld op grond van een verzoek dat door de Commissie overeenkomstig artikel 6 van die richtlijn is ingediend;
12.
„Europees beoordelingsdocument” : een document dat door de organisatie van TBI’s is vastgesteld met het oog op afgifte van Europese technische beoordelingen;
13.
„Europese technische beoordeling” : de gedocumenteerde beoordeling van de prestaties van een bouwproduct, met betrekking tot de essentiële kenmerken daarvan, overeenkomstig het desbetreffende Europese beoordelingsdocument;
14.
„beoogd gebruik” : het beoogde gebruik van het bouwproduct dat is omschreven in de toepasselijke geharmoniseerde technische specificatie;
15.
„specifieke technische documentatie” : documentatie die aantoont dat methoden in het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid vervangen zijn door andere methoden, op voorwaarde dat de resultaten van die andere methoden gelijkwaardig zijn met die van de testmethoden van de betrokken geharmoniseerde norm;
16.
„het op de markt aanbieden” : het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een bouwproduct met het oog op distributie of gebruik op de uniale markt;
17.
„in de handel brengen” : het voor het eerst op de uniale markt aanbieden van een bouwproduct;
18.
„marktdeelnemer” : de fabrikant, de importeur, de distributeur of de gemachtigde;
19.
```

### eu-construction-products-regulation-305-2011 p-fe63ab735fc3d03de8f81ddd (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
„fabrikant” : een natuurlijke of rechtspersoon die een bouwproduct vervaardigt of laat ontwerpen of vervaardigen, en dat product onder zijn naam of merknaam verhandelt;
20.
„distributeur” : een natuurlijke of rechtspersoon in de toeleveringsketen, anders dan de fabrikant of de importeur, die een bouwproduct op de markt aanbiedt;
21.
„importeur” : een in de Unie gevestigde natuurlijke of rechtspersoon die een bouwproduct uit een derde land op de uniale markt in de handel brengt;
22.
„gemachtigde” : een in de Unie gevestigde natuurlijke of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens hem op te treden met betrekking tot bepaalde taken;
23.
„uit de handel nemen” : maatregel waarmee wordt beoogd te voorkomen dat een bouwproduct dat zich in de toeleveringsketen bevindt, op de markt wordt aangeboden;
24.
„terugroepen” : maatregel waarmee wordt beoogd een bouwproduct dat al aan de eindgebruiker ter beschikking is gesteld, te doen terugkeren;
25.
„accreditatie” : heeft de betekenis als in Verordening (EG) nr. 765/2008;
26.
„productiecontrole in de fabriek” : de gedocumenteerde permanente interne productiecontrole in een fabriek, overeenkomstig de toepasselijke geharmoniseerde technische specificaties;
27.
„micro-onderneming” : een micro-onderneming zoals gedefinieerd in de aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 1 );
28.
„levenscyclus” : de opeenvolgende en onderling gerelateerde fasen van de levensduur van een bouwproduct, vanaf de aanschaf van de grondstof of de winning uit natuurlijke hulpbronnen tot de definitieve verwijdering;
▼M5
```

### eu-construction-products-regulation-305-2011 p-a39c7382efb235c5d9cb52a5 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 4
Prestatieverklaring
1.
Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, stelt de fabrikant een prestatieverklaring op wanneer een dergelijk product in de handel wordt gebracht.
2.
Indien een bouwproduct onder een geharmoniseerde norm valt of in overeenstemming is met een daarvoor verstrekte Europese technische beoordeling, mag elke vorm van informatie over de prestaties met betrekking tot de essentiële kenmerken, vastgelegd in de toepasselijke geharmoniseerde technische specificatie, slechts ter beschikking gesteld worden indien zij in de prestatieverklaring is vermeld en gespecificeerd, behalve indien, in overeenstemming met artikel 5, geen prestatieverklaring is opgesteld.
3.
Met het opstellen van de prestatieverklaring neemt de fabrikant de verantwoordelijkheid op zich dat het bouwproduct overeenkomt met de daarin opgegeven prestaties. Zonder objectieve aanwijzingen voor het tegendeel, gaan de lidstaten ervan uit dat de door de fabrikant opgestelde prestatieverklaring nauwkeurig en betrouwbaar is.
```

### eu-construction-products-regulation-305-2011 p-207cc40094fed988e22b6f34 (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 5
Afwijkingen van het opstellen van een prestatieverklaring
Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:
a)
het bouwproduct afzonderlijk of als maatwerk is vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk is geïnstalleerd door een fabrikant die verantwoordelijk is voor de veilige verwerking van het product in de bouwwerken, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen;
b)
het bouwproduct op de bouwplaats is vervaardigd om in de betrokken bouwwerken te worden verwerkt, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen; of
c)
het bouwproduct op een traditionele manier of met het oog op monumentenzorg in een niet-industrieel proces is vervaardigd voor de deugdelijke renovatie van bouwwerken die, overeenkomstig de toepasselijke nationale regels, als onderdeel van een geklasseerd gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn.
```

### eu-construction-products-regulation-305-2011 p-87108e84f0fba0e0bceb9d31 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 6
Inhoud van de prestatieverklaring
1.
De prestatieverklaring formuleert de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties.
2.
De prestatieverklaring bevat in het bijzonder de volgende gegevens:
a)
de referentie van het producttype waarvoor de prestatieverklaring is opgesteld;
b)
het systeem of de systemen voor de beoordeling en verificatie van de prestatiebestendigheid van het bouwproduct, vermeld in bijlage V;
c)
het referentienummer en de datum van afgifte van de geharmoniseerde norm of het Europees beoordelingsdocument waarvan gebruik is gemaakt voor de beoordeling van elk essentieel kenmerk;
d)
in voorkomend geval, het referentienummer van de specifieke technische documentatie die is gebruikt en de vereisten waaraan het product volgens de fabrikant voldoet.
3.
Voorts bevat de prestatieverklaring de volgende gegevens:
a)
het beoogde gebruik van het bouwproduct overeenkomstig de toepasselijke geharmoniseerde technische specificatie;
b)
de lijst van essentiële kenmerken die voor het aangegeven beoogde gebruik in de geharmoniseerde technische specificatie zijn bepaald;
```

### eu-construction-products-regulation-305-2011 p-60e46085affd611f54d758d4 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Aangezien een fabrikant een prestatieverklaring alleen kan opstellen op basis van hetzij een geharmoniseerde norm, hetzij een voor het product afgegeven Europese technische beoordeling, moeten deze twee opties onder punt 6a en 6b als alternatief worden gezien, waarvan er slechts één in de prestatieverklaring wordt opgenomen en ingevuld.
Indien punt 6a van toepassing is en de prestatieverklaring dus gebaseerd is op een geharmoniseerde norm, vermeld dan alle onderstaande informatie:
a) referentienummer en datum van afgifte (referentiedatum) van de geharmoniseerde norm, en
b) identificatienummer van de aangemelde instantie(s).
De naam van de aangemelde instantie(s) moet in de originele taal worden vermeld en dient niet vertaald te worden.
Indien punt 6b van toepassing is en de prestatieverklaring dus gebaseerd is op een voor het product afgegeven Europese technische beoordeling, vermeld dan alle onderstaande informatie:
a) nummer en datum van afgifte van het Europees beoordelingsdocument;
b) nummer en datum van afgifte van de Europese technische beoordeling;
c) naam van de technische beoordelingsinstantie, en
d) identificatienummer van de aangemelde instantie(s).
Punt 7
Dit punt van de prestatieverklaring moet de volgende informatie bevatten:
a) de lijst van essentiële kenmerken die voor het/de onder punt 2 aangegeven beoogde gebruik(en) in de geharmoniseerde technische specificatie zijn bepaald, en
b) de aangegeven prestatie voor elk essentieel kenmerk vermeld in niveaus, klassen of in een beschrijving met betrekking tot deze kenmerken. Voor kenmerken waar geen prestatie voor is aangegeven, moeten de letters „NPD” (No Performance Determined — geen prestatie bepaald) worden vermeld.
Onder dit punt kan een tabel worden ingevoerd waarin de verbanden worden aangegeven tussen de geharmoniseerde technische specificaties en de systemen voor beoordeling en verificatie van de prestatiebestendigheid die respectievelijk op ieder essentieel kenmerk van het product worden toegepast, alsook de prestatie van ieder essentieel kenmerk.
De prestatie moet op duidelijke en expliciete wijze worden aangegeven. Daarom mag de prestatie in de prestatieverklaring niet worden beschreven door uitsluitend een berekeningsformule op te nemen die door de ontvangers dient te worden toegepast. Voorts moeten de in de referentiedocumenten aangegeven prestatieniveaus of -klassen in de eigenlijke prestatieverklaring worden weergegeven; deze mogen in de prestatieverklaring bijgevolg niet uitsluitend worden weergegeven door simpele verwijzingen naar die documenten.
De prestatie, met name wat het structureel gedrag van een bouwproduct betreft, mag echter worden uitgedrukt door te verwijzen naar de respectieve productdocumenten of de berekeningen voor het structureel ontwerp. In dit geval moeten de desbetreffende documenten bij de prestatieverklaring worden gevoegd.
Punt 8
Dit punt hoeft slechts toegevoegd en ingevuld te worden als er geëigende technische documentatie en/of specifieke technische documentatie is gebruikt overeenkomstig de artikelen 36 tot en met 38 van Verordening (EU) nr. 305/2011 om de eisen aan te geven waaraan het product voldoet.
In dat geval moet de prestatieverklaring onder dit punt de volgende informatie bevatten:
```

### eu-construction-products-regulation-305-2011 p-7af5ab6bd41d10bc9f74ef15 (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
a) het referentienummer van de gebruikte specifieke of geëigende technische documentatie, en
b) de eisen waaraan het product voldoet.
Handtekening
Vervang de tekstvakken tussen de vierkante haken met de gevraagde informatie en een handtekening.
▼M6 —————
▼M1
BIJLAGE V
BEOORDELING EN VERIFICATIE VAN DE PRESTATIEBESTENDIGHEID
1. SYSTEMEN VOOR BEOORDELING EN VERIFICATIE VAN DE PRESTATIEBESTENDIGHEID
De fabrikant stelt de prestatieverklaring op en bepaalt het producttype op basis van de beoordelingen en verificaties van de prestatiebestendigheid die in het kader van de volgende systemen zijn uitgevoerd:
1.1. Systeem 1+
a)
De fabrikant voert het volgende uit:
i)
de productiecontrole in de fabriek;
ii)
verdere tests van door de fabrikant in de productie-installatie genomen monsters volgens het voorgeschreven testprogramma.
b)
De aangemelde productcertificatie-instantie beslist over de afgifte, de beperking, de schorsing of de intrekking van het certificaat van bestendigheid van de prestaties van het bouwproduct op basis van de resultaten van de volgende door die instantie uitgevoerde beoordelingen en verificaties:
i)
```

### eu-construction-products-regulation-305-2011 p-9c5563dd38db5551652f0c4f (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
een beoordeling van de prestaties van het bouwproduct op basis van tests (inclusief bemonstering), berekening, getabelleerde waarden of een beschrijvende documentatie van het product;
ii)
de initiële inspectie van de productie-installatie en van de productiecontrole in de fabriek;
iii)
doorlopende bewaking, beoordeling en evaluatie van de productiecontrole in de fabriek;
iv)
steekproefsgewijze controle van monsters die door de aangemelde productcertificatie-instantie in de productie-installatie of in de opslagplaatsen van de fabrikant zijn genomen.
1.2. Systeem 1
a)
De fabrikant voert het volgende uit:
i)
de productiecontrole in de fabriek;
ii)
verdere tests van door de fabrikant in de productie-installatie genomen monsters volgens het voorgeschreven testprogramma.
b)
De aangemelde productcertificatie-instantie beslist over de afgifte, de beperking, de schorsing of de intrekking van het certificaat van bestendigheid van de prestaties van het bouwproduct op basis van de resultaten van de volgende door die instantie uitgevoerde beoordelingen en verificaties:
i)
een beoordeling van de prestaties van het bouwproduct op basis van tests (inclusief bemonstering), berekening, getabelleerde waarden of een beschrijvende documentatie van het product;
ii)
de initiële inspectie van de productie-installatie en van de productiecontrole in de fabriek;
```

### eu-construction-products-regulation-305-2011 p-fc423f2178b9677ffdab8c7d (context by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 ter
Prioritering van de beoordeling en verificatie van de prestatiebestendigheid van als crisisrelevante goederen aangemerkte bouwproducten
1.
Dit artikel is van toepassing op bouwproducten die zijn opgenomen in de in artikel 38 bis, lid 1, bedoelde uitvoeringshandeling en die onderworpen zijn aan taken van derden van aangemelde instanties in verband met de beoordeling en verificatie van de prestatiebestendigheid overeenkomstig artikel 28, lid 1.
2.
De aangemelde instanties stellen alles in het werk om verzoeken om taken van derden in verband met de beoordeling en verificatie van de prestatiebestendigheid van in lid 1 bedoelde bouwproducten met voorrang te behandelen, ongeacht of die verzoeken voor of na de activering van de noodprocedures op grond van artikel 38 bis zijn ingediend.
3.
De prioritering van verzoeken om taken van derden in verband met de beoordeling en verificatie van de prestatiebestendigheid van bouwproducten op grond van lid 2 leidt niet tot onevenredige extra kosten voor de fabrikanten die die verzoeken hebben ingediend.
4.
De aangemelde instanties leveren redelijke inspanningen om hun respectieve beoordelings- en verificatiecapaciteiten te vergroten met betrekking tot in lid 1 bedoelde bouwproducten in verband waarmee de aanmelding bij hen is gebeurd.
```

### eu-construction-products-regulation-305-2011 p-0d619f982065a3bb9535f9dd (cited by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 quater
Beoordeling van de prestaties en prestatieverklaring op basis van normen en gemeenschappelijke specificaties
1.
Wanneer bouwproducten als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald teneinde de methoden en criteria voor de beoordeling van de prestaties van die producten met betrekking tot hun essentiële kenmerken te bestrijken:
a)
wanneer er in het Publicatieblad van de Europese Unie geen referentie overeenkomstig Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad ( 3 ) is bekendgemaakt van geharmoniseerde normen die voorzien in de relevante methoden en criteria voor de beoordeling van de prestaties van die producten met betrekking tot hun essentiële kenmerken, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot het activeren van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die in de relevante methoden en criteria voorzien voor de beoordeling van de prestatie van die producten met betrekking tot hun essentiële kenmerken, en waarvan de referenties reeds overeenkomstig Verordening (EU) nr. 1025/2012 in het Publicatieblad van de Europese Unie zijn bekendgemaakt.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgesteld voor het verstrekken van prestatiebeoordelingen en prestatieverklaringen overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld volgens de in artikel 64, lid 2 bis, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze verordening in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd de artikelen 4 en 6 kunnen de methoden en criteria die zijn voorzien in de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geheel of gedeeltelijk worden gebruikt voor het beoordelen en aangeven van de prestaties van de onder die normen of gemeenschappelijke specificaties vallende bouwproducten met betrekking tot hun essentiële kenmerken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt is het niet langer mogelijk om prestatieverklaringen op basis van de normen of gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandeling, op te stellen.
6.
In afwijking van artikel 38 bis, lid 3, blijven de prestatieverklaringen voor bouwproducten die in overeenstemming met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties in de handel zijn gebracht, geldig na het verstrijken of de intrekking van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodsituatie op de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat bouwproducten die onder die normen of gemeenschappelijke specificaties vallen een risico voor de gezondheid of veiligheid van mensen vormen of de aangegeven prestaties niet leveren.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie onjuist is wat de methoden en criteria voor de beoordeling van de prestaties met betrekking tot essentiële kenmerken betreft, stelt hij de Commissie daarvan in kennis door middel van een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-construction-products-regulation-305-2011 p-fe1406cbad7490704ea03d0c (context by lk-7e4c2b01-a37b-4ce2-9d81-b6c21f3a0003)

```text
Artikel 38 quinquies
Prioritering van markttoezichtactiviteiten en wederzijdse bijstand tussen autoriteiten
1.
De lidstaten geven voorrang aan markttoezichtactiviteiten voor bouwproducten die zijn opgenomen in de in artikel 38 bis, lid 1, van deze verordening bedoelde uitvoeringshandeling. De Commissie faciliteert de coördinatie van die prioriteringsinspanningen via het uit hoofde van artikel 29 van Verordening (EU) 2019/1020 van het Europees Parlement en de Raad ( 4 ) ingestelde Unienetwerk voor productconformiteit.
2.
De markttoezichtautoriteiten van de lidstaten zorgen ervoor dat alles in het werk wordt gesteld om bijstand te verlenen aan andere markttoezichtautoriteiten tijdens een noodsituatie op de interne markt, onder meer door deskundigenteams in te zetten en uit te zenden om het personeel van markttoezichtautoriteiten die om bijstand verzoeken tijdelijk te versterken, of door logistieke steun te verlenen, zoals versterking van de testcapaciteit voor bouwproducten die in de uitvoeringshandeling van artikel 38 bis, lid 1, zijn opgenomen.
▼B
HOOFDSTUK VII
AANMELDENDE AUTORITEITENEN AANGEMELDE INSTANTIES
```

