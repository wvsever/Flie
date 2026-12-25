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
  "seconds": 15.7,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.5,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-eec69d00-0933-4633-a142-a1ddb95bf4ae

- inputSha256: `d52724c875a2aa1f45e56273fa958305dbdd0432c4d4a16346e1ec87ffe461ed`
- dependencyDigests: `{"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5": "dc594cda3adf666db9f9846a2af19456ea8a35dc7ac4b10001e065d327d740fa"}`
- passages: eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (context), eu-ai-act-regulation-2024-1689/p-656e652d721d92eb40fd8512 (cited), eu-ai-act-regulation-2024-1689/p-05c4f8219beb25e4e766c489 (cited), eu-ai-act-regulation-2024-1689/p-7703580785ce574fb8a401e5 (context), eu-ai-act-regulation-2024-1689/p-bdeef1367d5a51839c3aade9 (cited), eu-ai-act-regulation-2024-1689/p-b7b97e893121fd2b1f539379 (context), eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context), eu-ai-act-regulation-2024-1689/p-b082dc361adc270efaf212cf (cited), eu-ai-act-regulation-2024-1689/p-0d6e21b258d8a0e163a3f02d (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eec69d00-0933-4633-a142-a1ddb95bf4ae","kind":"deadline","title":"AI Act Article 73(4), future rule (high-risk classification starts on 2 December 2027 for Annex III systems and on 2 August 2028 for Annex I systems): in the event of a person's death, the report must be made immediately once a causal link with the high-risk AI system is established or suspected, and at the latest ten days after awareness of the serious incident","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"het overlijden van een persoon of ernstige schade voor de gezondheid van een persoon;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b082dc361adc270efaf212cf","quote":"In afwijking van artikel 73 melden aanbieders van AI-systemen met een hoog risico die op grond van lid 1 van dit artikel onder de bevoegdheid van het AI-bureau vallen, elk ernstig incident aan het AI-bureau. Artikel 73, leden 2 tot en met 9, is van overeenkomstige toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e15","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e16","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e17","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht."}],"actor":{"text":"Provider of a high-risk AI system placed on the Union market.","evidenceIds":["e1"]},"action":{"text":"Reports it to the market surveillance authority of the Member State where the incident occurred.","evidenceIds":["e2","e1"]},"conditions":[{"text":"A person has died; death is a serious incident when an incident or malfunction of the AI system directly or indirectly leads to it (Article 3(49)(a)).","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Annex III systems whose provider is subject to Union legal instruments with equivalent reporting duties: reporting of serious incidents is limited to incidents under Article 3(49)(c), breach of Union-law obligations protecting fundamental rights (Article 73(9)). A death as such is then not reportable under this article.","evidenceIds":["e5","e6"]},{"text":"Systems that are safety components of devices, or are themselves devices, under Regulations (EU) 2017/745 and (EU) 2017/746: reporting is likewise limited to Article 3(49)(c) incidents and goes to the national competent authority designated for that purpose (Article 73(10)). A death as such is then not reportable under this article.","evidenceIds":["e7","e6"]},{"text":"Provider of a high-risk system for which the AI Office is competent under Article 75(1): it reports every serious incident to the AI Office instead; Article 73(2) to (9), including this time limit, applies accordingly (Article 75(1 bis)).","evidenceIds":["e8"]},{"text":"High-risk systems under Article 6(1) related to products under Annex I, section B: Article 73 is not among the provisions that apply to them (Article 2(2)).","evidenceIds":["e9"]},{"text":"Existing systems (Article 111(2)): where a high-risk system was placed on the market or put into service before the application date for Chapter III given in Article 113, the Regulation applies to its operators only if the design of the system is significantly changed from that date. Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e15","e16"]},{"text":"Article 111(2) does not cover the systems of Article 111(1): AI components of the large-scale IT systems set up under the acts in Annex X, placed on the market or put into service before 2 August 2027. These must be brought into line with the Regulation by 31 December 2030.","evidenceIds":["e15","e17"]}],"timing":[{"text":"Immediately after the provider or the deployer has established a causal link between the high-risk AI system and the serious incident, or as soon as it suspects one.","evidenceIds":["e2"]},{"text":"At the latest ten days after the date on which the provider or, where applicable, the deployer becomes aware of the serious incident.","evidenceIds":["e2"]},{"text":"Where necessary to ensure timely reporting, an initial incomplete report may be made, followed by a complete report (Article 73(5)).","evidenceIds":["e10"]},{"text":"The Regulation applies in general from 2 August 2026, and Article 73 is not among the listed exceptions. The high-risk classification rules of Article 6 apply only from 2 December 2027 (Annex III) or 2 August 2028 (Annex I) (Article 113).","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Serious harm to a person's health without death is also within Article 3(49)(a) but is not covered by paragraph 4. Reporting duties under other law, for example on accidents at work, are separate and were not examined.","UNKNOWN: how Article 73 operates before the classification rules of Article 6 apply to a system. Article 113 does not say so expressly; no conclusion is drawn here.","The general duty and the 15-day limit are in lk-3cda3b61-f1c4-474f-8cea-5184bca443e5; the staged dates in lk-a0e931a9-797c-4080-8aa1-289a836b9dc2. Article 73(6) (investigation after the report), Article 60(7) (testing in real-world conditions) and the deployer duty to inform the provider in Article 26(5) are not restated. The Commission guidance announced in Article 73(7) was not found in the archive or read. The text counts in days and does not say here how the period is calculated.","Read in the archived Dutch consolidated text of 27 July 2026 (source eu-ai-act-regulation-2024-1689). The amending Regulation (EU) 2026/1744 was read only through its effect in that text (mark M1); the authentic Official Journal texts are not archived and were not read. No classification of Flie is inferred.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","UNKNOWN: Article 111(2) refers to one application date for Chapter III, but Article 113 gives that chapter more than one. The archived text does not say in words which date counts for which system."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f","evidenceIds":["e2"],"note":"Successor for Article 73(4): ten-day limit in the event of death."},{"type":"EXCEPTION_TO","target":"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5","evidenceIds":["e2"],"note":"Same report as in that record; this time limit applies notwithstanding the general limit of Article 73(2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e12","e13","e14"],"note":"Future rule. Article 73 itself applies from the general date, 2 August 2026 (Article 113, second paragraph), but this duty needs a high-risk AI system, and the rules that classify systems as high-risk apply only from 2 December 2027 (Annex III systems) and 2 August 2028 (Annex I systems). The record covers both groups, so the later date is given: for Annex III systems the duty already applies from 2 December 2027. Whether Article 73 has any effect before then is uncertain; Article 113 does not say so."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127

