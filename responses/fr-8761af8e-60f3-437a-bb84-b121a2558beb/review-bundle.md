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
  "seconds": 9.8,
  "detail": "run by the remote factory executor at 84f03d59ccb6235d9b52f3d41c6c0dccec2cd2f0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 84f03d59ccb6235d9b52f3d41c6c0dccec2cd2f0"
 }
]
```

## lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262

- inputSha256: `4edcbb8f588ef5e63dd7cb4ff71a134c6ff78852d854a39f8bfdc9187367c7aa`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-32b0234a62f79f82921db7d8 (cited), dangerous-goods-royal-decree-2009/p-3576dd0f9a8c05921afaa9f2 (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262","kind":"prohibition","title":"Royal decree of 28 June 2009 on dangerous goods, Art. 4: dangerous goods are not carried where the ADR prohibits it, except under the Chapter IV derogations; the rail (RID) part was repealed from 7 December 2017","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-32b0234a62f79f82921db7d8","quote":"Met uitzondering van de afwijkingen in hoofdstuk IV, worden gevaarlijke goederen niet vervoerd wanneer dat is verboden door het RID of het ADR."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-32b0234a62f79f82921db7d8","quote":"Onverminderd de algemene regels inzake markttoegang of de algemeen toepasselijke regels op het vervoer van goederen, is de toestemming voor het vervoer van gevaarlijke goederen, onderworpen aan de naleving van de voorwaarden van het RID of het ADR en van de bepalingen opgenomen in dit besluit."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Art. 16.Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-32b0234a62f79f82921db7d8","quote":"Art. 4_BRUSSELS_HOOFDSTEDELIJK_GEWEST.\n[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"}],"actor":{"text":"Art. 4 is worded in the passive and names no addressee. Art. 16 contains a related prohibition for the consignor, the forwarding agent, the transport commission agent, the carrier and the driver of the vehicle.","evidenceIds":["e1","e3"]},"action":{"text":"Dangerous goods are not carried when the RID or the ADR prohibits it. For the present reading only the ADR (road) part remains; see the exceptions.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Separate rule in the second paragraph, not a condition of the prohibition: permission to carry dangerous goods is subject to compliance with the conditions of the RID or the ADR and with this decree, without prejudice to the general rules on market access and on the carriage of goods.","evidenceIds":["e2"]}],"exceptions":[{"text":"Derogations in Chapter IV of the decree.","evidenceIds":["e1"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then this archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows Art. 4 as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). It prints no version dates. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The archive shows no separate Flemish or Walloon version of this article, only the Brussels repeal; the Brussels rules that replaced it are not archived and were not read. The royal decree of 2 November 2017 on rail transport is not archived; only the title note about it was read. ADR and RID are not archived and were not read.","\"Dangerous goods\" has the restricted meaning of Art. 1, 9°, and Art. 2 excludes some transport; both are stated in lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9. The separate derogations of Chapter IV and the rest of Art. 16 are not restated here. Not an instruction for handling or transporting goods.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the rail repeal and the Brussels repeal are quoted, the second paragraph is marked as a separate rule, and the actor no longer claims that Art. 4 names the transport participants. Not yet independently reviewed."]}
```

## lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e

