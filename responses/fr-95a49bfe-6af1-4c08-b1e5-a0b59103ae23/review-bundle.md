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
  "detail": "run by the remote factory executor at 1e86a847a9e3e62493e3bb5d3d8aa255975604df"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at 1e86a847a9e3e62493e3bb5d3d8aa255975604df"
 }
]
```

## lk-3cda3b61-f1c4-474f-8cea-5184bca443e5

- inputSha256: `e6d8e51f29e22439b74b47a54987973a0722a461ebd531054f9156f132f5d38a`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (context), eu-ai-act-regulation-2024-1689/p-656e652d721d92eb40fd8512 (cited), eu-ai-act-regulation-2024-1689/p-05c4f8219beb25e4e766c489 (cited), eu-ai-act-regulation-2024-1689/p-7703580785ce574fb8a401e5 (context), eu-ai-act-regulation-2024-1689/p-bdeef1367d5a51839c3aade9 (cited), eu-ai-act-regulation-2024-1689/p-b7b97e893121fd2b1f539379 (context), eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context), eu-ai-act-regulation-2024-1689/p-b082dc361adc270efaf212cf (cited), eu-ai-act-regulation-2024-1689/p-0d6e21b258d8a0e163a3f02d (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5","kind":"deadline","title":"AI Act Article 73(1) and (2): providers of high-risk AI systems placed on the Union market report serious incidents to the market surveillance authority immediately once a causal link is established or reasonably likely, and at the latest 15 days after awareness; shorter limits of two and ten days apply in the cases of Article 73(3) and (4)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"De in lid 1 bedoelde melding wordt gedaan onmiddellijk nadat de aanbieder een oorzakelijk verband tussen het AI-systeem en het ernstige incident of de redelijke waarschijnlijkheid van een dergelijk verband heeft vastgesteld en in ieder geval uiterlijk 15 dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Bij de in de eerste alinea bedoelde meldingstermijn wordt rekening gehouden met de ernst van het ernstige incident."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"het overlijden van een persoon of ernstige schade voor de gezondheid van een persoon;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"een ernstige en onomkeerbare verstoring van het beheer of de exploitatie van kritieke infrastructuur;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"ernstige schade aan eigendommen of het milieu;"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Niettegenstaande lid 2 van dit artikel wordt bij een wijdverbreide inbreuk of een ernstig incident, zoals gedefinieerd in artikel 3, punt 49), b), de in lid 1 van dit artikel bedoelde melding onmiddellijk gedaan, doch uiterlijk twee dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van dat incident."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b082dc361adc270efaf212cf","quote":"In afwijking van artikel 73 melden aanbieders van AI-systemen met een hoog risico die op grond van lid 1 van dit artikel onder de bevoegdheid van het AI-bureau vallen, elk ernstig incident aan het AI-bureau. Artikel 73, leden 2 tot en met 9, is van overeenkomstige toepassing."},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e15","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e16","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding."},{"id":"e17","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e18","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e19","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e20","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;."}],"actor":{"text":"Provider of a high-risk AI system placed on the Union market.","evidenceIds":["e1"]},"action":{"text":"Must report serious incidents to the market surveillance authorities of the Member States where the incident occurred.","evidenceIds":["e1"]},"conditions":[{"text":"Serious incident (Article 3(49)): an incident or malfunctioning of an AI system that directly or indirectly leads to (a) the death of a person or serious harm to a person's health; (b) a serious and irreversible disruption of the management or operation of critical infrastructure; (c) a breach of Union-law obligations intended to protect fundamental rights; or (d) serious harm to property or the environment.","evidenceIds":["e4","e5","e6","e7","e8"]}],"exceptions":[{"text":"Shorter limit, two days (Article 73(3)): a widespread infringement, or a serious incident under Article 3(49)(b) (critical infrastructure), is reported immediately and at the latest two days after the provider or, where applicable, the deployer becomes aware of it.","evidenceIds":["e9","e6"]},{"text":"Shorter limit, ten days (Article 73(4)): if a person has died, the report is made immediately after the provider or the deployer has established, or as soon as it suspects, a causal link between the high-risk AI system and the serious incident, and at the latest ten days after the date on which the provider or, where applicable, the deployer becomes aware of the serious incident.","evidenceIds":["e10"]},{"text":"Annex III systems whose provider is subject to Union legal instruments with equivalent reporting duties: reporting of serious incidents is limited to incidents under Article 3(49)(c) (Article 73(9)).","evidenceIds":["e11","e7"]},{"text":"Systems that are safety components of devices, or are themselves devices, under Regulations (EU) 2017/745 and (EU) 2017/746: reporting is limited to incidents under Article 3(49)(c) and goes to the national competent authority designated for that purpose by the Member State where the incident occurred (Article 73(10)).","evidenceIds":["e12","e7"]},{"text":"Provider of a high-risk system for which the AI Office is competent under Article 75(1): it reports every serious incident to the AI Office instead; Article 73(2) to (9) applies accordingly (Article 75(1 bis)).","evidenceIds":["e13"]},{"text":"High-risk systems under Article 6(1) related to products under Annex I, section B: Article 73 is not among the provisions that apply to them (Article 2(2)).","evidenceIds":["e14"]},{"text":"High-risk systems placed on the market or put into service before the Chapter III application date given in Article 113: the Regulation applies to their operators only if the design of the system is significantly changed from that date; the systems of Article 111(1) are excepted from this rule, and separate steps by 2 August 2030 are required for systems intended for use by public authorities (Article 111(2)).","evidenceIds":["e15"]}],"timing":[{"text":"General rule (Article 73(2)): immediately after the provider has established a causal link between the AI system and the serious incident, or the reasonable likelihood of such a link, and in any event at the latest 15 days after the provider or, where applicable, the deployer becomes aware of the serious incident. The two-day and ten-day limits of Article 73(3) and (4) apply instead in their cases.","evidenceIds":["e2","e9","e10"]},{"text":"The period for reporting takes account of the severity of the serious incident.","evidenceIds":["e3"]},{"text":"Where necessary to ensure timely reporting, the provider or, where applicable, the deployer may first make an incomplete report, followed by a complete report (Article 73(5)).","evidenceIds":["e16"]},{"text":"The Regulation applies in general from 2 August 2026, and Article 73 is not among the exceptions listed in Article 113. The high-risk classification rules of Article 6 apply only from 2 December 2027 (Annex III systems) or 2 August 2028 (Annex I systems).","evidenceIds":["e17","e18","e19","e20"]}],"limitations":["UNKNOWN: how Article 73 operates before the classification rules of Article 6 apply to a system. Article 113 does not say so expressly; no single start date for this duty is given here.","The two shorter limits have their own records: lk-617d7841-2697-495a-ba4d-e642b3b1e8e0 (Article 73(3), two days) and lk-eec69d00-0933-4633-a142-a1ddb95bf4ae (Article 73(4), ten days). Article 73(6) (investigation after the report) and the deployer duties are not restated. The Commission guidance announced in Article 73(7) was not found in the archive. The text counts in days and does not say here how the period is calculated.","Read in the archived Dutch consolidated text of 27 July 2026, which is not the authentic text. Missing sources: the Official Journal texts of Regulation (EU) 2024/1689, its corrigenda and the amending Regulation (EU) 2026/1744. No classification of Flie as a high-risk AI system is inferred.","Research proposition, not validated; no executable rule. Empty claim lists are not proof that no additional conditions or exceptions exist.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im4): the two-day and ten-day limits, the definition of serious incident, the exceptions in Articles 2(2), 73(9), 73(10), 75(1 bis) and 111(2), the initial incomplete report and the application dates were added. Not yet independently reviewed."]}
```

## lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9