- inputSha256: `9e2dfbd7d66deb22c09131f3cedcb83c29e317e817addff61935dd515714f8f2`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a8fe715aecd682c2e244ff4c (context), eu-ai-act-regulation-2024-1689/p-a541e76706b7ad19b0997f8e (cited), eu-ai-act-regulation-2024-1689/p-4cc7f8aff8b9a906be978915 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127","kind":"obligation","title":"AI Act Article 86, future rule (high-risk classification of Annex III systems starts on 2 December 2027): right of an affected person to an explanation of an individual decision that a deployer takes on the basis of a high-risk AI system","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Elke getroffen persoon op wie een besluit van toepassing is dat door de gebruiksverantwoordelijke wordt genomen op basis van de output van een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van systemen die in punt 2 van die bijlage zijn vermeld, en dat rechtsgevolgen heeft voor die persoon, of op deze op vergelijkbare wijze aanzienlijke invloed heeft die hij of zij als nadelige gevolgen voor zijn of haar gezondheid, veiligheid of grondrechten beschouwt, heeft het recht om van de gebruiksverantwoordelijke duidelijke, inhoudelijke uitleg te verkrijgen bij de rol van het AI-systeem in de besluitvormingsprocedure en de voornaamste elementen van het genomen besluit."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Lid 1 is niet van toepassing op het gebruik van AI-systemen waarvoor uitzonderingen op of beperkingen van de verplichting krachtens dat lid voortvloeien uit het Unierecht of het nationale recht in naleving van het Unierecht."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Dit artikel is enkel van toepassing voor zover het Unierecht niet anderszins in het in lid 1 bedoelde recht voorziet."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht."}],"actor":{"text":"Affected person subject to a deployer decision within article 86; deployer supplies the explanation.","evidenceIds":["e1"]},"action":{"text":"Entitled to clear meaningful explanation of the AI system's role and the main elements of the decision.","evidenceIds":["e1"]},"conditions":[{"text":"Decision based on Annex III high-risk AI output, excluding point 2; legal effects or similarly significant influence perceived as adverse to health, safety or fundamental rights.","evidenceIds":["e1"]}],"exceptions":[{"text":"Exceptions or limitations under Union law or compatible national law.","evidenceIds":["e2"]},{"text":"Applies only to extent Union law does not otherwise provide this right.","evidenceIds":["e3"]},{"text":"Existing systems (Article 111(2)): where a high-risk system was placed on the market or put into service before the application date for Chapter III given in Article 113, the Regulation applies to its operators only if the design of the system is significantly changed from that date. Providers and deployers of high-risk systems intended for use by public authorities must in any case take the necessary steps to comply by 2 August 2030.","evidenceIds":["e7","e8"]},{"text":"Article 111(2) does not cover the systems of Article 111(1): AI components of the large-scale IT systems set up under the acts in Annex X, placed on the market or put into service before 2 August 2027. These must be brought into line with the Regulation by 31 December 2030.","evidenceIds":["e7","e9"]}],"timing":[{"text":"The Regulation applies in general from 2 August 2026, and Article 86 is not among the exceptions listed in Article 113. The rules that classify Annex III systems as high-risk (Article 6(2)) apply only from 2 December 2027.","evidenceIds":["e4","e6","e5"]}],"limitations":["Archived consolidated text of 27 July 2026; verify articles 2, 3, 6, 113, annexes, authentic amendments and role-specific applicability. No classification of Flie as a high-risk AI system is inferred.","UNKNOWN: whether Article 86 has any effect before the classification rules of Article 6 apply on 2 December 2027. Article 113 does not say so expressly.","UNKNOWN: Article 111(2) refers to one application date for Chapter III, but Article 113 gives that chapter more than one. The archived text does not say in words which date counts for which system.","Research proposition, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-12-02","evidenceIds":["e4","e5","e6"],"note":"Future rule. Article 86 itself applies from the general date, 2 August 2026 (Article 113, second paragraph), but the right concerns only Annex III high-risk systems, and the rules that classify those as high-risk (Article 6(2)) apply only from 2 December 2027. Whether the right has any effect before then is uncertain; Article 113 does not say so."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5e1340aa-ccf4-414d-87b2-84c34978b92d

- inputSha256: `e8785b3a1bc2417b79193d67e4a9d486ce48356da2565aef310b922e7af1f2fc`
- dependencyDigests: `{"lk-64395198-ff1a-4756-92a3-2a572d84805d": "eeda83c9096c059a728e2d41d321f74c5147d94d22fd406a44200d25588aeddc"}`
- passages: various-fiscal-provisions-act-2026-02-10/p-d290849426d5773018517fa4 (cited), various-fiscal-provisions-act-2026-02-10/p-d82bff811c87c3cfe1073acb (cited), various-fiscal-provisions-act-2026-02-10/p-0a94ea750d7587eab7351c81 (context), various-fiscal-provisions-act-2026-02-10/p-11cc97f496b772ab84fd1b2c (cited), various-fiscal-provisions-act-2026-02-10/p-9e374a029eb86db7af28051a (context), mobility-greening-act-2021-11-25/p-cecee296d6ca5514a7d8f976 (context), mobility-greening-act-2021-11-25/p-37c7aa3c12a3d7aa86d4663e (cited), mobility-greening-act-2021-11-25/p-8832d3d73d7c94e5d337e77e (context), mobility-greening-act-2021-11-25/p-cb56690c50b409575ef277d4 (context), mobility-greening-act-2021-11-25/p-0e24ddbdf2027d887a039dff (cited), mobility-greening-act-2021-11-25/p-c094adee9861fd745f8279e1 (context), various-fiscal-provisions-act-2026-02-10/p-8aa6d1345de630f7de00e4de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e1340aa-ccf4-414d-87b2-84c34978b92d","kind":"financial","title":"ITC 1992 art. 550, fourth paragraph, only for taxable periods starting from 1 January 2026 and before 1 January 2027 (25 pct. applies after that): the deduction rate for car costs of vehicles bought, leased or hired from 1 July 2023 to 31 December 2025 is at most 50 pct., unless the vehicle emits no CO2","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025 kan het overeenkomstig het eerste lid vastgestelde tarief niet hoger zijn dan 50 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot"},{"id":"e2","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-11cc97f496b772ab84fd1b2c","quote":"De artikelen 56 tot 58 hebben uitwerking vanaf 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026."},{"id":"e3","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-37c7aa3c12a3d7aa86d4663e","quote":"4° in het vierde lid worden de woorden \"50 pct.\" vervangen door de woorden \"25 pct.\";"},{"id":"e4","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-0e24ddbdf2027d887a039dff","quote":"Artikel 11, 4°, treedt in werking op 1 januari 2027 en is van toepassing vanaf het aanslagjaar 2028 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2027."},{"id":"e5","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"In afwijking van het eerste en vierde lid, indien het een in artikel 36, § 2, tiende lid, bedoeld oplaadbaar hybridevoertuig betreft dat is aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025, zijn de beroepskosten met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:"},{"id":"e6","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"a) met betrekking tot elektriciteitskosten: 100 pct.;"},{"id":"e7","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"b) wat de benzine- of dieselkosten betreft: tegen het overeenkomstig het vierde lid vastgestelde percentage;"},{"id":"e8","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"c) wat de andere kosten betreft: tegen het percentage bepaald door de in het eerste lid bedoelde formule. Dit percentage mag niet hoger zijn dan 75 pct., tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan 100 pct."},{"id":"e9","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d290849426d5773018517fa4","quote":"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."}],"actor":{"text":"A taxpayer deducting professional costs of an ITC art. 65 vehicle bought, leased or hired from 1 July 2023 to 31 December 2025.","evidenceIds":["e1"]},"action":{"text":"May not deduct those costs at more than 50 pct., even where the formula of the first paragraph gives a higher rate.","evidenceIds":["e1"]},"exceptions":[{"text":"The cap does not apply to a vehicle that emits no CO2.","evidenceIds":["e1"]},{"text":"Plug-in hybrids (ITC art. 36, § 2, tenth paragraph) acquired in the same period: the fifth paragraph derogates from this cap for electricity costs (100 pct.) and for costs other than electricity, petrol and diesel (formula rate, at most 75 pct., or 100 pct. where the vehicle emits at most 50 g CO2/km). For petrol and diesel costs it refers back to the fourth paragraph, so the cap stays. This derogation falls away where art. 198bis ITC applies (next point).","evidenceIds":["e5","e6","e7","e8"]},{"text":"Limit on that derogation: art. 198bis ITC, as replaced by art. 57 of the Act of 10 February 2026, reads that art. 66, § 1/1, and art. 550, third and fifth paragraphs, do not apply. It does not mention the fourth paragraph. Read together, where art. 198bis applies the 50 pct. cap covers all costs of such a plug-in hybrid, electricity included.","evidenceIds":["e9","e5","e1"]}],"timing":[{"text":"Applies from assessment year 2027 linked to a taxable period starting on or after 1 January 2026.","evidenceIds":["e2"]},{"text":"Ends for taxable periods starting on or after 1 January 2027 (assessment year 2028), when the words 50 pct. are replaced by 25 pct.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Maximum 50 pct.","evidenceIds":["e1"]}],"limitations":["Archived texts: art. 550 of the Income Tax Code 1992 (ITC) as replaced by art. 58 of the Act of 10 February 2026 (various-fiscal-provisions-act-2026-02-10), and arts. 11 and 12 of the consolidated Act of 25 November 2021 (mobility-greening-act-2021-11-25). Dutch text only; the French text was not compared.","Split on 25 December 2026 from the compound record lk-8f265af6-6cb0-4886-81ef-917736f32785, which joined rules of art. 550 with different periods.","UNKNOWN: art. 11 of the Act of 25 November 2021 was written for art. 550 as inserted by art. 10 of that Act. Art. 58 of the Act of 10 February 2026 later replaced art. 550 and does not mention art. 11. The paragraphs and words that art. 11 changes are still in the same place in the replaced text, but no consolidated art. 550 for income year 2027 or later is archived that confirms the result.","The 2026 text says 'tot 31 december 2025', where the version of the Act of 18 December 2025 said 'tot en met 31 december 2025'. The first paragraph covers vehicles acquired 'vóór 1 januari 2026'. Whether 31 December 2025 itself is included in 'tot' is not settled by the archived texts.","The formula and the 0 pct. rate without emission data are in lk-64395198-ff1a-4756-92a3-2a572d84805d. Only where art. 198bis ITC does not apply do plug-in hybrids have separate rates per type of cost: petrol and diesel (lk-997fd237-071c-4dd4-b27a-1b3f316551a1, this cap), electricity (lk-957f63b6-ea62-4d72-b0a0-3fd8c836424b) and other costs (lk-8b9d0a23-0530-4a95-8ff3-5f53b8cecf58).","UNKNOWN: which taxpayers art. 198bis covers. The archived article does not name them and its heading in the Code is not archived. Its number points to the corporate-tax part of the Code, which would mean that a company subject to corporate tax cannot use the separate plug-in hybrid rates, but the archive does not confirm this. A company should have this checked before it applies the separate rates.","The 25 pct. cap for later taxable periods is in lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3.","Income-tax rule for the taxpayer's own return, not a payroll, reimbursement or mileage rate. Flie does not compute taxes. Not legal advice and not an executable rule; empty arrays do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8f265af6-6cb0-4886-81ef-917736f32785","evidenceIds":["e1"],"note":"Art. 550, fourth paragraph: 50 pct. cap."},{"type":"DEPENDS_ON","target":"lk-64395198-ff1a-4756-92a3-2a572d84805d","evidenceIds":["e1"],"note":"The cap limits the rate that results from the formula."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Art. 59 of the Act of 10 February 2026: with effect from 1 January 2026, from assessment year 2027 linked to a taxable period that starts on or after that date. The start of the taxable period decides, not the date of the cost."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3","e4"],"note":"Exclusive. Art. 11, 4°, replaces 50 pct. by 25 pct. from assessment year 2028 linked to a taxable period starting on or after 1 January 2027 (art. 12 of the Act of 25 November 2021). For a financial year that starts in 2026 and runs on into 2027, the 50 pct. cap still applies until that financial year ends."},"verifiedOn":"2026-12-25"}}
```

## lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3

- inputSha256: `d9356f5bc4ead481419c1a7389158dbf9b23dd911813e62eb2af908b8b8db04a`
- dependencyDigests: `{"lk-64395198-ff1a-4756-92a3-2a572d84805d": "eeda83c9096c059a728e2d41d321f74c5147d94d22fd406a44200d25588aeddc"}`
- passages: various-fiscal-provisions-act-2026-02-10/p-d290849426d5773018517fa4 (cited), various-fiscal-provisions-act-2026-02-10/p-d82bff811c87c3cfe1073acb (cited), various-fiscal-provisions-act-2026-02-10/p-0a94ea750d7587eab7351c81 (context), mobility-greening-act-2021-11-25/p-cecee296d6ca5514a7d8f976 (context), mobility-greening-act-2021-11-25/p-37c7aa3c12a3d7aa86d4663e (cited), mobility-greening-act-2021-11-25/p-8832d3d73d7c94e5d337e77e (context), mobility-greening-act-2021-11-25/p-cb56690c50b409575ef277d4 (cited), mobility-greening-act-2021-11-25/p-0e24ddbdf2027d887a039dff (cited), mobility-greening-act-2021-11-25/p-c094adee9861fd745f8279e1 (context), mobility-greening-act-2021-11-25/p-f2442ddfa06dc2013ea551e6 (context), various-fiscal-provisions-act-2026-02-10/p-8aa6d1345de630f7de00e4de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3","kind":"financial","title":"ITC 1992 art. 550, fourth paragraph, starting later: only for taxable periods starting from 1 January 2027 and before 1 January 2028, the deduction rate for car costs of vehicles bought, leased or hired from 1 July 2023 to 31 December 2025 is at most 25 pct., unless the vehicle emits no CO2","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025 kan het overeenkomstig het eerste lid vastgestelde tarief niet hoger zijn dan 50 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot"},{"id":"e2","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-37c7aa3c12a3d7aa86d4663e","quote":"4° in het vierde lid worden de woorden \"50 pct.\" vervangen door de woorden \"25 pct.\";"},{"id":"e3","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-0e24ddbdf2027d887a039dff","quote":"Artikel 11, 4°, treedt in werking op 1 januari 2027 en is van toepassing vanaf het aanslagjaar 2028 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2027."},{"id":"e4","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-37c7aa3c12a3d7aa86d4663e","quote":"2° het tweede en het vierde lid worden opgeheven;"},{"id":"e5","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-cb56690c50b409575ef277d4","quote":"Artikel 11, 1° tot 3°, 4° /1 en 5°]2, treedt in werking op 1 januari 2028 en is van toepassing vanaf het aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028."},{"id":"e6","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"In afwijking van het eerste en vierde lid, indien het een in artikel 36, § 2, tiende lid, bedoeld oplaadbaar hybridevoertuig betreft dat is aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025, zijn de beroepskosten met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:"},{"id":"e7","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"a) met betrekking tot elektriciteitskosten: 100 pct.;"},{"id":"e8","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"b) wat de benzine- of dieselkosten betreft: tegen het overeenkomstig het vierde lid vastgestelde percentage;"},{"id":"e9","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d82bff811c87c3cfe1073acb","quote":"c) wat de andere kosten betreft: tegen het percentage bepaald door de in het eerste lid bedoelde formule. Dit percentage mag niet hoger zijn dan 75 pct., tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan 100 pct."},{"id":"e10","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-d290849426d5773018517fa4","quote":"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."}],"actor":{"text":"A taxpayer deducting professional costs of an ITC art. 65 vehicle bought, leased or hired from 1 July 2023 to 31 December 2025.","evidenceIds":["e1"]},"action":{"text":"May not deduct those costs at more than 25 pct., even where the formula of the first paragraph gives a higher rate.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The cap does not apply to a vehicle that emits no CO2.","evidenceIds":["e1"]},{"text":"Plug-in hybrids (ITC art. 36, § 2, tenth paragraph) acquired in the same period: the fifth paragraph derogates from this cap for electricity costs (100 pct.) and for costs other than electricity, petrol and diesel (formula rate, at most 75 pct., or 100 pct. where the vehicle emits at most 50 g CO2/km). For petrol and diesel costs it refers back to the fourth paragraph, so the cap stays. This derogation falls away where art. 198bis ITC applies (next point).","evidenceIds":["e6","e7","e8","e9"]},{"text":"Limit on that derogation: art. 198bis ITC, as replaced by art. 57 of the Act of 10 February 2026, reads that art. 66, § 1/1, and art. 550, third and fifth paragraphs, do not apply. It does not mention the fourth paragraph. Read together, where art. 198bis applies the 25 pct. cap covers all costs of such a plug-in hybrid, electricity included.","evidenceIds":["e10","e6","e1"]}],"timing":[{"text":"Applies from assessment year 2028 linked to a taxable period starting on or after 1 January 2027.","evidenceIds":["e2","e3"]},{"text":"Ends for taxable periods starting on or after 1 January 2028 (assessment year 2029), when the fourth paragraph is repealed.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Maximum 25 pct.","evidenceIds":["e1","e2"]}],"limitations":["Archived texts: art. 550 of the Income Tax Code 1992 (ITC) as replaced by art. 58 of the Act of 10 February 2026 (various-fiscal-provisions-act-2026-02-10), and arts. 11 and 12 of the consolidated Act of 25 November 2021 (mobility-greening-act-2021-11-25). Dutch text only; the French text was not compared.","Split on 25 December 2026 from the compound record lk-8f265af6-6cb0-4886-81ef-917736f32785, which joined rules of art. 550 with different periods.","UNKNOWN: art. 11 of the Act of 25 November 2021 was written for art. 550 as inserted by art. 10 of that Act. Art. 58 of the Act of 10 February 2026 later replaced art. 550 and does not mention art. 11. The paragraphs and words that art. 11 changes are still in the same place in the replaced text, but no consolidated art. 550 for income year 2027 or later is archived that confirms the result.","The 2026 text says 'tot 31 december 2025', where the version of the Act of 18 December 2025 said 'tot en met 31 december 2025'. The first paragraph covers vehicles acquired 'vóór 1 januari 2026'. Whether 31 December 2025 itself is included in 'tot' is not settled by the archived texts.","The formula and the 0 pct. rate without emission data are in lk-64395198-ff1a-4756-92a3-2a572d84805d. Only where art. 198bis ITC does not apply do plug-in hybrids have separate rates per type of cost: petrol and diesel (lk-997fd237-071c-4dd4-b27a-1b3f316551a1, this cap), electricity (lk-957f63b6-ea62-4d72-b0a0-3fd8c836424b) and other costs (lk-8b9d0a23-0530-4a95-8ff3-5f53b8cecf58).","UNKNOWN: which taxpayers art. 198bis covers. The archived article does not name them and its heading in the Code is not archived. Its number points to the corporate-tax part of the Code, which would mean that a company subject to corporate tax cannot use the separate plug-in hybrid rates, but the archive does not confirm this. A company should have this checked before it applies the separate rates.","The 50 pct. cap for earlier taxable periods is in lk-5e1340aa-ccf4-414d-87b2-84c34978b92d. Which rate applies to these vehicles for taxable periods starting on or after 1 January 2028 is not worked out here.","Income-tax rule for the taxpayer's own return, not a payroll, reimbursement or mileage rate. Flie does not compute taxes. Not legal advice and not an executable rule; empty arrays do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8f265af6-6cb0-4886-81ef-917736f32785","evidenceIds":["e1"],"note":"Art. 550, fourth paragraph: 25 pct. cap."},{"type":"DEPENDS_ON","target":"lk-64395198-ff1a-4756-92a3-2a572d84805d","evidenceIds":["e1"],"note":"The cap limits the rate that results from the formula."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3"],"note":"Art. 11, 4°, enters into force on 1 January 2027 and applies from assessment year 2028 linked to a taxable period starting on or after that date (art. 12 of the Act of 25 November 2021). A financial year that starts in 2026 keeps the 50 pct. cap."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e4","e5"],"note":"Exclusive. Art. 11, 2°, repeals the fourth paragraph. This applies from assessment year 2029 linked to a taxable period starting on or after 1 January 2028 (art. 12 of the Act of 25 November 2021). For a financial year that starts before that date and runs on into 2028, this rule still applies until that financial year ends."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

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

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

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

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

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

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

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

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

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

### various-fiscal-provisions-act-2026-02-10 p-d290849426d5773018517fa4 (cited by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d, lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Art. 57. Artikel 198bis van hetzelfde Wetboek, vervangen bij de wet van 25 november 2021, wordt vervangen als volgt:
"De artikelen 66, § 1/1, en 550, derde en vijfde lid, zijn niet van toepassing."
```