- inputSha256: `8cd45106f94491c93fa22137888dff9d57e59d08d7d134029bab6dd6e8096519`
- dependencyDigests: `{"lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537": "2f0860aa63e789e48509138abe746fbb88ef34d549701e715e1ea67b19dcc27f", "lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "6f43649151e8e8371ed6531f8ebfc24f7baa0bd164eba9442197608864f3d27f"}`
- passages: dangerous-goods-royal-decree-2009/p-d5bb16d5b3a3ef3b79f33a92 (context), dangerous-goods-royal-decree-2009/p-43610a61a2fdbf902244602e (cited), dangerous-goods-royal-decree-2009/p-416017f1609beaba3e506541 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, Art. 20: when a road tank (not for class 2 goods) is checked or inspected again after a negative result, the same institution must do it","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Wanneer de nazichten of de keuringen opnieuw plaatsvinden, dienen deze door dezelfde instelling te worden uitgevoerd."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Indien, voor de vaste of afneembare tanks bestemd voor het vervoer over de weg van andere gevaarlijke goederen dan die van klasse 2, de resultaten van de nazichten of van de keuringen die door een erkende instelling op een tank worden uitgevoerd negatief zijn, brengt deze de gemachtigde van de Minister hiervan op de hoogte."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Art. 20_BRUSSELS_HOOFDSTEDELIJK_GEWEST.\n[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"}],"actor":{"text":"The institution that carried out the earlier check or inspection. The text is in the passive and does not name who must have the tank rechecked; the rule thereby also limits that person's choice of institution.","evidenceIds":["e1","e2"]},"action":{"text":"The repeated checks or inspections must be carried out by the same institution.","evidenceIds":["e1"]},"conditions":[{"text":"The tank is a fixed or removable tank intended for the carriage by road of dangerous goods other than those of class 2.","evidenceIds":["e2"]},{"text":"The checks or inspections take place again. Read together with the first paragraph, this means after negative results.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows Art. 20 as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e3"]}],"limitations":["The text does not itself order a new check or set a time limit for it, and does not say what happens if the same institution is no longer recognised or available. The link to an earlier negative result is a reading of the two paragraphs together; the second paragraph does not repeat it.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). It prints no version dates. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The archive shows no separate Flemish or Walloon version of this article, only the Brussels repeal; the Brussels rules that replaced it are not archived and were not read. The royal decree of 2 November 2017 on rail transport is not archived; only the title note about it was read. ADR and RID are not archived and were not read.","The rail repeal shown in the title note of the decree (from 7 December 2017) does not affect this article, which concerns road tanks only. Not an instruction for handling or transporting goods.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): created as an atomic successor of lk-9617c33c-aec5-4780-a530-76ea183da52f, which joined the notice of negative results with the rule on repeat checks. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9617c33c-aec5-4780-a530-76ea183da52f","evidenceIds":["e1"],"note":"Successor for Art. 20, second paragraph: repeat checks by the same institution."},{"type":"DEPENDS_ON","target":"lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537","evidenceIds":["e1"],"note":"The repeat check follows the negative result dealt with in that record."},{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e2"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\"."}]}
```

## lk-617d7841-2697-495a-ba4d-e642b3b1e8e0

- inputSha256: `14f66a4a579199022ea003e9ae604382450b3b0e1618406290defc604358e1db`
- dependencyDigests: `{"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5": "fb6ce181e8873c3500350b21334a3e2d815869550d41497d681d6a54c4c4a7ef"}`
- passages: eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (context), eu-ai-act-regulation-2024-1689/p-656e652d721d92eb40fd8512 (cited), eu-ai-act-regulation-2024-1689/p-05c4f8219beb25e4e766c489 (cited), eu-ai-act-regulation-2024-1689/p-7703580785ce574fb8a401e5 (context), eu-ai-act-regulation-2024-1689/p-bdeef1367d5a51839c3aade9 (cited), eu-ai-act-regulation-2024-1689/p-b7b97e893121fd2b1f539379 (context), eu-ai-act-regulation-2024-1689/p-015b2cae79a8fbfe893a95e1 (cited), eu-ai-act-regulation-2024-1689/p-cca9b2cd66b1202351ab0de7 (context), eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context), eu-ai-act-regulation-2024-1689/p-b082dc361adc270efaf212cf (cited), eu-ai-act-regulation-2024-1689/p-0d6e21b258d8a0e163a3f02d (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-617d7841-2697-495a-ba4d-e642b3b1e8e0","kind":"deadline","title":"AI Act Article 73(3): a widespread infringement, or a serious incident that seriously and irreversibly disrupts critical infrastructure, must be reported immediately and at the latest two days after awareness","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Niettegenstaande lid 2 van dit artikel wordt bij een wijdverbreide inbreuk of een ernstig incident, zoals gedefinieerd in artikel 3, punt 49), b), de in lid 1 van dit artikel bedoelde melding onmiddellijk gedaan, doch uiterlijk twee dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van dat incident."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"een ernstige en onomkeerbare verstoring van het beheer of de exploitatie van kritieke infrastructuur;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-015b2cae79a8fbfe893a95e1","quote":"„wijdverbreide inbreuk”: alle handelingen of omissies die in strijd zijn met het Unierecht ter bescherming van de belangen van natuurlijke personen, waarbij:"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-015b2cae79a8fbfe893a95e1","quote":"schade is veroorzaakt of waarschijnlijk zal worden veroorzaakt aan de collectieve belangen van natuurlijke personen met verblijfplaats in ten minste twee andere lidstaten dan de lidstaat waar:"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-015b2cae79a8fbfe893a95e1","quote":"schade is veroorzaakt, wordt veroorzaakt of waarschijnlijk zal worden veroorzaakt aan de collectieve belangen van natuurlijke personen, en die gemeenschappelijke kenmerken hebben, waaronder dezelfde onrechtmatige praktijk of een inbreuk op hetzelfde belang, en die zich gelijktijdig voordoen en door dezelfde operator worden begaan in ten minste drie lidstaten;"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b082dc361adc270efaf212cf","quote":"In afwijking van artikel 73 melden aanbieders van AI-systemen met een hoog risico die op grond van lid 1 van dit artikel onder de bevoegdheid van het AI-bureau vallen, elk ernstig incident aan het AI-bureau. Artikel 73, leden 2 tot en met 9, is van overeenkomstige toepassing."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding."},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e15","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e16","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e17","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Provider of a high-risk AI system placed on the Union market.","evidenceIds":["e1"]},"action":{"text":"Reports it to the market surveillance authority of the Member State where the incident occurred.","evidenceIds":["e2","e1"]},"conditions":[{"text":"The case is a widespread infringement, or a serious incident under Article 3(49)(b): a serious and irreversible disruption of the management or operation of critical infrastructure.","evidenceIds":["e2","e3","e4"]},{"text":"Widespread infringement (Article 3(61)): acts or omissions contrary to Union law protecting the interests of natural persons that harm or are likely to harm collective interests, either of persons residing in at least two Member States other than the one linked to the act, the provider or the infringing deployer, or, with common features and at the same time, by the same operator in at least three Member States.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Annex III systems whose provider is subject to Union legal instruments with equivalent reporting duties: reporting of serious incidents is limited to incidents under Article 3(49)(c), breach of Union-law obligations protecting fundamental rights (Article 73(9)). The two-day limit for critical-infrastructure incidents then does not apply under this article.","evidenceIds":["e8","e9"]},{"text":"Systems that are safety components of devices, or are themselves devices, under Regulations (EU) 2017/745 and (EU) 2017/746: reporting is likewise limited to Article 3(49)(c) incidents and goes to the national competent authority designated for that purpose (Article 73(10)). The two-day limit for critical-infrastructure incidents then does not apply under this article.","evidenceIds":["e10","e9"]},{"text":"Provider of a high-risk system for which the AI Office is competent under Article 75(1): it reports every serious incident to the AI Office instead; Article 73(2) to (9), including this time limit, applies accordingly (Article 75(1 bis)).","evidenceIds":["e11"]},{"text":"High-risk systems under Article 6(1) related to products under Annex I, section B: Article 73 is not among the provisions that apply to them (Article 2(2)).","evidenceIds":["e12"]}],"timing":[{"text":"Immediately, and at the latest two days after the provider or, where applicable, the deployer becomes aware of the incident.","evidenceIds":["e2"]},{"text":"Where necessary to ensure timely reporting, an initial incomplete report may be made, followed by a complete report (Article 73(5)).","evidenceIds":["e13"]},{"text":"The Regulation applies in general from 2 August 2026, and Article 73 is not among the listed exceptions. The high-risk classification rules of Article 6 apply only from 2 December 2027 (Annex III) or 2 August 2028 (Annex I) (Article 113).","evidenceIds":["e14","e15","e16","e17"]}],"limitations":["UNKNOWN: whether a widespread infringement must still be reported within two days where Article 73(9) or (10) limits reporting to Article 3(49)(c) incidents. Those paragraphs speak of serious incidents and do not mention widespread infringements.","UNKNOWN: how Article 73 operates before the classification rules of Article 6 apply to a system. Article 113 does not say so expressly; no conclusion is drawn here.","The general duty and the 15-day limit are in lk-3cda3b61-f1c4-474f-8cea-5184bca443e5; the staged dates in lk-a0e931a9-797c-4080-8aa1-289a836b9dc2. Article 73(6) (investigation after the report), Article 60(7) (testing in real-world conditions) and the deployer duty to inform the provider in Article 26(5) are not restated. The Commission guidance announced in Article 73(7) was not found in the archive or read. The text counts in days and does not say here how the period is calculated.","Read in the archived Dutch consolidated text of 27 July 2026 (source eu-ai-act-regulation-2024-1689). The amending Regulation (EU) 2026/1744 was read only through its effect in that text (mark M1); the authentic Official Journal texts are not archived and were not read. No classification of Flie is inferred.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): created as an atomic successor of lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f, which joined the two accelerated reporting deadlines. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f","evidenceIds":["e2"],"note":"Successor for Article 73(3): two-day limit."},{"type":"EXCEPTION_TO","target":"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5","evidenceIds":["e2"],"note":"Same report as in that record; this time limit applies notwithstanding the general limit of Article 73(2)."}]}
```

## lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0

- inputSha256: `1768949b71e6c7160e1e838a927c1221e5926c7a8dbfd70daa0806cbcfbe937a`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (cited), eu-ai-act-regulation-2024-1689/p-20153e11ac2ce5ce0a22e222 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0","kind":"definition","title":"AI Act Article 6(2) to (4): an Annex III system is high-risk unless it poses no significant risk and meets one of four conditions; a system that profiles natural persons is always high-risk","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt, onder meer doordat het de uitkomst van de besluitvorming niet wezenlijk beïnvloedt."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Een aanbieder die van mening is dat een in bijlage III bedoeld AI-systeem geen hoog risico inhoudt, documenteert zijn beoordeling voordat dat systeem in de handel wordt gebracht of in gebruik wordt gesteld. Die aanbieder is onderworpen aan de registratieverplichting van artikel 49, lid 2. Op verzoek van de nationale bevoegde autoriteiten verstrekt de aanbieder de documentatie van de beoordeling."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"De eerste alinea is van toepassing wanneer aan een van de volgende voorwaarden is voldaan:"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"het AI-systeem is bedoeld om een beperkte procedurele taak uit te voeren;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"het AI-systeem is bedoeld om het resultaat van een eerder voltooide menselijke activiteit te verbeteren;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"het AI-systeem is bedoeld om besluitvormingspatronen of afwijkingen van eerdere besluitvormingspatronen op te sporen en is niet bedoeld om de eerder voltooide menselijke beoordeling zonder behoorlijke menselijke toetsing te vervangen of te beïnvloeden, of"},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"het AI-systeem is bedoeld om een voorbereidende taak uit te voeren voor een beoordeling die relevant is voor de in bijlage III vermelde gebruiksgevallen."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7aca8284f01699e612a0c91d","quote":"Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Classification rule. The provider that considers its Annex III system not high-risk carries the documentation and registration duties of paragraph 4.","evidenceIds":["e1","e3"]},"action":{"text":"An AI system referred to in Annex III is high-risk (paragraph 2), unless the derogation of paragraph 3 applies.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The AI system is one referred to in Annex III.","evidenceIds":["e1"]}],"exceptions":[{"text":"Derogation (paragraph 3): an Annex III system is not high-risk when it poses no significant risk of harm to the health, safety or fundamental rights of natural persons, including by not materially influencing the outcome of decision-making.","evidenceIds":["e2"]},{"text":"The derogation applies only when at least one of these conditions is met: the system is intended (a) to perform a narrow procedural task; (b) to improve the result of a previously completed human activity; (c) to detect decision-making patterns or deviations from prior decision-making patterns, and is not meant to replace or influence the previously completed human assessment without proper human review; or (d) to perform a preparatory task for an assessment relevant to the Annex III use cases.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Limit on the derogation: an Annex III system that performs profiling of natural persons is always high-risk.","evidenceIds":["e9"]},{"text":"A provider that considers an Annex III system not high-risk must document its assessment before placing the system on the market or putting it into service, is subject to the registration duty of Article 49(2), and must provide the documentation at the request of the national competent authorities (paragraph 4).","evidenceIds":["e3"]}],"timing":[{"text":"Article 6, except paragraph 5, applies from 2 December 2027 to systems classified as high-risk under Article 6(2) and Annex III (Article 113, third paragraph, point (c)(i)).","evidenceIds":["e10","e11"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026 (source eu-ai-act-regulation-2024-1689). The amending Regulation (EU) 2026/1744 was read only through its effect in that text (mark M1); the authentic Official Journal texts are not archived and were not read. No classification of Flie is inferred.","Art. 111(2) has a transitional rule for high-risk systems placed on the market or put into service before the application date; it was read and is not restated here.","The Commission may add, change or delete the conditions of paragraph 3, second subparagraph, by delegated act (paragraphs 6 and 7), and must issue guidelines on this article (paragraph 5). No such act or guidelines were found in the archive or read. The Annex III list itself is not restated here.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the four alternative conditions, the profiling exclusion, the duties of paragraph 4 and the application date were added with quotations. Not yet independently reviewed."]}
```

## lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537

- inputSha256: `2f0860aa63e789e48509138abe746fbb88ef34d549701e715e1ea67b19dcc27f`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "6f43649151e8e8371ed6531f8ebfc24f7baa0bd164eba9442197608864f3d27f"}`
- passages: dangerous-goods-royal-decree-2009/p-d5bb16d5b3a3ef3b79f33a92 (context), dangerous-goods-royal-decree-2009/p-43610a61a2fdbf902244602e (cited), dangerous-goods-royal-decree-2009/p-416017f1609beaba3e506541 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (context), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (cited), dangerous-goods-royal-decree-2009/p-5c652b48b1a758614b20ee41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, Art. 20: a recognised institution informs the minister's delegate when its check or inspection of a road tank (not for class 2 goods) is negative","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Indien, voor de vaste of afneembare tanks bestemd voor het vervoer over de weg van andere gevaarlijke goederen dan die van klasse 2, de resultaten van de nazichten of van de keuringen die door een erkende instelling op een tank worden uitgevoerd negatief zijn, brengt deze de gemachtigde van de Minister hiervan op de hoogte."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d631ed0d495f6858076b7ea0","quote":"Art. 17. De Minister erkent de instellingen die gemachtigd zijn om de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, overeenstemmingsbeoordelingen uit te voeren"},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Art. 20_BRUSSELS_HOOFDSTEDELIJK_GEWEST.\n[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"}],"actor":{"text":"The recognised institution that carried out the check or inspection. The Minister recognises these institutions (Art. 17).","evidenceIds":["e1","e2"]},"action":{"text":"Informs the minister's delegate of the negative results.","evidenceIds":["e1"]},"conditions":[{"text":"The tank is a fixed or removable tank intended for the carriage by road of dangerous goods other than those of class 2.","evidenceIds":["e1"]},{"text":"The results of the checks or inspections that the institution carried out on the tank are negative.","evidenceIds":["e1"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows Art. 20 as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e3"]}],"limitations":["The text sets no time limit and no form for the notice. The notice is due whether or not the tank is checked again.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). It prints no version dates. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The archive shows no separate Flemish or Walloon version of this article, only the Brussels repeal; the Brussels rules that replaced it are not archived and were not read. The royal decree of 2 November 2017 on rail transport is not archived; only the title note about it was read. ADR and RID are not archived and were not read.","The rail repeal shown in the title note of the decree (from 7 December 2017) does not affect this article, which concerns road tanks only. Not an instruction for handling or transporting goods.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): created as an atomic successor of lk-9617c33c-aec5-4780-a530-76ea183da52f, which joined the notice of negative results with the rule on repeat checks. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9617c33c-aec5-4780-a530-76ea183da52f","evidenceIds":["e1"],"note":"Successor for Art. 20, first paragraph: notice of negative results."},{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e1"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\"."}]}
```

## lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9

- inputSha256: `6f43649151e8e8371ed6531f8ebfc24f7baa0bd164eba9442197608864f3d27f`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","kind":"definition","title":"Royal decree of 28 June 2009 on dangerous goods, Arts. 1, 9° and 2: scope of the decree, covering national and international transport including loading, unloading, transfer to another mode and necessary stops; the rail part was repealed from 7 December 2017","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :"},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"9° [1 gevaarlijke goederen \" : de in paragraaf 1.2.1 van het RID en het ADR als dusdanig gedefinieerde goederen die behoren tot de klassen 2, 3 behalve [2 UN-nummers]2 1204, 2059, 3343, 3357 en 3064, 4.1 behalve UNO-nummers 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 en 3344, 4.2, 4.3, 5.1 behalve [2 UN-nummers]2 1942, 2067, 2426 en 3375, 5.2, 6.1, 6.2, 8 en 9 behalve [2 UN-nummer]2 3268.]1"},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"[Koninklijk besluit betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen]"},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Art. 2_BRUSSELS_HOOFDSTEDELIJK_GEWEST.\n[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"}],"actor":{"text":"Scope rule without an addressee: it covers national and international transport of dangerous goods, originally by road or rail; for the present reading by road only, see the exceptions.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Unless expressly provided otherwise, the decree applies to that transport, including loading and unloading, transfer from or to another transport mode and the necessary stops during the transport.","evidenceIds":["e1"]},"conditions":[{"text":"\"Dangerous goods\" has a restricted meaning (Art. 1, 9°): goods defined as such in 1.2.1 of the RID and the ADR that belong to class 2; class 3 except UN 1204, 2059, 3343, 3357 and 3064; class 4.1 except UN 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 and 3344; classes 4.2 and 4.3; class 5.1 except UN 1942, 2067, 2426 and 3375; classes 5.2, 6.1, 6.2 and 8; and class 9 except UN 3268.","evidenceIds":["e7"]}],"exceptions":[{"text":"Express provisions to the contrary.","evidenceIds":["e1"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by or under the responsibility of the armed forces, or to transport that takes place wholly within an enclosed area (Art. 2, second paragraph).","evidenceIds":["e2","e3","e4"]},{"text":"Explosive and radioactive substances: the title of the decree excludes them, and the definition in Art. 1, 9°, does not list classes 1 and 7.","evidenceIds":["e8","e7"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then this archived decree can concern road transport (ADR) only.","evidenceIds":["e5","e6"]},{"text":"Brussels-Capital Region: the archive shows Art. 2 as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e9"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). It prints no version dates. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The archive shows no separate Flemish or Walloon version of this article, only the Brussels repeal; the Brussels rules that replaced it are not archived and were not read. The royal decree of 2 November 2017 on rail transport is not archived; only the title note about it was read. ADR and RID are not archived and were not read.","The archived Flemish and Walloon versions of Art. 1 have the same text of point 9° as the base version. Goods outside the definition can fall under other rules; those were not examined. What counts as an enclosed area is not defined in Art. 2.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","Review 2026-12-10 (Fable, against the saved texts): added the two exclusions of art. 2, second paragraph, from the cited passage, because the scope statement left them out.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the restricted definition, the exclusion in the title, the rail repeal and the Brussels repeal were added with quotations, and the jurisdiction was changed from UNKNOWN to BE. Not yet independently reviewed."]}
```