- inputSha256: `7de61e10866b73f09ad6dbabbe62e133252c160af7a3a13016363e68fd00a06a`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-473e6802876bd2bc83f6a2d1 (context), eu-construction-products-regulation-2024-3110/p-5a4a80a74904e25d677d44aa (cited), eu-construction-products-regulation-2024-3110/p-8d457abf9cd25801e50e3abf (cited), eu-construction-products-regulation-2024-3110/p-3c934baebb6e2d7c21bf3c36 (cited), eu-construction-products-regulation-2024-3110/p-06b0e81a3f5c756883303ca1 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context), eu-construction-products-regulation-2024-3110/p-59573bd5aebcb460e2d2de49 (context), eu-construction-products-regulation-2024-3110/p-0459cc69c0b242e80f0783ef (cited), eu-construction-products-regulation-2024-3110/p-5e7376bddec9dd4504b4381a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9","kind":"prohibition","title":"CPR Article 11(2): Member States must not prohibit or impede the marketing of compliant products in the harmonised zone or set additional product requirements; national rules on the use of products, and market surveillance measures against compliant products that pose a risk (Article 67), remain possible","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5a4a80a74904e25d677d44aa","quote":"2. De lidstaten nemen de geharmoniseerde zone in acht in hun nationale wettelijke en bestuursrechtelijke maatregelen en verbieden noch belemmeren het op de markt aanbieden van de onder die zone vallende producten wanneer die producten in overeenstemming zijn met deze verordening. De lidstaten stellen geen andere essentiële kenmerken en bijbehorende beoordelingsmethoden of productvereisten vast dan degene die zijn opgenomen in de geharmoniseerde technische specificaties."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5a4a80a74904e25d677d44aa","quote":"De geharmoniseerde zone doet geen afbreuk aan het recht van de lidstaten om nationale voorschriften vast te stellen voor het gebruik van producten waarvoor geharmoniseerde technische specificaties gelden. Beoordelingsmethoden en systemen voor de beoordeling en verificatie die zijn opgenomen in dergelijke nationale vereisten moeten in overeenstemming zijn met de toepasselijke geharmoniseerde technische specificaties."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5a4a80a74904e25d677d44aa","quote":"De geharmoniseerde zone omvat alle producten waarvoor geharmoniseerde technische specificaties gelden."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"5. Wanneer een lidstaat het om dwingende redenen van gezondheid en veiligheid van personen of om dwingende redenen van bescherming van het milieu en om onmiddellijke regelgevingsbehoeften aan te pakken noodzakelijk acht om maatregelen te nemen die van toepassing zijn op producten binnen de geharmoniseerde zone met betrekking tot kenmerken die niet in geharmoniseerde technische specificaties zijn vastgesteld, stelt hij de Commissie daarvan in kennis, waarbij hij de noodzaak van de genomen maatregelen motiveert en hij de regelgevingsbehoefte die hij beoogt aan te pakken toelicht."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8d457abf9cd25801e50e3abf","quote":"6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:"},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3c934baebb6e2d7c21bf3c36","quote":"7. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om verplichte statiegeldregelingen in te voeren of fabrikanten te verplichten om te aanvaarden dat zij rechtstreeks of via hun importeurs en distributeurs hun nieuwe, overtollige of onverkochte niet als maatwerk vervaardigde producten terugnemen die zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, mits de maatregel marktdeelnemers in andere lidstaten niet direct of indirect discrimineert."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-3c934baebb6e2d7c21bf3c36","quote":"8. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om de vernietiging van overtollige of onverkochte producten te verbieden of de vernietiging van die producten afhankelijk stellen van de voorwaarde dat zij vooraf op een nationaal tussenhandelplatform voor niet-commercieel gebruik van producten beschikbaar worden gesteld."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-0459cc69c0b242e80f0783ef","quote":"1. Indien een markttoezichtautoriteit na uitvoering van een evaluatie op grond van artikel 65, lid 1, vaststelt dat een product dat aan deze verordening voldoet toch een risico voor de gezondheid of veiligheid van personen of, indien van toepassing, voor het milieu of voor andere aspecten van de bescherming van het algemeen belang vormt, verlangt die markttoezichtautoriteit van de betrokken marktdeelnemer dat die alle passende maatregelen neemt om ervoor te zorgen dat de producten dat risico niet meer vormen wanneer die in de handel worden gebracht, of dat die de producten binnen een door de markttoezichtautoriteit vast te stellen redelijke termijn, die evenredig is met de aard van het risico, uit de handel neemt of terugroept."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-0459cc69c0b242e80f0783ef","quote":"4. De Commissie raadpleegt onverwijld de lidstaten en de betrokken marktdeelnemers en beoordeelt de nationale maatregelen die zijn genomen. Aan de hand van de resultaten van die evaluatie stelt de Commissie een uitvoeringshandeling vast waarin zij haar besluit uiteenzet ten aanzien van de vraag of de nationale maatregel al dan niet gerechtvaardigd is, en gelast zij zo nodig passende maatregelen."}],"actor":{"text":"Member State.","evidenceIds":["e1"]},"action":{"text":"Must respect the harmonised zone in its national laws and administrative measures; must not prohibit or impede making products in that zone available on the market when they comply with the Regulation; and must not set essential characteristics with their assessment methods, or product requirements, other than those in the harmonised technical specifications.","evidenceIds":["e1"]},"conditions":[{"text":"The product falls within the harmonised zone, which comprises all products covered by harmonised technical specifications (Article 11(1)).","evidenceIds":["e3","e1"]},{"text":"For the ban on prohibiting or impeding market access: the product complies with the Regulation.","evidenceIds":["e1"]}],"exceptions":[{"text":"National rules on the use of products covered by harmonised technical specifications remain possible. Assessment methods and assessment and verification systems in those rules must comply with the applicable harmonised technical specifications.","evidenceIds":["e2"]},{"text":"National measure on characteristics not laid down in harmonised technical specifications: a Member State that considers it necessary for overriding reasons of health and safety of persons or of environmental protection, and to address immediate regulatory needs, notifies the Commission with reasons (Article 11(5)); the Commission authorises the measure by implementing act when the conditions of Article 11(6) are met.","evidenceIds":["e4","e5"]},{"text":"Mandatory deposit schemes, and obliging manufacturers to take back new, surplus or unsold products that are not custom-made and are in a state equivalent to that in which they were placed on the market, remain possible if the measure does not directly or indirectly discriminate against operators in other Member States (Article 11(7)).","evidenceIds":["e6"]},{"text":"A ban on destroying surplus or unsold products, or making destruction conditional on first offering them on a national brokering platform for non-commercial use, remains possible (Article 11(8)).","evidenceIds":["e7"]},{"text":"Compliant product that nevertheless poses a risk (Article 67(1)): where a market surveillance authority, after an evaluation under Article 65(1), finds that a product that complies with the Regulation still poses a risk to the health or safety of persons or, where applicable, to the environment or other aspects of the protection of the public interest, it requires the economic operator concerned to take all appropriate measures so that the products no longer pose that risk when placed on the market, or to withdraw or recall them within a reasonable period, set by the authority and proportionate to the nature of the risk. The Commission then assesses the national measures and decides by implementing act whether they are justified (Article 67(4)).","evidenceIds":["e9","e10"]}],"timing":[{"text":"Applies from 8 January 2026: Article 11 is not among the provisions to which Article 96 gives another application date.","evidenceIds":["e8"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-b9cbda1ceed651839f59458d4f602379. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","The addressee is the Member State, not an economic operator, so the Article 20(1) scope and the Article 95(9) product-family start for economic operators are not conditions of this rule. What matters is whether a harmonised technical specification covers the product.","UNKNOWN: which products are covered now. Under Article 3(42), harmonised technical specifications are the harmonised performance standards made mandatory under Article 5(8), implementing acts under Article 6(1), and delegated acts under Articles 7(1), 9(3) and 10(2). No act under Article 5(8), 6(1), 7(1) or 9(3) was found in the archive. One delegated act under Article 10(2) is archived: Delegated Regulation (EU) 2026/1310 (eu-32026r1310-nl-original), published on 28 August 2026 and in force on the twentieth day after publication; it lays down the assessment and verification systems for product families and categories. Whether that act alone brings a product into the harmonised zone is unresolved. Products covered only by harmonised standards under Regulation (EU) No 305/2011 are outside this record.","The further rules for Member States in the third subparagraph of Article 11(2) and in Article 11(3) and (4), and the full conditions of Article 11(6), are not covered here.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): the title and action were limited to the prohibition, the national use rules were moved to the exceptions, and the exceptions in Article 11(5) to (8) and the Article 96 date were added with evidence. Not yet independently reviewed.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im4): the exception of Article 67 was added to the title and the exceptions, and the basis for the unknown product coverage now names Article 3(42) and Delegated Regulation (EU) 2026/1310. Not yet independently reviewed."]}
```

## lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b

- inputSha256: `452399bc362fd8cfc3750391f5be9f4bb27ae223e9da32b99b1e187403f658d3`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-d4f7fe687f7fd7a1768902ed (context), eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (cited), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (context), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (cited), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (context), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (cited), eu-driving-times-regulation-561-2006/p-a694eb58040964469d49c634 (context), eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (cited), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b","kind":"obligation","title":"After 4.5 hours of driving a driver takes a break of at least 45 minutes, or 15 and then 30 minutes within that driving period (Regulation (EC) No 561/2006, Article 7)","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Deze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten die elk zodanig tijdens de periode worden ingelast, dat aan de bepalingen van de eerste alinea wordt voldaan."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Voor een bestuurder in het ongeregeld personenvervoer kan de in de eerste alinea bedoelde onderbreking ook worden vervangen door twee onderbrekingen van ten minste 15 minuten elk, verdeeld over de in de eerste alinea bedoelde rijperiode, op een wijze die voldoet aan de bepalingen van de eerste alinea."},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Een bestuurder die deel uitmaakt van een meervoudige bemanning kan een onderbreking van 45 minuten nemen in een voertuig dat door een andere bestuurder wordt bestuurd, mits de bestuurder die de onderbreking neemt, de bestuurder die het voertuig bestuurt, niet behulpzaam is."},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d6d594c922620a5b29238f4c","quote":"„rijperiode”: de bij elkaar opgetelde rijtijd vanaf het ogenblik dat een bestuurder begint te rijden na een rusttijd of een onderbreking, totdat hij een rusttijd neemt of een onderbreking neemt. Een rijperiode kan al dan niet onderbroken worden;"},{"id":"e6","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"De artikelen 5 tot 9 van Verordening 561/2006"},{"id":"e7","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e8","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e9","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Deze vrijstelling geldt tot 31 augustus 2026."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-5037a783b310e8cc0e78f73a","quote":"„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster."}],"actor":{"text":"Driver covered by the Regulation.","evidenceIds":["e1","e2"]},"action":{"text":"After a driving period of four and a half hours the driver must take an uninterrupted break of at least 45 minutes, unless taking a rest period.","evidenceIds":["e1"]},"conditions":[{"text":"A driving period is the accumulated driving time from the moment the driver starts driving after a rest or a break until the next rest or break; it can be continuous or interrupted. It is not elapsed time (Article 4(q)).","evidenceIds":["e5"]},{"text":"A break is a period in which the driver may not drive or do any other work and which is used only to rest (Article 4(d)). A stop used for other work, such as loading, is therefore not a break.","evidenceIds":["e10"]}],"exceptions":[{"text":"Split break: the 45 minutes may be replaced by a break of at least 15 minutes followed by one of at least 30 minutes, both placed within the driving period so that the first paragraph is complied with, that is, without exceeding four and a half hours of driving.","evidenceIds":["e2","e1"]},{"text":"Occasional passenger transport: the break may also be replaced by two breaks of at least 15 minutes each, spread over the driving period in a way that complies with the first paragraph.","evidenceIds":["e3"]},{"text":"Multi-manning: a driver may take a 45-minute break in a vehicle driven by another driver, provided the driver taking the break does not assist the one driving.","evidenceIds":["e4"]},{"text":"In Belgium, Articles 5 to 9 of the Regulation do not apply to the transport listed in Article 40 of the Royal Decree of 17 October 2016, points (a) to (o), each with its own limits; the exemption of point (o) (certain electric vans in a pilot project) ran only until 31 August 2026. Point (f), for example, covers vehicles used in connection with sewerage, flood protection, water, gas or electricity services and the maintenance and inspection of roads.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Reaching a suitable stopping place (Article 12, first paragraph): the driver may depart from Articles 6 to 9, and so from this break rule, if road safety is not jeopardised, and only as far as necessary to ensure the safety of persons, of the vehicle or of its load. The driver must note the nature and reason of the departure by hand on the record sheet, on a printout from the recording equipment or in the duty roster, at the latest on arrival at the suitable stopping place.","evidenceIds":["e11"]}],"timing":[{"text":"The 45-minute break follows at the latest after 4.5 hours of accumulated driving; the parts of a split break fall within that period.","evidenceIds":["e1","e2","e5"]}],"quantities":[{"text":"4.5 hours of driving; 45 minutes; or at least 15 minutes and then at least 30 minutes.","evidenceIds":["e1","e2"]}],"limitations":["Not checked here: exceptions that Member States may allow under Article 14 (transport carried out in exceptional circumstances, with Commission authorisation; urgent cases for at most 30 days), and whether any such exception exists for Belgium; whether the vehicle and journey fall within Articles 2 and 3 of the Regulation, the AETR, and the full text of each point of Article 40 of the Belgian Royal Decree of 17 October 2016 (tachograph-royal-decree-2016). Driving time is distinct from working time.","The further paragraphs of Article 12 (reaching the employer's operational centre or the driver's home for a weekly rest) allow departures from Articles 6(1), 6(2) and 8(2), not from Article 7. The duty to note a departure is also recorded in lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009.","Source: archived Dutch consolidation of Regulation (EC) No 561/2006 of 31 December 2024 and the archived Dutch Justel text of the Royal Decree; later amendments are not archived and stay unknown. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: split break tied to the driving period, driving period defined, the occasional-passenger and multi-manning rules and the Belgian Article 40 list added with quotations. Review reset because the digest changed.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im4): the departure allowed by Article 12, the definition of a break in Article 4(d) and the open point on Article 14 were added. Not yet independently reviewed."]}
```

## lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a

- inputSha256: `d3254cd3052a63685e43574ee6fafaf3529601f02fce3395e6d8509016b0b46e`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-e2effd20b5787ca8a03789d9 (context), eu-construction-products-regulation-305-2011/p-14f1576c7bf586a06a2c96fe (cited), eu-construction-products-regulation-305-2011/p-b43477c1003a671fe14de012 (context), eu-construction-products-regulation-305-2011/p-bb28bd9c6c22d854474604c8 (context), eu-construction-products-regulation-305-2011/p-132c33e1951d9c7e51a577ba (cited), eu-construction-products-regulation-305-2011/p-0ecc13c86707b7afdf25a327 (cited), eu-construction-products-regulation-305-2011/p-2cded81e6f95a7d0fdb0b6fe (cited), eu-construction-products-regulation-305-2011/p-ec8a77e04073ce27ced9c91a (cited), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-305-2011/p-3fae0e2843764e1bc65203aa (context), eu-construction-products-regulation-305-2011/p-660343a3d5673f67601c8d5e (context), eu-construction-products-regulation-305-2011/p-8e1686134e6ec20da0b19ef3 (cited), eu-construction-products-regulation-305-2011/p-fe63ab735fc3d03de8f81ddd (context), eu-construction-products-regulation-305-2011/p-a39c7382efb235c5d9cb52a5 (context), eu-construction-products-regulation-305-2011/p-207cc40094fed988e22b6f34 (cited), eu-construction-products-regulation-305-2011/p-87108e84f0fba0e0bceb9d31 (context), eu-construction-products-regulation-305-2011/p-60e46085affd611f54d758d4 (context), eu-construction-products-regulation-305-2011/p-7af5ab6bd41d10bc9f74ef15 (cited), eu-construction-products-regulation-305-2011/p-9c5563dd38db5551652f0c4f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a","kind":"obligation","title":"Regulation 305/2011, Annex V point 1.5: under AVCP system 4 the manufacturer itself assesses performance and carries out factory production control, without a notified body (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Systeem 4"},{"id":"e2","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"een beoordeling van de prestaties van het bouwproduct op basis van tests, berekening, getabelleerde waarden of een beschrijvende documentatie van dat product;"},{"id":"e3","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"de productiecontrole in de fabriek."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Er zijn geen taken waarvoor een beroep moet worden gedaan op aangemelde instanties."},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-132c33e1951d9c7e51a577ba","quote":"De beoordeling en verificatie van de bestendigheid van de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken worden uitgevoerd volgens een van de in bijlage V beschreven systemen."},{"id":"e6","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-132c33e1951d9c7e51a577ba","quote":"De Commissie stelt bij gedelegeerde handelingen overeenkomstig artikel 60 en rekening houdend met in het bijzonder de gevolgen voor de gezondheid en de veiligheid van de mens en voor het milieu, vast welk systeem of welke systemen op een bepaald bouwproduct of bepaalde familie van bouwproducten, of op een bepaalde essentieel kenmerk van toepassing zijn, en kan deze herzien."},{"id":"e7","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Micro-ondernemingen die een bouwproduct vervaardigen dat onder een geharmoniseerde norm valt, kunnen de bepaling van het producttype op basis van een typeonderzoek volgens de systemen 3 en 4 van bijlage V, vervangen door methoden die verschillen van die in de toepasselijke geharmoniseerde norm."},{"id":"e8","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-2cded81e6f95a7d0fdb0b6fe","quote":"Die fabrikanten kunnen ook bouwproducten waarop systeem 3 van toepassing is, behandelen overeenkomstig de bepalingen die gelden voor systeem 4. Indien een fabrikant deze vereenvoudigde procedures toepast, dient hij met specifieke technische documentatie aan te tonen dat het bouwproduct voldoet aan de toepasselijke voorschriften en dat de toegepaste procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen."},{"id":"e12","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Aangemelde instanties die taken in het kader van de systemen 1+, 1, 3 en 3+ uitvoeren, alsook fabrikanten die taken in het kader van de systemen 2+ en 4 uitvoeren, moeten de voor het bouwproduct in kwestie afgegeven Europese technische beoordeling beschouwen als de beoordeling van de prestaties van dat product."},{"id":"e13","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-14f1576c7bf586a06a2c96fe","quote":"Aangemelde instanties en fabrikanten voeren bijgevolg niet de taken uit die zijn vermeld in respectievelijk punt 1.1, b), i), punt 1.2, b), i), punt 1.3, a), i), punt 1.4, b), punt 1.4 bis), a), i), en punt 1.5, a), i)."},{"id":"e14","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e15","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-ec8a77e04073ce27ced9c91a","quote":"In verband met bouwproducten die onder een geharmoniseerde norm vallen en die afzonderlijk of als maatwerk worden vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk worden geïnstalleerd, kan de fabrikant de in bijlage V bedoelde prestatiebeoordeling van het toepasselijke systeem vervangen door specifieke technische documentatie waaruit blijkt dat het product aan de toepasselijke voorschriften voldoet en dat de gebruikte procedures gelijkwaardig zijn aan de procedures waarin de geharmoniseerde normen voorzien."},{"id":"e16","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-8e1686134e6ec20da0b19ef3","quote":"„specifieke technische documentatie” : documentatie die aantoont dat methoden in het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid vervangen zijn door andere methoden, op voorwaarde dat de resultaten van die andere methoden gelijkwaardig zijn met die van de testmethoden van de betrokken geharmoniseerde norm;"},{"id":"e17","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0ecc13c86707b7afdf25a327","quote":"Bij het bepalen van het producttype mag de fabrikant het typeonderzoek of de typeberekening vervangen door een geëigende technische documentatie waaruit blijkt dat:"},{"id":"e18","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0ecc13c86707b7afdf25a327","quote":"voor een of meer essentiële kenmerken van het bouwproduct dat de fabrikant in de handel brengt, dat product geacht wordt een bepaald prestatieniveau of een bepaalde prestatieklasse te halen zonder tests of berekening of zonder verdere tests of berekening, overeenkomstig de voorwaarden die in de betrokken geharmoniseerde technische specificatie of in een besluit van de Commissie zijn vastgesteld;"},{"id":"e19","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0ecc13c86707b7afdf25a327","quote":"het bouwproduct dat onder een geharmoniseerde norm valt en dat de fabrikant in de handel brengt, in overeenstemming is met het producttype van een ander bouwproduct dat door een andere fabrikant is vervaardigd en al overeenkomstig de betrokken geharmoniseerde norm is getest. Indien deze voorwaarden zijn vervuld, heeft de fabrikant het recht de prestaties aan te geven op basis van alle of een deel van de testresultaten van dat andere product. De fabrikant kan de door een andere fabrikant verkregen testresultaten pas gebruiken als hij daarvoor de toestemming heeft gekregen van die andere fabrikant, die verantwoordelijk blijft voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van die testresultaten; of"},{"id":"e20","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0ecc13c86707b7afdf25a327","quote":"het bouwproduct dat onder een geharmoniseerde technische specificatie valt en dat de fabrikant in de handel brengt, een samenstel is van componenten die de fabrikant naar behoren samenvoegt volgens nauwkeurige instructies van de leverancier van dat samenstel of component ervan, die dat samenstel of die component al overeenkomstig de relevante geharmoniseerde technische specificatie op een of meer essentiële kenmerken heeft getest. Wanneer deze voorwaarden zijn vervuld, heeft de fabrikant het recht de prestaties aan te geven op basis van alle of een deel van de hem verstrekte testresultaten voor het samenstel of de component. De fabrikant kan de door een andere fabrikant of leverancier van het samenstel verkregen testresultaten pas gebruiken als hij daarvoor van die andere fabrikant of leverancier van het samenstel de toestemming heeft gekregen; deze laatste blijft verantwoordelijk voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van die testresultaten."},{"id":"e21","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-0ecc13c86707b7afdf25a327","quote":"Als het in lid 1 bedoelde bouwproduct behoort tot een familie van bouwproducten waarvoor het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid systeem 1 + of 1 van bijlage V wordt uitgevoerd, wordt de in lid 1 bedoelde geëigende technische documentatie geverifieerd door een aangemelde productcertificatie-instantie als bedoeld in bijlage V."},{"id":"e22","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-ec8a77e04073ce27ced9c91a","quote":"Als het in lid 1 bedoelde bouwproduct behoort tot een familie van bouwproducten waarvoor het toepasselijke systeem voor de beoordeling en verificatie van de prestatiebestendigheid systeem 1 + of 1 van bijlage V is, wordt de specifieke technische documentatie geverifieerd door een aangemelde productcertificatie-instantie als bedoeld in bijlage V."},{"id":"e23","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"Indien uniale of nationale bepalingen er niet toe verplichten de essentiële kenmerken aan te geven waar de bouwproducten zullen worden gebruikt, kan een fabrikant in afwijking van artikel 4, lid 1, bij het in de handel brengen van een onder een geharmoniseerde norm vallend bouwproduct afzien van de opstelling van een prestatieverklaring wanneer:"},{"id":"e24","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct afzonderlijk of als maatwerk is vervaardigd in een niet-seriematig productieproces in antwoord op een specifieke bestelling en in één enkel geïdentificeerd bouwwerk is geïnstalleerd door een fabrikant die verantwoordelijk is voor de veilige verwerking van het product in de bouwwerken, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen;"},{"id":"e25","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct op de bouwplaats is vervaardigd om in de betrokken bouwwerken te worden verwerkt, overeenkomstig de toepasselijke nationale regels en onder de verantwoordelijkheid van diegenen die conform die regels als verantwoordelijken voor de veilige uitvoering van de werken zijn aangewezen; of"},{"id":"e26","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-207cc40094fed988e22b6f34","quote":"het bouwproduct op een traditionele manier of met het oog op monumentenzorg in een niet-industrieel proces is vervaardigd voor de deugdelijke renovatie van bouwwerken die, overeenkomstig de toepasselijke nationale regels, als onderdeel van een geklasseerd gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn."},{"id":"e27","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-7af5ab6bd41d10bc9f74ef15","quote":"De fabrikant stelt de prestatieverklaring op en bepaalt het producttype op basis van de beoordelingen en verificaties van de prestatiebestendigheid die in het kader van de volgende systemen zijn uitgevoerd:"},{"id":"e28","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven."},{"id":"e29","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven."},{"id":"e30","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"10. Uiterlijk één jaar na de datum van toepassing van vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie zoals bedoeld in lid 9 van dit artikel, schrapt de Commissie de referentienummers van geharmoniseerde normen en Europese beoordelingsdocumenten of delen daarvan, die overeenkomstig artikel 17, lid 5, en artikel 22 van Verordening (EU) nr. 305/2011 zijn bekendgemaakt, uit het Publicatieblad van de Europese Unie indien ze betrekking hebben op dezelfde productfamilie of -categorie."}],"actor":{"text":"Manufacturer of a construction product to which system 4 of Annex V applies","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must itself (i) assess the performance of the product on the basis of tests, calculation, tabulated values or descriptive documentation of the product, and (ii) carry out factory production control. System 4 has no tasks for which a notified body is needed. The performance assessment under (i) can be replaced or simplified in the cases listed as exceptions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"System 4 applies to the product, the product family or the essential characteristic concerned. The Commission determines the applicable system by delegated act under Article 28(2).","evidenceIds":["e1","e5","e6"]},{"text":"System 4 can also apply by choice of the manufacturer: a micro-enterprise that makes a product covered by a harmonised standard may treat a system 3 product under the system 4 provisions. It must then show with specific technical documentation that the product meets the applicable requirements and that its procedures are equivalent to those in the harmonised standards (Article 37).","evidenceIds":["e7","e8"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn; OR by a European assessment document whose reference was in the Article 22 list by 8 January 2026 (for how long, see timing). The articles of Regulation 305/2011 that remain, including Article 28, through which Annex V applies, apply only to those products (Regulation (EU) 2024/3110, Article 95(3), (4) and (8)).","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Where a European technical assessment has been issued for the product, the manufacturer must treat it as the assessment of the performance of the product and does not carry out the assessment in point 1.5(a)(i). Factory production control under point 1.5(a)(ii) remains (Annex V point 1.6).","evidenceIds":["e12","e13","e3"]},{"text":"Custom work (Article 38(1)): the manufacturer may replace the performance assessment of the applicable Annex V system by specific technical documentation if the product (a) is covered by a harmonised standard, (b) is made individually or to order in a non-series process in response to a specific order, and (c) is installed in one single identified construction work. The documentation must show that the product meets the applicable requirements and that the procedures used are equivalent to those in the harmonised standards. The text mentions only the performance assessment, not factory production control.","evidenceIds":["e15","e16"]},{"text":"Micro-enterprises (Article 37): a micro-enterprise that makes a product covered by a harmonised standard may, under system 4, replace the determination of the product type on the basis of type testing by methods that differ from those in the applicable harmonised standard. It must show with specific technical documentation that the product meets the applicable requirements and that the procedures used are equivalent to those in the harmonised standards.","evidenceIds":["e7","e8","e16"]},{"text":"Appropriate technical documentation (Article 36(1)): when determining the product type, the manufacturer may replace type testing or type calculation by appropriate technical documentation showing one of the following. (a) The product is deemed to reach a certain level or class for one or more essential characteristics without (further) testing or calculation, under the conditions in the harmonised technical specification or a Commission decision. (b) The product is covered by a harmonised standard and corresponds to the product type of another manufacturer's product that was already tested under that standard. (c) The product is covered by a harmonised technical specification and is a system of components that the manufacturer assembles properly following precise instructions of the supplier of the system or component, who has already tested it under that specification. Under (b) and (c) the test results may be used only with the permission of the other manufacturer or supplier, who remains responsible for them.","evidenceIds":["e17","e18","e19","e20"]},{"text":"For the documentation of Articles 36 and 38, verification by a notified product certification body is prescribed only where the applicable system is 1+ or 1, so not under system 4 (Articles 36(2) and 38(2)).","evidenceIds":["e21","e22"]},{"text":"Possible further derogation, UNKNOWN for system 4: where no Union or national provision requires the essential characteristics to be declared where the product is to be used, Article 5 lets the manufacturer refrain from drawing up a declaration of performance for a product covered by a harmonised standard that is (a) made individually or to order in a non-series process for a specific order and installed in one identified construction work by a manufacturer responsible for its safe incorporation, (b) made on the construction site for incorporation in the works, or (c) made in a traditional manner or a manner suited to heritage conservation, in a non-industrial process, for the renovation of officially protected works; the applicable national rules on responsibility or protection apply in each case. Annex V presents the assessment as the basis for the declaration of performance. The text does not say whether the system 4 tasks still have to be carried out when no declaration is drawn up.","evidenceIds":["e23","e24","e25","e26","e27"]}],"timing":[{"text":"Annex V is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040 (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e14"]},{"text":"A European assessment document on the Article 22 list by 8 January 2026 remains valid until 9 January 2031, unless it lapses earlier for another reason (Article 95(4), first sentence). UNKNOWN: what applies after that date to products on this route. Article 95(8) refers to products covered by the documents of Article 95(4) and does not itself require that the document is still valid.","evidenceIds":["e11","e9"]},{"text":"Separately, products are not placed on the market on the basis of European technical assessments issued under those documents after 9 January 2036 (Article 95(4), second sentence). In the archived Dutch text the date is attached to the issue of the assessment. UNKNOWN: whether it is also the last day for placing products on the market on the basis of earlier assessments.","evidenceIds":["e28"]},{"text":"The assessment-document route can end earlier: once a harmonised technical specification adopted under Article 5(8) or 6(1) of Regulation (EU) 2024/3110 covers the same product and the same intended use, the European assessment document is no longer used and products are not placed on the market on the basis of European technical assessments issued under it (Article 95(5)).","evidenceIds":["e29"]},{"text":"The Commission removes the references of legacy harmonised standards and European assessment documents from the Official Journal at the latest one year after the requirements of Regulation (EU) 2024/3110 start to apply to the same product family or category (Article 95(10)).","evidenceIds":["e30"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived. The Article 22 list of European assessment documents is not archived either.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here (the assessment and verification systems of its Annex IX). When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family. From the entry into force of such a specification, economic operators may also choose to apply it earlier (Article 95(9)).","The Commission acts that assign systems to product families under Article 28(2) were not read, so which products have system 4 is not stated here.","Article 95(8) of Regulation 2024/3110 lists articles, not annexes; that Annex V is limited to legacy products follows from its use through Article 28.","Not worked out here: an importer or distributor is treated as the manufacturer in the cases of Article 15; the emergency procedures of Articles 38a to 38d apply only to products designated as crisis-relevant goods during an activated internal market emergency mode; micro-enterprise is defined by reference to a Commission recommendation of 6 May 2003 that was not read for this record.","Saying that the manufacturer 'itself' does the assessment means that no notified body has a task under system 4. The text does not address whether the manufacturer may have tests carried out by a contractor.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-99f839a8-a882-40be-ae63-1b2d08ed4c06

- inputSha256: `3a16412646594c1b89d3e7b1ea63d810cf6087f1662e1ea9f8985bef3210c301`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d1598328f41fd4dd23bbbe33 (context), eu-ai-act-regulation-2024-1689/p-aec36169b0562a76aa9daf1f (cited), eu-ai-act-regulation-2024-1689/p-518476543e71a9381f1ab7f2 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (cited), eu-ai-act-regulation-2024-1689/p-83059fe26d5bf1956c357bfb (context), eu-ai-act-regulation-2024-1689/p-a69254c723e2e48d596e50cb (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (cited), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-4c42de263b20eef7e80a0c15 (cited), eu-ai-act-regulation-2024-1689/p-a6f60ca74e8f210cb43997ed (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99f839a8-a882-40be-ae63-1b2d08ed4c06","kind":"obligation","title":"AI Act Article 50(1): providers must design AI systems intended to interact directly with natural persons so that those persons are informed that they are interacting with an AI system, unless this is obvious","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"Aanbieders zorgen ervoor dat AI-systemen die voor directe interactie met natuurlijke personen zijn bedoeld, zodanig worden ontworpen en ontwikkeld dat de betrokken natuurlijke personen worden geïnformeerd dat zij interageren met een AI-systeem, tenzij dit duidelijk is vanuit het oogpunt van een normaal geïnformeerde en redelijk omzichtige en oplettende natuurlijke persoon, rekening houdend met de omstandigheden en de gebruikscontext."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"De in de leden 1 tot en met 4 bedoelde informatie wordt uiterlijk op het moment van de eerste interactie of blootstelling op duidelijke en te onderscheiden wijze aan de betrokken natuurlijke personen verstrekt."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"De informatie moet aan de toepasselijke toegankelijkheidseisen voldoen."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-aec36169b0562a76aa9daf1f","quote":"Deze verplichting is niet van toepassing op bij wet toegestane AI-systemen voor het opsporen, voorkomen, onderzoeken of vervolgen van strafbare feiten, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden, tenzij die systemen voor het publiek beschikbaar zijn om een strafbaar feit te melden."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c6cc145a980745bb25482c9a","quote":"„aanbieder”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem of een AI-model voor algemene doeleinden ontwikkelt of laat ontwikkelen en dat systeem of model in de handel brengt of het AI-systeem in gebruik stelt onder de eigen naam of merk, al dan niet tegen betaling;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c974e5fde47e9bc3520e1887","quote":"Deze verordening is van toepassing op:"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c974e5fde47e9bc3520e1887","quote":"aanbieders die AI-systemen in de Unie in de handel brengen of in gebruik stellen, of AI-modellen voor algemene doeleinden in de handel brengen, ongeacht of deze aanbieders in de Unie of in een derde land zijn gevestigd of er zich bevinden;"},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c974e5fde47e9bc3520e1887","quote":"aanbieders en gebruiksverantwoordelijken van AI-systemen die in een derde land zijn gevestigd of er zich bevinden, indien de output van het AI-systeem in de Unie wordt gebruikt;"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4c42de263b20eef7e80a0c15","quote":"21. Verordening (EU) 2023/1230 van het Europees Parlement en de Raad van 14 juni 2023 betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad (PB L 165 van 29.6.2023, blz. 1, ELI: http://data.europa.eu/eli/reg/2023/1230/oj)."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Deze verordening is niet van toepassing op AI-systemen wanneer en in zover die uitsluitend in de handel worden gebracht, in gebruik worden gesteld of, al dan niet gewijzigd, worden gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert."},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Deze verordening is niet van toepassing op AI-systemen die niet in de Unie in de handel worden gebracht of in gebruik worden gesteld en waarvan de output in de Unie uitsluitend wordt gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert."},{"id":"e15","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Deze verordening is niet van toepassing op AI-systemen of AI-modellen, met inbegrip van hun output, die specifiek zijn ontwikkeld en in gebruik gesteld met wetenschappelijk onderzoek en wetenschappelijke ontwikkeling als enig doel."},{"id":"e16","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Deze verordening is niet van toepassing op onderzoeks-, test- of ontwikkelingsactiviteiten met betrekking tot AI-systemen of AI-modellen voor zij in de handel worden gebracht of in gebruik worden gesteld. Dergelijke activiteiten worden uitgevoerd in overeenstemming met het toepasselijke Unierecht. Testen onder reële omstandigheden vallen niet onder die uitsluiting."},{"id":"e17","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e18","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e19","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e20","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;."},{"id":"e21","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e22","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht."}],"actor":{"text":"Providers of AI systems intended for direct interaction with natural persons.","evidenceIds":["e1"]},"action":{"text":"Must ensure that these systems are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system. The information must be given in a clear and distinguishable way and meet the applicable accessibility requirements (Article 50(5)).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The person is a provider: a natural or legal person, public authority, agency or other body that develops an AI system, or has one developed, and places it on the market or puts it into service under its own name or trademark, whether for payment or free of charge (Article 3(3)). A company that has a chatbot developed and puts it into service under its own name can therefore be a provider.","evidenceIds":["e6"]},{"text":"The Regulation applies to the provider (Article 2(1)): the provider places the AI system on the market or puts it into service in the Union, wherever the provider is established; or the provider is established or located in a third country and the output of the system is used in the Union.","evidenceIds":["e7","e8","e9"]},{"text":"A free and open-source licence does not take the system out of the Regulation: the open-source exclusion does not cover AI systems that fall under Article 50 (Article 2(12)).","evidenceIds":["e10"]}],"exceptions":[{"text":"The duty does not apply where the interaction with an AI system is obvious from the point of view of a reasonably well-informed, observant and circumspect natural person, taking into account the circumstances and the context of use.","evidenceIds":["e1"]},{"text":"The duty does not apply to AI systems authorised by law to detect, prevent, investigate or prosecute criminal offences, subject to appropriate safeguards for the rights and freedoms of third parties, unless those systems are available to the public to report a criminal offence.","evidenceIds":["e4"]},{"text":"The duty does not apply to AI systems that are high-risk under Article 6(1) and related to products under the legislation in Annex I, Section B: of the Regulation, only Article 6(1), Article 60a and Articles 102 to 112 apply to them (Article 2(2); Articles 57 to 59 apply under a separate condition). Section B includes the Machinery Regulation (EU) 2023/1230 (point 21).","evidenceIds":["e11","e12"]},{"text":"The Regulation as a whole does not apply to AI systems in so far as they are placed on the market, put into service or used exclusively for military, defence or national security purposes, nor to systems not placed on the market or put into service in the Union whose output is used in the Union exclusively for those purposes (Article 2(3)).","evidenceIds":["e13","e14"]},{"text":"The Regulation does not apply to AI systems specifically developed and put into service for the sole purpose of scientific research and development (Article 2(6)), nor to research, testing or development activity on AI systems before they are placed on the market or put into service. Testing in real-world conditions is not covered by that second exclusion (Article 2(8)).","evidenceIds":["e15","e16"]}],"timing":[{"text":"The information is given at the latest at the time of the first interaction or exposure (Article 50(5)).","evidenceIds":["e2"]},{"text":"Article 50 applies from 2 August 2026, the general application date. For high-risk systems that were already on the market or in service, see the transition of Article 111.","evidenceIds":["e5"]},{"text":"Transition for older high-risk systems (Article 111(2)): for high-risk AI systems (other than the large-scale IT systems of paragraph 1) placed on the market or put into service before the application date of Chapter III, the Regulation (except Article 5) applies to operators only if the design of the system is significantly changed from that date. Chapter III, Sections 1 to 3, applies from 2 December 2027 to systems that are high-risk under Article 6(2) and Annex III, and from 2 August 2028 to systems that are high-risk under Article 6(1) and Annex I. The paragraph speaks of the Regulation as a whole and not only of Chapter III. UNKNOWN: whether, and how far, it also postpones or removes the Article 50(1) duty of the provider of such an older high-risk system.","evidenceIds":["e17","e18","e19","e20"]},{"text":"Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply with the Regulation by 2 August 2030 (Article 111(2)).","evidenceIds":["e21"]},{"text":"AI systems that are components of the large-scale IT systems set up under the acts in Annex X and that were placed on the market or put into service before 2 August 2027 must be brought into line with the Regulation by 31 December 2030 (Article 111(1)).","evidenceIds":["e22"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026). The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive. The English wording is a translation.","The duty is not limited to high-risk systems: Article 50(1) covers every AI system intended for direct interaction with natural persons, apart from the exceptions recorded here. In particular, Article 2(2) takes Article 6(1) high-risk systems related to Annex I, Section B products out of Article 50. Whether a system is high-risk is a separate question under Article 6 with Annex I or III; no classification of Flie or of any company system is inferred.","Article 111 gives no transition for Article 50(1) for older systems that are not high-risk; its paragraph 4 gives one only for Article 50(2). The archived text does not say more about such older systems.","The duty rests on the provider; a company that only uses such a system is a deployer, whose own transparency duties (Article 50(3) and (4)) are outside this record. The accessibility requirements are not identified in Article 50. Article 50(6) leaves the requirements of Chapter III and other transparency obligations for deployers under Union or national law unaffected; these are not covered here.","The remaining rules of Article 2 (areas outside Union law, and third-country public authorities and international organisations under Article 2(4)) are not modelled here.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the law-enforcement exception with its counter-exception was stated separately with evidence, and the timing and manner of Article 50(5) and the application date were added.","LR5 improvement 2026-12-24 (Opus, session claude-20261224-b26-im4): the Article 2(2) exception, the other general exclusions, the provider and territorial conditions and the Article 111 transitions were added with evidence, and the statement on high-risk systems was corrected."]}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105

- inputSha256: `50c2593cc2915061fe352de89f81a33fa0d7831e123c5bfdb13ef2824331bfb4`
- dependencyDigests: `{"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1": "3a428d998f4bda31091fc528df72517637d69947f8c9031a8e5aef8343935dcb"}`
- passages: eu-reach-regulation-1907-2006/p-f1ae219f6e8f5d7819f9ff20 (cited), eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (cited), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (context), eu-reach-regulation-1907-2006/p-fd04057003a78fa3aff8ee95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105","kind":"definition","title":"REACH Annex XVII entry 51(5)(a): \"plasticised material\" means any of the listed homogeneous materials, including all other polymers except silicone rubber and natural latex coatings","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"een van de volgende homogene materialen:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3283a1a37ed602e833085afa","quote":"kleefstoffen, afdichtingsmiddelen, verf en inkt;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f1ae219f6e8f5d7819f9ff20","quote":"5. Voor de toepassing van de punten 1, 2, 3 en 4, onder a), wordt verstaan onder:\na)„weekgemaakt materiaal”:"}],"actor":{"text":"Anyone applying points 1, 2, 3 and 4(a) of entry 51.","evidenceIds":["e6"]},"action":{"text":"For points 1, 2, 3 and 4(a) of entry 51, \"plasticised material\" means any of these homogeneous materials: (i) polyvinyl chloride (PVC), the polymer that the archived Dutch text writes as \"polyvinylideenfluoride (PVDC)\", polyvinyl acetate (PVA) and polyurethanes; (ii) all other polymers, including among others polymer foams and rubber materials, except silicone rubber and natural latex coatings; (iii) surface coatings, anti-slip coatings, finishes, decals and printed designs; (iv) adhesives, sealants, paints and inks.","evidenceIds":["e6","e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Silicone rubber and natural latex coatings are excluded from group (ii), \"all other polymers\". The text does not attach this exclusion to the other groups.","evidenceIds":["e3"]}],"limitations":["Entry 51 point 5(a). The 0.1% restriction and scope are governed by the linked existing proposition, not the definition alone.","Unresolved wording: the archived Dutch text reads \"polyvinylideenfluoride (PVDC)\", a name and an abbreviation that do not match. An earlier version of this record reported that Dutch recital 11 and the English point 5(a) of Regulation (EU) 2018/2005 name polyvinylidene chloride (PVDC). That could not be verified: Regulation (EU) 2018/2005 (NL and EN) is a missing source. The archived quotation is kept as it stands; do not infer the identity of this polymer from it.","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im4): the action now states the definition with its four groups, the exclusions are tied to the second group, and the defined term is quoted. Not yet independently reviewed."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Supplying covered articles to clients"],"actors":["Supplier of articles"],"limits":"Relevant to assessment of the existing entry 51 restriction; not a standalone prohibition. Product composition and all derogations must be checked."},"relationships":[{"type":"DEFINES","target":"lk-32c087e1-4fa2-43e8-912d-ad5c696170e1","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Defines the plasticised-material denominator and material scope in the existing entry 51 restriction."}]}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107

- inputSha256: `dfcdfd9440e0cf87470edadaa43fdd14ad64e10698ba301218719cd31c9feb5a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c64b487f6aa3e2dfa6dba707 (cited), eu-reach-regulation-1907-2006/p-46c46a51c2c5640cdde3e617 (cited), eu-reach-regulation-1907-2006/p-e8d415cc09a077246f72cd17 (context), eu-reach-regulation-1907-2006/p-4f617aa86353f6ff4884692a (context), eu-reach-regulation-1907-2006/p-4a30529ddeccbbec885d2272 (cited), eu-reach-regulation-1907-2006/p-f70fd7dd5ed4571056025155 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (cited), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-6fe7ddde8f96b244b6412dec (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107","kind":"prohibition","title":"REACH Annex XVII entry 62(2): articles or parts containing listed phenylmercury compounds may not be placed on the market after 10 October 2017 if the mercury concentration in the article or any part is 0.01% or more by weight","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-46c46a51c2c5640cdde3e617","quote":"Voorwerpen of onderdelen ervan die een of meer van deze stoffen bevatten, mogen niet in de handel worden gebracht na 10 oktober 2017 indien de kwikconcentratie in de voorwerpen of enig onderdeel ervan gelijk is aan of hoger is dan 0,01 gewichtsprocent."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4a30529ddeccbbec885d2272","quote":"„in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c64b487f6aa3e2dfa6dba707","quote":"62.\na) Fenylkwikacetaat\nEG-nr. 200-532-5\nCAS-nr. 62-38-4\nb) Fenylkwikpropionaat\nEG-nr. 203-094-3\nCAS-nr. 103-27-5\nc) Fenylkwik-2-ethylhexanoaat\nEG-nr. 236-326-7\nCAS-nr. 13302-00-6"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-46c46a51c2c5640cdde3e617","quote":"d) Fenylkwikoctanoaat\nEG-nr. -\nCAS-nr. 13864-38-5\ne) Fenylkwikneodecanoaat\nEG-nr. 247-783-7\nCAS-nr. 26545-49-3"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;"}],"actor":{"text":"Anyone who places such an article or part on the market. Placing on the market means supplying or making available to a third party, for payment or free of charge, and import counts as placing on the market (Article 3(12)). The supplier of an article includes its producer, importer or distributor and any other actor in the supply chain who places it on the market (Article 3(33)).","evidenceIds":["e1","e2","e3"]},"action":{"text":"May not place on the market articles, or parts of them, that contain one or more of the listed compounds if the mercury concentration in the article or in any part of it is equal to or greater than 0.01% by weight.","evidenceIds":["e1"]},"conditions":[{"text":"The article or part contains one or more of the five compounds listed in entry 62: phenylmercury acetate (EC 200-532-5, CAS 62-38-4), phenylmercury propionate (EC 203-094-3, CAS 103-27-5), phenylmercury 2-ethylhexanoate (EC 236-326-7, CAS 13302-00-6), phenylmercury octanoate (no EC number given, CAS 13864-38-5) and phenylmercury neodecanoate (EC 247-783-7, CAS 26545-49-3).","evidenceIds":["e1","e4","e5"]}],"exceptions":[{"text":"Scientific research and development: the restrictions of Annex XVII do not apply to the manufacture, placing on the market or use of a substance in scientific research and development (Article 67(1)), that is, scientific experimentation, analysis or chemical research under controlled conditions in a quantity of less than 1 tonne per year (Article 3(23)).","evidenceIds":["e6","e7"]}],"timing":[{"text":"After 10 October 2017.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.01% mercury by weight in the article or any component.","evidenceIds":["e1"]}],"limitations":["Entry 62 point 2. Separate from the restriction in point 1 on the substances and mixtures; the use of mixtures is in lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111.","The general REACH scope exclusions (Article 2) and the other sentences of Article 67 are in lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840. The archived entry 62 names no exemption for product and process orientated research and development.","Read only in the archived Dutch consolidation of 22 June 2026. Missing sources: the authentic Official Journal texts of Regulation (EC) No 1907/2006 and its amending acts.","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im4): the five compounds, the meaning of placing on the market (including import and free supply) and the research exemption of Article 67(1) were added. Not yet independently reviewed."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Supplying, making available or importing articles containing listed phenylmercury compounds"],"actors":["Supplier or importer of covered articles"],"limits":"Relevant if a contractor supplies or makes available a covered article or part to a third party, also free of charge, or imports one into the Union, also for its own work. No inference that a particular construction product contains a listed compound."}}
```

## lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111

- inputSha256: `009f1101c808108773e1f7b343cc35f3f8eb568f85717e85547d1cb63027cd0f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c64b487f6aa3e2dfa6dba707 (cited), eu-reach-regulation-1907-2006/p-46c46a51c2c5640cdde3e617 (cited), eu-reach-regulation-1907-2006/p-e8d415cc09a077246f72cd17 (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context), eu-reach-regulation-1907-2006/p-f70fd7dd5ed4571056025155 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (cited), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (context), eu-reach-regulation-1907-2006/p-6fe7ddde8f96b244b6412dec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111","kind":"prohibition","title":"REACH Annex XVII entry 62(1): mixtures containing listed phenylmercury compounds may not be used after 10 October 2017 if the mercury concentration in the mixture is 0.01% or more by weight","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-46c46a51c2c5640cdde3e617","quote":"Mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt als stof of in mengsels na 10 oktober 2017 indien de kwikconcentratie in de mengsels gelijk is aan of hoger is dan 0,01 gewichtsprocent."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c64b487f6aa3e2dfa6dba707","quote":"62.\na) Fenylkwikacetaat\nEG-nr. 200-532-5\nCAS-nr. 62-38-4\nb) Fenylkwikpropionaat\nEG-nr. 203-094-3\nCAS-nr. 103-27-5\nc) Fenylkwik-2-ethylhexanoaat\nEG-nr. 236-326-7\nCAS-nr. 13302-00-6"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-46c46a51c2c5640cdde3e617","quote":"d) Fenylkwikoctanoaat\nEG-nr. -\nCAS-nr. 13864-38-5\ne) Fenylkwikneodecanoaat\nEG-nr. 247-783-7\nCAS-nr. 26545-49-3"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;"}],"actor":{"text":"Anyone who uses a mixture that contains a substance listed in entry 62. The text sets no limit to professional users.","evidenceIds":["e1","e2"]},"action":{"text":"May not use the listed compounds in mixtures if the mercury concentration in the mixture is equal to or greater than 0.01% by weight. Use means any processing, formulation, consumption, storage, keeping, treatment, filling into containers, transfer between containers, mixing, production of an article or any other utilisation (Article 3(24)).","evidenceIds":["e1","e3"]},"conditions":[{"text":"The mixture contains one or more of the five compounds listed in entry 62: phenylmercury acetate (EC 200-532-5, CAS 62-38-4), phenylmercury propionate (EC 203-094-3, CAS 103-27-5), phenylmercury 2-ethylhexanoate (EC 236-326-7, CAS 13302-00-6), phenylmercury octanoate (no EC number given, CAS 13864-38-5) and phenylmercury neodecanoate (EC 247-783-7, CAS 26545-49-3).","evidenceIds":["e1","e4","e5"]},{"text":"The mercury concentration in the mixture is equal to or greater than 0.01% by weight.","evidenceIds":["e1"]}],"exceptions":[{"text":"Scientific research and development: the restrictions of Annex XVII do not apply to the manufacture, placing on the market or use of a substance in scientific research and development (Article 67(1)), that is, scientific experimentation, analysis or chemical research under controlled conditions in a quantity of less than 1 tonne per year (Article 3(23)).","evidenceIds":["e6","e7"]}],"timing":[{"text":"After 10 October 2017.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.01% mercury by weight in the mixture.","evidenceIds":["e1"]}],"limitations":["Entry 62 point 1. This proposition addresses mixture use only; manufacture, supply and substance-as-such cases are not independently evaluated. The restriction on articles (point 2) is in lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107.","The general REACH scope exclusions (Article 2) and the other sentences of Article 67 are in lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840. The archived entry 62 names no exemption for product and process orientated research and development.","Read only in the archived Dutch consolidation of 22 June 2026. Missing sources: the authentic Official Journal texts of Regulation (EC) No 1907/2006 and its amending acts.","Archived wording only; verify current legal text, actual product composition and activity. Not an executable rule; independent review pending.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im4): the five compounds, the user without a limit to professionals, the definition of use and the research exemption of Article 67(1) were added. Not yet independently reviewed."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"EU","sectors":["Construction and renovation"],"activities":["Professional use of a covered mixture"],"actors":["Professional user"],"limits":"Conditional on actual mixture composition. No claim that a particular coating, adhesive or other construction product contains a listed compound."}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-f0bf8f68d9a2de96645ee720 (context by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5)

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

### eu-ai-act-regulation-2024-1689 p-656e652d721d92eb40fd8512 (cited by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5)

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

### eu-ai-act-regulation-2024-1689 p-05c4f8219beb25e4e766c489 (cited by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5)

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

### eu-ai-act-regulation-2024-1689 p-7703580785ce574fb8a401e5 (context by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5)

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

### eu-ai-act-regulation-2024-1689 p-bdeef1367d5a51839c3aade9 (cited by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5)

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

### eu-ai-act-regulation-2024-1689 p-b7b97e893121fd2b1f539379 (context by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5)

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

### eu-ai-act-regulation-2024-1689 p-719d45e30cefe37736a8ab6f (context by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5)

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

### eu-ai-act-regulation-2024-1689 p-47bee2b7107ca9cea49bfb56 (context by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5)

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

### eu-ai-act-regulation-2024-1689 p-b082dc361adc270efaf212cf (cited by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5)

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

### eu-ai-act-regulation-2024-1689 p-0d6e21b258d8a0e163a3f02d (context by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5)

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

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (cited by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (cited by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-3cda3b61-f1c4-474f-8cea-5184bca443e5, lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-construction-products-regulation-2024-3110 p-473e6802876bd2bc83f6a2d1 (context by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
Artikel 10
Beoordelings- en verificatiesystemen
1. De beoordeling en verificatie van de prestaties van een product met betrekking tot de essentiële kenmerken ervan, zoals beschreven in de geharmoniseerde technische specificaties die zijn vastgesteld overeenkomstig de artikelen 5 en 6 of in de in artikel 31 bedoelde Europese beoordelingsdocumenten, of van de conformiteit van het product met de overeenkomstig artikel 7 vastgestelde productvereisten, worden uitgevoerd overeenkomstig een of meer van de in bijlage IX opgenomen systemen.
2. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door voor elke productfamilie of -categorie het toepasselijke beoordelings- en verificatiesysteem vast te stellen uit de in bijlage IX bedoelde systemen. In die gedelegeerde handelingen kunnen verschillende beoordelings- en verificatiesystemen worden vastgesteld binnen dezelfde productfamilie of -categorie, waarbij onderscheid wordt gemaakt naar essentiële kenmerken of productvereisten. De beoordelings- en verificatiesystemen worden vastgesteld voordat de geharmoniseerde technische specificaties of de Europese beoordelingsdocumenten van toepassing worden.
3. In de overeenkomstig lid 2 vastgestelde gedelegeerde handelingen wordt rekening gehouden met de beoogde gebruiken, de potentiële schade als gevolg van productgebreken, de gevoeligheid van het product voor prestatievariaties volgens de productieomstandigheden, de waarschijnlijkheid van fouten tijdens de vervaardiging ervan en de mogelijkheid om fabricagefouten gemakkelijk op te sporen. Die gedelegeerde handelingen worden afgestemd op de respectieve productfamilies of -categorieën en minimaliseren de lasten voor de fabrikanten, waarbij een hoog niveau van bescherming van de gezondheid en de veiligheid van personen en een hoog niveau van bescherming van het milieu worden gewaarborgd.
4. De Commissie is bevoegd om overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen tot wijziging van bijlage IX om:
a)
aanvullende beoordelings- en verificatiesystemen in te voeren waar dat nodig is om zich aan te passen aan de technische vooruitgang, of
b)
de bestaande beoordelings- en verificatiesystemen te wijzigen om systematische niet-naleving door aangemelde instanties of fabrikanten tegen te gaan en de toepassing van de daarin vervatte vereisten of verplichtingen te harmoniseren, zonder dat een in een systeem omschreven taak wordt toegevoegd of geschrapt.
Bij de vaststelling van gedelegeerde handelingen uit hoofde van punt a) mag de Commissie geen aanvullende systemen invoeren die strengere verplichtingen voor marktdeelnemers inhouden dan die van systeem 1+. Bovendien kan de Commissie dergelijke aanvullende systemen alleen invoeren wanneer duidelijk is dat de richtsnoeren voor de toepassing van de bestaande systemen ontoereikend zijn gebleken.
```

### eu-construction-products-regulation-2024-3110 p-5a4a80a74904e25d677d44aa (cited by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
Artikel 11
Geharmoniseerde zone en nationale maatregelen
1. Deze verordening en de overeenkomstig deze verordening vastgestelde geharmoniseerde technische specificaties vormen samen een “geharmoniseerde zone”.
De geharmoniseerde zone omvat alle producten waarvoor geharmoniseerde technische specificaties gelden.
Geharmoniseerde technische specificaties worden geacht alomvattend te zijn op de volgende punten:
a)
de vaststelling van alle essentiële kenmerken en beoordelingsmethoden ervan;
b)
het specificeren van alle productvereisten die niet onder ander Unierecht vallen; alsook
c)
de vaststelling van de toepasselijke beoordelings- en verificatiesystemen.
Geharmoniseerde technische specificaties voor nieuwe producten zijn van toepassing op gebruikte producten uit derde landen, tenzij de geharmoniseerde technische specificatie uitdrukkelijk voorziet in regels voor gebruikte producten.
2. De lidstaten nemen de geharmoniseerde zone in acht in hun nationale wettelijke en bestuursrechtelijke maatregelen en verbieden noch belemmeren het op de markt aanbieden van de onder die zone vallende producten wanneer die producten in overeenstemming zijn met deze verordening. De lidstaten stellen geen andere essentiële kenmerken en bijbehorende beoordelingsmethoden of productvereisten vast dan degene die zijn opgenomen in de geharmoniseerde technische specificaties.
De geharmoniseerde zone doet geen afbreuk aan het recht van de lidstaten om nationale voorschriften vast te stellen voor het gebruik van producten waarvoor geharmoniseerde technische specificaties gelden. Beoordelingsmethoden en systemen voor de beoordeling en verificatie die zijn opgenomen in dergelijke nationale vereisten moeten in overeenstemming zijn met de toepasselijke geharmoniseerde technische specificaties.
De lidstaten zorgen ervoor dat het op de markt aanbieden van onder de geharmoniseerde zone vallende producten die in overeenstemming zijn met deze verordening niet wordt belemmerd door regels of voorwaarden die zijn opgelegd door overheidsorganen of door particuliere instellingen die als overheidsbedrijf of particuliere instellingen die op grond van een monopoliepositie of overheidsmandaat als overheidsorgaan optreden.
3. Bij het nakomen van de in lid 2 bedoelde verplichtingen passen de lidstaten met name de volgende regels toe:
a)
er worden geen andere eisen inzake informatie of registratie in verband met het in de handel brengen van het product vastgesteld naast die welke in de geharmoniseerde zone zijn vastgelegd;
b)
er worden geen andere beoordelingen van het product verplicht gesteld dan die welke in de geharmoniseerde zone zijn vastgesteld;
```

### eu-construction-products-regulation-2024-3110 p-8d457abf9cd25801e50e3abf (cited by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
c)
er worden geen andere markeringen vereist om aan te tonen dat is voldaan aan de eisen of om de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder de geharmoniseerde zone vallen te vermelden, dan de CE-markering, en alle bestaande bepalingen in nationale maatregelen die dergelijke markeringen voorschrijven, worden ingetrokken;
d)
de nationale wettelijke en bestuursrechtelijke maatregelen nemen de overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus in acht;
e)
de nationale wettelijke en bestuursrechtelijke maatregelen worden niet gebaseerd op andere klassen, subklassen of aanvullende klassen dan die welke overeenkomstig artikel 5 zijn vastgesteld;
f)
de nationale wettelijke en bestuursrechtelijke maatregelen vereisen niet meer beoordelingen en verificaties dan die welke overeenkomstig artikel 10, lid 1, zijn vastgesteld.
4. De lidstaten registreren in de bij Verordening (EU) 2018/1724 van het Europees Parlement en de Raad (25) ingestelde digitale toegangspoort alle nationale wettelijke en bestuursrechtelijke maatregelen met betrekking tot bouwproducten op hun grondgebied die onder de geharmoniseerde zone vallen.
5. Wanneer een lidstaat het om dwingende redenen van gezondheid en veiligheid van personen of om dwingende redenen van bescherming van het milieu en om onmiddellijke regelgevingsbehoeften aan te pakken noodzakelijk acht om maatregelen te nemen die van toepassing zijn op producten binnen de geharmoniseerde zone met betrekking tot kenmerken die niet in geharmoniseerde technische specificaties zijn vastgesteld, stelt hij de Commissie daarvan in kennis, waarbij hij de noodzaak van de genomen maatregelen motiveert en hij de regelgevingsbehoefte die hij beoogt aan te pakken toelicht.
Daartoe maken de lidstaten gebruik van de bij Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad (26) ingestelde procedure. Daarbij verwijzen de lidstaten naar dit lid en specificeren zij welke elementen deel uitmaken van de maatregel.
De Commissie antwoordt op de kennisgeving binnen de termijnen die zijn vastgesteld in de bij Richtlijn (EU) 2015/1535 ingestelde procedure. Binnen zes maanden na de kennisgeving dient de Commissie een voorstel tot machtiging in overeenkomstig lid 6 van dit artikel of deelt zij mee waarom zij de nationale maatregel afwijst.
Na ontvangst van een kennisgeving zoals bedoeld in de eerste alinea legt de Commissie, ongeacht of zij voornemens is de maatregel goed te keuren, de zaak onverwijld voor aan de deskundigengroep voor het acquis bouwproductenverordening voor overleg over de vraag of bij wijze van prioriteit bijwerkingen van bestaande geharmoniseerde prestatienormen moeten worden gevraagd.
6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:
a)
de aangemelde maatregel naar behoren gerechtvaardigd lijkt in het licht van dwingende redenen van gezondheid en veiligheid van personen of dwingende redenen van bescherming van het milieu, met inbegrip van het klimaat;
b)
de regelgevingsbehoefte niet onder geharmoniseerde technische specificaties of ander Unierecht valt;
c)
de aangemelde maatregel geen marktdeelnemers uit andere lidstaten discrimineert;
```