### various-fiscal-provisions-act-2026-02-10 p-d82bff811c87c3cfe1073acb (cited by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d, lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Art. 58. Artikel 550 van hetzelfde Wetboek, ingevoegd bij de wet van 25 november 2021 en laatstelijk gewijzigd bij de wet van 18 december 2025, wordt vervangen als volgt:
"Art. 550. In afwijking van artikel 66, §§ 1 en 1/1, zijn de beroepskosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die zijn aangekocht, geleased of gehuurd vóór 1 januari 2026 aftrekbaar tegen een tarief vastgelegd door toepassing van de volgende formule: 120 pct. - (0,5 pct. * coëfficiënt * aantal gram CO2 per kilometer), waarbij de coëfficiënt wordt vastgesteld op 1 voor voertuigen met enkel een dieselmotor en op 0,95 voor andere voertuigen. Wanneer het voertuig is uitgerust met een aardgasmotor en een belastbaar vermogen heeft van minder dan 12 fiscale paardenkracht wordt de coëfficiënt verder verlaagd tot 0,90. Het tarief wordt afgerond tot de hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Voor de voertuigen aangekocht, geleased of gehuurd vóór 1 juli 2023 kan het overeenkomstig het eerste lid vastgestelde tarief niet lager zijn dan 50 pct., tenzij het een voertuig met een CO2-uitstoot van 200 gram per kilometer of meer betreft of een voertuig waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen, in welk geval het tarief 40 pct. bedraagt, noch hoger zijn dan 100 pct.
In afwijking van het tweede lid, bedraagt het overeenkomstig het eerste lid vastgestelde tarief voor de gedane of gedragen beroepskosten met betrekking tot het gebruik van vóór 1 januari 2018 aangekochte, geleasede of gehuurde voertuigen:
- minimum 75 pct. in aanslagjaar 2026;
- minimum 70 pct. in aanslagjaar 2027;
- minimum 65 pct. in aanslagjaar 2028;
- minimum 60 pct. in aanslagjaar 2029;
- minimum 55 pct. in aanslagjaar 2030;
- minimum 50 pct. vanaf aanslagjaar 2031.
Voor de voertuigen aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025 kan het overeenkomstig het eerste lid vastgestelde tarief niet hoger zijn dan 50 pct., tenzij het een voertuig betreft dat geen CO2 uitstoot, en bedraagt het tarief 0 pct. indien geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen.
In afwijking van het eerste en vierde lid, indien het een in artikel 36, § 2, tiende lid, bedoeld oplaadbaar hybridevoertuig betreft dat is aangekocht, geleased of gehuurd vanaf 1 juli 2023 tot 31 december 2025, zijn de beroepskosten met betrekking tot het gebruik van de bedoelde voertuigen, aftrekbaar tegen de volgende percentages:
a) met betrekking tot elektriciteitskosten: 100 pct.;
b) wat de benzine- of dieselkosten betreft: tegen het overeenkomstig het vierde lid vastgestelde percentage;
c) wat de andere kosten betreft: tegen het percentage bepaald door de in het eerste lid bedoelde formule. Dit percentage mag niet hoger zijn dan 75 pct., tenzij het voertuig maximum 50 gram CO2 per kilometer uitstoot. In dat laatste geval mag het vastgestelde percentage niet hoger zijn dan 100 pct.
Indien het in artikel 65 bedoelde voertuig een oplaadbaar hybridevoertuig is als bedoeld in artikel 36, § 2, tiende lid, dat uitgerust is met een elektrische batterij die een energiecapaciteit heeft van minder dan 0,5 kWh per 100 kilogram van het wagengewicht of een uitstoot heeft van meer dan 50 gram CO2 per kilometer of 75 gram indien de uitstoot berekend is volgens de Euro 6e-bis norm of een latere norm, dan is het in het eerste lid bedoelde in aanmerking te nemen CO2-uitstootgehalte gelijk aan dit van het overeenstemmende voertuig dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof. Indien er geen overeenstemmend voertuig bestaat dat uitsluitend voorzien is van een motor die gebruik maakt van dezelfde brandstof, wordt de uitstootwaarde vermenigvuldigd met 2,5. Voor de berekening van de energiecapaciteit, wordt het verkregen resultaat afgerond tot de hogere of lagere tiende, naargelang het cijfer van de honderdsten al dan niet 5 bereikt.
Het in het eerste lid vastgestelde tarief kan niet hoger zijn dan 50 pct. voor wat betreft de benzine- of dieselkosten met betrekking tot het gebruik van een vanaf 1 januari 2023 tot 30 juni 2023 aangekocht, geleased of gehuurd oplaadbaar hybridevoertuig.
In afwijking van het eerste lid en van artikel 66, §§ 1 en 1/1, zijn de minderwaarden met betrekking tot de in het eerste lid bedoelde voertuigen als beroepskosten aftrekbaar tot de in procenten uitgedrukte verhouding tussen de som van de vóór de verkoop fiscaal aangenomen afschrijvingen, voor elk belastbaar tijdperk beperkt tot 100 pct., en de som van de geboekte afschrijvingen voor de overeenstemmende belastbare tijdperken.
De Koning bepaalt wat moet worden verstaan onder overeenstemmend voertuig.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de in het eerste lid bedoelde coëfficiënt van toepassing voor voertuigen uitgerust met een aardgasmotor en met een belastbaar vermogen van minder dan 12 fiscale paardenkracht verlagen tot minimum 0,75, en de in het zesde lid bedoelde minimale energiecapaciteit verhogen tot maximaal 2,1 kWh per 100 kilogram van het wagengewicht.
```

### various-fiscal-provisions-act-2026-02-10 p-0a94ea750d7587eab7351c81 (context by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d, lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Het zesde lid is niet van toepassing voor de hybride- voertuigen die worden aangekocht vóór 1 januari 2018.".
```