## lk-eec69d00-0933-4633-a142-a1ddb95bf4ae

- inputSha256: `d3a091ea2e42baa029054203b7a1a310c08cfaece4da21726d75380d45e2ea01`
- dependencyDigests: `{"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5": "fb6ce181e8873c3500350b21334a3e2d815869550d41497d681d6a54c4c4a7ef"}`
- passages: eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (context), eu-ai-act-regulation-2024-1689/p-656e652d721d92eb40fd8512 (cited), eu-ai-act-regulation-2024-1689/p-05c4f8219beb25e4e766c489 (cited), eu-ai-act-regulation-2024-1689/p-7703580785ce574fb8a401e5 (context), eu-ai-act-regulation-2024-1689/p-bdeef1367d5a51839c3aade9 (cited), eu-ai-act-regulation-2024-1689/p-b7b97e893121fd2b1f539379 (context), eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context), eu-ai-act-regulation-2024-1689/p-b082dc361adc270efaf212cf (cited), eu-ai-act-regulation-2024-1689/p-0d6e21b258d8a0e163a3f02d (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eec69d00-0933-4633-a142-a1ddb95bf4ae","kind":"deadline","title":"AI Act Article 73(4): in the event of a person's death, the report must be made immediately once a causal link with the high-risk AI system is established or suspected, and at the latest ten days after awareness of the serious incident","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"het overlijden van een persoon of ernstige schade voor de gezondheid van een persoon;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b082dc361adc270efaf212cf","quote":"In afwijking van artikel 73 melden aanbieders van AI-systemen met een hoog risico die op grond van lid 1 van dit artikel onder de bevoegdheid van het AI-bureau vallen, elk ernstig incident aan het AI-bureau. Artikel 73, leden 2 tot en met 9, is van overeenkomstige toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Provider of a high-risk AI system placed on the Union market.","evidenceIds":["e1"]},"action":{"text":"Reports it to the market surveillance authority of the Member State where the incident occurred.","evidenceIds":["e2","e1"]},"conditions":[{"text":"A person has died; death is a serious incident when an incident or malfunction of the AI system directly or indirectly leads to it (Article 3(49)(a)).","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Annex III systems whose provider is subject to Union legal instruments with equivalent reporting duties: reporting of serious incidents is limited to incidents under Article 3(49)(c), breach of Union-law obligations protecting fundamental rights (Article 73(9)). A death as such is then not reportable under this article.","evidenceIds":["e5","e6"]},{"text":"Systems that are safety components of devices, or are themselves devices, under Regulations (EU) 2017/745 and (EU) 2017/746: reporting is likewise limited to Article 3(49)(c) incidents and goes to the national competent authority designated for that purpose (Article 73(10)). A death as such is then not reportable under this article.","evidenceIds":["e7","e6"]},{"text":"Provider of a high-risk system for which the AI Office is competent under Article 75(1): it reports every serious incident to the AI Office instead; Article 73(2) to (9), including this time limit, applies accordingly (Article 75(1 bis)).","evidenceIds":["e8"]},{"text":"High-risk systems under Article 6(1) related to products under Annex I, section B: Article 73 is not among the provisions that apply to them (Article 2(2)).","evidenceIds":["e9"]}],"timing":[{"text":"Immediately after the provider or the deployer has established a causal link between the high-risk AI system and the serious incident, or as soon as it suspects one.","evidenceIds":["e2"]},{"text":"At the latest ten days after the date on which the provider or, where applicable, the deployer becomes aware of the serious incident.","evidenceIds":["e2"]},{"text":"Where necessary to ensure timely reporting, an initial incomplete report may be made, followed by a complete report (Article 73(5)).","evidenceIds":["e10"]},{"text":"The Regulation applies in general from 2 August 2026, and Article 73 is not among the listed exceptions. The high-risk classification rules of Article 6 apply only from 2 December 2027 (Annex III) or 2 August 2028 (Annex I) (Article 113).","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Serious harm to a person's health without death is also within Article 3(49)(a) but is not covered by paragraph 4. Reporting duties under other law, for example on accidents at work, are separate and were not examined.","UNKNOWN: how Article 73 operates before the classification rules of Article 6 apply to a system. Article 113 does not say so expressly; no conclusion is drawn here.","The general duty and the 15-day limit are in lk-3cda3b61-f1c4-474f-8cea-5184bca443e5; the staged dates in lk-a0e931a9-797c-4080-8aa1-289a836b9dc2. Article 73(6) (investigation after the report), Article 60(7) (testing in real-world conditions) and the deployer duty to inform the provider in Article 26(5) are not restated. The Commission guidance announced in Article 73(7) was not found in the archive or read. The text counts in days and does not say here how the period is calculated.","Read in the archived Dutch consolidated text of 27 July 2026 (source eu-ai-act-regulation-2024-1689). The amending Regulation (EU) 2026/1744 was read only through its effect in that text (mark M1); the authentic Official Journal texts are not archived and were not read. No classification of Flie is inferred.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): created as an atomic successor of lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f, which joined the two accelerated reporting deadlines. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f","evidenceIds":["e2"],"note":"Successor for Article 73(4): ten-day limit in the event of death."},{"type":"EXCEPTION_TO","target":"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5","evidenceIds":["e2"],"note":"Same report as in that record; this time limit applies notwithstanding the general limit of Article 73(2)."}]}
```

## lk-f29c3e69-d28c-4803-bc26-3ba87548b12d

- inputSha256: `3a7e1a63ab34ebb57aacfdfb50c328e3ebf11afd6dab3a5e22267f91af3db9e9`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-83059fe26d5bf1956c357bfb (cited), eu-ai-act-regulation-2024-1689/p-53e01651b0dcb38d30a1e185 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f29c3e69-d28c-4803-bc26-3ba87548b12d","kind":"definition","title":"AI Act Article 6(1) to (1 quater): two cumulative conditions for product-related high risk, and which AI systems count as safety components","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Ongeacht of een AI-systeem los van in de punten a) en b) bedoelde producten in de handel wordt gebracht of in gebruik wordt gesteld, wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"het AI-systeem is bedoeld om te worden gebruikt als veiligheidscomponent van een product of het AI-systeem is zelf een product dat valt onder de in bijlage I opgenomen harmonisatiewetgeving van de Unie;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"voor het product waarvan het AI-systeem de veiligheidscomponent op grond van punt a) vormt of voor het AI-systeem als product zelf moet een conformiteits-beoordeling door een derde partij worden uitgevoerd met het oog op het in de handel brengen of in gebruik stellen van dat product op grond van de in bijlage I opgenomen harmonisatiewetgeving van de Unie."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Niettegenstaande lid 1 bis worden AI-systemen waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid in gevaar zou brengen, beschouwd als veiligheidscomponenten."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-83059fe26d5bf1956c357bfb","quote":"„veiligheidscomponent”: een component van een product of van een AI-systeem die een veiligheidsfunctie voor dat product of AI-systeem vervult of waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid van personen of eigendom in gevaar brengt; voor de toepassing van deze definitie vervult een component een veiligheidsfunctie wanneer het beoogde doel ervan is om risico’s voor de gezondheid en veiligheid van personen of eigendom te voorkomen of te beperken;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Voor de toepassing van deze verordening, met inbegrip van lid 1 van dit artikel, worden AI-systemen die uitsluitend worden gebruikt voor niet-veiligheidsgerelateerde aspecten van bijstand aan gebruikers, optimalisering van de prestaties, efficiëntie van de dienstverlening, automatisering of gemak of kwaliteitscontrole, niet als veiligheidscomponenten aangemerkt."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Een product dat uitsluitend vanwege andere risico’s dan risico’s voor de gezondheid en veiligheid, met name risico’s in verband met de verdeling van het radiospectrum of elektromagnetische interferentie die geen gevolgen hebben voor de gezondheid en veiligheid, aan een conformiteitsbeoordeling door een derde partij moet worden onderworpen, wordt niet geacht aan de voorwaarde van lid 1, punt b), te voldoen."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Classification rule for AI systems linked to products under the Union harmonisation legislation listed in Annex I; it names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"The AI system is high-risk under this route when both conditions are met, whether or not it is placed on the market or put into service independently of the products concerned.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Point (a): the AI system is intended to be used as a safety component of a product, or is itself a product, covered by the Union harmonisation legislation listed in Annex I.","evidenceIds":["e2"]},{"text":"Point (b): the product of which the AI system is the safety component, or the AI system itself as a product, must undergo a third-party conformity assessment for placing on the market or putting into service under that legislation.","evidenceIds":["e3"]},{"text":"Safety component (point (a)): AI systems whose failure or malfunction would endanger health and safety are safety components, notwithstanding paragraph 1 bis (paragraph 1 ter). Article 3 defines the term as a component that fulfils a safety function, or whose failure or malfunction endangers the health and safety of persons or property.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Paragraph 1 bis: AI systems used solely for non-safety-related aspects of user assistance, performance optimisation, service efficiency, automation, convenience or quality control are not safety components, subject to paragraph 1 ter.","evidenceIds":["e6","e4"]},{"text":"Paragraph 1 quater: a product that needs a third-party conformity assessment solely because of risks other than health and safety risks (in particular radio spectrum or electromagnetic interference risks without effect on health and safety) is deemed not to meet point (b).","evidenceIds":["e7"]},{"text":"Annex I, section B: for high-risk systems under Article 6(1) related to products under that legislation, only Article 6(1), Article 60 bis and Articles 102 to 112 apply; Articles 57 to 59 apply only in so far as the high-risk requirements of this Regulation have been integrated into that legislation (Article 2(2)). The classification then does not trigger the ordinary high-risk duties of this Regulation.","evidenceIds":["e8"]}],"timing":[{"text":"Article 6, except paragraph 5, applies from 2 August 2028 to systems classified as high-risk under Article 6(1) and Annex I (Article 113, third paragraph, point (c)(ii)).","evidenceIds":["e9","e10"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026 (source eu-ai-act-regulation-2024-1689). The amending Regulation (EU) 2026/1744 was read only through its effect in that text (mark M1); the authentic Official Journal texts are not archived and were not read. No classification of Flie is inferred.","Art. 111(2) has a transitional rule for high-risk systems placed on the market or put into service before the application date; it was read and is not restated here.","In the archived text the Machinery Regulation (EU) 2023/1230 is item 21 of Annex I, section B (mark M1), and item 1 of section A is deleted. The rest of Annex I and the product legislation listed there were not analysed. The Annex III route is a separate record (lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0).","Paragraphs 1 bis and 1 quater also have their own records (lk-8dc9655b-af66-4304-bc28-5e8a4c1115dc and lk-5fc00e4a-0a06-4ad3-9eb3-027c04dc5c10), which currently have the formal status REJECTED; this record rests on its own quotations.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): paragraphs 1 bis, 1 ter and 1 quater, the limit for Annex I section B and the application date were added with quotations, and the two conditions were separated. Not yet independently reviewed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dangerous-goods-royal-decree-2009 p-8cb819e0ac95dc04f85b4f63 (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
Art. 3. De Minister of de gemachtigde van de Minister kan voor het nationale en internationale vervoer van gevaarlijke goederen specifieke veiligheidsvoorschriften instellen met betrekking tot :
- het vervoer van gevaarlijke goederen met voertuigen of wagons, voor zover dit niet onder het toepassingsgebied van dit besluit valt;
- voor zover van toepassing, het gebruik van voorgeschreven routes, of het gebruik van voorgeschreven vormen van vervoer;
- specifieke voorschriften voor het vervoer van gevaarlijke goederen met personentreinen.
Deze beslissing wordt gemotiveerd en zowel aan de betrokken gewestregeringen, als aan de Europese Commissie meegedeeld.
Art. 3_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK II. - Algemene bepalingen
HOOFDSTUK II. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-32b0234a62f79f82921db7d8 (cited by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262)

```text
Art. 4. Met uitzondering van de afwijkingen in hoofdstuk IV, worden gevaarlijke goederen niet vervoerd wanneer dat is verboden door het RID of het ADR.
Onverminderd de algemene regels inzake markttoegang of de algemeen toepasselijke regels op het vervoer van goederen, is de toestemming voor het vervoer van gevaarlijke goederen, onderworpen aan de naleving van de voorwaarden van het RID of het ADR en van de bepalingen opgenomen in dit besluit.
Art. 4_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK III. - Beperkingen
HOOFDSTUK III. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-3576dd0f9a8c05921afaa9f2 (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262)