### eu-construction-products-regulation-2024-3110 p-3c934baebb6e2d7c21bf3c36 (cited by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
d)
de aangemelde maatregel in staat is in de desbetreffende regelgevingsbehoefte te voorzien;
e)
de aangemelde maatregel geen ernstige belemmering vormt voor de werking van de interne markt, en
f)
de aangemelde maatregel naar verwachting niet onder een geharmoniseerde norm zal vallen die binnen één jaar na de datum van de in lid 5 van dit artikel bedoelde kennisgeving moet worden ingediend naar aanleiding van een normalisatieverzoek op grond van artikel 5, lid 2, of er op het moment van die kennisgeving geen uitvoeringshandeling zoals bedoeld in artikel 6, lid 1, aan het in artikel 90, lid 1, bedoelde comité is voorgelegd.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure. Zij worden ingetrokken zodra de regelgevingsbehoefte is gedekt door geharmoniseerde technische specificaties of ander Unierecht.
Om naar behoren gemotiveerde redenen van urgentie in verband met de gezondheid en veiligheid van personen of met de bescherming van het milieu stelt de Commissie onmiddellijk toepasselijke uitvoeringshandelingen vast overeenkomstig de in artikel 90, lid 4, bedoelde procedure.
7. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om verplichte statiegeldregelingen in te voeren of fabrikanten te verplichten om te aanvaarden dat zij rechtstreeks of via hun importeurs en distributeurs hun nieuwe, overtollige of onverkochte niet als maatwerk vervaardigde producten terugnemen die zich in een toestand bevinden die gelijkwaardig is aan die waarin zij in de handel zijn gebracht, mits de maatregel marktdeelnemers in andere lidstaten niet direct of indirect discrimineert.
8. Deze verordening doet geen afbreuk aan de mogelijkheid voor de lidstaten om de vernietiging van overtollige of onverkochte producten te verbieden of de vernietiging van die producten afhankelijk stellen van de voorwaarde dat zij vooraf op een nationaal tussenhandelplatform voor niet-commercieel gebruik van producten beschikbaar worden gesteld.
```

### eu-construction-products-regulation-2024-3110 p-06b0e81a3f5c756883303ca1 (context by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
Artikel 12
Verband met ander Unierecht
1. Om dubbele beoordeling van dezelfde aspecten van de gezondheid en veiligheid van personen of de bescherming van het milieu met betrekking tot producten te voorkomen, is de Commissie bevoegd deze verordening aan te vullen door middel van overeenkomstig artikel 89 vastgestelde gedelegeerde handelingen door de voorwaarden vast te stellen waaronder de verplichtingen in verband met de beoordeling van de prestaties van een product of de naleving van bepaalde productvereisten, met inbegrip van de gelijkwaardigheid van de uit hoofde van deze verordening vereiste beoordelings- en verificatiesystemen en de verplichtingen met betrekking tot de algemene productinformatie, de gebruiksaanwijzingen en de eisen inzake veiligheidsinformatie, kunnen worden vervuld door te voldoen aan verplichtingen uit hoofde van ander Unierecht.
De in de eerste alinea bedoelde voorwaarden staan niet toe dat productveiligheidsniveaus worden vastgesteld die minder streng zijn dan die welke overeenkomstig deze verordening zijn vastgesteld.
2. In geval van strijdigheid tussen deze verordening en Verordening (EU) 2024/1781, alsook Verordening (EU) nr. 1025/2012, hebben de relevante bepalingen van deze verordening voorrang.
HOOFDSTUK II
PROCEDURE, VERKLARINGEN EN MARKERINGEN
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9, lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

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

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (cited by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9, lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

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

### eu-construction-products-regulation-2024-3110 p-a15a9059c4e1af7f0f0083fe (context by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9; excerpt; retrieve the complete passage with source.passages)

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

### eu-construction-products-regulation-2024-3110 p-59573bd5aebcb460e2d2de49 (context by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
Artikel 66
Vrijwaringsprocedure van de Unie
1. Indien na voltooiing van de procedure in artikel 65, leden 4, 6 en 7, bezwaren tegen een maatregel van een lidstaat worden ingebracht of de Commissie van mening is dat de nationale maatregel in strijd is met Uniewetgeving, treedt de Commissie onverwijld in overleg met de lidstaten en de betrokken marktdeelnemer en voert zij een evaluatie van de nationale maatregel uit. De overlegtermijn bedraagt maximaal twee maanden. Aan de hand van de resultaten van die evaluatie streeft de Commissie ernaar na afloop van de overlegperiode binnen twee maanden uitvoeringshandelingen vast te stellen waarin zij haar besluit uiteenzet over de vraag of de maatregel al dan niet gerechtvaardigd is.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 2, bedoelde raadplegingsprocedure.
De Commissie richt haar besluit tot alle lidstaten en brengt de lidstaten en de betrokken marktdeelnemer daar onmiddellijk van op de hoogte.
2. Indien de nationale maatregel gerechtvaardigd wordt geacht, zorgen alle lidstaten er onverwijld voor dat er passende beperkende maatregelen, zoals het uit de handel nemen, worden genomen ten aanzien van het niet-conforme product en stellen zij de Commissie daarvan in kennis. Indien de nationale maatregel niet gerechtvaardigd wordt geacht, trekt de betrokken lidstaat de maatregel in.
3. Indien de nationale maatregel gerechtvaardigd wordt geacht en de non-conformiteit van het product of de fabrikant ervan wordt toegeschreven aan tekortkomingen in de geharmoniseerde technische specificaties, Europese beoordelingsdocumenten, vrijwillige geharmoniseerde normen of bij uitvoeringshandelingen vastgestelde gemeenschappelijke specificaties zoals bedoeld in artikel 65, lid 5, punt d), past de Commissie voor zover passend de procedure van artikel 5, lid 9, artikel 6, lid 5, artikel 7, lid 6, of artikel 36 van deze verordening of van artikel 11 van Verordening (EU) nr. 1025/2012 toe.
```