### various-fiscal-provisions-act-2026-02-10 p-11cc97f496b772ab84fd1b2c (cited by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d)

```text
Art. 59. De artikelen 56 tot 58 hebben uitwerking vanaf 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026.
```

### various-fiscal-provisions-act-2026-02-10 p-9e374a029eb86db7af28051a (context by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken: K56-1127 Integraal verslag: 5 februari 2026
```

### mobility-greening-act-2021-11-25 p-cecee296d6ca5514a7d8f976 (context by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d, lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Het zesde lid is niet van toepassing voor de hybridevoertuigen die worden aangekocht vóór 1 januari 2018."]1
----------
(1)<W 2025-12-18/06, art. 26, 005; Inwerkingtreding : 09-01-2026>
```

### mobility-greening-act-2021-11-25 p-37c7aa3c12a3d7aa86d4663e (cited by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d, lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Art. 11.In artikel 550 van hetzelfde Wetboek, ingevoegd bij artikel 10, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "vóór 1 januari 2026" vervangen door de woorden "vóór 1 juli 2023" en wordt de laatste zin aangevuld met de woorden "en kan niet lager zijn dan 50 pct., tenzij het een voertuig met een CO2-uitstoot van 200 gram per kilometer of meer betreft of een voertuig waarvan geen gegevens met betrekking tot het CO2-uitstootgehalte beschikbaar zijn bij de Dienst voor Inschrijvingen van Voertuigen, in welk geval het tarief 40 pct. bedraagt, noch hoger zijn dan 100 pct.";
2° het tweede en het vierde lid worden opgeheven;
3° in het vroegere derde lid, dat het tweede lid wordt, worden de woorden "het tweede lid" vervangen door de woorden "het eerste lid";
4° in het vierde lid worden de woorden "50 pct." vervangen door de woorden "25 pct.";
[1 4° /1 in het vroegere vijfde lid, dat het derde lid wordt, worden de woorden "In afwijking van het eerste en vierde lid" vervangen door de woorden "In afwijking van het eerste lid", en wordt de bepaling onder b) opgeheven;"]1
5° [1 in het vroegere tiende en elfde lid, die het achtste en negende lid worden, worden de woorden "zesde lid" telkens vervangen door de woorden "vierde lid"]1.
----------
(1)<W 2025-12-18/06, art. 27, 005; Inwerkingtreding : 09-01-2026>
```

### mobility-greening-act-2021-11-25 p-8832d3d73d7c94e5d337e77e (context by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d, lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Art. 12.Artikel 2, 1°, heeft uitwerking met ingang van 1 januari 2020 en is van toepassing vanaf het aanslagjaar 2021 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2020.
```