```text
Art. 5. Met het oog op de veiligheid van het vervoer kan de Minister, behalve wat constructievoorschriften betreft, strengere bepalingen instellen voor binnenlands vervoer van gevaarlijke goederen dat wordt verzekerd door voertuigen en wagons die in België zijn ingeschreven of in het verkeer zijn gebracht.
Wanneer de Minister of zijn gemachtigde na een ongeval of incident op Belgisch grondgebied van oordeel is dat de toepasselijke veiligheidsvoorschriften onvoldoende zijn gebleken om de gevaren van vervoer te beperken en er dringend maatregelen moeten worden genomen, brengt hij de Europese Commissie, tijdens de voorbereidingsfase, op de hoogte van de maatregelen die hij van plan is te nemen.
Art. 5_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-901b7b3a0766f08a91da8e36 (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262)

```text
Art. 15. De lijsten met afwijkingen die werden toegestaan door de gemachtigde van de Minister op basis van de artikelen 8, 9 of 14 worden als uittreksel gepubliceerd in het Belgisch Staatsblad.
Art. 15_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK V. - Plichten van de betrokkenen
HOOFDSTUK V. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-826fa182177189b5be79d432 (cited by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537)

```text
Art. 16.Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit.
De eventuele commissionairs-expediteurs en de vervoerscommissionairs zijn onderworpen aan dezelfde verplichtingen als de verzender.
Wanneer de goederen bij de fabrikant of bij de handelaar zelf worden geladen, is deze eveneens onderworpen aan de voorschriften van paragraaf 1.4.2.1.1 van het RID en het ADR die op de verzender toepasselijk zijn.
De verzender moet zich ervan vergewissen dat het vervoerdocument aan de eisen van paragraaf 5.4.1. van het RID en het ADR beantwoordt.
[1 De onderneming moet de opleidingsgeschiedenis van de werknemer zoals bepaald in paragrafen 1.3.3 en 1.10.2.4 van het RID en het ADR bijhouden gedurende een periode van minimum vijf jaar en ter beschikking houden van de werknemer en de bevoegde overheid.]1
----------
(1)<KB 2012-02-17/02, art. 8, 002; Inwerkingtreding : 02-03-2012>
Art. 16_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK VI. - Erkenning van instellingen
HOOFDSTUK VI. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-d631ed0d495f6858076b7ea0 (cited by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537)

```text
Art. 17. De Minister erkent de instellingen die gemachtigd zijn om de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, overeenstemmingsbeoordelingen uit te voeren en toezicht op de interne inspectiedienst uit te oefenen die in het RID en het ADR zijn voorgeschreven.
Art. 17_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8bfbead62ae3427342db6738 (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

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
Dossiernummer : 2009062801
Naar boven
Naar boven
```

### dangerous-goods-royal-decree-2009 p-8bd8bf993a47b99be8c73b6c (cited by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
Titel
2009014168
28 JUNI 2009. - [Koninklijk besluit betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen] (NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017) <KB 2013-12-21/53, art. 14, 003; Inwerkingtreding : 01-02-2014> (NOTA : Raadpleging van vroegere versies vanaf 30-06-2009 en tekstbijwerking tot 27-11-2025)
Bron: Mobiliteit en Vervoer
Publicatie: 30 juni 2009
Nummer: 2009014168
bladzijde: 45048
Dossiernummer: 2009-06-28/01
Inwerkingtreding : 10 juli 2009
Erratum :Publicatie van 27 mei 2011, nummer 2011014135, bladzijde 31700 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1998014336 2003014060
21 gearchiveerde versies
31 uitvoeringbesluiten
```

### dangerous-goods-royal-decree-2009 p-3252b7eadadc47d00f15566c (context by lk-19ae14de-2fca-4fdc-bbef-19e4f6b98262, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied
```

### dangerous-goods-royal-decree-2009 p-d5bb16d5b3a3ef3b79f33a92 (context by lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e, lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537)

```text
Art. 19. De instellingen dienen de instructies na te leven die hen door de Minister of zijn gemachtigde worden gegeven.
De instellingen melden onverwijld aan de Minister of aan zijn gemachtigde :
- elke wijziging van de statuten van de instelling;
- elke wijziging van organisatorische of technische aard die de naleving van de machtigingsvoorwaarden kunnen beïnvloeden;
- elke intrekking of wijziging van de in artikel 18, tweede alinea bedoelde accreditatie;
- elke aanvraag tot uitbreiding van de in artikel 18, tweede alinea bedoelde accreditatie.
De instellingen dienen, op aanvraag van de Minister of van zijn gemachtigde, onverwijld alle informatie te verstrekken die betrekking heeft op de activiteiten en de werking van de instelling, of die van belang is voor het toezicht op de naleving van de bepalingen van dit besluit.
Art. 19_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-43610a61a2fdbf902244602e (cited by lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e, lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537)

```text
Art. 20. Indien, voor de vaste of afneembare tanks bestemd voor het vervoer over de weg van andere gevaarlijke goederen dan die van klasse 2, de resultaten van de nazichten of van de keuringen die door een erkende instelling op een tank worden uitgevoerd negatief zijn, brengt deze de gemachtigde van de Minister hiervan op de hoogte.
Wanneer de nazichten of de keuringen opnieuw plaatsvinden, dienen deze door dezelfde instelling te worden uitgevoerd.
Art. 20_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-416017f1609beaba3e506541 (context by lk-33ff05f3-fe20-499f-a8fd-d6e6a686a26e, lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537)

```text
Art. 21. De machtigingsaanvraag moet :
- gericht worden aan de Minister of zijn gemachtigde;
- een gedetailleerde opsomming van de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, evaluaties en toezichten bevatten waarvoor de machtiging wordt aangevraagd;
- vergezeld zijn van :
- stukken waaruit blijkt dat de instelling voldoet aan de bepalingen opgenomen in artikel 18;
- een verklaring waarin de instelling zich ertoe verbindt te voldoen aan de bepalingen van artikelen 19 en 20;
- zo nodig, een kopij van de verslagen van de door de accreditatie-instelling uitgevoerde audits.
Er wordt verondersteld dat de instelling over voldoende technische bekwaamheid beschikt in het domein waarop de aanvraag betrekking heeft, wanneer de in artikel 18, § 2, vermelde accreditatie expliciet verwijst naar het toepassingsgebied van het huidig besluit of wanneer uit het voorwerp van deze accreditatie duidelijk blijkt dat de accreditatie dit toepassingsgebied dekt.
Art. 21_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### eu-ai-act-regulation-2024-1689 p-f0bf8f68d9a2de96645ee720 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-656e652d721d92eb40fd8512 (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-05c4f8219beb25e4e766c489 (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-7703580785ce574fb8a401e5 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-bdeef1367d5a51839c3aade9 (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-b7b97e893121fd2b1f539379 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-015b2cae79a8fbfe893a95e1 (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
60)
„deepfake”: door AI gegenereerd of gemanipuleerd beeld-, audio- of videomateriaal dat een gelijkenis vertoont met bestaande personen, voorwerpen, plaatsen, entiteiten of gebeurtenissen, en door een persoon ten onrechte voor authentiek of waarheidsgetrouw zou worden aangezien;
61)
„wijdverbreide inbreuk”: alle handelingen of omissies die in strijd zijn met het Unierecht ter bescherming van de belangen van natuurlijke personen, waarbij:
a)
schade is veroorzaakt of waarschijnlijk zal worden veroorzaakt aan de collectieve belangen van natuurlijke personen met verblijfplaats in ten minste twee andere lidstaten dan de lidstaat waar:
i)
de handeling of omissie haar oorsprong vond of plaatshad;
ii)
de betrokken aanbieder of, waar van toepassing, diens gemachtigde zich bevindt of is gevestigd, of
iii)
de gebruiksverantwoordelijke is gevestigd, indien de inbreuk door de gebruiksverantwoordelijke is gepleegd;
b)
schade is veroorzaakt, wordt veroorzaakt of waarschijnlijk zal worden veroorzaakt aan de collectieve belangen van natuurlijke personen, en die gemeenschappelijke kenmerken hebben, waaronder dezelfde onrechtmatige praktijk of een inbreuk op hetzelfde belang, en die zich gelijktijdig voordoen en door dezelfde operator worden begaan in ten minste drie lidstaten;
62)
„kritieke infrastructuur”: kritieke infrastructuur zoals gedefinieerd in artikel 2, punt 4, van Richtlijn (EU) 2022/2557;
63)
„AI-model voor algemene doeleinden”: een AI-model, ook wanneer het is getraind met een grote hoeveelheid data met behulp van self-supervision op grote schaal, dat een aanzienlijk algemeen karakter vertoont en in staat is op competente wijze een breed scala aan verschillende taken uit te voeren, ongeacht de wijze waarop het model in de handel wordt gebracht, en dat kan worden geïntegreerd in een verscheidenheid aan systemen verder in de AI-waardeketen of toepassingen verder in de AI-waardeketen, met uitzondering van AI-modellen die worden gebruikt voor onderzoek, ontwikkeling of prototypingactiviteiten alvorens zij in de handel worden gebracht;
64)
„capaciteiten met een grote impact”: capaciteiten die overeenkomen met of groter zijn dan de capaciteiten die worden opgetekend bij de meest geavanceerde AI-modellen voor algemene doeleinden;
```

### eu-ai-act-regulation-2024-1689 p-cca9b2cd66b1202351ab0de7 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0)

```text
65)
„systeemrisico”: een risico dat specifiek is voor de capaciteiten met een grote impact van AI-modellen voor algemene doeleinden, die aanzienlijke gevolgen hebben voor de markt van de Unie vanwege hun bereik, of vanwege feitelijke of redelijkerwijs te voorziene negatieve gevolgen voor de gezondheid, de veiligheid, de openbare veiligheid, de grondrechten of de samenleving als geheel, en dat op grote schaal in de hele waardeketen kan worden verspreid;
66)
„AI-systeem voor algemene doeleinden”: een AI-systeem dat is gebaseerd op een AI-model voor algemene doeleinden en dat verschillende doeleinden kan dienen, zowel voor direct gebruik als voor integratie in andere AI-systemen;
67)
zwevendekommabewerking of „floating-point operation (FLOP)”: elke wiskundige bewerking of toewijzing met zwevendekommagetallen, die een subset vormen van de reële getallen die gewoonlijk op computers worden gerepresenteerd door een geheel getal met een vaste precisie, geschaald door een gehele exponent van een vaste basis;
68)
„aanbieder verder in de AI-waardeketen”: een aanbieder van een AI-systeem, met inbegrip van een AI-systeem voor algemene doeleinden, waarin een AI-model is geïntegreerd, ongeacht of het AI-model door hemzelf wordt verstrekt en verticaal geïntegreerd is of door een andere entiteit wordt aangeboden op basis van contractuele betrekkingen.
▼M1
```

### eu-ai-act-regulation-2024-1689 p-719d45e30cefe37736a8ab6f (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-47bee2b7107ca9cea49bfb56 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-b082dc361adc270efaf212cf (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-0d6e21b258d8a0e163a3f02d (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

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

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-617d7841-2697-495a-ba4d-e642b3b1e8e0, lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-a08e2b4e68504d56169e7821 (context by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-d8a0aac205b4891fba2c60e7 (cited by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-7aca8284f01699e612a0c91d (cited by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-20153e11ac2ce5ce0a22e222 (context by lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0)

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

### dangerous-goods-royal-decree-2009 p-5c652b48b1a758614b20ee41 (context by lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537)

```text
Art. 18. De erkende instellingen moeten :
- over de ervaring, uitrusting en het nodige personeel beschikken om de taak die hen wordt toegekend te verzekeren;
- beantwoorden aan de verplichtingen opgenomen in het RID of het ADR;
- een rechtspersoon zijn die een exploitatiezetel heeft in België.
Indien het RID of het ADR een accreditatie eist overeenkomstig een norm van de serie NBN-EN-45 000 of ISO-NBN-EN 17 000 tot bepaling van de algemene criteria inzake beproevingslaboratoria, inspectie- en certificatie-instellingen of aan de vereisten van gelijkwaardige normen of normalisatiedocumenten, moet de instelling geaccrediteerd worden overeenkomstig deze normen door het accreditatiesysteem dat opgericht werd in toepassing van de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling.
Art. 18_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-a1dbf4944843b308df60975e (context by lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
(5)<BVR 2017-12-01/07, art. 2, 010; Inwerkingtreding : 18-12-2017>
(6)<BVR 2018-06-22/03, art. 2, 011; Inwerkingtreding : 03-07-2018>
(7)<BVR 2019-06-07/17, art. 6, 015; Inwerkingtreding : 29-09-2019>
(8)<BVR 2021-06-04/17, art. 3, 016; Inwerkingtreding : 04-07-2021>
(9)<BVR 2023-06-02/03, art. 2, 019; Inwerkingtreding : 07-07-2023>
(10)<BVR 2025-06-20/01, art. 4, 021; Inwerkingtreding : 05-07-2025>
Art. 1_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-496b504088b9721cfc25943c (cited by lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
Art. 2. Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer.
De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :
- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;
- dat volledig binnen een afgesloten gebied plaatsvindt.
De bijlage bij dit besluit voorziet bepalingen inzake :
- de bouw en periodieke keuring van houders;
- de bouw van tanks en voertuigen;
- de uitrusting van de voertuigen.
Art. 2_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-2a7737000c85e1d7ef2c28f7 (context by lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied
```

### dangerous-goods-royal-decree-2009 p-79996dc48743b4ef480cbd57 (cited by lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
Artikel 1.[3 Le présent arrêté transpose partiellement la Directive 2008/68/CE du Parlement européen et du Conseil du 24 septembre 2008 relative au transport intérieur des marchandises dangereuses, modifiée par les Directives 2010/61/UE de la Commission du 2 septembre 2010, 2012/45/UE de la Commission du 3 décembre 2012, 2014/103/UE de la Commission du 21 novembre 2014 et 2016/2309 de la Commission du 16 décembre 2016 . ]3
Voor de toepassing van dit besluit wordt verstaan onder :
1° " ADR " : het Europese verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg, ondertekend te Genève op 30 september 1957, als gewijzigd;
2° " RID " : het reglement betreffende het internationaal vervoer van gevaarlijke goederen per spoor, als opgenomen in bijlage C bij het Verdrag betreffende het internationale spoorwegvervoer (COTIF), gesloten te Vilnius op 3 juni 1999, als gewijzigd;
3° " voertuig " : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;
4° " wagon " : spoorvoertuig zonder eigen aandrijving dat op eigen wielen op rails rijdt en wordt gebruikt voor het vervoer van goederen;
5° " Minister " : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort;
6° [2 "Gemachtigde van de minister" : de directeur-generaal van het directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer voor wat betreft de toepassing van de voorschriften van het ADR - de directeur van de nationale veiligheidsinstantie van de spoorwegen voor wat betreft de toepassing van de voorschriften van het RID;]2
7° " klassen " : de klassen van gevaarlijke goederen opgesomd in paragraaf 2.1.1.1 van het RID en het ADR;
8° [2 "UN-nummer" : het uit vier cijfers bestaande identificatienummer van de gevaarlijke goederen overeenkomstig de "Model Regulations", opgenomen als bijlage bij de "Recommendations on the Transport of Dangerous Goods", gepubliceerd door de Verenigde Naties, in zijn meest recente uitgave;]2
9° [1 gevaarlijke goederen " : de in paragraaf 1.2.1 van het RID en het ADR als dusdanig gedefinieerde goederen die behoren tot de klassen 2, 3 behalve [2 UN-nummers]2 1204, 2059, 3343, 3357 en 3064, 4.1 behalve UNO-nummers 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 en 3344, 4.2, 4.3, 5.1 behalve [2 UN-nummers]2 1942, 2067, 2426 en 3375, 5.2, 6.1, 6.2, 8 en 9 behalve [2 UN-nummer]2 3268.]1
10° " verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, [1 vacuümtank voor afvalstoffen]1 vaste tank, afneembare tank, mobiele tank, tankcontainer, wissellaadtank, transporteenheid, batterijvoertuig " : verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, vaste tank, afneembare tank, mobiele tank, tankcontainer, transporteenheid, batterijvoertuig gedefinieerd in afdeling 1.2.1 van het RID en het ADR;
11° " bevoegde overheid " voor de toepassing van de voorschriften van het RID en het ADR : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort, zijn gemachtigde of elke andere instantie die uitdrukkelijk aangeduid is voor een bijzonder geval.
----------
(1)<KB 2012-02-17/02, art. 6, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 15, 003; Inwerkingtreding : 01-02-2014>
(3)<BESL 2017-11-16/19, art. 2, 008; Inwerkingtreding : 11-01-2018>
Art. 1_WAALS_GEWEST.
[9 Bij dit besluit wordt Richtlijn 2008/68/EG van het Europees Parlement en de Raad van 24 september 2008 betreffende het vervoer van gevaarlijke goederen over land, gewijzigd bij de Richtlijnen 2010/61/EU van de Commissie van 2 september 2010, 2012/45/EU van de Commissie van 3 december 2012, 2014/103/EU van de Commissie van 21 november 2014, 2016/2309/EU van de Commissie van 16 december 2016, 2018/217 van de Commissie van 31 januari 2018, 2018/1846/EU van de Commissie van 23 november 2018, 2020/1833/EU van de Commissie van 2 oktober 2020, 2022/2407/EU van de Commissie van 20 september 2022 en 2025/149/EU van de Commissie van 15 november 2024, gedeeltelijk omgezet.]9
Voor de toepassing van dit besluit wordt verstaan onder :
```

### dangerous-goods-royal-decree-2009 p-e124f3e87a65da328fe6b514 (context by lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9)

```text
1° " ADR " : het Europese verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg, ondertekend te Genève op 30 september 1957, als gewijzigd;
2° " RID " : het reglement betreffende het internationaal vervoer van gevaarlijke goederen per spoor, als opgenomen in bijlage C bij het Verdrag betreffende het internationale spoorwegvervoer (COTIF), gesloten te Vilnius op 3 juni 1999, als gewijzigd;
3° " voertuig " : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;
4° " wagon " : spoorvoertuig zonder eigen aandrijving dat op eigen wielen op rails rijdt en wordt gebruikt voor het vervoer van goederen;
5° " Minister " : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort;
6° [2 "Gemachtigde van de minister" : de directeur-generaal van het directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer voor wat betreft de toepassing van de voorschriften van het ADR - de directeur van de nationale veiligheidsinstantie van de spoorwegen voor wat betreft de toepassing van de voorschriften van het RID;]2
7° " klassen " : de klassen van gevaarlijke goederen opgesomd in paragraaf 2.1.1.1 van het RID en het ADR;
8° [2 "UN-nummer" : het uit vier cijfers bestaande identificatienummer van de gevaarlijke goederen overeenkomstig de "Model Regulations", opgenomen als bijlage bij de "Recommendations on the Transport of Dangerous Goods", gepubliceerd door de Verenigde Naties, in zijn meest recente uitgave;]2
9° [1 gevaarlijke goederen " : de in paragraaf 1.2.1 van het RID en het ADR als dusdanig gedefinieerde goederen die behoren tot de klassen 2, 3 behalve [2 UN-nummers]2 1204, 2059, 3343, 3357 en 3064, 4.1 behalve UNO-nummers 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 en 3344, 4.2, 4.3, 5.1 behalve [2 UN-nummers]2 1942, 2067, 2426 en 3375, 5.2, 6.1, 6.2, 8 en 9 behalve [2 UN-nummer]2 3268.]1
10° " verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, [1 vacuümtank voor afvalstoffen]1 vaste tank, afneembare tank, mobiele tank, tankcontainer, wissellaadtank, transporteenheid, batterijvoertuig " : verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, vaste tank, afneembare tank, mobiele tank, tankcontainer, transporteenheid, batterijvoertuig gedefinieerd in afdeling 1.2.1 van het RID en het ADR;
11° " bevoegde overheid " voor de toepassing van de voorschriften van het RID en het ADR : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort, zijn gemachtigde of elke andere instantie die uitdrukkelijk aangeduid is voor een bijzonder geval.
----------
(1)<KB 2012-02-17/02, art. 6, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 15, 003; Inwerkingtreding : 01-02-2014>
(3)<BWG 2015-12-03/31, art. 2, 006; Inwerkingtreding : 20-01-2016>
(4)<BWG 2017-10-26/05, art. 2, 009; Inwerkingtreding : 13-11-2017>
(5)<BWG 2018-06-14/09, art. 2, 012; Inwerkingtreding : 07-07-2018>
(6)<BWG 2019-05-23/37, art. 2, 014; Inwerkingtreding : 23-08-2019>
(7)<BWG 2021-12-03/04, art. 1, 017; Inwerkingtreding : 13-12-2021>
(8)<BWG 2023-12-14/27, art. 1, 020; Inwerkingtreding : 29-01-2024>
```

### eu-ai-act-regulation-2024-1689 p-c6cc145a980745bb25482c9a (context by lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-83059fe26d5bf1956c357bfb (cited by lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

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

### eu-ai-act-regulation-2024-1689 p-53e01651b0dcb38d30a1e185 (context by lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
16)
„terugroepen van een AI-systeem”: een maatregel gericht op het retourneren aan de aanbieder, het buiten gebruik stellen of het onbruikbaar maken van een AI-systeem dat aan gebruiksverantwoordelijken ter beschikking is gesteld;
17)
„uit de handel nemen van een AI-systeem”: een maatregel waarmee wordt beoogd te voorkomen dat een AI-systeem dat zich in de toeleveringsketen bevindt, op de markt wordt aangeboden;
18)
„prestaties van een AI-systeem”: het vermogen van een AI-systeem om het beoogde doel te verwezenlijken;
19)
„aanmeldende autoriteit”: de nationale autoriteit die verantwoordelijk is voor het opzetten en uitvoeren van de noodzakelijke procedures voor de beoordeling, aanwijzing en kennisgeving van de conformiteitsbeoordelingsinstanties en de monitoring hiervan;
20)
„conformiteitsbeoordeling”: het proces waarbij de naleving wordt aangetoond van de voorschriften van hoofdstuk III, afdeling 2, in verband met een AI-systeem met een hoog risico;
21)
„conformiteitsbeoordelingsinstantie”: een instantie die als derde partij conformiteits-beoordelingsactiviteiten verricht, zoals onder meer testen, certificeren en inspecteren;
22)
„aangemelde instantie”: een conformiteitsbeoordelingsinstantie die overeenkomstig deze verordening en andere relevante harmonisatiewetgeving van de Unie, is aangemeld;
23)
„substantiële wijziging”: een verandering van een AI-systeem nadat dit in de handel is gebracht of in gebruik is gesteld, die door de aanbieder niet is voorzien of gepland in de initiële conformiteitsbeoordeling en als gevolg waarvan de overeenstemming van het AI-systeem met de voorschriften van hoofdstuk III, afdeling 2, wordt beïnvloed, of die leidt tot een wijziging van het beoogde doel waarvoor het AI-systeem is beoordeeld;
24)
„CE-markering”: een markering waarmee een aanbieder aangeeft dat een AI-systeem in overeenstemming is met de voorschriften van hoofdstuk III, afdeling 2, en andere toepasselijke harmonisatiewetgeving van de Unie, die in het aanbrengen ervan voorzien;
25)
„systeem voor monitoring na het in de handel brengen”: alle door aanbieders van AI-systemen verrichte activiteiten voor het verzamelen en evalueren van ervaringen met door hen in de handel gebrachte of in gebruik gestelde AI-systemen, teneinde te kunnen vaststellen of er onmiddellijk corrigerende dan wel preventieve maatregelen nodig zijn;
```