### eu-construction-products-regulation-2024-3110 p-0459cc69c0b242e80f0783ef (cited by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
Artikel 67
Conforme producten die toch een risico vormen
1. Indien een markttoezichtautoriteit na uitvoering van een evaluatie op grond van artikel 65, lid 1, vaststelt dat een product dat aan deze verordening voldoet toch een risico voor de gezondheid of veiligheid van personen of, indien van toepassing, voor het milieu of voor andere aspecten van de bescherming van het algemeen belang vormt, verlangt die markttoezichtautoriteit van de betrokken marktdeelnemer dat die alle passende maatregelen neemt om ervoor te zorgen dat de producten dat risico niet meer vormen wanneer die in de handel worden gebracht, of dat die de producten binnen een door de markttoezichtautoriteit vast te stellen redelijke termijn, die evenredig is met de aard van het risico, uit de handel neemt of terugroept.
2. De marktdeelnemer zorgt ervoor dat alle corrigerende maatregelen worden toegepast op alle betrokken producten die de marktdeelnemer in de Unie op de markt heeft aangeboden.
3. De markttoezichtautoriteit stelt via het centrale contactpunt de Commissie en de andere lidstaten daarvan onmiddellijk in kennis. Die informatie omvat alle bekende bijzonderheden, met name de gegevens die nodig zijn om het product te identificeren en om de oorsprong en de toeleveringsketen van het product, de aard van het risico en de aard en de duur van de nationale maatregelen vast te stellen.
4. De Commissie raadpleegt onverwijld de lidstaten en de betrokken marktdeelnemers en beoordeelt de nationale maatregelen die zijn genomen. Aan de hand van de resultaten van die evaluatie stelt de Commissie een uitvoeringshandeling vast waarin zij haar besluit uiteenzet ten aanzien van de vraag of de nationale maatregel al dan niet gerechtvaardigd is, en gelast zij zo nodig passende maatregelen.
Die uitvoeringshandelingen worden volgens de in artikel 90, lid 2, bedoelde raadplegingsprocedure vastgesteld.
5. De Commissie richt haar besluit tot alle lidstaten en brengt de lidstaten en de desbetreffende marktdeelnemer daar onmiddellijk van op de hoogte.
```

### eu-construction-products-regulation-2024-3110 p-5e7376bddec9dd4504b4381a (context by lk-683dfdbf-dc3f-4d3e-ace4-7f880b0ad4a9)

```text
Artikel 68
Coördinatie en ondersteuning van markttoezicht
1. Voor de toepassing van deze verordening komt de op grond van artikel 30, lid 2, van Verordening (EU) 2019/1020 opgerichte administratievesamenwerkingsgroep (administrative cooperation group — ADCO) regelmatig en zo nodig op een met redenen omkleed verzoek van de Commissie of van twee of meer deelnemende markttoezichtautoriteiten bijeen.
In het kader van de uitvoering van haar in artikel 32 van Verordening (EU) 2019/1020 vastgestelde taken verleent de ADCO ondersteuning bij de uitvoering van deze verordening, namelijk door gemeenschappelijke prioriteiten voor markttoezicht vast te stellen.
2. Op basis van de prioriteiten die in overleg met de ADCO zijn vastgesteld:
a)
organiseert de Commissie gezamenlijke markttoezicht- en testprojecten op gebieden van gemeenschappelijk belang;
b)
organiseert de Commissie gezamenlijke investeringen in markttoezichtcapaciteiten, met inbegrip van apparatuur en IT-instrumenten;
c)
organiseert de Commissie gemeenschappelijke opleidingen voor het personeel van markttoezichtautoriteiten, aanmeldende autoriteiten en aangemelde instanties, onder meer over de juiste interpretatie en toepassing van deze verordening en over methoden en technieken die relevant zijn voor de toepassing of verificatie van de naleving ervan;
d)
stelt de Commissie richtsnoeren op voor de toepassing en handhaving van deze verordening, met inbegrip van eisen en verplichtingen die zijn beschreven in op grond van deze verordening vastgestelde geharmoniseerde technische specificaties, alsook gemeenschappelijke praktijken en methoden voor doeltreffend markttoezicht.
De Unie financiert indien passend de in de punten a), b) en c) bedoelde acties.
3. De Commissie verleent technische en logistieke ondersteuning om ervoor te zorgen dat de ADCO haar in dit artikel en in artikel 32 van Verordening (EU) 2019/1020 vastgestelde taken vervult.
```

### eu-driving-times-regulation-561-2006 p-d4f7fe687f7fd7a1768902ed (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 6
1.
De dagelijkse rijtijd mag niet meer bedragen dan negen uur.
De dagelijkse rijtijd mag echter worden verlengd tot ten hoogste tien uur, doch niet meer dan twee keer in een week.
2.
De wekelijkse rijtijd mag niet meer bedragen dan 56 uur, waarbij de maximale wekelijkse arbeidstijd als gedefinieerd in Richtlijn 2002/15/EG niet mag worden overschreden.
3.
De totale bij elkaar opgetelde rijtijd gedurende twee opeenvolgende weken mag niet meer bedragen dan 90 uur.
4.
De dagelijkse en wekelijkse rijtijd omvat alle rijtijd binnen het grondgebied van de Gemeenschap of van een derde land.
▼M3
5.
De bestuurder registreert als „andere werkzaamheden” alle tijd besteed volgens de omschrijving in artikel 4, onder e), en alle tijd die hij heeft besteed aan het besturen van een voertuig voor commerciële activiteiten die buiten de werkingssfeer van deze verordening vallen, en registreert alle perioden van „beschikbaarheid” volgens de definitie van artikel 3, onder b), van Richtlijn 2002/15/EG overeenkomstig artikel 34, lid 5, onder b), punt iii), van Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad ( 2 ). Deze registratie gebeurt manueel op een registratieblad of een afdruk of door gebruik van handmatige invoerfaciliteiten op het controleapparaat.
▼B
```