### mobility-greening-act-2021-11-25 p-cb56690c50b409575ef277d4 (cited by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d, lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Artikel 3, 9°, treedt in werking op 1 januari 2030.
De artikelen 4, 1°, [1 6, 2° en 8°]1, 7, 2°, [1 8, 2° en 8°]1, en 9, 2°, treden in werking op 1 januari 2027.
De artikelen 4, 2°, 6, 3°, en 8, 3°, treden in werking op 1 januari 2028.
De artikelen 4, 3°, 6, 4°, en 8, 4°, treden in werking op 1 januari 2029.
De artikelen 4, 4°, 6, 5°, en 8, 5°, treden in werking op 1 januari 2030.
De artikelen 4, 5°, 6, 6°, en 8, 6°, treden in werking op 1 januari 2031.
[2 Artikel 11, 1° tot 3°, 4° /1 en 5°]2, treedt in werking op 1 januari 2028 en is van toepassing vanaf het aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028.
```

### mobility-greening-act-2021-11-25 p-0e24ddbdf2027d887a039dff (cited by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d, lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Artikel 11, 4°, treedt in werking op 1 januari 2027 en is van toepassing vanaf het aanslagjaar 2028 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2027.
----------
(1)<W 2022-07-05/03, art. 47, 003; Inwerkingtreding : 25-07-2022>
(2)<W 2025-12-18/06, art. 28, 005; Inwerkingtreding : 09-01-2026>
HOOFDSTUK 2. - Verhoogde kostenaftrek voor laadstations voor elektrische wagens
```