### eu-driving-times-regulation-561-2006 p-6bbf35cc84010e87882d6657 (cited by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 7
Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt.
Deze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten die elk zodanig tijdens de periode worden ingelast, dat aan de bepalingen van de eerste alinea wordt voldaan.
▼M4
Voor een bestuurder in het ongeregeld personenvervoer kan de in de eerste alinea bedoelde onderbreking ook worden vervangen door twee onderbrekingen van ten minste 15 minuten elk, verdeeld over de in de eerste alinea bedoelde rijperiode, op een wijze die voldoet aan de bepalingen van de eerste alinea.
▼M3
Een bestuurder die deel uitmaakt van een meervoudige bemanning kan een onderbreking van 45 minuten nemen in een voertuig dat door een andere bestuurder wordt bestuurd, mits de bestuurder die de onderbreking neemt, de bestuurder die het voertuig bestuurt, niet behulpzaam is.
▼B
```

### eu-driving-times-regulation-561-2006 p-049ebe81938ca8b78a3398aa (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 8
1.
Een bestuurder moet dagelijkse en wekelijkse rusttijden nemen.
2.
Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben.
Indien het gedeelte van de dagelijkse rusttijd dat binnen die periode van 24 uur valt ten minste negen doch niet meer dan elf uur bedraagt, wordt deze dagelijkse rusttijd als een verkorte dagelijkse rusttijd aangemerkt.
▼M4
2 bis.
Mits de verkeersveiligheid en de arbeidsomstandigheden van de bestuurder niet in gevaar worden gebracht, mag een bestuurder die eenmalig ongeregeld personenvervoer met een duur van ten minste zes opeenvolgende perioden van 24 uur verricht, afwijken van lid 2, eerste alinea, door de dagelijkse rusttijd één keer te nemen binnen maximaal 25 uur na het einde van de vorige dagelijkse of wekelijkse rusttijd, op voorwaarde dat de totale bij elkaar opgetelde rijtijd voor die dag niet meer dan 7 uur bedraagt. Onder dezelfde voorwaarden mag die afwijking twee keer worden gebruikt voor eenmalig ongeregeld personenvervoer met een duur van ten minste acht opeenvolgende perioden van 24 uur. Het gebruik van die afwijking laat de maximale arbeidstijd uit hoofde van het toepasselijke recht onverlet.
▼B
3.
Een dagelijkse rusttijd mag worden verlengd tot een normale wekelijkse rusttijd of een verkorte wekelijkse rusttijd.
4.
Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben.
5.
In afwijking van lid 2 geldt dat een bestuurder die deel uitmaakt van een meervoudige bemanning, een nieuwe dagelijkse rusttijd van ten minste 9 uur moet hebben genomen binnen 30 uur na het einde van een dagelijkse of wekelijkse rusttijd.
▼M3
6.
Per periode van twee opeenvolgende weken neemt een bestuurder ten minste:
a)
```

### eu-driving-times-regulation-561-2006 p-2cf6e18a7d42caaa88f745d5 (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
f)
„rust”: iedere ononderbroken periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken;
g)
„dagelijkse rusttijd”: de dagelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale dagelijkse rusttijd” en een „verkorte dagelijkse rusttijd” omvat;
—
„normale dagelijkse rusttijd”: een periode van rust van ten minste elf uur. De normale dagelijkse rusttijd kan ook worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt;
—
„verkorte dagelijkse rusttijd”: een periode van rust van ten minste negen uur doch minder dan elf uur;
h)
„wekelijkse rusttijd”: een wekelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale wekelijkse rusttijd” en een „verkorte wekelijkse rusttijd” omvat:
—
„normale wekelijkse rusttijd”: een periode van rust van ten minste 45 uur;
—
„verkorte wekelijkse rusttijd”: een periode van rust van minder dan 45 uur die, onder de voorwaarden van artikel 8, lid 6, kan worden bekort tot minimaal 24 achtereenvolgende uren;
i)
„week”: de periode tussen 00.00 uur op maandag en 24.00 uur op zondag;
j)
„rijtijd”: de duur van de rijactiviteit zoals geregistreerd:
—
automatisch of semi-automatisch door het controleapparaat zoals bepaald in bijlage I en I B van Verordening (EEG) nr. 3821/85; of
```

### eu-driving-times-regulation-561-2006 p-d6d594c922620a5b29238f4c (cited by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
—
op manuele wijze zoals vereist door artikel 16, lid 2 van Verordening (EEG) nr. 3821/85;
k)
„dagelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd tussen het einde van de ene dagelijkse rusttijd en het begin van de volgende dagelijkse rusttijd of tussen een dagelijkse en een wekelijkse rusttijd;
l)
„wekelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd gedurende een week;
m)
„toegestane maximummassa”: de hoogst toegestane totaalmassa van een voertuig, het laadvermogen daaronder begrepen;
▼M4
n)
“geregeld personenvervoer”: “geregeld vervoer” en “bijzondere vorm van geregeld vervoer” zoals gedefinieerd in artikel 2, respectievelijk punt 2 en punt 3, van Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad ( 1 ), hetzij binnenlands, hetzij internationaal;
n bis)
“ongeregeld personenvervoer”: “ongeregeld vervoer” zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, hetzij binnenlands, hetzij internationaal;
▼B
o)
„meervoudige bemanning”: een situatie waarin er zich tijdens elke rijperiode tussen twee opeenvolgende dagelijkse rusttijden of tussen een dagelijkse rusttijd en een wekelijkse rusttijd ten minste twee bestuurders in het voertuig bevinden om het te besturen. Bij meervoudige bemanning is de aanwezigheid van een andere bestuurder of andere bestuurders gedurende het eerste uur facultatief, maar gedurende de resterende periode verplicht;
p)
„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;
q)
„rijperiode”: de bij elkaar opgetelde rijtijd vanaf het ogenblik dat een bestuurder begint te rijden na een rusttijd of een onderbreking, totdat hij een rusttijd neemt of een onderbreking neemt. Een rijperiode kan al dan niet onderbroken worden;
```

### eu-driving-times-regulation-561-2006 p-345226454060e9557c296290 (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
▼M3
r)
„niet-commercieel vervoer”: elk ander vervoer over de weg dan vervoer voor rekening van derden of voor eigen rekening, waarvoor geen directe of indirecte vergoeding wordt ontvangen en dat geen directe of indirecte inkomsten genereert voor de bestuurder van het voertuig of voor anderen en geen verband houdt met een beroeps- of handelsactiviteit.
▼B
HOOFDSTUK II
BEMANNING, RIJTIJDEN, ONDERBREKINGEN EN RUSTTIJDEN
```

### tachograph-royal-decree-2016 p-6316fc95ea0abb21d980d630 (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Art. 39. Voor nationaal vervoer verricht binnen een straal van 50 kilometer rond de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen die straal ligt, wordt de minimumleeftijd van de bijrijders teruggebracht tot 16 jaar, op voorwaarde dat zulks geschiedt met het oog op de beroepsopleiding en binnen de grenzen van de nationale arbeidswetgeving.
```

### tachograph-royal-decree-2016 p-75afb259de943532efa038d0 (cited by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :
a) voertuigen van, of zonder bestuurder gehuurd door, de overheid voor het verrichten van wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b) voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door, landbouw-, tuinbouw-, bosbouw-, veeteelt- of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c) land- en bosbouwtrekkers die worden gebruikt voor land- of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat het voertuig bezit, huurt of least;
d) voertuigen of combinaties van voertuigen met een toegestane maximummassa van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieerd in artikel 2, punt 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst voor het bezorgen van goederen in het kader van de universele dienst.
Deze voertuigen mogen alleen binnen een straal van 100 km rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
e) voertuigen die worden gebruikt voor autorijlessen en -examens met het oog op het behalen van een rijbewijs of een getuigschrift van vakbekwaamheid, voor zover ze niet worden gebruikt voor het commerciële goederen- of personenvervoer;
f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
g) voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
h) speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
i) speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
j) voertuigen voor het ophalen van melk op de boerderijen en het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar de boerderijen;
k) speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
l) voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafval;
m) voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslaghavens en spoorwegterminals;
n) voertuigen voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd, of van de markten naar de plaatselijke slachthuizen binnen een straal van 100 km;
[2 o) voertuigen gebruikt voor goederenvervoer binnen een straal van 100 km rond de vestiging van de onderneming, met een maximale toegelaten massa van ten hoogste 4.250 kg, met een elektrische motor en die het voorwerp uitmaken van het proefproject voorzien bij het koninklijk besluit van 16 april 2023 betreffende het rijbewijs vereist voor door waterstof of met een elektrische motor aangedreven bestelwagens.
Deze vrijstelling geldt tot 31 augustus 2026.]2
----------
(1)<KB 2024-12-08/04, art. 9, 004; Inwerkingtreding : 01-02-2025>
```

### tachograph-royal-decree-2016 p-c229ad25139764327c724ff8 (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>
```

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden beproefd met het oog op de technische ontwikkeling, reparatie of onderhoud, en nieuwe of vernieuwde voertuigen die nog niet in gebruik zijn genomen;
h)
voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;
▼M3
h bis)
voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;
▼B
i)
commerciële voertuigen die krachtens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel vervoer van personen of goederen worden gebruikt.
```

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (cited by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 4
Voor de toepassing van deze verordening gelden de volgende definities:
a)
„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;
b)
„voertuig”: motorrijtuig, trekker, aanhangwagen of oplegger of een combinatie van deze voertuigen, zoals hierna omschreven:
—
„motorrijtuig”: ieder voertuig, gewoonlijk gebruikt voor het vervoer van personen of goederen, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„trekker”: ieder voertuig, in het bijzonder gebouwd voor het trekken, duwen of in beweging brengen van aanhangwagens, opleggers, werktuigen of machines, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„aanhangwagen”: ieder voertuig, bestemd om aan een motorrijtuig of aan een trekker te worden gekoppeld;
—
„oplegger”: een aanhangwagen welke geen vooras heeft en op zodanige wijze aan de trekker of het motorrijtuig wordt gekoppeld dat een belangrijk deel van zijn eigen gewicht en van het gewicht van zijn lading door de trekker of het motorrijtuig wordt gedragen;
c)
„bestuurder”: iedere persoon die het voertuig bestuurt, zelfs gedurende een korte periode, of die zich in het voertuig bevindt is om het, als onderdeel van zijn verplichtingen, zonodig te kunnen besturen;
d)
„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;
e)
„andere werkzaamheden”: alle activiteiten die worden gedefinieerd als arbeidstijd in artikel 3, onder a), van Richtlijn 2002/15/EG, behalve „rijden”, met inbegrip van alle werkzaamheden voor dezelfde of voor een andere werkgever in of buiten de vervoerssector;
```

### eu-driving-times-regulation-561-2006 p-a694eb58040964469d49c634 (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 11
Elke lidstaat kan voor wegvervoer dat geheel op zijn grondgebied plaatsvindt langere minimumonderbrekingen en ‐rusttijden of kortere maximumrijtijd opleggen dan die welke zijn vastgelegd in de artikelen 6 tot en met 9. In dergelijk geval houdt de lidstaat rekening met de toepasselijke collectieve of andere overeenkomsten tussen de sociale partners. Deze verordening blijft evenwel van toepassing op bestuurders die deelnemen aan internationale vervoersactiviteiten.
```

### eu-driving-times-regulation-561-2006 p-09a4cf69ec9516bcb5d89211 (cited by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 12
Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
▼M3
Mits de verkeersveiligheid niet in gevaar komt, mag de bestuurder in uitzonderlijke omstandigheden ook afwijken van artikel 6, leden 1 en 2, en artikel 8, lid 2, door de dagelijkse en wekelijkse rijtijd met maximaal één uur te overschrijden om de exploitatievestiging van de werkgever of zijn woonplaats te kunnen bereiken voor het nemen van een wekelijkse rusttijd.
De bestuurder mag, onder dezelfde omstandigheden, de dagelijkse en wekelijkse rijtijd met maximaal twee uur overschrijden, op voorwaarde dat onmiddellijk vóór het extra rijden een aaneengesloten onderbreking van 30 minuten is genomen, om de exploitatievestiging van de werkgever of de woonplaats van de bestuurder te bereiken met het oog op het nemen van een normale wekelijkse rusttijd.
De bestuurder moet uiterlijk bij aankomst op de bestemming of op de geschikte stopplaats de reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
Iedere verlenging van de rijtijd wordt gecompenseerd door een equivalente periode van rust, die voor het einde van de derde week na de betrokken week en bloc in combinatie met een rusttijd moet worden genomen.
▼B
```

### eu-driving-times-regulation-561-2006 p-bc58449cd239f4a6ffd73dcd (context by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b)

```text
Artikel 13
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:
a)
voertuigen van, of zonder bestuurder gehuurd door, de overheid voor wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b)
voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door landbouw‐, tuinbouw‐, bosbouw‐, veeteelt of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c)
land‐ en bosbouwtrekkers die worden gebruikt voor land‐ of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat deze voertuigen bezit, huurt of least;
▼M2
d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( 4 ) voor het bezorgen van goederen in het kader van de universele dienst.
▼B
Deze voertuigen mogen alleen binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
▼M3
e)
voertuigen die uitsluitend worden gebruikt op eilanden of regio’s die geïsoleerd zijn van de rest van het nationale grondgebied met een oppervlakte van maximaal 2 300 km2 en die niet met de rest van het nationale grondgebied zijn verbonden door een brug, een wad of een tunnel, geschikt voor het verkeer van motorvoertuigen, en die niet grenzen aan een andere lidstaat;
▼B
f)
voor goederenvervoer gebruikte voertuigen, binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf, die worden aangedreven met aardgas of LPG of elektriciteit, met een toegestane maximummassa, met inbegrip van de massa van de aanhangwagens of opleggers, van niet meer dan 7,5 ton;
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

### eu-construction-products-regulation-305-2011 p-ec8a77e04073ce27ced9c91a (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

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

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (cited by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
```

### eu-construction-products-regulation-305-2011 p-3fae0e2843764e1bc65203aa (context by lk-7cdb5a31-c48a-49e1-8d72-b7c1a6e2000a)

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

### eu-ai-act-regulation-2024-1689 p-d1598328f41fd4dd23bbbe33 (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
AI-systemen met een hoog risico als bedoeld in punt 2 van bijlage III worden op nationaal niveau geregistreerd.
HOOFDSTUK IV
TRANSPARANTIEVERPLICHTINGEN VOOR AANBIEDERS EN GEBRUIKSVERANTWOORDELIJKEN VAN BEPAALDE AI-SYSTEMEN
```

### eu-ai-act-regulation-2024-1689 p-aec36169b0562a76aa9daf1f (cited by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
Artikel 50
Transparantieverplichtingen voor aanbieders en gebruiksverantwoordelijken van bepaalde AI-systemen
1.
Aanbieders zorgen ervoor dat AI-systemen die voor directe interactie met natuurlijke personen zijn bedoeld, zodanig worden ontworpen en ontwikkeld dat de betrokken natuurlijke personen worden geïnformeerd dat zij interageren met een AI-systeem, tenzij dit duidelijk is vanuit het oogpunt van een normaal geïnformeerde en redelijk omzichtige en oplettende natuurlijke persoon, rekening houdend met de omstandigheden en de gebruikscontext. Deze verplichting is niet van toepassing op bij wet toegestane AI-systemen voor het opsporen, voorkomen, onderzoeken of vervolgen van strafbare feiten, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden, tenzij die systemen voor het publiek beschikbaar zijn om een strafbaar feit te melden.
2.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren, zorgen ervoor dat de outputs van het AI-systeem worden gemarkeerd in een machineleesbaar formaat en detecteerbaar zijn als kunstmatig gegenereerd of gemanipuleerd. Aanbieders zorgen ervoor dat hun technische oplossingen doeltreffend, interoperabel, robuust en betrouwbaar zijn voor zover dat technisch haalbaar is, rekening houdend met de specifieke kenmerken en beperkingen van de verschillende soorten content, de uitvoeringskosten en de algemeen erkende stand van de techniek, zoals tot uiting kan komen in relevante technische normen. Deze verplichting is niet van toepassing voor zover de AI-systemen een ondersteunende functie voor standaardbewerking vervullen of de door de gebruiksverantwoordelijke of de semantiek daarvan verstrekte inputdata niet substantieel wijzigen, of wanneer het bij wet is toegestaan strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen.
3.
Gebruiksverantwoordelijken van een systeem voor het herkennen van emoties of een systeem voor biometrische categorisering informeren de daaraan blootgestelde natuurlijke personen over de werking van het systeem en verwerken de persoonsgegevens in overeenstemming met Verordening (EU) 2016/679, Verordening (EU) 2018/1725 en Richtlijn (EU) 2016/680, indien van toepassing. Deze verplichting is niet van toepassing op voor biometrische categorisering en emotieherkenning gebruikte AI-systemen, die bij wet zijn toegestaan om strafbare feiten op te sporen, te voorkomen of te onderzoeken, met inachtneming van passende waarborgen voor de rechten en vrijheden van derden en overeenkomstig het Unierecht.
4.
Gebruiksverantwoordelijken van een AI-systeem dat beeld-, audio- of videocontent genereert of bewerkt die een deepfake vormt, maken bekend dat de content kunstmatig is gegenereerd of gemanipuleerd. Deze verplichting geldt niet wanneer het gebruik bij wet is toegestaan om strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen. Wanneer de content deel uitmaakt van een kennelijk artistiek, creatief, satirisch, fictief of analoog werk of programma, zijn de transparantieverplichtingen van dit lid beperkt tot de openbaarmaking van het bestaan van dergelijke gegenereerde of bewerkte content op een passende wijze die de weergave of het genot van het werk niet belemmert.
Gebruiksverantwoordelijken van een AI-systeem dat tekst genereert of bewerkt die wordt gepubliceerd om het publiek te informeren over aangelegenheden van algemeen belang, maken bekend dat de tekst kunstmatig is gegenereerd of bewerkt. Deze verplichting is echter niet van toepassing wanneer het gebruik bij wet is toegestaan om strafbare feiten op te sporen, te voorkomen, te onderzoeken of te vervolgen of wanneer de door AI gegenereerde content een proces van menselijke toetsing of redactionele controle heeft ondergaan en wanneer een natuurlijke of rechtspersoon redactionele verantwoordelijkheid draagt voor de bekendmaking van de content.
5.
De in de leden 1 tot en met 4 bedoelde informatie wordt uiterlijk op het moment van de eerste interactie of blootstelling op duidelijke en te onderscheiden wijze aan de betrokken natuurlijke personen verstrekt. De informatie moet aan de toepasselijke toegankelijkheidseisen voldoen.
6.
De leden 1 tot en met 4 laten de voorschriften en verplichtingen van hoofdstuk III onverlet en doen geen afbreuk aan andere transparantieverplichtingen die zijn vastgelegd in het Unierecht of het nationale recht voor gebruiksverantwoordelijken van AI-systemen.
▼M1
7.
De Commissie stimuleert en faciliteert de opstelling van praktijkcodes op het niveau van de Unie om de doeltreffende uitvoering van de verplichtingen met betrekking tot het opsporen, markeren en labelen van kunstmatig gegenereerde of gemanipuleerde content te vergemakkelijken. De Commissie, die zoveel mogelijk rekening houdt met het advies van de AI-board, beoordeelt of de naleving van die praktijkcodes toereikend is om te voldoen aan de in de leden 2 en 4 van dit artikel bedoelde verplichtingen, overeenkomstig de in artikel 56, lid 6, uiteengezette procedure. Indien zij de praktijkcode ontoereikend acht, kan de Commissie overeenkomstig de onderzoeksprocedure van artikel 98, lid 2, een uitvoeringshandeling vaststellen waarin gemeenschappelijke regels voor de uitvoering van die verplichtingen worden gespecificeerd.
▼B
HOOFDSTUK V
```