### mobility-greening-act-2021-11-25 p-c094adee9861fd745f8279e1 (context by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d, lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Art. 13. In titel II, hoofdstuk II, afdeling IV, onderafdeling 3, onderdeel A, van het Wetboek van de inkomstenbelastingen 1992 wordt een artikel 64quater ingevoegd, luidende:
"Art. 64quater. De afschrijvingen met betrekking tot in nieuwe staat verkregen of tot stand gebrachte laadstations voor elektrische wagens die publiek toegankelijk zijn, zijn aftrekbaar:
- ten belope van 200 pct. voor afschrijvingen met betrekking tot investeringen gedaan in de periode van 1 september 2021 tot 31 december 2022;
- ten belope van 150 pct. voor afschrijvingen met betrekking tot investeringen gedaan in de periode van 1 januari 2023 tot 31 augustus 2024.
De in het eerste lid bedoelde verhoogde aftrek is van toepassing:
- slechts wanneer het laadstation lineair over minstens vijf belastbare tijdperken wordt afgeschreven;
- slechts wanneer voor de uitgaven met betrekking tot het laadstation geen aanspraak wordt gemaakt op de in artikel 69, § 1, eerste lid, 2°, e), bedoelde investeringsaftrek voor elektrische laadinfrastructuur;
- ten vroegste vanaf het aanslagjaar verbonden met het belastbaar tijdperk in de loop waarvan het laadstation operationeel en publiek toegankelijk is;
- wat de daaropvolgende aanslagjaren betreft, slechts voor deze verbonden met een belastbaar tijdperk waarvoor gedurende het hele tijdperk aan de in het derde lid, eerste streepje, bedoelde voorwaarde is voldaan, zonder rekening te houden met ontoegankelijkheden veroorzaakt buiten de wil van de belastingplichtige om.
Voor de toepassing van dit artikel wordt een laadstation als publiek toegankelijk beschouwd wanneer het:
- ten minste gedurende de gangbare openingstijden, dan wel sluitingstijden van de onderneming vrij toegankelijk is voor elke derde; en
- binnen de door de Koning vastgestelde termijn aangemeld is bij de Federale overheidsdienst Financiën.
Enkel laadstations die via een gestandaardiseerd protocol digitaal gekoppeld kunnen worden met een beheerssysteem, met inbegrip van die van derde partijen tegen uiterlijk 1 januari 2023, dat de laadtijd en het laadvermogen van het laadstation kan sturen en waarbij deze verbinding vrij ter beschikking wordt gesteld van de gebruikers komen voor deze verhoogde aftrek in aanmerking. Het bovenvermelde gestandaardiseerd protocol moet ofwel van het type OCPP zijn, ofwel een eigen protocol waarvan de beschrijving in de technische documentatie van het laadstation is opgenomen, ofwel van een andere internationale standaard die voor deze connectie ontwikkeld wordt. Het type connectie wordt bij de technische specificaties van het laadstation vermeld.
Het aftrekbare bedrag per belastbaar tijdperk wordt bekomen door het normale bedrag van de afschrijvingen van dat tijdperk met, naargelang het geval, 100 pct. of 50 pct. te verhogen.
In het kader van de in het derde lid, tweede streepje, bedoelde aanmelding, geeft de belastingplichtige aan de Federale Overheidsdienst Financiën de toestemming om het laadstation te laten vermelden op de webstek van het Europese observatorium voor alternatieve brandstoffen (eafo.eu). De Koning bepaalt de vorm van de in het derde lid, tweede streepje, bedoelde aanmelding en de gegevens die ze bevat evenals de manier waarop de hiervoor vermelde toestemming wordt verleend.
De afschrijvingen die overeenkomstig het vijfde lid worden aanvaard bovenop de aanschaffings- of beleggingswaarde van de in het eerste lid bedoelde laadstations, komen niet in aanmerking voor het bepalen van de latere meerwaarden en minderwaarden op die laadstations.".
```

### various-fiscal-provisions-act-2026-02-10 p-8aa6d1345de630f7de00e4de (context by lk-5e1340aa-ccf4-414d-87b2-84c34978b92d, lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Art. 56. In artikel 66 van het Wetboek van de inkomstenbelastingen 1992, vervangen bij de wet van 6 juli 1994 en laatstelijk gewijzigd bij de wet van 18 december 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden "Paragraaf 1 en artikel 550 zijn niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
2° in paragraaf 3 worden de woorden "in paragraaf 1 en in artikel 550" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
3° in paragraaf 4 worden de woorden "In afwijking van paragraaf 1 van dit artikel en artikel 550" vervangen door de woorden "In afwijking van paragrafen 1 en 1/1 van dit artikel en artikel 550".
```

### mobility-greening-act-2021-11-25 p-f2442ddfa06dc2013ea551e6 (context by lk-9dcc1211-b620-4c89-826f-6cfaf8cfa7d3)

```text
Artikel 3, 1° tot 4°, treedt in werking op 1 januari 2025 en is van toepassing vanaf het aanslagjaar 2026 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2025.
De artikelen 3, 5° tot 8°, 5, [1 6, 1° en 7°]1, 7, 1°, [1 8, 1° en 7°]1, 9, 1°, en 10 treden in werking op 1 januari 2026 en zijn van toepassing vanaf het aanslagjaar 2027 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2026.
```