### eu-ai-act-regulation-2024-1689 p-518476543e71a9381f1ab7f2 (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
AI-MODELLEN VOOR ALGEMENE DOELEINDEN
AFDELING 1
Classificatieregels
```

### eu-ai-act-regulation-2024-1689 p-c6cc145a980745bb25482c9a (cited by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-ai-act-regulation-2024-1689 p-83059fe26d5bf1956c357bfb (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
„in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een AI-systeem of een AI-model voor algemene doeleinden;
10)
„op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een AI-systeem of een AI-model voor algemene doeleinden met het oog op distributie of gebruik op de markt van de Unie;
11)
„in gebruik stellen”: de directe levering van een AI-systeem aan de gebruiksverantwoordelijke voor het eerste gebruik of voor eigen gebruik in de Unie voor het beoogde doel;
12)
„beoogd doel”: het gebruik waarvoor een AI-systeem door de aanbieder is bedoeld, met inbegrip van de specifieke context en voorwaarden van het gebruik, zoals gespecificeerd in de informatie die door de aanbieder in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt;
13)
„redelijkerwijs te voorzien misbruik”: het gebruik van een AI-systeem op een wijze die niet in overeenstemming is met het beoogde doel, maar die kan voortvloeien uit redelijkerwijs te voorzien menselijk gedrag of redelijkerwijs te voorziene interactie met andere systemen, waaronder andere AI-systemen;
▼M1
14)
„veiligheidscomponent”: een component van een product of van een AI-systeem die een veiligheidsfunctie voor dat product of AI-systeem vervult of waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid van personen of eigendom in gevaar brengt; voor de toepassing van deze definitie vervult een component een veiligheidsfunctie wanneer het beoogde doel ervan is om risico’s voor de gezondheid en veiligheid van personen of eigendom te voorkomen of te beperken;
▼M1
14 bis)
„micro-, kleine en middelgrote onderneming” of „kmo”: een kleine, middelgrote of micro-onderneming zoals gedefinieerd in artikel 2 van de bijlage bij Aanbeveling 2003/361/EG;
14 ter)
„kleine midcaponderneming”: een kleine midcaponderneming zoals gedefinieerd in punt 2 van de bijlage bij Aanbeveling (EU) 2025/1099 van de Commissie;
▼B
15)
„gebruiksinstructies”: de door de aanbieder verstrekte informatie om de gebruiksverantwoordelijke te informeren over met name het beoogde doel en juiste gebruik van een AI-systeem;
```

### eu-ai-act-regulation-2024-1689 p-a69254c723e2e48d596e50cb (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

```text
maatregelen ter ondersteuning van innovatie, met bijzondere nadruk op kleine midcapondernemingen en kleine en middelgrote ondernemingen, waaronder start-ups.
▼B
```

### eu-ai-act-regulation-2024-1689 p-4c42de263b20eef7e80a0c15 (cited by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-ai-act-regulation-2024-1689 p-a6f60ca74e8f210cb43997ed (context by lk-99f839a8-a882-40be-ae63-1b2d08ed4c06)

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

### eu-reach-regulation-1907-2006 p-f1ae219f6e8f5d7819f9ff20 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105)

```text
Diisobutylftalaat (DIBP)
CAS-nr. 84-69-5
EG-nr. 201-553-2
1. Mogen niet worden gebruikt als stof of in mengsels, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed en kinderverzorgingsartikelen.
2. Mogen niet in de handel worden gebracht in speelgoed of kinderverzorgingsartikelen, afzonderlijk of in een combinatie van de eerste drie in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal.
Daarnaast mag DIBP ook niet in de handel worden gebracht na 7 juli 2020 in speelgoed of kinderverzorgingsartikelen, afzonderlijk of in combinatie met de eerste drie in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal.
3. Mogen niet in de handel worden gebracht na 7 juli 2020 in voorwerpen, afzonderlijk of in een combinatie van de in kolom 1 van deze vermelding genoemde ftalaten, in een concentratie die gelijk is aan of groter is dan 0,1 gewichtsprocent van het weekgemaakte materiaal in het voorwerp.
4. Punt 3 is niet van toepassing op:
a) voorwerpen die uitsluitend voor industrieel of landbouwgebruik zijn bestemd, of uitsluitend voor gebruik in de openlucht, op voorwaarde dat geen weekgemaakt materiaal in contact met de menselijke slijmvliezen of in langdurig contact met de menselijke huid komt;
b) luchtvaartuigen die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die luchtvaartuigen, voor zover die voorwerpen van essentieel belang zijn voor de veiligheid en luchtwaardigheid van de luchtvaartuigen;
c) motorvoertuigen binnen het toepassingsgebied van Richtlijn 2007/46/EG die vóór 7 januari 2024 in de handel zijn gebracht, of voorwerpen, ongeacht wanneer deze in de handel zijn gebracht, die uitsluitend zijn bestemd voor gebruik voor het onderhoud of de reparatie van die voertuigen, voor zover die voertuigen zonder die voorwerpen niet kunnen functioneren zoals bedoeld;
d) voorwerpen die vóór 7 juli 2020 in de handel zijn gebracht;
e) meetinstrumenten voor gebruik in het laboratorium, of onderdelen daarvan;
f) materialen en voorwerpen bestemd om met levensmiddelen in contact te komen binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 of Verordening (EU) nr. 10/2011 van de Commissie (*21);
g) medische hulpmiddelen binnen het toepassingsgebied van de Richtlijnen 90/385/EEG, 93/42/EEG of 98/79/EG, of onderdelen daarvan;
h) elektrische en elektronische apparatuur binnen het toepassingsgebied van Richtlijn 2011/65/EU;
i) de primaire verpakking van geneesmiddelen binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG of Richtlijn 2001/83/EG;
j) speelgoed en kinderverzorgingsartikelen zoals bedoeld in punt 1 of punt 2.
5. Voor de toepassing van de punten 1, 2, 3 en 4, onder a), wordt verstaan onder:
a)„weekgemaakt materiaal”:
```

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105)

```text
een van de volgende homogene materialen:
— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;
— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;
— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;
— kleefstoffen, afdichtingsmiddelen, verf en inkt;
b)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;
c)„kinderverzorgingsartikel”: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
6. Voor de toepassing van punt 4, onder b), wordt onder „luchtvaartuig” verstaan:
a) een burgerluchtvaartuig dat is geproduceerd overeenkomstig een typecertificaat afgegeven krachtens Verordening (EG) nr. 216/2008, of overeenkomstig de goedkeuring van een ontwerp die is afgegeven krachtens de nationale regelgeving van een verdragsluitende staat van de Internationale Burgerluchtvaartorganisatie (ICAO), of waarvoor een bewijs van luchtwaardigheid is afgegeven door een verdragsluitende staat van de ICAO krachtens bijlage 8 bij het op 7 december 1944 in Chicago ondertekende Verdrag inzake de internationale burgerluchtvaart, of
b) een militair luchtvaartuig.
▼M5
52. De volgende ftalaten (of andere CAS- en EG-nummers die betrekking hebben op de stof):
a) di-„isononyl”-ftalaat (DINP)
CAS-nr. 28553-12-0 en 68515-48-0
EG-nr. 249-079-5 en 271-090-9
b) di-„isodecyl”-ftalaat (DIDP)
CAS-nr. 26761-40-0 en 68515-49-1
EG-nr. 247-977-1 en 271-091-4
c) di-n-octylftalaat (DNOP)
CAS-nr. 117-84-0
```

### eu-reach-regulation-1907-2006 p-69f8d5c827be5c21503d2891 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105)

```text
EG-nr. 204-214-7
1. Mogen niet worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed- en kinderverzorgingsartikelen die door kinderen in de mond kunnen worden gestopt. ►C6
2. Dergelijk speelgoed en dergelijke kinderverzorgingsartikelen die deze ftalaten bevatten in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal, mogen niet in de handel gebracht worden. ◄ ►M30 ◄
4. Voor de toepassing van deze vermelding wordt onder „kinderverzorgingsartikel” verstaan: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
▼M9 —————
▼M5
54. 2-(2-Methoxyethoxy)ethanol (DEGME)
CAS-nr. 111-77-3
EG-nr. 203-906-6
Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek.
55. 2-(2-Butoxyethoxy)ethanol (DEGBE)
CAS-nr. 112-34-5
EG-nr. 203-961-6
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek.
2. Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek, uiterlijk op 27 december 2010 zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Niet gebruiken in verfspuitapparatuur”.
►M21
56. Methyleendifenyldiisocyanaat (MDI)
CAS-nr. 26447-40-5
```

### eu-reach-regulation-1907-2006 p-fd04057003a78fa3aff8ee95 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227105)

```text
k) Chryseen, CAS-nr. 218-01-9, EG-nr. 205-923-4
l) Dibenzo[a,h]antraceen, CAS-nr. 53-70-3, EG-nr. 200-181-8
m) Fluorantheen, CAS-nr. 206-44-0, EG-nr. 205-912-4
n) Fluoreen, CAS-nr. 86-73-7, EG-nr. 201-695-5
o) Indeno[1,2,3cd]pyreen, CAS-nr. 193-39-5, EG-nr. 205-893-2
p) Naftaleen, CAS-nr. 91-20-3, EG-nr. 202-049-5
q) Fenantreen, CAS-nr. 85-01-8, EG-nr. 201-581-5
r) Pyreen, CAS-nr. 129-00-0, EG-nr. 204-927-3
Mogen niet in de handel worden gebracht, op zichzelf of als bestanddelen van andere stoffen, in kleiduiven voor schieten vanaf 22 april 2026 indien zij meer dan 50 mg/kg (0,005 % drooggewicht van de kleiduif) van de som van alle in de lijst opgenomen pak’s bevatten.
▼M52
51.
Bis(2-ethylhexyl)ftalaat (DEHP)
CAS-nr. 117-81-7
EG-nr. 204-211-0
Dibutylftalaat (DBP)
CAS-nr. 84-74-2
EG-nr. 201-557-4
Benzylbutylftalaat (bbp)
CAS-nr. 85-68-7
EG-nr. 201-622-7
```

### eu-reach-regulation-1907-2006 p-c64b487f6aa3e2dfa6dba707 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
60. Acrylamide
CAS-nr. 79-06-1
Mag na 5 november 2012 niet in de handel worden gebracht of worden gebruikt als stof of bestanddeel van mengsels in een concentratie van 0,1 gewichtsprocent of meer voor voegwerk.
▼M16
61. Dimethylfumaraat (DMF)
CAS-nr. 624-49-7
EG-nr. 210-849-0
Mag niet in voorwerpen of delen ervan worden gebruikt in concentraties van meer dan 0,1 mg/kg.
Voorwerpen of delen ervan die DMF bevatten in concentraties van meer dan 0,1 mg/kg, mogen niet in de handel worden gebracht.
▼M20
62.
a) Fenylkwikacetaat
EG-nr. 200-532-5
CAS-nr. 62-38-4
b) Fenylkwikpropionaat
EG-nr. 203-094-3
CAS-nr. 103-27-5
c) Fenylkwik-2-ethylhexanoaat
EG-nr. 236-326-7
CAS-nr. 13302-00-6
```

### eu-reach-regulation-1907-2006 p-46c46a51c2c5640cdde3e617 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
d) Fenylkwikoctanoaat
EG-nr. -
CAS-nr. 13864-38-5
e) Fenylkwikneodecanoaat
EG-nr. 247-783-7
CAS-nr. 26545-49-3
1. Mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt als stof of in mengsels na 10 oktober 2017 indien de kwikconcentratie in de mengsels gelijk is aan of hoger is dan 0,01 gewichtsprocent.
2. Voorwerpen of onderdelen ervan die een of meer van deze stoffen bevatten, mogen niet in de handel worden gebracht na 10 oktober 2017 indien de kwikconcentratie in de voorwerpen of enig onderdeel ervan gelijk is aan of hoger is dan 0,01 gewichtsprocent.
▼M18
63. Lood
CAS-nr. 7439-92-1
EG-nr. 231-100-4
en de verbindingen daarvan
1. Mogen niet in de handel gebracht of gebruikt worden in enig afzonderlijk deel van juwelen als de loodconcentratie (uitgedrukt als metaal) in dat deel gelijk aan of groter dan 0,05 gewichtsprocent is.
2. Voor de toepassing van punt 1:
i) wordt onder „juwelen” verstaan juwelen, namaakjuwelen en haaraccessoires, met inbegrip van:
a) armbanden, kettingen en ringen,
b) piercingsieraden,
c) polshorloges en polssieraden,
d) broches en manchetknopen;
```

### eu-reach-regulation-1907-2006 p-e8d415cc09a077246f72cd17 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
ii) omvat „enig afzonderlijk deel” zowel de materialen waarvan de juwelen zijn vervaardigd als de afzonderlijke bestanddelen van de juwelen.
3. Punt 1 is ook van toepassing op afzonderlijke delen wanneer zij in de handel gebracht of gebruikt worden voor het maken van juwelen.
4. Punt 1 is niet van toepassing op:
a) kristalglas zoals omschreven in bijlage I (categorieën 1, 2, 3 en 4) bij Richtlijn 69/493/EEG van de Raad (*14);
b) inwendige onderdelen van horloges, waar de consument niet bij kan komen;
c) natuurlijke edelstenen en halfedelstenen (GN-code 7103 volgens Verordening (EEG) nr. 2658/87), tenzij zij zijn behandeld met lood, loodverbindingen of mengsels die deze stoffen bevatten;
d) email, gedefinieerd als verglaasbare mengsels die voortkomen uit het smelten, verglazen of sinteren van mineralen die bij een temperatuur van minimaal 500 °C worden gesmolten.
5. Punt 1 is niet van toepassing op juwelen die vóór 9 oktober 2013 voor het eerst in de handel gebracht zijn of die vóór 10 december 1961 vervaardigd zijn. ►M31
6. Uiterlijk op 9 oktober 2017 evalueert de Commissie de punten 1 tot en met 5 van deze vermelding in het licht van nieuwe wetenschappelijke informatie, waaronder de beschikbaarheid van alternatieven en de migratie van lood uit de in punt 1 bedoelde voorwerpen, en wijzigt zij deze vermelding indien en voor zover nodig. ◄ ►M31
7. Mogen niet in de handel worden gebracht of worden gebruikt in artikelen die voor het grote publiek bestemd zijn, indien de loodconcentratie (uitgedrukt als metaal) in die voorwerpen of toegankelijke delen ervan gelijk is aan of hoger is dan 0,05 gewichtspercent, en kinderen deze artikelen of delen daarvan bij normale of redelijkerwijs te verwachten omstandigheden van gebruik in de mond kunnen nemen.
Deze limiet is niet van toepassing indien kan worden aangetoond dat de afgifte van lood uit dergelijke voorwerpen of toegankelijke delen daarvan, al dan niet gecoat, niet groter is dan 0,05 μg/cm2 per uur (wat overeenkomt met 0,05 μg/g/h), en voor gecoate voorwerpen, dat de coating afdoende is om ervoor te zorgen dat deze afgifte per tijdseenheid niet wordt overschreden gedurende een periode van ten minste twee jaar van normaal of redelijkerwijze te voorzien gebruik van het voorwerp.
Voor de toepassing van dit punt is de Commissie van oordeel dat een voorwerp of een toegankelijk deel van een voorwerp door kinderen in de mond kan worden gestopt als het kleiner is dan 5 cm in één dimensie of een afneembaar of uitstekend deel van die omvang heeft.
8. Punt 7 is bij wijze van uitzondering niet van toepassing op:
a. sieraden die onder punt 1 vallen;
b. kristalglas zoals omschreven in bijlage I (categorieën 1, 2, 3 en 4) bij Richtlijn 69/493/EEG;
c. natuurlijke edelstenen en halfedelstenen (GN-code 7103 volgens Verordening (EEG) nr. 2658/87), tenzij die zijn behandeld met lood, loodverbindingen of mengsels die deze stoffen bevatten;
d. email, gedefinieerd als verglaasbare mengsels die voortkomen uit het smelten, verglazen of sinteren van mineralen die bij een temperatuur van minimaal 500 °C worden gesmolten;
e. sleutels en sloten, met inbegrip van hangsloten;
f. muziekinstrumenten;
g. artikelen en delen van artikelen bestaande uit messing legeringen, als de loodconcentratie (uitgedrukt als metaal) in de legering niet meer bedraagt dan 0,5 % van het totale gewicht;
```

### eu-reach-regulation-1907-2006 p-4f617aa86353f6ff4884692a (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107)

```text
Artikel 3
Definities
In deze verordening wordt verstaan onder:
1.
„stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder dat de stabiliteit van de stof wordt aangetast of de samenstelling ervan wordt gewijzigd;
2.
„ ►M3 mengsel ◄ ”: een mengsel of oplossing bestaande uit twee of meer stoffen;
3.
„voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door de chemische samenstelling;
4.
„producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
5.
„polymeer”: een stof die bestaat uit moleculen die worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a)
een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b)
minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
6.
„monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-reach-regulation-1907-2006 p-4a30529ddeccbbec885d2272 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107)

```text
7.
„registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient;
8.
„vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
9.
„fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
10.
„invoer”: het binnen het douanegebied van de Gemeenschap brengen;
11.
„importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
12.
„in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
13.
„downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, niet zijnde een fabrikant of importeur, die een stof, hetzij als zodanig, hetzij in een ►M3 mengsel ◄ , gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die krachtens artikel 2, lid 7, onder c), zijn vrijgesteld, worden als downstreamgebruikers beschouwd;
14.
„distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een ►M3 mengsel ◄ , uitsluitend bewaart en in de handel brengt ten behoeve van derden;
15.
„tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd):
a)
„niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
```

### eu-reach-regulation-1907-2006 p-f70fd7dd5ed4571056025155 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
b)
„locatiegebonden geïsoleerd tussenproduct”: een tussenproduct dat niet aan de criteria van een niet-geïsoleerd tussenproduct voldoet en dat wordt vervaardigd op de locatie waar een of meer andere stoffen uit dat tussenproduct worden gesynthetiseerd, door een of meer rechtspersonen;
c)
„vervoerd geïsoleerd tussenproduct”: een tussenproduct dat niet aan de criteria van een niet-geïsoleerd tussenproduct voldoet en dat wordt vervoerd tussen of wordt geleverd aan andere locaties;
16.
„locatie”: één plaats waar, indien er meer dan een fabrikant is van een of meer stoffen, bepaalde infrastructuur en faciliteiten worden gedeeld;
17.
„actoren in de toeleveringsketen”: alle fabrikanten en/of importeurs en/of downstreamgebruikers in een toeleveringsketen;
18.
„Agentschap”: het bij deze verordening opgerichte Europees Agentschap;
19.
„bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
20.
„geleidelijk geïntegreerde stof”: een stof die ten minste aan een van de volgende criteria voldoet:
a)
de stof is in de Europese inventaris van bestaande chemische handelsstoffen (EINECS) opgenomen;
▼M23
b)
de stof is vervaardigd in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, maar niet door de fabrikant of de importeur ten minste eenmaal in de handel gebracht in de 15 jaar vóór de inwerkingtreding van deze verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd;
c)
```

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
de stof is in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, in de handel gebracht door de fabrikant of importeur vóór de inwerkingtreding van deze verordening en zij werd beschouwd als een stof waarvan kennisgeving was gedaan overeenkomstig het eerste streepje van artikel 8, lid 1, van Richtlijn 67/548/EEG, in de versie van artikel 8, lid 1, die voortvloeit uit de wijziging aangebracht bij Richtlijn 79/831/EEG, maar de stof voldoet niet aan de definitie van een polymeer zoals bepaald in de onderhavige verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd, waaronder bewijsstukken waaruit blijkt dat de stof door enige fabrikant of importeur in de handel is gebracht tussen 18 september 1981 en 31 oktober 1993 (laatste dag inbegrepen);
▼C1
21.
„aangemelde stof”: een stof waarvan kennisgeving is gedaan en die in de handel kan worden gebracht overeenkomstig Richtlijn 67/548/EEG;
22.
„onderzoek en ontwikkeling gericht op producten en procedés”: elke wetenschappelijke ontwikkeling in verband met de ontwikkeling van een product, de verdere ontwikkeling van een stof, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, waarbij proefinstallaties of productie-experimenten worden gebruikt om het productieprocedé te ontwikkelen en/of de toepassingsgebieden van de stof te testen;
23.
„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;
24.
„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;
25.
„eigen gebruik van de registrant”: industrieel of beroepsmatig gebruik door de registrant;
26.
„geïdentificeerd gebruik”: gebruik van een stof als zodanig of in een ►M3 mengsel ◄ , of gebruik van een ►M3 mengsel ◄ , dat door een actor in de toeleveringsketen wordt beoogd, met inbegrip van zijn eigen gebruik, of waarvan hij door een directe downstreamgebruiker schriftelijk op de hoogte is gesteld;
27.
„volledig onderzoeksverslag”: een volledige, alomvattende beschrijving van de wijze waarop de gegevens zijn verkregen. Dit omvat het volledige wetenschappelijke artikel, zoals in de literatuur gepubliceerd, waarin het uitgevoerde onderzoek wordt beschreven, of het volledige door het testlaboratorium opgestelde verslag waarin het uitgevoerde onderzoek wordt beschreven;
28.
„uitgebreide onderzoekssamenvatting”: een gedetailleerde samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag waarin voldoende informatie wordt gegeven om een onafhankelijke beoordeling van de studie mogelijk te maken, waarbij de noodzaak om het volledige onderzoeksverslag te raadplegen tot een minimum wordt beperkt;
29.
„onderzoekssamenvatting”: een samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag die voldoende informatie verstrekt voor beoordeling van de relevantie van de bij het onderzoek behorende studie;
```

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
30.
„per jaar”: per kalenderjaar, tenzij anders is bepaald. Voor geleidelijk geïntegreerde stoffen die al ten minste drie opeenvolgende jaren zijn geïmporteerd of gefabriceerd, worden de hoeveelheden per jaar berekend op basis van de gemiddelde productie- of invoervolumes gedurende de drie voorafgaande kalenderjaren;
31.
„beperking”: elke voorwaarde voor of elk verbod op de vervaardiging, het gebruik of het in de handel brengen;
32.
„leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;
33.
„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;
34.
„afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;
35.
„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;
36.
„kleine en middelgrote ondernemingen”: kleine en middelgrote ondernemingen volgens de definitie in de Aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 13 );
37.
„blootstellingsscenario”: de reeks voorwaarden, met inbegrip van operationele voorwaarden en risicobeheersmaatregelen, waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze blootstellingsscenario's kunnen, naargelang het geval, één specifiek proces of gebruik, dan wel meerdere processen of gebruiken betreffen;
38.
„gebruiks- en blootstellingscategorie”: blootstellingsscenario dat een groot aantal verschillende processen of gebruiken omvat, waarbij tenminste een korte, algemene gebruiksbeschrijving van de processen of toepassingen wordt gegeven;
39.
„stof die in de natuur voorkomt”: van nature voorkomende stof als zodanig, onbewerkt of enkel bewerkt met de hand, met mechanische hulpmiddelen of met behulp van de zwaartekracht; door oplossing in water, door extractie met water, door stoomdistillatie, door flotatie of door verhitting uitsluitend om water te onttrekken, of die met enig hulpmiddel aan de lucht wordt onttrokken;
```

### eu-reach-regulation-1907-2006 p-676667944185de7107e5e85a (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107)

```text
40.
„niet chemisch gewijzigde stof”: stof waarvan de chemische structuur ongewijzigd blijft ook al heeft hij een chemisch proces, een chemische behandeling of een fysische mineralogische transformatie ondergaan, bijvoorbeeld ter verwijdering van onzuiverheden;
41.
„metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden.
```

### eu-reach-regulation-1907-2006 p-6fe7ddde8f96b244b6412dec (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
ii) „industriële installatie”: een installatie die gebruikt wordt voor het afbijten van verf.
2. In afwijking van punt 1 mogen de lidstaten het gebruik van dichloormethaanhoudende verfafbijtmiddelen door beroepsmatige gebruikers met een specifieke opleiding voor bepaalde activiteiten op hun grondgebied toestaan en het op de markt brengen van die verfafbijtmiddelen voor levering aan die beroepsmatige gebruikers toestaan.
De lidstaten die van deze afwijking gebruikmaken, stellen de nodige voorschriften vast voor de bescherming van de gezondheid en veiligheid van de beroepsmatige gebruikers van dichloormethaanhoudende verfafbijtmiddelen en stellen de Commissie daarvan in kennis.
Een van deze voorschriften is de vereiste dat de beroepsmatige gebruiker over een door de lidstaat waarin hij werkzaam is erkend certificaat beschikt, dan wel ander desbetreffend bewijsmateriaal kan overleggen, of anderszins door die lidstaat erkend is, waaruit blijkt dat hij de juiste opleiding heeft genoten en over de vakbekwaamheid beschikt om dichloormethaanhoudende verfafbijtmiddelen veilig te gebruiken.
De Commissie stelt een lijst op van de lidstaten die van de afwijking van dit punt gebruik hebben gemaakt, en maakt deze via internet bekend.
3. Een beroepsmatige gebruiker die van de in punt 2 bedoelde afwijking gebruik maakt, mag alleen werkzaam zijn in lidstaten die van die afwijking gebruik hebben gemaakt. De in punt 2 bedoelde opleiding omvat ten minste:
a) bewustmaking, beoordeling en beheer van de gezondheidsrisico’s, met inbegrip van informatie over bestaande vervangingsmiddelen of procedés die bij de desbetreffende gebruiksomstandigheden minder gevaarlijk voor de veiligheid en gezondheid van de werknemers zijn;
b) gebruik van deugdelijke ventilatie;
c) gebruik van deugdelijke persoonlijke beschermingsmiddelen die aan Richtlijn 89/686/EEG voldoen.
Werkgevers en zelfstandigen gebruiken bij voorkeur in plaats van dichloormethaan een chemische stof of procedé die/dat bij de desbetreffende gebruiksomstandigheden geen of een lager risico voor de veiligheid en gezondheid van de werknemer oplevert.
De beroepsmatige gebruiker past alle relevante veiligheidsmaatregelen toe, met inbegrip van het gebruik van persoonlijke beschermingsmiddelen.
4. Onverminderd andere communautaire wetgeving inzake de bescherming van werknemers mogen dichloormethaanhoudende verfafbijtmiddelen in een concentratie van 0,1 gewichtsprocent of meer slechts in industriële installaties worden gebruikt als ten minste aan de volgende voorwaarden wordt voldaan:
a) doeltreffende ventilatie in alle werkruimten, met name bij de natte behandeling en het drogen van de behandelde voorwerpen: plaatselijke afvoerventilatie bij afbijtbaden, aangevuld met geforceerde ventilatie in die ruimten teneinde de blootstelling tot een minimum te beperken en voor zover technisch mogelijk de desbetreffende grenswaarden voor beroepsmatige blootstelling na te leven;
b) getroffen maatregelen om verdamping uit afbijtbaden tot een minimum te beperken, waaronder: deksels waarmee de afbijtbaden afgedekt zijn, behalve tijdens het inbrengen en uithalen van de voorwerpen; passende voorzorgen voor het inbrengen en uithalen; en spoelbaden met water of pekel om overmaat oplosmiddel na het uithalen te verwijderen;
c) getroffen maatregelen om veilig met dichloormethaan om te gaan, waaronder: pompen en leidingen om het verfafbijtmiddel in de baden te brengen en te verwijderen; en passende voorzorgen om op een veilige manier de baden schoon te maken en het bezinksel te verwijderen;
d) persoonlijke beschermingsmiddelen die voldoen aan Richtlijn 89/686/EEG, waaronder: deugdelijke beschermingshandschoenen, veiligheidsbrillen en beschermende kleding; en deugdelijke ademhalingsbeschermingsapparatuur indien de grenswaarden voor beroepsmatige blootstelling niet op andere wijze kunnen worden nageleefd;
e) goede informatie, instructie en training voor het gebruik van deze apparatuur voor de gebruikers.
5. Onverminderd andere communautaire bepalingen betreffende de indeling, de etikettering en de verpakking van stoffen en mengsels moet op de verpakking van verfafbijtmiddelen die dichloormethaan in een concentratie van 0,1 gewichtsprocent of meer bevatten, uiterlijk 6 december 2011 zichtbaar, duidelijk leesbaar en onuitwisbaar de volgende vermelding worden aangebracht:
„Uitsluitend bestemd voor industrieel gebruik en voor beroepsmatige gebruikers die erkend zijn in bepaalde lidstaten van de Europese Unie — Vergewis u ervan of gebruik toegestaan is.”
▼M12
```

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
Artikel 66
Downstreamgebruikers
1.
Downstreamgebruikers die een stof overeenkomstig artikel 56, lid 2, gebruiken, stellen het Agentschap daarvan binnen drie maanden na de eerste levering van de stof op de hoogte.
2.
Het Agentschap stelt een register op van de downstreamgebruikers die overeenkomstig lid 1 een mededeling hebben gedaan en houdt dit bij. Het Agentschap verleent de bevoegde instanties van de lidstaten toegang tot dit register.
TITEL VIII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN EN ►M3 MENGSELS ◄
HOOFDSTUK 1
Algemene aspecten
```

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (cited by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
Artikel 67
Algemene bepalingen
1.
Een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
2.
Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn.
3.
Tot 1 juni 2013 kan een lidstaat bestaande en strengere met bijlage XVII verband houdende beperkingen van de vervaardiging, het in de handel brengen en het gebruik van een stof handhaven, mits van die beperkingen kennis is gegeven overeenkomstig het Verdrag. De Commissie stelt een overzicht van deze beperkingen op publiceert dit uiterlijk op 1 juni 2009.
HOOFDSTUK 2
Procedure voor beperkingen
```

### eu-reach-regulation-1907-2006 p-c36173b0c84fdfb4754a2c3a (context by lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227107, lk-f2b48a77-1bd6-4b01-88e7-5d4ba8227111)

```text
Artikel 68
Invoering van nieuwe beperkingen en wijziging van bestaande beperkingen
1.
Wanneer aan de vervaardiging, het gebruik of het in de handel brengen van stoffen een onaanvaardbaar risico voor de gezondheid van de mens of voor het milieu is verbonden dat een aanpak op Gemeenschapsniveau vereist, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure zodanig gewijzigd dat aan de vervaardiging, het gebruik of het in de handel brengen van de stoffen, als zodanig of in ►M3 mengsels ◄ of voorwerpen, nieuwe beperkingen worden gesteld of bestaande beperkingen van die bijlage worden gewijzigd volgens de procedure van de artikelen 69 tot en met 73. Voor een dergelijk besluit wordt rekening gehouden met het sociaaleconomische effect van de beperking, met inbegrip van de beschikbaarheid van alternatieven.
De eerste alinea is niet van toepassing op het gebruik van een stof als locatiegebonden geïsoleerd tussenproduct.
▼M3
2.
Voor een stof als zodanig, in een mengsel of in een voorwerp, die aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of giftig voor de voortplanting, categorie 1A of 1B, voldoet en die door consumenten zou kunnen worden gebruikt, en waarvoor de Commissie beperkingen op het gebruik door consumenten voorstelt, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure gewijzigd. De artikelen 69 tot en met 73 zijn niet van toepassing.
▼C1
```

