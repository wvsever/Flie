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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 }
]
```

## lk-4dc44abd-3c08-42b0-8132-5d2065b715b3

- inputSha256: `fe91fdb62235a22ba8590668e4c02764514baf6f5348704ac921d71a508feec0`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-5546674b7bfa8a1a76c7b8d5 (context), construction-liability-insurance-act-2019/p-893d9d1ad9451b3191a4c9f1 (cited), construction-liability-insurance-act-2019/p-1bfecd6ae9e1585825b27295 (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4dc44abd-3c08-42b0-8132-5d2065b715b3","kind":"financial","title":"Professional insurance criminal fine for specified non-architect professionals","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-893d9d1ad9451b3191a4c9f1","quote":"De inbreuken van de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro."},{"id":"e2","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1."},{"id":"e3","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e4","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e7","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "}],"actor":{"text":"Surveyor-expert, safety and health coordinator or other construction service provider within the provision.","evidenceIds":["e1"]},"action":{"text":"Infringements of the Act or its implementing decrees are punishable by a criminal fine; since the Criminal Code of 29 February 2024 took effect on 1 September 2026, that penalty is read as a level 1 penalty.","evidenceIds":["e1"]},"timing":[{"text":"Criminal Code Book I reading applies from 1 September 2026; for facts before that date the base fine is increased by the criminal surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e2","e4","e6"]}],"quantities":[{"text":"Statutory base fine in article 15, section 5: EUR 26 to EUR 10,000.","evidenceIds":["e1"]},{"text":"For facts from 1 September 2026: the minimum and maximum fine are the special-law amounts multiplied by 8 (EUR 208 to EUR 80,000), and the court imposes no heavier penalty than the special law provides. Whether criminal surcharges are added on top of these amounts is not established by this record; no payable amount is computed.","evidenceIds":["e1","e3","e5","e6","e7"]}],"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-16: added the conversion by article 78, section 1, first paragraph, 9, and second paragraph, of the Criminal Code of 29 February 2024 (archived as criminal-code-book-1-introduction-act-2024-02-29, in force 1 September 2026 under article 38 of that Act) and the transitional rule for earlier facts. The Act of 5 March 1952 as amended by the Act of 16 March 2026 (from 1 September 2026) refers special laws without a penalty level to article 78, section 1, second paragraph; how its 2.5 surcharges interact with the multiplication by 8 is not settled here, and the surcharge rate for earlier facts must be read in the version in force at the time of the facts. The settlement sum under article 15, section 4, is capped at the maximum criminal fine increased by the surcharges, at tariffs set by royal decree (not archived). Architects fall under article 16 (criminal or, since 31 March 2024, administrative fine of 26 to 10,000 euro), not this record. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22) (MAJOR finding a/f1); GPT-6.2 review chatgpt-p1002-20261214-ten.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-73a58596-6c29-4f6e-86e2-2560537d7ab7

- inputSha256: `e8ed9dd6ef891efa48ffe8e3c971e6502bbecfae43057fb477aa85532903f43c`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (context), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (cited), construction-liability-insurance-act-2019/p-7b5a14f1f0db0017e80fc5e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-73a58596-6c29-4f6e-86e2-2560537d7ab7","kind":"threshold","title":"Tariff bureau application after three insurer refusals","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-9b8a1f94c3eaeebbcd536811","quote":"Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-9b8a1f94c3eaeebbcd536811","quote":"De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt."}],"actor":{"text":"Person subject to the Act's insurance duty.","evidenceIds":["e1"]},"action":{"text":"May apply to the tariff bureau after at least three approached insurers refuse cover; this is a statutory eligibility to apply, not a right to acceptance or to cover.","evidenceIds":["e1"]},"conditions":[{"text":"Any additional conditions for accepting the application, which the King may set and modulate for risk categories, must also be met; the implementing royal decrees are not archived, so these conditions are unknown.","evidenceIds":["e2"]}],"quantities":[{"text":"At least three insurer refusals.","evidenceIds":["e1"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-16: the record now distinguishes the statutory eligibility to apply (article 10, section 2, first paragraph) from the admissibility and acceptance of the application. A GPT-6.2 review (chatgpt-p1002-20261214-ten, finding f1) reports that article 15 of the Royal Decree of 4 February 2020, as replaced by the Royal Decree of 12 February 2021, limits admissible professional liability applications to individual annual policies; those decrees are not archived, so that restriction is neither confirmed nor stated here and the admissibility conditions stay unknown. The premium setting and the reasoned refusal by the bureau (article 10, section 2, third and fourth paragraphs) are separate rules.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8306a325-c983-4b9a-99d7-83de15fec9d4

- inputSha256: `b856ed4a41b69a42e9d171cbba3a061f3b899273f842cf49da8a02787c1ac75e`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-b0700d21ca9adac7f4d0f627 (cited), construction-liability-insurance-act-2019/p-b7222e5753448f40383e695b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8306a325-c983-4b9a-99d7-83de15fec9d4","kind":"exception","title":"Professional liability policy may exclude specified nonperformance losses","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"3° schade ten gevolge van de gehele of gedeeltelijke niet-uitvoering van contractuele verbintenissen, daaronder begrepen:"},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"b) de opgelopen vertraging in de uitvoering van een opdracht of een prestatie;"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"c) de gemaakte kosten om een slecht uitgevoerde prestatie te herbeginnen of te verbeteren;"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-b0700d21ca9adac7f4d0f627","quote":"a) de gevolgen van het niet respecteren van een verplichting om eender welke verzekeringsovereenkomst af te sluiten of in stand te houden of om een borgstelling neer te leggen;"}],"actor":{"text":"Insurer evaluating permitted exclusions under article 5.","evidenceIds":["e1"]},"action":{"text":"Coverage may exclude damage resulting from the total or partial non-performance of contractual obligations, including (a) the consequences of failing to conclude or maintain any insurance contract or to lodge a surety, (b) delay in performing an assignment or service and (c) costs of redoing or improving a poorly performed service.","evidenceIds":["e1","e4","e2","e3"]},"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-16: the three items of article 5, 3, a to c, are now stated in the action as items the permitted exclusion includes ('daaronder begrepen'), not as conditions, and the omitted item a (failure to conclude or maintain insurance or lodge a surety) is added. The record states what a policy may exclude, not what a given policy excludes. The closed list of article 5 is held in lk-0ad454e1-c9fc-4ed1-85db-21bbc30f5b48. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-953caae6-39e6-4933-a536-a3f703db20ad

- inputSha256: `eb63b85214a5b7446ea2c053c8a3bec7be23a3f49c42fb82f3eb6f6f6fe4fd71`
- dependencyDigests: `{"lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12": "c6eeab71ade0b893ac253c1ae7edb14ebafae206dd5b1c7a361f428a74783779"}`
- passages: construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (context), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-953caae6-39e6-4933-a536-a3f703db20ad","kind":"exception","title":"Public official professional insurance exception","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan."}],"actor":{"text":"Architect, surveyor-expert, safety and health coordinator or other construction service provider within the meaning of article 2 who carries out the activity as an official of a public authority or a body dependent on it.","evidenceIds":["e1"]},"action":{"text":"Need not take insurance when their liability is covered by that government or body.","evidenceIds":["e1"]},"conditions":[{"text":"Public-official activity and liability covered by government or its dependent body.","evidenceIds":["e1"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-16: actor tied to the article 2 definitions and an EXCEPTION_TO link to the article 3 duty added. Both conditions are cumulative: official status (a public contract or assignment alone is not official status) and liability actually covered by the authority or dependent body. Article 9, second paragraph (the authority is liable to injured parties in the absence of insurance, under the same conditions as an insurer) is a separate rule, as is the ten-year liability regime. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12","evidenceIds":["e1"],"note":"Art. 9, first paragraph, derogates 'In afwijking van artikel 3' from the professional liability insurance duty held in lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12."}]}
```

## lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08

- inputSha256: `fe314623f917168a5a92cf30b238571ad126530f982a8ab0cfdcc238e7a038b7`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (cited), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (cited), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), construction-liability-insurance-act-2019/p-bb5ccf567c763a8aab1a16c3 (context), construction-liability-insurance-act-2019/p-24d3860568eda151a45c8b84 (cited), construction-liability-insurance-act-2019/p-0009584c04967a8b5aef8a0b (cited), construction-liability-insurance-act-2019/p-c8ab0e063341233e5b6b1bb3 (context), construction-liability-insurance-act-2019/p-fcd5c2bfc2171c724c4cd30a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08","kind":"obligation","title":"Act of 9 May 2019 art. 3 third paragraph: the employer takes out civil-liability insurance for a person who, as its employee within art. 2 § 1 of the Welfare Act of 4 August 1996, performs the function or tasks of architect, surveyor-expert, safety and health coordinator or other construction service provider as defined in art. 2 (not in the public-official cases of art. 9; the employer may instead let itself or the employee benefit from a global site policy under art. 8, second paragraph)","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"Voor de persoon die als werknemer in de zin van artikel 2, § 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van één of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben;"},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan."},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-dcd339282cd53a018258d208","quote":"Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd."},{"id":"e7","sourceId":"construction-liability-insurance-act-2019","passageId":"p-0009584c04967a8b5aef8a0b","quote":"treedt deze wet in werking op 1 juli 2019."},{"id":"e8","sourceId":"construction-liability-insurance-act-2019","passageId":"p-24d3860568eda151a45c8b84","quote":"De bepalingen van deze wet en haar uitvoeringsbesluiten zijn van toepassing op verzekeringsovereenkomsten gesloten vanaf de respectieve data van inwerkingtreding van deze wet en haar uitvoeringsbesluiten.\nZij zijn eveneens van toepassing op de bestaande verzekeringsovereenkomsten die de overeenkomsten inzake immateriële prestaties dekken die worden gesloten na de inwerkingtreding van de wet en haar uitvoeringsbesluiten."}],"actor":{"text":"The employer of a person who, as an employee within art. 2 § 1 of the Welfare Act of 4 August 1996, performs the function or tasks of architect, surveyor-expert, safety and health coordinator or other construction service provider, each as defined in art. 2 of the Act of 9 May 2019 (intellectual services for immovable works in Belgium; for 'other service providers', mainly immaterial services for a third party in full independence, excluding services an enterprise performs for itself or its group when it carries out the building works itself).","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Takes out a civil-liability insurance for that employee; without prejudice to the possibility of letting itself or the employee benefit from a global insurance taken out for all persons obliged to insure who act on a given site (art. 8, second paragraph), in which the policyholder is always insured unless agreed otherwise.","evidenceIds":["e1","e6"]},"exceptions":[{"text":"Not in the cases of art. 9: a professional acting as an official of a public authority or a body dependent on it need not take insurance cover insofar as that authority or body covers his liability.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Act in force on 1 July 2019 (art. 33); it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees and to existing contracts covering contracts for intellectual services concluded after it (art. 32).","evidenceIds":["e7","e8"]}],"limitations":["Scope (art. 2): architect, surveyor-expert and safety and health coordinator are covered only insofar as their activity concerns intellectual services for immovable works carried out in Belgium; 'other construction service providers' are natural or legal persons, other than developers, who for a third party and for direct or indirect pay, in full independence but without power of representation, mainly provide immaterial services for immovable works in Belgium; services an enterprise (or members of a temporary trading company) performs for itself, a group enterprise or the members, when these themselves carry out the building works concerned, are not services for a third party. The King may exclude professions of this category (whether he did was not checked).","Negative scenario: an execution contractor whose employee prepares studies or site coordination for the contractor's own works, which that contractor itself carries out, is not thereby an 'other construction service provider' (art. 2, 4°, last part); whether such an employee is a safety and health coordinator within art. 2, 3° depends on the Welfare Act appointment and was not researched here.","The employee notion refers to art. 2 § 1 of the Welfare Act of 4 August 1996; the archived consolidation of that article carries an incomplete annotation on Constitutional Court judgment no. 135/2025 concerning point 1°, f); its effect was not established.","Entry into force and transition: the Act entered into force on 1 July 2019, except chapter 11 (1 July 2018) (art. 33). Under art. 32 it applies to insurance contracts concluded from the entry into force of the Act and its implementing decrees, and also to existing insurance contracts covering contracts for intellectual services concluded after that entry into force; insurers adapt running contracts at the latest on their modification, renewal, extension or conversion.","The Act of 22 July 2026 (civil-code-book-7-act-2026, art. 40; in force on 1 September 2027 under its art. 50, first paragraph, read with its publication on 23 September 2026 shown in the Justel header) replaces the words 'de artikelen 1792 en 2270' in art. 3 by 'artikel 7.4.57'. That reference sits in the first paragraph (exclusion of ten-year liability); the second and third paragraphs are not changed.","Source: Justel consolidated Dutch text of the Act of 9 May 2019 (construction-liability-insurance-act-2019); its change list names the Act of 9 February 2024 (arts. 16 to 19/5) and the Act of 22 July 2026 (art. 3). Force on 16 December 2026 beyond those listed changes was not verified against the Belgian Official Gazette; implementing royal decrees were not read.","Minimum cover amounts (art. 4) and the claims-made rules (art. 6) apply to the insurance under art. 3 and are stated in other propositions; empty claim arrays here do not establish the absence of other conditions or exceptions. Research proposition, not validated; not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b, package lp-a55c4221f12de617be2c7543), the title and actor now name the four functions and the art. 2 definitions with the own-account exclusion of art. 2, 4°; the art. 9 exception and art. 8 global policy are quoted; the art. 32-33 transition and the 1 September 2027 amendment of art. 3 by the Act of 22 July 2026 are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION"}
```

## lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64

- inputSha256: `7546ed2be30200600ca6c8f5ecd0c9126d7ef8e045372faf29a48ce659de0bbf`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-4edf397b2ed8c413f5ac613b (context), pc124-cao-2011-10-13-conditions/p-059ff60975efac927b35cc80 (cited), pc124-cao-2011-10-13-conditions/p-673ecefdd10aa02f08382ee5 (cited), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c0f9d22cc19a38477e939f5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64","kind":"financial","title":"PC 124 arduous-work supplements (list B; 2011 agreement art. 23 B, same wording as art. 3 B of agreement 123049/CO/124 from 1 July 2014): insulation, concrete breakers, joint blowing, road asphalting, thermal lance","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"B. Lijst der hinderlijke of lastige werken B. Liste des travaux incommodes ou pénibles"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"gebruiken 5 de verre en vrac 5"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-059ff60975efac927b35cc80","quote":"heiblok of de pneumatische hamer 10 du marteau pneumatique 10"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"Soufflage des joints de pavage par air comprimé . 10"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"de walsbestuurders 10 les cylindreurs 10"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"- buiten 25 - à l'air libre 25"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-673ecefdd10aa02f08382ee5","quote":"- binnen 50 - à l'intérieur 50"},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"bijslagen niet leiden tot een totaal bedrag dat 50%"},{"id":"e9","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e10","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"alleen maar verschuldigd voor de tijd waarin bedoel-"},{"id":"e11","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e14","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e16","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e17","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken"},{"id":"e22","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5"},{"id":"e23","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de"},{"id":"e24","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10"},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux d’asphaltage des routes : pour les conducteurs de la Aanleggen van wegenasfalt : voor de bestuurders van de afwerk-"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"finisseuse, les latteurs, les ratisseurs et les cylindreurs ....................... 10 machine, de aanstampers, de harkers en de walsbestuurders ........... 10"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail à la lance thermique : Werken met een thermische lans :"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50"},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 blue-collar workers performing the arduous works in list B of Art. 23 of the 2011 working-conditions agreement (list B of art. 3 of agreement 123049/CO/124 from 1 July 2014, same wording).","evidenceIds":["e1","e21"]},"action":{"text":"Are entitled, for the time spent on those works, to a supplement of 5% for insulation workers using loose glass wool; 10% for operating a concrete breaker, mechanical rammer or pneumatic hammer, blowing paving joints with compressed air and for road-asphalting crews (finisher drivers, screeders, rakers, roller drivers); 25% outdoors and 50% indoors for thermal-lance work.","evidenceIds":["e2","e3","e4","e5","e6","e7","e10","e22","e23","e24","e25","e26","e27","e28","e29","e30"]},"conditions":[{"text":"Cumulation of supplements is possible only in some cases and not between works listed in the same article: two Art. 23 supplements (lists A and B) cannot be cumulated with each other, while an Art. 23 supplement can in some cases be cumulated with an Art. 22 supplement; the total is capped at 50% of the normal wage. From 1 July 2014 the same rule is art. 4 of agreement 123049/CO/124, where lists A and B are both in art. 3 (quoted in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Art. 23 B of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 3 B repeats the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e20","e11","e12","e13","e14","e15","e16","e17","e18","e19","e32","e31","e33"]}],"quantities":[{"text":"5%, 10%, 25% (thermal lance outdoors) or 50% (indoors).","evidenceIds":["e2","e3","e6","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. Chapter 10 (Art. 22-24) was replaced from 1 July 2014 by art. 8 of agreement 123049/CO/124 of 12 June 2014, whose art. 3 B repeats list B with the same wording (see timing).","Roofing 4%, paving 10%, pneumatic drill or breaker of at least 15 kg 15%, lime soil stabilisation 25% and compressed-air work are in existing proposition lk-4126323b-c74e-4de9-aa44-f19ca53a404e and are not repeated. How the 10% for a breaker or pneumatic hammer relates to the 15% row for tools of at least 15 kg was not analysed.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","The printed Art. 23 table gives bare numbers under the heading for the supplement; that they are percentages of the normal wage is inferred from Art. 24 (cumulation capped at 50% of the normal wage); the text read does not state the base of the percentage in terms. The supplement applies only for the time the works are actually carried out (Art. 24, last paragraph, evidence e10).","LR5 improvement 2026-12-11: currency settled from the archived binding text. The stale statement that later amendment or replacement 'was not verified' is replaced: the royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition) makes agreement 123049/CO/124 generally binding; its art. 8 replaces chapters X, XII and XIII of the 2011 agreement from 1 July 2014, and its art. 3 B repeats every list B row recorded here with the same percentage (compared with the Gazette annex and the deposited text). 2014 quotations, a timing entry and legalValidity (2011-01-01, open-ended) were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The time-only rule and the cumulation rule in their 2014 wording are quoted in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11 (art. 3) and lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 (art. 4) and are not repeated. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application. Formal review cleared because it bound the previous digest.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e20","e32","e31","e33","e18","e19"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 3 B of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 3 B of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-cb7e2891-6887-4608-8c4d-09d70f2db3af

- inputSha256: `bb28407e43250c81b118901d8cc3b5ad19b920a142d5d8d80e26b58cfc86bd54`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-1451bf3bdfa57e2783cc87ec (context), fps-employment-posting-sheet-pc124-en/p-e5eb778782f9f6537dd20f24 (cited), fps-employment-posting-sheet-pc124-en/p-96761786145ddd590996d53a (context), pc124-cao-2014-06-12-worker-categories/p-2ecfcfdbc0f61a3e6a642827 (context), pc124-cao-2014-06-12-worker-categories/p-5949c77240f8785fc55561c2 (cited), pc124-cao-2014-06-12-worker-categories/p-58cee29776f0a9f979466860 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (cited), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-e32b843d513904262b4b26ab (context), fps-employment-posting-sheet-pc124-nl/p-b8cb2c3db9302475c07b874e (cited), fps-employment-posting-sheet-pc124-nl/p-b1bf62a76edab3db64df4fe8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb7e2891-6887-4608-8c4d-09d70f2db3af","kind":"definition","title":"PC 124 category I: very simple work and starters without a construction diploma; employer evaluates after nine months at the latest and raises to at least category IA if positive","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"• the workers responsible for the implementation of very simple work, such as cleaning-up the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"• the workers who begin their working life without having obtained a construction diploma after"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"framework of an industrial apprenticeship or an alternating work-linked training. For these"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"workers, the employer shall assess and report after nine months, the degree of"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"professionalism and increase, in case of positive evaluation, the wage to at least those of"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"de werkgever uiterlijk na 9 maanden de graad van"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"triel et l'apprentissage construction. Après 9 mois"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"tout au plus, l'employeur évalue le degré de com-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"het industrieel leerlingenwezen en de elterneren-"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"gunstige evaluatie, het loon tot minimaal dat van"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze"}],"actor":{"text":"Employer of a PC 124 manual worker in category I.","evidenceIds":["e1","e2"]},"action":{"text":"Category I covers workers doing very simple work requiring no specialisation (site and hut cleaning, moving equipment and materials) and starters without a construction diploma after full-time education or who successfully followed training under the industrial apprenticeship and the alternating construction training; for these starters the employer must evaluate the degree of professional competence after nine months at the latest and, if the evaluation is positive, raise the wage to at least that of category IA.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e9","e10","e19","e20"]},"timing":[{"text":"Evaluation after nine months at the latest (agreement art. 4: 'uiterlijk na 9 maanden', 'Après 9 mois tout au plus'). The English sheet says 'assess and report after nine months'; the agreement has no fixed moment and no duty to report.","evidenceIds":["e4","e6","e7","e8","e19"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-71b508a05695838280846127844d2d4f (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Job classification CLA of 12 June 2014 (123570) as amended in 2019, 2020 and 2022 according to the sheet.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Second-reader check 2026-12-08: no claim changed at that time. The French sheet version of art. 4 (FR p-c32d97e660dd26c6bf353a71) differs from the English sheet text on three points: the evaluation is due 'après 9 mois tout au plus' (after nine months at most, a latest date and not a fixed moment); it says the employer 'évalue' and has no equivalent of 'and report'; and the second training route is 'l'apprentissage industriel et l'apprentissage construction' where the English says 'industrial apprenticeship or an alternating work-linked training'.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 4 agrees with the French sheet on all three points, in Dutch and French: nine months is a latest date, the employer evaluates (no 'report'), and the training route is the industrial apprenticeship and the alternating construction training ('alternerende bouwopleiding', 'apprentissage construction'). The claim and title were corrected; the English sheet wording is kept only as the sheet's reading. Still open: this is the 2014 text; the archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update; the binding royal decree is not in the copy.","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Art. 4 (category I) is unchanged by the 2019, 2020 and 2022 amendments; no claim changed. Still open: the binding royal decrees are not in the copies; amendments after 2022 were not searched for.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. It settles the point left open in the text updates of 8 December ('the binding royal decree is not in the copy'): agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 4 (evaluation after nine months at the latest: 'uiterlijk na 9 maanden', 'Après 9 mois tout au plus') as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. Still open: the royal decree binding the amendment of 30 September 2019 (155214; 6 March 2020 according to the posting sheet) is not archived; amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, art. 4, passage p-b8cb2c3db9302475c07b874e) is now archived and was read. It reads as the agreement and the French sheet on the three points noted on 8 December: 'uiterlijk na 9 maanden' (a latest date), the employer 'evalueert' (no duty to report) and 'het industrieel leerlingenwezen en de alternerende bouwopleiding'; the English sheet is the only version that differs. The royal decree of 6 March 2020 binding the amendment of 30 September 2019 (155214) is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020) and was read: its art. 3 only adds an indent to art. 5 (category IA) and does not touch art. 4; the point left open on 9 December is settled. Still open: amendments after 2022 were not searched for.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-cdffb593-366c-409e-911e-eeb19ccc4d3f

- inputSha256: `03e6f494eacf71b2162c65a16ecefa090479b1f9ba638fe6f31c3a056be68902`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-f6ea749d90d316010203ffb0 (context), pc124-cao-2011-10-13-conditions/p-f58a2035c307a5ee432ba00d (cited), pc124-cao-2011-10-13-conditions/p-29f822022c4dcec698463269 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-b60663d7928a689521a7070c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdffb593-366c-409e-911e-eeb19ccc4d3f","kind":"financial","title":"PC 124 night hours 22:00-06:00 paid at 125% with a half-hour meal break without loss of pay; tidal works 115% (2011 art. 28; same wording as art. 7 of agreement 123049/CO/124 from 1 July 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"Les heures prestées la nuit entre 22 et 6"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"heures sont payées à raison de 125% du salaire."},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"re d'interruption du travail sans perte de rémunéra-"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"Pour les travaux subissant l'influence des marées"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"les heures prestées le matin entre 6 et 7 heures et"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"les heures prestées le soir, entre 18 et 22 heures"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"sont payées à raison de 115% du salaire."},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f58a2035c307a5ee432ba00d","quote":"Cette disposition ne peut toutefois pas entraîner la"},{"id":"e9","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e10","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e11","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e12","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e13","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e14","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e19","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"raison de 125 p.c. du salaire. betaald tegen 125 pct. van het loon."},{"id":"e20","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"Dans ce cas également, il est accordé une demi-heure d’interruption In dit geval wordt er eveneens een half uur dienstonderbreking voor"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"du travail sans perte de rémunération, destinée à la prise d’un repas. schafttijd toegekend, zonder loonverlies."},{"id":"e22","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"Pour les travaux subissant l’influence des marées (tels que les travaux Voor de werken die de invloed van de getijden ondergaan (zoals"},{"id":"e23","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"aux digues et aux brise-lames), les heures prestées le matin entre 6 et werken aan dijken en golfbrekers), worden de ’s ochtends tussen 6 en"},{"id":"e24","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"7 heures et les heures prestées le soir, entre 18 et 22 heures sont payées 7 uur en ’s avonds tussen 18 en 22 uur gepresteerde uren betaald tegen"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"à raison de 115 p.c. du salaire. 115 pct. van het loon."},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"Art. 7. Les heures prestées la nuit entre 22 et 6 heures sont payées à Art. 7. ’s Nachts gepresteerde uren tussen 22 en 6 uur worden"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"Cette disposition ne peut toutefois pas entraîner la réduction de ce Deze bepaling mag echter niet tot gevolg hebben dat het bedrag"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-4e02ea4cd78163852cdb8e4c","quote":"propres à l’entreprise. beschikkingen eigen aan de onderneming, toekende."},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e30","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers and blue-collar workers performing work outside normal daily hours.","evidenceIds":["e1","e26"]},"action":{"text":"Hours worked at night between 22:00 and 06:00 are paid at 125% of the wage, with a half-hour meal break without loss of pay; for works subject to tides (e.g. dikes and breakwaters), hours between 06:00 and 07:00 and between 18:00 and 22:00 are paid at 115%.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e26","e19","e20","e21","e22","e23","e24","e25"]},"exceptions":[{"text":"The provision may not reduce what the employer already granted under company-specific arrangements.","evidenceIds":["e8","e27","e28"]}],"timing":[{"text":"Art. 28 (chapter XIII) of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 7 repeats the rule with the same wording, hours and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e18","e9","e10","e11","e12","e13","e14","e15","e16","e17","e30","e29","e31"]}],"quantities":[{"text":"Night 22:00-06:00: 125%; tidal works 06:00-07:00 and 18:00-22:00: 115%; half-hour paid meal break at night.","evidenceIds":["e1","e2","e3","e5","e6","e7"]}],"limitations":["Research package rq-f7b17e987c6a548bd78575f693042ea8. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). Chapter 13 (Art. 28) was replaced from 1 July 2014 by art. 8 of the 12 June 2014 wage-supplements agreement (123049/CO/124, archived), whose art. 7 repeats it with the same wording (see timing).","Shift work in successive teams (Art. 26-27: 110%/110%/125% by time of day and a paid half-hour break with three shifts; arts. 5-6 of agreement 123049/CO/124 from 1 July 2014, same wording) is outside this package and not proposed here. Night work is also restricted by the Labour Act of 16 March 1971; those limits are not covered. The night-work ban of Art. 4, 1° of the Act of 6 April 1960 on construction work was repealed from 1 June 2026 by art. 19 of the Act of 18 May 2026 (sources construction-works-act-1960 and labour-act-2026-05-18).","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","LR5 improvement 2026-12-11: currency corrected from the archived binding text. The limitation said chapter 13 (Art. 28) was not replaced in 2014; the royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition) makes agreement 123049/CO/124 generally binding, and its art. 8 replaces chapters X, XII and XIII of the 2011 agreement from 1 July 2014; its art. 7 repeats Art. 28 word for word (night 22:00-06:00 at 125% with a half-hour meal break without loss of pay, tidal works 06:00-07:00 and 18:00-22:00 at 115%, no reduction of company arrangements). 2014 quotations, a timing entry and legalValidity (2011-01-01, open-ended; schema 1.2.0) were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application. No later amendment of agreement 123049 was found in the archive. Formal review cleared because it bound the previous digest.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): related sub-sector rule, cross-reference only. Art. 10 of the PC 124 agreement of 26 June 2006 on new work regimes in certain undertakings (80435/CO/124; its scope covers undertakings producing and/or delivering ready-mixed concrete), made generally binding by the royal decree of 18 May 2008 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18, passage p-cccc1acf11550cebf4167fb7), grants its own supplements for early, late and night work under those regimes; its content is not restated here. Neither text says how it relates to the 125% night rule of art. 7 of agreement 123049/CO/124 (2011 Art. 28); that relation was not analysed and stays unknown.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e18","e30","e29","e31","e16","e17"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 7 of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 7 of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09

- inputSha256: `3b22bc800b4c096e7a5cd7c9fd1109f17cecbdfbe01db3a8e1c830af0827bafb`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-260fefe7b37975f05dfcb867 (cited), pc124-cao-2011-10-13-conditions/p-dbdbf67a4dc461a13f79b000 (cited), pc124-cao-2011-10-13-conditions/p-5e7c493c57440a8a6299238d (cited), pc124-cao-2011-10-13-conditions/p-e52c3f4d3317dfed09b0e9f1 (cited), pc124-cao-2011-10-13-conditions/p-bf37263c5a070647126622bd (cited), pc124-cao-2011-10-13-conditions/p-857149795cfe569f168147c7 (cited), pc124-cao-2011-10-13-conditions/p-d839e7c2edddee3bafef8f7d (context), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-cao-2011-10-13-conditions/p-63d566f513e3286a09301489 (context), pc124-cao-2011-10-13-conditions/p-fc77b9ad1279c86dde911ccf (cited), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), fps-employment-posting-sheet-pc124-en/p-7dea1eff90987b8f87f8804f (context), fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (cited), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (context), fps-employment-posting-sheet-pc124-en/p-580b3607063b82a16b0b9547 (context), fps-employment-posting-sheet-pc124-en/p-d462fa77aca15a4ce58f3444 (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-board-lodging/p-cf93a8d426df4a629ab9b45f (context), pc124-cao-2014-06-12-board-lodging/p-698215664c3a50b2aa2e7747 (cited), pc124-cao-2014-06-12-travel-costs/p-e2915084e2999628771dc720 (context), pc124-cao-2014-06-12-travel-costs/p-898cb4f327f3aeec17cd45a1 (cited), pc124-cao-2014-06-12-travel-costs/p-cb953e0223bae1ca12747afc (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-f28ab27064dec2a14d508d13 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b5a540f7fc67f963490559fc (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09","kind":"financial","title":"PC 124 special-works wage supplements (2011 agreement 106851, Art. 22-24, from 1 January 2011; same wording as arts. 2-4 of agreement 123049/CO/124 from 1 July 2014): tunnels, rock work, spires, chimney repairs, church cocks, cooling towers, gutters; not compensation for danger","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"ming, is gewaarborgd 10 du Travail 10"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"Het werk aan de topmachine 15 Travail à la toupie 15"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"Bouwen en herstellen van torenspitsen 25 Construction et réparation de flèches de tours 25"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-5e7c493c57440a8a6299238d","quote":"m hoogte in de ruimte 25 partir de 15 mètres de vide 25"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"Herstellingen van fabrieksschoorstenen 50 Réparations de cheminées d'usine 50"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"Pose, enlèvement et entretien de coqs d'église .. 100"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"lend raam 100 lettes 100"},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10"},{"id":"e9","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40"},{"id":"e10","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"Alleen voor stukadoorswerk: werken aan dakgoten, Pour le métier de plafonnage seulement: travail aux"},{"id":"e11","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Werken in de dakgoten zijn uitgesloten. Les travaux exécutés dans les corniches sont exclus."},{"id":"e12","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"den op het regelingsloon en hoeven slechts uitbe- le salaire conventionnel et ne doivent être payés"},{"id":"e13","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"die aan deze werken besteed worden. vaux."},{"id":"e14","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"bijslagen niet leiden tot een totaal bedrag dat 50%"},{"id":"e15","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e16","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-fc77b9ad1279c86dde911ccf","quote":"De in dit artikel bedoelde loonbijslagen zijn dus niet Les suppléments de salaires prévus au présent arti-"},{"id":"e17","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-fc77b9ad1279c86dde911ccf","quote":"bestemd tot compenseren van het gevaar dat even- cle ne sont pas destinés à compenser le danger qu'il"},{"id":"e18","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-260fefe7b37975f05dfcb867","quote":"rekenen hebben met spanningen of emoties verbon- tes ou des émotions résultant de circonstances sor-"},{"id":"e19","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"op hangladders, hangende loopplanken, hangbrug- corniches, sur échelles, passerelles, ponts et écha-"},{"id":"e20","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"Voor de schilders: het werk aan dakgoten met behulp Pour les peintres: le travail aux corniches à l'aide"},{"id":"e21","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"bij genoemde dakgoot zich ten minste 15 m boven de dite corniche se trouvant à minimum 15 mètres du"},{"id":"e22","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Voor de loodgieters-zinkbewerkers alleen: werken Pour les plombiers-zingueurs seulement: travaux aux"},{"id":"e23","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"aan dakgoten in de ruimte en meer dan 15 m hoog corniches au-dessus du vide et à plus de 15 mètres"},{"id":"e24","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e25","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"2.2.7.4 Wage allowances for special work"},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the"},{"id":"e29","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124)."},{"id":"e30","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO"},{"id":"e31","sourceId":"pc124-cao-2014-06-12-board-lodging","passageId":"p-698215664c3a50b2aa2e7747","quote":"en vervangt de hoofdstukken 11, 14, 16 en 17 van de"},{"id":"e32","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"2014 en vervangt hoofdstuk 15 van de CAO van 13"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e34","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e35","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Travaux en galeries : travaux de percement jusqu’à l’achèvement des Werken in galerijen: doorboringswerken tot bij de voltooiing van de"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Travail ........................................................................................................... 10 ming, is gewaarborgd ................................................................................ 10"},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Préposés aux machines enripant des roches lorsque le travail doit être Bedienaars van rots-ripmachines als het werk in moeilijke omstan-"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"d’exécution dangereuses) .......................................................................... 10 werkomstandigheden) ............................................................................... 10"},{"id":"e46","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Travail à la toupie ................................................................................... 15 Het werk aan de topmachine ............................................................... 15"},{"id":"e47","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Construction et réparation de flèches de tours ................................. 25 Bouwen en herstellen van torenspitsen .............................................. 25"},{"id":"e48","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Travaux effectués par les ″peigneurs de rochers″ à partir de 15 mètres Werken uitgevoerd door de ″rotskammers″ vanaf 15 meter hoogte in"},{"id":"e49","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"de vide .......................................................................................................... 25 de ruimte ...................................................................................................... 25"},{"id":"e50","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Réparations de cheminées d’usine ...................................................... 50 Herstellingen van fabrieksschoorstenen ............................................. 50"},{"id":"e51","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"est la réparation de cheminées d’usine, à l’exclusion de ceux travaillant zijn in het herstellen van fabrieksschoorstenen met uitzondering van"},{"id":"e52","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"au sol. hen die op de grond tewerkgesteld zijn."},{"id":"e53","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Pose, enlèvement et entretien de coqs d’église ............................... 100 Plaatsen, wegnemen en onderhouden van torenhanen ............... 100"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Pose et réparations de couvertures sur châssis à molettes ........... 100 Plaatsen en herstellingen van dakbekledingen op rollend"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"raam ........................................................................................................... 100"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Construction de réfrigérants en béton monolithe : Bouwen van koeltorens in monolietbeton :"},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"échelles, passerelles, ponts et échafaudages suspendus ...................... 10 hangende loopplanken, hangbruggen en hangsteigers ....................... 10"},{"id":"e61","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de"},{"id":"e62","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"crochet dite ″échelle à corniche″, la dite corniche se trouvant à haakladders, ″dakgootladder″ genaamd waarbij genoemde dakgoot"},{"id":"e63","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"minimum 15 mètres du sol ....................................................................... 10 zich ten minste 15 meter boven de grond bevindt .............................. 10"},{"id":"e64","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in"},{"id":"e65","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich"},{"id":"e66","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of"},{"id":"e67","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10"},{"id":"e68","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten."},{"id":"e69","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e70","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e71","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 blue-collar workers performing the special works listed in Art. 22 of the 2011 working-conditions agreement (art. 2 of agreement 123049/CO/124 from 1 July 2014, same wording).","evidenceIds":["e1","e2"]},"action":{"text":"Under Art. 22 of the 2011 agreement and, from 1 July 2014, art. 2 of agreement 123049/CO/124 (same wording), are entitled, for the hours spent on those works, to a supplement calculated on the conventional wage, including: tunnel boring until provisional lighting, ventilation and safety are in place 10%; rock-ripping machines in difficult conditions 10%; spindle moulder (toupie) 15%; building and repairing spires 25%; 'rock combers' from 15 m above a void 25%; repairs of factory chimneys by specialised workers 50%; placing, removing and maintaining church cocks 100%; roofs on rolling frames 100%; monolithic concrete cooling towers 10% (25-40 m) up to 40% (80 m and more); and three separate 10% gutter rows: plasterers only, work at gutters on suspended ladders, walkways, bridges and scaffolds (no height stated); painters, work at gutters using the hook ladder called 'gutter ladder' where the gutter is at least 15 m above the ground; plumbers-zinc workers only, work at gutters above the void and more than 15 m high where the workers are on suspended ladders, walkways, bridges or scaffolds.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e12","e13","e19","e20","e21","e22","e23","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67"]},"conditions":[{"text":"Art. 22 states that the employer remains responsible for safety at work and that these supplements are not intended to compensate any danger in performing the work; they are paid because the workers face strain or emotions arising from out-of-the-ordinary circumstances. Art. 2 of agreement 123049/CO/124 keeps these sentences from 1 July 2014 (quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c).","evidenceIds":["e16","e17","e18"]},{"text":"Paid only to workers working at the stated heights and only for the hours spent on those works. Same rule in art. 2 of agreement 123049/CO/124 from 1 July 2014 (quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c).","evidenceIds":["e12","e13"]},{"text":"Supplements of Art. 22 and Art. 23 may be cumulated in some cases, but not between works listed in the same article, and the total may not exceed 50% of the normal wage (Art. 24). From 1 July 2014 the same rule is art. 4 of agreement 123049/CO/124 for the supplements of its arts. 2 and 3 (quoted, with the reading of 'same article', in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031).","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"Work inside the gutters is excluded from the gutter supplements; the supplements for erecting and dismantling scaffolding more than 15 m above the void and for work on gutters from suspended ladders do not apply to work done by roofers. Both sentences are repeated in art. 2 of agreement 123049/CO/124 from 1 July 2014 (the roofer exclusion is quoted in lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490).","evidenceIds":["e11","e68"]}],"timing":[{"text":"Art. 22-24 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its arts. 2 to 4 repeat the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. The FOD WASO posting sheet (guidance) attributes the same supplements and the 50% cap to that agreement. The other archived 12 June 2014 agreements replace, from 1 July 2014, chapters 2, 5, 6, 7 and 8 (wage scales), 3, 4 and 9 (worker categories), 11, 14, 16 and 17 (various working conditions) and 15 (travel costs) of the 2011 agreement; chapter 10 is replaced by agreement 123049. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e70","e69","e71"]}],"quantities":[{"text":"Percentages between 10% and 100% depending on the work; cumulation cap 50% of the normal wage.","evidenceIds":["e1","e2","e3","e6","e14"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. Chapter 10 (Art. 22-24) was replaced from 1 July 2014 by art. 8 of agreement 123049/CO/124 of 12 June 2014, whose arts. 2-4 repeat it with the same wording (see timing and the LR5 improvement of 2026-12-11, third).","[Last sentence stale, corrected by the LR5 improvement of 2026-12-11 (re-review): the cumulation rule (2011 Art. 24; art. 4 of agreement 123049/CO/124) is recorded in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031; text kept for history.] Supplements for trenches, demolition of unstable buildings, refineries and nuclear hot zones, factory chimney construction, high-rise shell work and scaffolding are in existing proposition lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490 (2011 decree text) and are not repeated. The list is summarised: the source contains further rows (e.g. spire coverings, dome roofing) and exact row conditions must be read in the source before use. Art. 24 (p-7c4296cc60e5c5d07cb8d749) is outside the assigned packages and cited as context; it was not found in any existing proposition.","LR5 improvement 2026-12-11: title and actor no longer call these 'dangerous-work' supplements, since Art. 22 states that they do not compensate danger (purpose added as a condition); the merged gutter row split into the three Art. 22 rows (plasterers, painters, plumbers-zinc workers) with their own conditions.","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11: currency. The FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026) attributes the wage allowances for special work, including this list (its art. 2) and the 50% cumulation cap (its art. 4), to the 'CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)', which it says comes into effect on 1 July 2014 (passages p-f2ad57b0bf83df9a11db3621, p-ab2d696b6c32661e6a9302ee and p-d462fa77aca15a4ce58f3444). That agreement and its binding royal decree are not archived and were not read. Whether agreement 123049 replaced chapter 10 of the 2011 agreement from 1 July 2014, and with what wording, is therefore unknown, and so is whether the 2011 text stated here is the version in force. The sheet's English list shows the same rows read here (e.g. passage p-3efeb48d26eea251dd724289), but guidance does not establish the binding wording. Same limitation as companion lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11. The church-cock row now reads 'placing, removing and maintaining' as in the source (e6).","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11 (second): the title and the first condition rest on the 2011 wording of Art. 22, which says the supplements are not intended to compensate danger: 'De in dit artikel bedoelde loonbijslagen zijn dus niet' / 'bestemd tot compenseren van het gevaar dat even-' (e16, e17, passage p-fc77b9ad1279c86dde911ccf). The posting sheet's summary of agreement 123049 (Art. 2, passage p-ab2d696b6c32661e6a9302ee; guidance, not law) keeps only the justification 'since the blue collar workers are confronted to tensions or emotions' and does not reproduce that sentence. Whether the sentence is in the wording in force depends on the unread agreement 123049 (currency limitation above) and stays unknown; re-read its Art. 2 when it is archived.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11: currency made explicit. Title, actor and action are now framed as the 2011 text; a timing entry, legalValidity (entry into force 1 January 2011 known, application until unknown), coverage of dependencies (UNKNOWN) and an unresolved reference to the missing agreement 123049/CO/124 and its binding royal decree record that the wording in force from 1 July 2014 is unknown. The sheet passages are now cited as evidence (guidance, not law). The replacement clauses of the four archived 12 June 2014 agreements (pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6, pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc, pc124-cao-2014-06-12-board-lodging p-698215664c3a50b2aa2e7747, pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1) were checked: together they replace chapters 2-9, 11 and 14-17 of the 2011 agreement, not chapter 10; this is cited in the timing entry but does not settle currency. The source itself is still missing: the record must not be used as the current rate list, and Flie must not compute these supplements as validated amounts.","LR5 improvement 2026-12-11 (third): currency settled from the archived binding text. The royal decree of 10 April 2015 (pc124-wage-supplements-cao-binding-2015-04-10, Belgian Official Gazette of 6 May 2015, second edition, pp. 24699-24703) makes agreement 123049/CO/124 of 12 June 2014 generally binding and reproduces it; its art. 8 puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the 2011 agreement. Its arts. 2-4 repeat Art. 22-24 of the 2011 agreement word for word apart from the article numbers and OCR (compared with the Gazette annex and the deposited text pc124-cao-2014-06-12-wage-supplements), including every row and condition recorded here and the sentence that the supplements do not compensate danger, so the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The 2014 rows recorded here were added as quotations; the 2014 wording of the general rules (time only, conventional wage, purpose) is quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c, that of the cumulation rule in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 and that of the trench, demolition, refinery, chimney-building, shell-work, scaffolding and roofer rows in lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, and they are not repeated here. legalValidity.applicationUntil is now OPEN_ENDED, coverage.dependencies records the check, and the unresolved reference to the missing agreement was removed because the source is archived. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application (publication 6 May 2015). No later amendment of agreement 123049 was found in the archive. The record is still research: Flie must not compute these supplements as validated amounts.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e24","e70","e69","e71","e40","e41"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is arts. 2 to 4 of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"coverage":{"dependencies":{"status":"PARTIAL","justification":"Agreement 123049/CO/124 and its binding royal decree of 10 April 2015 (Gazette of 6 May 2015) were read: arts. 2-4 repeat Art. 22-24 and art. 8 replaces chapter X from 1 July 2014. Amendments of agreement 123049 outside the archive were not searched.","passageIds":["p-aad22f4b428cc007967513b0","p-29b88c4a09599f34b1290995","p-d7fb04535dfe3b853a1fb17b","p-6c0f9d22cc19a38477e939f5","p-0bdd4ed71d11f396d4bbc92d"]}},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as arts. 2 to 4 of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-d068f894-2ae0-4532-91e4-256a26f1762c

- inputSha256: `92adc951e2637b79885efdcfa36d72e861a7567ddf335c3917403b804eb5222c`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-814e4223f3eeffab6eae5920 (context), pc124-training-employment-cao-2021-12-16/p-e6bca10949a10df821933ddb (cited), pc124-training-employment-cao-2021-12-16/p-905df2e6c119c52c9b1490e6 (cited), pc124-training-employment-cao-2021-12-16/p-da1f2123a8a9e715e76bf712 (context), pc124-training-employment-cao-2021-12-16/p-9ea9fd02413f94bd6d36f399 (cited), pc124-training-employment-cao-2021-12-16/p-399fb23ea6b7f9ca79c21a07 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d068f894-2ae0-4532-91e4-256a26f1762c","kind":"obligation","title":"PC 124 training CAO 2021 art. 6 §§ 1-2 (historical, 1 September 2021-31 December 2022): to use the sector training and employment schemes the employer completes the training table and returns it via the local employers' organisation to Constructiv's regional manager","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"Artikel 6. § 1. Om gebruik te kunnen maken van de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"werkgever de opleidingstabel gebruiken en"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"Wordt met de opleidingstabel gelijkgesteld de eer-"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"ste aanvraag om gebruik te kunnen maken van één"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"spreid door de lokale werkgeversorganisaties."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"gevuld, moet ze terugsturen naar de lokale werkge-"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"overmaakt aan de bevoegde regiomanager van"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-9ea9fd02413f94bd6d36f399","quote":"pleegt de werkgever de syndicale afvaardiging over"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employer that wants to use the training and employment schemes organised by the CAO of 16 December 2021.","evidenceIds":["e1"]},"action":{"text":"Must use and complete the training table (opleidingstabel).","evidenceIds":["e2"]},"conditions":[{"text":"The employer's first application to use one of the schemes is treated as the training table.","evidenceIds":["e3","e4"]},{"text":"The table is distributed by the local employers' organisations; once completed, the employer returns it to a local employers' organisation, which forwards it to the competent Constructiv regional manager.","evidenceIds":["e5","e6","e7"]},{"text":"Related separate duty, not a precondition for using or returning the training table (art. 6 § 4, context): where there is a union delegation, the employer consults it, by analogy with art. 8 of national CAO no. 9, on how the schemes in the training table are applied in the company.","evidenceIds":["e8"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e9"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-e6bca10949a10df821933ddb and p-905df2e6c119c52c9b1490e6, art. 6 §§ 1-2; art. 6 § 4 p-9ea9fd02413f94bd6d36f399 is context).","Art. 6 § 3 (context, not cited): the regional manager contacts the employer to put the schemes into operation and compiles a training dossier holding only the table and the documents needed.","For Flie: an administrative precondition for sector training support; no worker-facing rule.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 6, §§ 1, 2 and 4 [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-52e05ac6-9365-4576-908b-53c657fbc87d (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e14, e15, e16): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 6, §§ 1, 2 and 4. The art. 6, § 4 entry was reworded: consulting the union delegation is a separate duty triggered by the existence of a union delegation, not a precondition for completing and returning the training table; it stays filed under conditions only because the record has no other place for it.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d22cf733-6e6a-4910-9623-c402562fd82d

- inputSha256: `ef4f679c363c0600bd450639a4acfe345a2d9e2a53ba24c94fc6314ccaf95108`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-ac0faafb8a5de6bd4f7f48a5 (context), pc124-cao-2011-10-13-conditions/p-7668530130a39db10013edce (cited), pc124-cao-2011-10-13-conditions/p-eff2cf0878af2d4201320838 (cited), pc124-cao-2011-10-13-conditions/p-8067b2b2f3dadbe5e6c624b2 (context), pc124-cao-2014-06-12-worker-categories/p-cdf6e9aff1e7d964f9ae0119 (context), pc124-cao-2014-06-12-worker-categories/p-97667117f5b89efadaa3cc46 (cited), pc124-cao-2014-06-12-worker-categories/p-962be97e12d8f45b9f0182ed (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-18eebf43e349d77f253fba54 (context), fps-employment-posting-sheet-pc124-nl/p-96d4ca69b9258b6768cb1cc8 (cited), fps-employment-posting-sheet-pc124-nl/p-efbf655ea85b73a369b7dbd2 (context), fps-employment-posting-sheet-pc124-en/p-7dea1eff90987b8f87f8804f (context), fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (cited), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (context), fps-employment-posting-sheet-pc124-fr/p-f7b9c11f4cdc795d4be71d6b (context), fps-employment-posting-sheet-pc124-fr/p-787f9032cfdcf1d377d914ac (cited), fps-employment-posting-sheet-pc124-fr/p-54741bc3473ecff206aaf3a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d22cf733-6e6a-4910-9623-c402562fd82d","kind":"financial","title":"PC 124 skilled workers in joinery, marble and stone cutting, painting: wage supplement on the category III wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"Dans les entreprises de menuiserie et de charpentes"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"ciation de l'employeur, obtenir un supplément de sa-"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"recht hebben op een loonbijslag van tén minste 10%"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"pierre bleue et blanche, les ouvriers qualifiés ont droit"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-eff2cf0878af2d4201320838","quote":"Dans les entreprises de peinture et décor, les ou-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"ling van de werkgever een loonbijslag bekomen."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"recht hebben op een loonbijslag van ten minste 10%"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"berekend op basis van het loon van de arbeider van"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"Dans les entreprises de peinture et décor, les ou-"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"à un supplément de salaire. Ce supplément est cal-"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-96d4ca69b9258b6768cb1cc8","quote":"beoordeling van de werkgever een loonbijslag bekomen."},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-96d4ca69b9258b6768cb1cc8","quote":"kunnen evenwel recht hebben op een loonbijslag van tenminste 10%"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage"},{"id":"e21","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-787f9032cfdcf1d377d914ac","quote":"Toutefois, les ouvriers dénommés \"premiers toupieurs\" peuvent avoir droit à un supplément de salaire"}],"actor":{"text":"Skilled (geschoolde/qualifiés) blue-collar workers in PC 124 joinery and carpentry, marble and blue/white stone cutting, and painting and decoration companies.","evidenceIds":["e1","e4","e5","e9"]},"action":{"text":"May receive (joinery, painting) or are entitled to (marble and stone cutting) a wage supplement calculated on the category III wage, with the amount set by the employer; 'first moulders' (eerste frezers/premiers toupilleurs) in joinery can be entitled to a supplement of at least 10% of the category III wage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Joinery and painting: supplement at the employer's discretion; marble and stone cutting: entitlement, amount at the employer's discretion.","evidenceIds":["e2","e4","e6","e10"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"First moulders: at least 10% of the category III wage.","evidenceIds":["e3","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","2011 Art. 11 and 2014 Art. 10 have the same wording; the remaining sentences were read in neighbouring passages (2011 p-eff2cf0878af2d4201320838, 2014 p-962be97e12d8f45b9f0182ed).","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. Still open: the royal decree binding the amendment of 30 September 2019 (155214; 6 March 2020 according to the posting sheet) is not archived; amendments after 2022 were not searched for.","Merged from lk-2dcfed51-34cc-4c25-b9a4-a6b398bff6ec (FPS Employment posting sheets, guidance, not law): the sheets print this text as art. 11 of the agreement of 13 October 2011 (106851), whose chapter 3 was replaced from 1 July 2014 by the worker-categories agreement of 12 June 2014 (123570, art. 15 of that agreement); the rule now stands in the same words in art. 10 of 123570. The Dutch sheet says skilled workers 'kunnen' obtain a supplement 'volgens de beoordeling van de werkgever' and the 'eerste frezers' (EN 'first millers', FR 'premiers toupieurs'; called first moulders in this record) 'kunnen evenwel recht hebben' (may be entitled) to at least 10%; the French sheet says 'peuvent avoir droit'. The English sheet's 'are entitled' for skilled workers is a translation looseness. The sheets' 'carpentry and joinery' entry is the joinery case recorded here.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"MERGED_FROM","target":"lk-2dcfed51-34cc-4c25-b9a4-a6b398bff6ec","evidenceIds":["e1","e3","e6","e7","e18","e19","e20","e21"],"note":"The duplicate stated the same joinery rule (employer-set discretionary supplement on the category III wage; first millers/moulders may be entitled to at least 10%) from the FPS Employment posting sheets (English, French, Dutch), as art. 11 of agreement 106851; this record states it from the deposited agreements and the binding decree. The duplicate adds only the comparison of the three sheet versions."}]}
```

## lk-d8834d9f-1065-4251-bc28-88b037e5f2a0

- inputSha256: `0357cd21312fef69fdabd0552d6ce56bbf874c4be60ebd248a5af7a382531fc2`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-176325024dd1390703c07732 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-54b25dbd55c9d19a80c164ce (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b510aee7af0fca0ca9be736f (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (context), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-0da39344a29de0f7ba4b84e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d8834d9f-1065-4251-bc28-88b037e5f2a0","kind":"threshold","title":"PC 124 category IV wage for operators of listed machines of at least 50 hp (2011 wording, art. 10; continued from 1 July 2014 as art. 9 of 123570/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"- torenkranen met een minimumcapaciteit van 50 ton/meter;"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;"},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"50 PK, het loon van de arbeider van categorie IV te krijgen, als zij"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e14","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e17","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van"},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b510aee7af0fca0ca9be736f","quote":"b) in de dakbedekkingsondernemingen kan het aantal arbeiders van de categorie IV de verhouding van"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"a) in de ruwbouwondernemingen kan het aantal arbeiders van de"}],"actor":{"text":"PC 124 workers operating the civil-engineering machines listed in art. 10 (2011 numbering). The machine-operator sentence is placed inside point a) of art. 10 (structural-work companies, 'ruwbouwondernemingen'), before point b) (roofing companies); the 2014 text (art. 9) keeps the same placement. Whether the 50 hp rule also applies to operators in other PC 124 undertakings is not settled by the text.","evidenceIds":["e2","e18","e19","e20"]},"action":{"text":"Must receive the category IV wage when the machine develops at least 50 hp and they have at least two years' practice (one year after successfully completing courses at a centre for civil-engineering machine operators recognised by the construction training fund). The text grants this 'evenwel' (nevertheless): it does not depend on the general category IV criterion of skill clearly higher than category III.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The machine develops at least 50 hp and the operator has at least two years' practice (reduced to one year after successful recognised training).","evidenceIds":["e2"]},{"text":"The machine is one of those listed in art. 10; the list includes, among others, tower cranes of at least 50 tonne-metres and hydraulic excavators on tracks or trucks.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Historical: this 2011 text was replaced from 1 July 2014. Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014. In that decree, art. 9 of the binding text keeps the category IV wage for operators of the listed machines of at least 50 hp.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves art. 9 (category IV wage for operators of the listed machines of at least 50 hp) unchanged.","evidenceIds":["e13","e14","e15","e16","e17"]}],"quantities":[{"text":"At least 50 hp; at least two years' practice; tower cranes at least 50 t/m.","evidenceIds":["e2","e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Historical wording: chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (123570/CO/124, art. 15), generally binding by the royal decree of 10 April 2015 (see timing). The current text is art. 9 of that agreement: lk-97bd6450-8ae7-420f-bd35-e9bff2754e74. Do not use this record as the current rule.","The machine list continues beyond the assigned passage; read the full Art. 10.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Binding status (consolidated from the second-reader notes of 8, 9 and 10 December 2026, whose open points were later settled): the royal decrees binding 123570/CO/124 (10 April 2015, Gazette of 29 April 2015, pc124-worker-categories-cao-binding-2015-04-10) and its amendments of 30 September 2019 (155214: 6 March 2020, Gazette of 13 May 2020, pc124-cao-binding-2020-03-06-worker-categories-155214), 9 January 2020 (157427: 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and 20 January 2022 (172483: 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived and were read. The amendments change only arts. 5 and 6 and add art. 11bis; none touches art. 9. The amendment 155214 only adds to art. 5 (category I A) workers hired after an individual vocational training (lk-8c17c6ec-6ecd-452f-be3b-7c299b071967). The effective dates (1 July 2014; 1 September 2019) are applications of art. 32 of the Act of 5 December 1968, confirmed in the review of 2026-12-10. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the general category IV criterion (skill clearly higher than category III, e1) was listed as a condition alongside the machine rule, which made it a cumulative prerequisite; the text gives operators of the listed machines of at least 50 hp the category IV wage 'evenwel' (nevertheless), so it was removed from the conditions and the action now states the machine entitlement on its own. The title now marks the 2011 wording and where the rule sits now. The superseded limitation lines of 8 and 9 December 2026 ('very likely amended or replaced', 'binding decree not verified', 'no royal decree ... is archived') and the 2026-12-09/10 follow-ups were consolidated into the binding-status line above; their history stays in the second-opinion reports and in git.","LR5 improvement 2026-12-11: the actor stated the 50 hp rule for all PC 124 machine operators; in both the 2011 art. 10 and the 2014 art. 9 the sentence sits inside point a) on structural-work companies, before point b). The actor now states this placement, quoted, and that the text does not settle whether the rule is limited to structural-work companies. The current record lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 is outside this package and was not changed.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d942da52-c3f2-494c-b5a4-cb5241019c29

- inputSha256: `c940d83a1a7ba4321d09ed1ef043355ef75aa939135cc3ee7bf1eb2fcaa031db`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-c4d553fb5bbca9df40fa5cb1 (cited), fps-employment-posting-sheet-pc124-en/p-251ed14753465ac73626eff0 (cited), fps-employment-posting-sheet-pc124-en/p-39503ec3858501d21cafc093 (cited), fps-employment-posting-sheet-pc124-en/p-c159ab0b42f9f54164fee580 (context), fps-employment-posting-sheet-pc124-en/p-978a8636a5bbd65fa3ba785a (context), fps-employment-posting-sheet-pc124-fr/p-ac99cfdccdfe9ea8d0499e3b (cited), fps-employment-posting-sheet-pc124-fr/p-b34c658e79da1f0b87cb66b1 (cited), fps-employment-posting-sheet-pc124-fr/p-1eff2d88249700b155883a44 (cited), fps-employment-posting-sheet-pc124-fr/p-a51072880fcf1d19696f7960 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (context), fps-employment-posting-sheet-pc124-fr/p-274536de03295477ba07d998 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d942da52-c3f2-494c-b5a4-cb5241019c29","kind":"financial","title":"PC 124 board and lodging: employer provides proper board and lodging when daily return home is impossible, or pays allowances per working day (EUR 12.47 / 26.11 at 1 July 2014, indexed quarterly; EUR 16.95 / 35.48 in 10/2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-251ed14753465ac73626eff0","quote":"Art. 4. When the blue collar worker is employed on a building site that is far away from his place of"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"Art. 5. The employer may discharge himself of his obligations provided for in art.4 by paying a"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• Housing allowance: EUROS 12.47;"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• Boarding Reimbursement: EUROS 26.11."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"These amounts are adapted at the beginning of each quarter to the evolution of the consumer price"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• The starting index: 100.355."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"a. increase or decrease with EUROS 0.02 for the housing allowance;"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"indexed housing allowance: EURO 16.95 (10/2026)"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-c4d553fb5bbca9df40fa5cb1","quote":"indexed boarding reimbursement: EURO 35.48 (10/ 2026)"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b34c658e79da1f0b87cb66b1","quote":"Art. 4. Lorsque l'ouvrier est occupé sur un lieu de travail situé à une telle distance de son domicile qu'il"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ac99cfdccdfe9ea8d0499e3b","quote":"Indemnité de logement indexée : 16,95 EUR (10/2026)"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"• The new index: the average of the indices of consumer prices for the first two months of the"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-39503ec3858501d21cafc093","quote":"b. increase or decrease with EUROS 0.05 for the boarding allowance."},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-0da968be700c53621d3c56b2","quote":"23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2885f53596d5e439543c582","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e16","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e17","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e18","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"huis kan terugkeren, moet de werkgever hem naar behoren kost en"},{"id":"e22","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- huisvestingsvergoeding : 12,47 EUR;"},{"id":"e23","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- kostvergoeding : 26,11 EUR."},{"id":"e24","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"l’article 4, moyennant paiement, par jour ouvrable, d’une indemnité de"},{"id":"e25","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"voor kost en huisvesting per werkdag, van de verplichting voorzien bij"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-1eff2d88249700b155883a44","quote":"ouvrable, d'une indemnité de logement et d'une indemnité de nourriture."}],"actor":{"text":"Employer of a PC 124 manual worker working on a site so far from home that daily return is impossible.","evidenceIds":["e1","e10"]},"action":{"text":"Must provide proper board and lodging, or discharge this obligation by paying, per working day, a housing allowance and a board allowance.","evidenceIds":["e1","e2","e10","e21","e24","e25","e26"]},"timing":[{"text":"Adjusted at the start of each quarter: base amount x new index (average CPI of the first two months of the preceding quarter) / starting index 100.355, only when the change reaches EUR 0.02 (housing) or EUR 0.05 (boarding).","evidenceIds":["e5","e6","e7","e12","e13"]},{"text":"Binding force: agreement 123026/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces arts. 4 and 5 as summarised here. The agreement enters into force on 1 July 2014 (art. 8); under art. 32 of the Act of 5 December 1968 the decree takes effect from that date, less than a year before publication, so the rules and base amounts bind all PC 124 employers and manual workers from 1 July 2014.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]}],"quantities":[{"text":"Base amounts from 1 July 2014: housing EUR 12.47, board EUR 26.11 per working day ('par jour ouvrable' / 'per werkdag'); indexed amounts shown for 10/2026: EUR 16.95 and EUR 35.48.","evidenceIds":["e3","e4","e8","e9","e11","e22","e23","e24","e25","e26"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","CLA of 12 June 2014 (123026), in effect from 1 July 2014. For posted workers see the separate proposition on the 30 July 2020 limitation.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-10: the royal decree of 10 April 2015 is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, French and Dutch in two columns) and was read. It settles what the sheet only asserted: the annex has art. 4 (proper board and lodging when the worker cannot return home daily), art. 5 (discharge by a daily housing allowance of EUR 12.47 and a board allowance of EUR 26.11 from 1 July 2014, quarterly indexation on starting index 100.355, thresholds of EUR 0.02 and 0.05) and art. 8 (in force 1 July 2014; replaces chapters XI, XIV, XVI and XVII of agreement 106851). A timing entry was added; the effective date is this reader's application of art. 32, for the reviewer to confirm. Sheet error: all three language versions cite the decree as 'R.D. 21/04/2015 - B.O.G. 08/05/2015' (NL 'K.B. 21/04/2015 - B.S. 08/05/2015', FR 'A.R. 21/04/2015 - M.B. 08/05/2015'); the archived Gazette shows a decree of 10 April 2015 published on 29 April 2015. The Dutch sheet (fps-employment-posting-sheet-pc124-nl, passages p-55ce9773d77d610e34e938b9 and p-3b80ce948f736d44c8224c8d) otherwise reads as here. The amendment of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214) adds only a chapter Vbis on code 95 training costs and does not touch arts. 4 and 5. Still open: the indexed amounts for 10/2026 (EUR 16.95 and 35.48) come from the sheet only.","LR5 improvement 2026-12-11: the allowances are due per working day, not per calendar day. The binding text annexed to the royal decree of 10 April 2015 (art. 5) reads 'par jour ouvrable' / 'per werkdag', and the French sheet (p-1eff2d88249700b155883a44) agrees; the English sheet's 'compensation for boarding and housing per day' (e2 passage p-39503ec3858501d21cafc093) is a translation error. Title, action and quantities now say 'per working day' (review lp-5fb7257d64b50d4cba5d322f, finding QUANTITY). Which days count as working days is not defined in the passage read.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e6c17041-c675-454d-a202-c4d5122f36b8

- inputSha256: `27f72adedf359a2de7d544ef983dd174cac19072072e2d7d411b6b6bfdf58eb8`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-57a3981b8a3fa0ab127feb5b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f873fcda1d69ae500b49e940 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-176325024dd1390703c07732 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (context), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-54b25dbd55c9d19a80c164ce (context), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6c17041-c675-454d-a202-c4d5122f36b8","kind":"definition","title":"PC 124 wage category II A: three alternative routes (2011 wording, art. 8; continued from 1 July 2014 as art. 7 of 123570/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd als arbeiders van de categorie II A."},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"minder dan 18 ton worden beschouwd als arbeiders van de catego-"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e13","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e14","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-176325024dd1390703c07732","quote":"De bestuurders van de andere vrachtvvagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben."},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"De bestuurders van de andere vrachtwagens worden"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"eveneens gelijkgesteld met arbeiders van de categorie III als zij ten"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."}],"actor":{"text":"PC 124 blue-collar workers of category II (art. 7, 2011 numbering) and drivers of commercial vehicles with a load capacity under 18 tonnes.","evidenceIds":["e1","e3"]},"action":{"text":"Are classified in category II A by any one of three alternative routes (any one suffices; they are not cumulative): (a) category II workers who, in the employer's judgement, show above-average skill; (b) category II workers in marble-working undertakings and undertakings cutting white and blue stone, treated as category II A without that judgement; (c) drivers of commercial vehicles with a load capacity under 18 tonnes, treated as category II A.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Route (c) is limited by the next article (2011 art. 9, last paragraph; art. 8 of the 2014 worker-categories agreement 123570/CO/124 as made binding by the royal decree of 10 April 2015): drivers of the other lorries ('andere vrachtwagens', that is lorries below the 18 tonnes payload that art. 9 assimilates to category III) are also assimilated to category III workers when they have at least 3 years' experience. A lorry driver under 18 tonnes is therefore category II A only until reaching 3 years' experience. The same rule is recorded in lk-ef249b10-115b-424c-9502-a48d47669865 and lk-849c8580-7c9d-4845-a986-e24a5e657d3e. Whether every commercial vehicle ('bedrijfsvoertuig') under 18 tonnes, such as a van, is a lorry ('vrachtwagen') in this sense is not settled by the text.","evidenceIds":["e17","e18","e19","e20"]}],"timing":[{"text":"Historical: this 2011 text was replaced from 1 July 2014. Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014. In that decree, art. 7 of the binding text keeps drivers under 18 tonnes payload in category II A.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves art. 7 (category II A, including drivers under 18 tonnes payload) unchanged.","evidenceIds":["e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Load capacity under 18 tonnes.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Historical wording: chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (123570/CO/124, art. 15), generally binding by the royal decree of 10 April 2015 (see timing). Its art. 7 repeats the three routes, referring to art. 6 instead of art. 7 for category II (e9 for the drivers' route): lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30 and lk-97bd6450-8ae7-420f-bd35-e9bff2754e74. Do not use this record as the current rule.","Later classification reforms (PC 124 function classification) were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (pc124-cao-2014-06-12-worker-categories, 123570/CO/124, art. 15; deposited text, binding decree not verified, later amended by pc124-cao-2019-09-30-worker-categories-amendment). This proposition therefore records the 2011 wording as history; whether the replacing text repeats the rule was not compared in this check. [Superseded on the binding status: the binding royal decree of 10 April 2015 is archived and was read; see the update of 2026-12-09.]","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current text is art. 7 of the PC 124 worker-categories agreement of 12 June 2014 (category II workers of above-average ability in the employer's judgement; category II workers in marble and stone-cutting firms; drivers under 18 tonnes payload): lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30 (posting-sheet guidance; on 9 December 2026 compared with art. 7 of the deposited text, which reads the same) and lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 (drivers); asbestos workers' route to II A under the 2022 amendment in lk-69851fdc-ced9-456e-86f0-5c1685dc143d and lk-123d339b-82fa-437d-aedb-84ce656e4e37. No royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments of 30 September 2019, 9 January 2020 and 20 January 2022 generally binding is archived; the FPS Employment posting sheet (guidance; for 123570 also the minimum-wage database) gives royal decrees of 10 April 2015, 6 March 2020, 22 June 2020 and 14 October 2022, not verified from the decrees. The amendments change only arts. 5 and 6 and add art. 11bis. [Superseded on the binding status: all royal decrees binding 123570 and its three amendments are now archived and were read; see the update of 2026-12-09 and the follow-up of 2026-12-10.]","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the point left open above: the statements in the earlier lines that the binding decree was 'not verified' and that 'no royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments ... is archived' are superseded for 123570, 157427 and 172483. A timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added; art. 7 of the binding text keeps drivers under 18 tonnes payload in category II A, so the rule recorded here continued in generally binding form after 1 July 2014. The effective date is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-10: the royal decree binding 155214 is now archived; see the follow-up of 2026-12-10.] Amendments after 2022 were not searched for.","Follow-up 2026-12-10: the royal decree of 6 March 2020 making the worker-categories amendment of 30 September 2019 (155214/CO/124) generally binding is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020, pages 33849 and 33850) and was read, which settles the last point left open above; a timing entry quoting it was added. The amendment only adds to art. 5 (category I A) workers hired after an individual vocational training (IBO, FPIe, PFI): at least the category II wage after 6 months and category II A within 24 months at the same employer (recorded in lk-8c17c6ec-6ecd-452f-be3b-7c299b071967; the indent was replaced by the amendment of 9 January 2020, binding decree of 22 June 2020). It does not touch art. 7. It does add a second route into category II A for those trainees (within 24 months); the amendment of 20 January 2022 (172483, binding decree of 14 October 2022) adds another for asbestos workers with the personal certificate (lk-69851fdc-ced9-456e-86f0-5c1685dc143d); neither changes the category II A wording recorded here. All royal decrees binding 123570 and its three amendments (10 April 2015, 6 March 2020, 22 June 2020, 14 October 2022) are now archived; by art. 32 of the Act of 5 December 1968 the 2019 amendment binds from 1 September 2019, less than a year before its Gazette publication (this reader's application, for the reviewer to confirm).","LR5 improvement 2026-12-11: the three alternative routes into category II A (employer's judgement of above-average skill; category II workers in marble and stone-cutting firms; drivers of commercial vehicles under 18 tonnes) were recorded as the action plus two conditions, which the record format reads as cumulative prerequisites; they are now stated as alternatives in the action and the conditions are empty. The actor was limited to category II workers, which does not hold for the drivers' route (art. 8, third paragraph, has no reference to art. 7); it now names both. The title marks the 2011 wording and numbering. Later routes into II A added by amendments (trainees after IBO/FPIe/PFI, asbestos workers) are noted in the follow-up of 2026-12-10 and are not part of this record.","LR5 improvement 2026-12-11: both initial reviewers found that route (c) (drivers under 18 tonnes in category II A) was stated without its counter-rule. 2011 art. 9, last paragraph, and art. 8 of the binding 2014 text assimilate drivers of the other lorries to category III once they have at least 3 years' experience; this was added as an exception quoting both texts, with cross-references to lk-ef249b10 and lk-849c8580, and the open point whether 'bedrijfsvoertuig' is wider than 'vrachtwagen'. The 2026-12-08 and 2026-12-09 lines that call the binding decree unverified or unarchived are now marked superseded in place.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e9100432-4505-45e0-8f68-dbe1270807b8

- inputSha256: `6a868bfbc7624f296f3dd7973a3cca80ea62a1cb0f9e28aea73b8ee7b981fa52`
- dependencyDigests: `{"lk-69851fdc-ced9-456e-86f0-5c1685dc143d": "c324198a311bf28190c5a113cde97ec0c30dddf0c0e001006edb8518d409e392"}`
- passages: fps-employment-posting-sheet-pc124-en/p-1d5b285dd64e15ecd5b38c1c (context), fps-employment-posting-sheet-pc124-en/p-d2868f06c25eb3f900be961d (cited), fps-employment-posting-sheet-pc124-en/p-f713545b5b1871805a26fa26 (context), pc124-cao-2022-01-20-worker-categories-amendment/p-5d3c72d6230f9f5f9e269a01 (context), pc124-cao-2022-01-20-worker-categories-amendment/p-9275227a0b851ddee03343ee (cited), pc124-cao-2022-01-20-worker-categories-amendment/p-30efff3526f54986a3bf4401 (cited), pc124-cao-2022-01-20-worker-categories-amendment/p-6d62e17a1c752ed7f0b250e7 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9100432-4505-45e0-8f68-dbe1270807b8","kind":"definition","title":"PC 124 worker categories (agreement 123570, art. 11bis, added by agreement 172483): the provisions on the division into categories of workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials also apply to workers engaged in the processing and removal of weakly-bound asbestos waste, from 1 December 2021","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d2868f06c25eb3f900be961d","quote":"Art.11bis. The provisions concerning the division into categories for workers engaged in the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d2868f06c25eb3f900be961d","quote":"engaged in the processing and removal of weakly-bound asbestos waste."},{"id":"e3","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-9275227a0b851ddee03343ee","quote":"précitée est complété avec un article 11 bis rédigé"},{"id":"e4","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-9275227a0b851ddee03343ee","quote":"verwerking en het afvoeren van zwak gebonden"},{"id":"e5","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-30efff3526f54986a3bf4401","quote":"1 december 2021. 1er décembre 2021."},{"id":"e6","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e7","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer of PC 124 manual workers active in the processing and removal of weakly-bound asbestos waste.","evidenceIds":["e3","e4"]},"action":{"text":"Classifies those workers under the category provisions that apply to workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials (art. 11bis, added to chapter 2 of 123570 by art. 4 of agreement 172483 of 20 January 2022).","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"The extension relies on the asbestos categorisation of agreement 123570 (see lk-69851fdc-ced9-456e-86f0-5c1685dc143d); that categorisation is not described here.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Art. 11bis applies from 1 December 2021, the date on which agreement 172483 enters into force (its art. 5).","evidenceIds":["e3","e5","e10"]},{"text":"Binding force: agreement 172483/CO/124 was made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 172483 starts on 1 December 2021, more than a year before 22 December 2022, so art. 11bis binds generally from 22 December 2021 at the earliest.","evidenceIds":["e7","e8","e9","e10","e6","e11","e12"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Open point: the position of employers for 1 to 21 December 2021 is left open. Art. 26 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-a697d61c3b1144682431b98f) also makes the individual clauses of an agreement concluded in a joint committee binding on other employers and workers within its scope, unless the individual contract contains a contrary written clause, from fifteen days after the publication referred to in art. 25; that publication date was not read. The asbestos categorisation that art. 11bis extends is the asbestos indent of art. 6 (category II) as replaced by art. 3 of agreement 172483; those rules are not described here.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor for the art. 11bis extension to weakly-bound asbestos waste; it has its own agreement, start date and binding decree."},{"type":"DEPENDS_ON","target":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","evidenceIds":["e3","e4"],"note":"Art. 11bis extends the asbestos categorisation of agreement 123570 (category II asbestos workers); that categorisation is the subject of the target proposition."}]}
```

## lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e

- inputSha256: `5a124f25699cdaa0dfb84d68e29632de4e3f41696bb3893d09d543f5d984fb4d`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-3fe03841ddcede5f989af9e3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1ff947e94d116ec1264d4bcc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-a767ecdbd12bc9b418962c83 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-2070dd04b192864bc462a631 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-87eb9dd7bed8e7ac61130178 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e","kind":"obligation","title":"PC 124 employer must provide rain and cold protective clothing","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1ff947e94d116ec1264d4bcc","quote":"Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1ff947e94d116ec1264d4bcc","quote":"De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-2070dd04b192864bc462a631","quote":"Art. 2. De werkgevers zijn verplicht beschermingskledij tegen regen"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-2070dd04b192864bc462a631","quote":"en koude ter beschikking te stellen van de arbeiders die aan dergelijk"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers.","evidenceIds":["e1","e3"]},"action":{"text":"Must make protective clothing against rain and cold available to workers exposed to such weather.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The clothing must give the protection required by ARAB, the Codex on well-being at work and the Well-being Act of 4 August 1996.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 25 of the agreement of 13 October 2011 (chapter XI) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and art. 2 of the 2014 agreement repeats the duty to make protective clothing against rain and cold available to exposed workers, with the same reference to the ARAB, the Codex on well-being at work and the Well-being Act of 4 August 1996. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XI (art. 25) was replaced from 1 July 2014 by art. 2 of agreement 123026/CO/124, which repeats the rule (see timing).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and art. 2 of the annexed text was added to the actor and action. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc

- inputSha256: `954460ed6f69fabdeee6a21ed16ae163ecf98eeb4efa93c1d3ff09efb8c7b7d4`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-edc060ba716d6479065d7fd7 (context), pc124-training-employment-cao-2021-12-16/p-629c777fcf0d167ccf2d736c (cited), pc124-training-employment-cao-2021-12-16/p-2ec382bb78d5af87b807cd43 (context), pc124-training-employment-cao-2021-12-16/p-e8ecb322b4eee6b04224865a (cited), pc124-training-employment-cao-2021-12-16/p-d384a3d8257f36907a3ceb98 (cited), pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (context), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (context), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a68d5f1da3c7c6d9c6998080 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-9970c457d749caf1cde21394 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-91dfe164eb42e539457dcba7 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0bf86f4b71cd13b9acd83447 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-5a0fc4c9de80002889a0f837 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-f382171b5dd06a4d658b1a6d (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-18273e6b5f913087acec935f (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-2179d509b7516c1465eba1d2 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-330aec7694b59b72192fb91e (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a7bab99b026ba7588647e0d1 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-d5f623e0e6a30c7bc4ac8aaa (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc","kind":"financial","title":"PC 124 training CAO 2021 arts. 12 § 1 and 13 §§ 1-2 (historical, 2021-2022): Constructiv premiums of EUR 400 and EUR 500 for young people progressing in two- or three-year recognised alternating training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"Artikel 12. § 1. Wanneer een door de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"twee jaar wordt georganiseerd, dan wordt door"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"Constructiv een aanmoedigingspremie van € 400"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"eerste jaar heeft voltooid, op voorwaarde dat hij aan"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"het einde van het eerste kwartaal van zijn tweede"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"de premie ten vroegste betaald de tweede maand"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"van het eerste opleidingsjaar."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"Beheerscomité is erkend, over een duurtijd van drie"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"een aanmoedigingspremie van € 400 toegekend"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"aan de jongere op voorwaarde dat hij aan het einde"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"van het tweede opleidingsjaar."},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"§ 2. Wanneer de jongere met succes zijn tweede"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"Constructiv een aanmoedigingspremie van € 500"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"aan het einde van het eerste kwartaal van zijn derde"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"de premie ten vroegste betaald eind december van"},{"id":"e16","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"beschikbare middelen van Constructiv uitbetaald."},{"id":"e17","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"Het 1ste lid van artikel 13, § 1 moet als volgt"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"zijn eerste opleidingsjaar heeft voltooid op"},{"id":"e20","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e21","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e22","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e23","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e24","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-9970c457d749caf1cde21394","quote":"over een duurtijd van drie jaar wordt georganiseerd, wordt door Constructiv een aanmoedigingspremie van 400 EUR toegekend aan de jongere op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn tweede opleidingsjaar nog actief is."},{"id":"e25","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-5a0fc4c9de80002889a0f837","quote":"(Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)"},{"id":"e26","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-2179d509b7516c1465eba1d2","quote":"une prime d'encouragement de 400 EUR est octroyée par Constructiv au jeune qui a terminé avec succès sa première année pour autant qu'il soit toujours actif à la fin du premier trimestre de sa deuxième année de formation."},{"id":"e27","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-2179d509b7516c1465eba1d2","quote":"la prime est payée au plus tôt le deuxième mois du premier trimestre qui suit la deuxième année de formation."},{"id":"e28","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-91dfe164eb42e539457dcba7","quote":"op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn derde opleidingsjaar nog actief is."},{"id":"e29","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-330aec7694b59b72192fb91e","quote":"pour autant qu'il soit toujours actif à la fin du premier trimestre de sa troisième année de formation."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"Young person in an alternating training organised by the communities or regions and recognised by Constructiv's management committee under art. 2 § 3, lasting two or three years.","evidenceIds":["e1","e2","e8"]},"action":{"text":"Receives from Constructiv EUR 400 after the first training year and, in a three-year training, EUR 500 after successfully completing the second training year.","evidenceIds":["e3","e9","e12","e13"]},"conditions":[{"text":"Two-year training (art. 12 § 1): the first year was successfully completed and the young person is still active at the end of the first quarter of the second training year.","evidenceIds":["e4","e5"]},{"text":"Three-year training (art. 13 § 1): the young person is still active at the end of the first quarter of the second training year; the French text, in the deposited agreement and in the French Gazette annex, also requires a successfully completed first year, which the Dutch text (deposited and Gazette) does not repeat (see limitations); the registry's erratum to the 2023 successor agreement adds that condition to the equivalent Dutch paragraph, matching the French.","evidenceIds":["e9","e10","e18","e19","e24","e26"]},{"text":"Three-year training, EUR 500 (art. 13 § 2): the second training year was successfully completed and the young person is still active at the end of the first quarter of the third training year.","evidenceIds":["e12","e14","e28","e29"]}],"exceptions":[{"text":"Paid within the limits of Constructiv's available resources (art. 15).","evidenceIds":["e16"]}],"timing":[{"text":"EUR 400 in a two-year training: paid at the earliest in the second month of the first quarter after the end of the first training year.","evidenceIds":["e6","e7"]},{"text":"EUR 400 in a three-year training: paid at the earliest in the second month of the first quarter after the end of the second training year, as the text reads.","evidenceIds":["e11","e27"]},{"text":"EUR 500: paid at the earliest at the end of December of the third training year.","evidenceIds":["e15"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e17"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. The French Gazette text reproduces the same agreement as annex 1 with the same registration. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e20","e21","e22","e23","e25","e30","e31","e32"]}],"quantities":[{"text":"EUR 400 and EUR 500.","evidenceIds":["e3","e9","e13"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-629c777fcf0d167ccf2d736c, p-e8ecb322b4eee6b04224865a and p-d384a3d8257f36907a3ceb98; art. 15 (p-e091b962b8895edd79bb0faf, also assigned) for the budget limit).","Text differences: the Dutch art. 13 § 1 omits 'met succes zijn eerste jaar heeft voltooid' while the French column requires a successfully completed first year ('qui a terminé avec succès sa première année'); for the 2023 successor CAO the registry's erratum printed on page 1 of the archived copy (pc124-cao-2023-06-26-training-employment) corrects exactly this Dutch paragraph to '... die met succes zijn eerste opleidingsjaar heeft voltooid op voorwaarde dat ...' (proposition lk-2a6e913a, P1-039), so the French reading was kept for the successor. Whether the same applies to this 2021 text was not settled: both Gazette annexes of the royal decree of 7 October 2022 keep the difference (see the Gazette limitation below). Language difference in a historical text; documentation only. Both columns of art. 13 § 1 set payment after the second training year ('suit la deuxième année'). In art. 13 § 2 a line is missing from the deposited PDF text layer in both columns (between 'aanmoedigingspremie van € 500' and 'aan het einde van het eerste kwartaal van zijn derde'); the Gazette annexes give the full wording, 'op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn derde opleidingsjaar nog actief is' (Dutch, e28) and 'pour autant qu'il soit toujours actif à la fin du premier trimestre de sa troisième année de formation' (French, e29), which confirms the reading.","The premiums are paid by Constructiv to the young person, not by the employer.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr) was read on 9 December 2026 for arts. 13 and 41 only; it differs from the deposited French column editorially ('EUR' for '€', 'six' for '6').","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Gazette annexes (evidence e24 to e29): annex 1 to the royal decree of 7 October 2022 reproduces the Dutch art. 13, § 1 without the condition of a successfully completed first year, as in the deposited Dutch column, and the French annex 1 (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, passage p-2179d509b7516c1465eba1d2, read 9 December 2026) keeps the French reading 'au jeune qui a terminé avec succès sa première année', as in the deposited French column. Both languages of the Official Gazette therefore keep the difference; the publication does not settle it. Art. 12, § 1 (two-year training) states the condition in the Dutch Gazette text too ('aan de jongere die met succes zijn eerste jaar heeft voltooid'). The difference stays documentation only (row 32 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e30, e31, e32): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968, pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-eb70b8c0-8ef3-4953-86a7-10193728baf3

- inputSha256: `b788f5d8667669dbf27f2c3f5e39fdfb732cf788c2e027bbdc0d72f6b4238d52`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-5f1435077f86f1b3a1164769 (cited), pc124-cao-2014-06-12-travel-costs/p-7b48f22c0e61087a1fe0bf73 (context), pc124-cao-2014-06-12-travel-costs/p-e2915084e2999628771dc720 (context), pc124-cao-2014-06-12-travel-costs/p-898cb4f327f3aeec17cd45a1 (cited), pc124-cao-2014-06-12-travel-costs/p-cb953e0223bae1ca12747afc (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eb70b8c0-8ef3-4953-86a7-10193728baf3","kind":"amendment","title":"PC 124 travel-cost CAO of 12 June 2014 replaced chapter 15 of the 2011 conditions agreement from 1 July 2014 and was itself replaced from 1 December 2019","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-5f1435077f86f1b3a1164769","quote":"CAO van 12 juni 2014 CCT du 12 juin 2014"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e12","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e13","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e14","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur"}],"actor":{"text":"The PC 124 travel-cost agreement of 12 June 2014.","evidenceIds":["e1"]},"action":{"text":"Entered into force on 1 July 2014 for an indefinite period and replaced chapter 15 of the CAO of 13 October 2011 on working conditions; it could be terminated with six months' notice by registered letter to the PC 124 chair; it was replaced by the travel-cost CAO of 30 September 2019, in force from 1 December 2019.","evidenceIds":["e2","e3","e4","e5","e6"]},"timing":[{"text":"In force 1 July 2014; replaced from 1 December 2019.","evidenceIds":["e2","e3","e6"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Amended during its life by the agreement of 11 February 2016 (132620/CO/124, in force 1 February 2016, with the same duration and notice terms): art. 3, second paragraph replaced (Google Maps instead of Mappy from 1 February 2016) and new scales A and B annexed, adapted to the rail tariffs of 1 February 2016.","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Existing proposition lk-aca396ce-45e2-4e06-8d12-16ab43cf9217 (2011 travel provisions, royal-decree text) should be read as superseded for home-site travel costs from 1 July 2014; this was not re-checked for each provision.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); the amending agreement of 11 February 2016 added to the history.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c

- inputSha256: `917b0fb1913ca664855a0ad8945c9dd55dc9d15946e25568973cb6fd418e9cd3`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-73c63ccbbc4ca3b9710e677c (cited), fps-employment-posting-sheet-pc124-en/p-41b446d05349fe404d59b5d4 (cited), fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e5aea19b5570f74d9e619730 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e9314f53589aeb32f3931dde (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-fba98551d6ff4b4a6abe13e4 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-510eeb102fe6545ae73a5de3 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-8e621a5018fba82c21b5d594 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-541d74391833e1f1e27a5fac (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e82fb505221191bf9f81339f (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-2daf2afadd7924b219a2c77c (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-bd9b4d8616997908cff4aecb (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-4d92c63a1e92b15b9297791e (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-687f69158c9553dc25e22d3b (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-6c32c084910966b48b099de7 (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-676c6abd1bf6909b1f5b5326 (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-cf6bacf9d2b81d5c8cbabc7a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-1871a46469b2d5845039bf58 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-e912e9fa29063c71aaeaa0eb (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-97ba58746f2ae32abe6948fd (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c","kind":"obligation","title":"PC 124 ready-mixed concrete: start between 6 and 9 a.m.; worker entitled to a full 8-hour day, possibly on other plant tasks at the normal function's wage, save shorter days of at least 6 hours under the art. 4bis § 4 regime","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"§ 2. Regardless of the starting time of work, the blue collar worker shall be entitled to a full working"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"In order to guarantee a daily task of the 8 working hours the workers may be deployed to other tasks"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"such a case, the wages of their normal function are guaranteed."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73c63ccbbc4ca3b9710e677c","quote":"Art. 3. § 1. The normal starting time of the working day may be established between 6 a.m. and"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-927f346d78496cc2a107dc6d","quote":"§ 3. The working hours are spread over the first five days of the week."},{"id":"e6","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"telle que fixée par le règlement de travail soit"},{"id":"e7","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"zoals vastgesteld in het arbeidsreglement wordt"},{"id":"e8","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"arbeidsdag kan worden vastgesteld tussen 6 uur"},{"id":"e9","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-fba98551d6ff4b4a6abe13e4","quote":"l'ouvrier se voit garantir une journée complète de"},{"id":"e10","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-fba98551d6ff4b4a6abe13e4","quote":"de leur fonction normale est garanti."},{"id":"e11","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-541d74391833e1f1e27a5fac","quote":"cinq premiers jours de la semaine."},{"id":"e12","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-bd9b4d8616997908cff4aecb","quote":"Artikel 3. De artikelen 3 en 4 van de voormelde"},{"id":"e13","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-bd9b4d8616997908cff4aecb","quote":"fixée par le règlement de travail soit respectée."},{"id":"e14","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-4d92c63a1e92b15b9297791e","quote":"l'ouvrier se voit garantir une journée complète de"},{"id":"e15","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-687f69158c9553dc25e22d3b","quote":"cinq premiers jours de la semaine."},{"id":"e16","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-cf6bacf9d2b81d5c8cbabc7a","quote":"treedt in werking op 1 oktober 2009. Zij heeft"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e21","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover-"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-67d96507cd12dc7b40c24541","quote":"§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e33","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e34","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e35","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"§ 4. Boven een pot van 24 uren die onder de vorm van volledige"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"uurrelingen van kortere duur dan in de artikel 3, § 2 van deze"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e42","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e43","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e44","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."}],"actor":{"text":"Employer of manual workers in a company producing and/or supplying ready-mixed concrete.","evidenceIds":["e1","e31","e32"]},"action":{"text":"Must give the worker a full working day of 8 hours regardless of starting time, save where the shorter-schedule regime of art. 4bis § 4 has been introduced (see exceptions); to fill the day the worker may be deployed on other tasks inherent to the concrete plant, with the wage of the normal function guaranteed.","evidenceIds":["e1","e2","e3","e9","e10","e14"]},"conditions":[{"text":"Normal start between 6 a.m. and 9 a.m. at the latest; the start may change individually and from day to day provided the notification procedure laid down in the work rules is respected (art. 3 § 1, Dutch and French, in the 2006 text and unchanged in the text replaced by agreement 96323; the English sheet wrongly says 'laid down in the Labour Act'); hours spread over the first five days of the week (art. 3 § 3 as replaced).","evidenceIds":["e4","e5","e8","e6","e7","e11","e13","e15"]}],"exceptions":[{"text":"Art. 4bis § 4 of agreement 80435, inserted by art. 3 of agreement 96323 (generally binding from 1 October 2009): above a pot of 24 hours to be recovered as full days, the 40-hour weekly average of art. 4 § 2 may be kept by schedules shorter than the duration prescribed in art. 3 § 2; the daily working time may then not be less than 6 hours, the working day may not be interrupted and negative balances are forbidden. Under art. 7 § 5, added by art. 5 of agreement 96323, this regime may be introduced only with the agreement of the union delegation or, where there is none, of the workers, that agreement being submitted through an employers' organisation to the joint committee for approval. Without that agreement, or within the first 24 hours of the pot, the full 8-hour day of art. 3 § 2 applies. The regime itself is stated in lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d.","evidenceIds":["e27","e36","e37","e38","e39","e40","e41","e42","e43","e44"]}],"timing":[{"text":"Arts. 3 and 4 of agreement 80435 read as replaced by agreement 96323 of 8 October 2009, in force from 1 October 2009.","evidenceIds":["e12","e16"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition) and the amending agreement 96323/CO/124 by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); both reproduce the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 80435 starts on 1 July 2006 and so binds generally from 3 July 2007 at the earliest; 96323 starts on 1 October 2009, less than a year before 20 August 2010, so the replaced arts. 3 and 4 bind generally from 1 October 2009.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30"]},{"text":"No later amendment of arts. 3 and 4 is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e33","e34","e35"]}],"limitations":["Research package rq-0853f8fa53cce28e580ed95798aeb8c8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-73c63ccbbc4ca3b9710e677c, p-927f346d78496cc2a107dc6d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006'; the agreement itself says 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-73c63ccbbc4ca3b9710e677c and p-927f346d78496cc2a107dc6d are context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Second-reader check 2026-12-08: no claim changed at that time. The French sheet version of art. 3, § 1 (FR p-38d80d16c3feaacb9148a9bd) makes the daily individual change of starting time conditional on 'la procédure de notification telle que fixée par le règlement de travail' (the notification procedure in the work rules), where the English sheet says 'laid down in the Labour Act'. § 2 and § 3 read the same (French: the worker 'se voit garantir' a full day of eight hours).","Text update 2026-12-08: checked against the deposited text of agreement 80435/CO/124 (pc124-cao-2006-06-22-ready-mixed-work-regimes). Art. 3 § 1 says in Dutch ('zoals vastgesteld in het arbeidsreglement') and in French that the notification procedure is the one in the work rules; the condition was corrected and the English sheet's 'Labour Act' is recorded as a sheet error. § 2 (full day of eight hours, other plant tasks, wage of the normal function) and § 3 (first five days of the week, printed after art. 4 § 2 in the 2006 text) are confirmed. Still open: the agreement does not describe the notification procedure, which each company's work rules must contain; for the amending agreement 96323 of 8 October 2009 see the second text update; the 2026 amendment 199091 changes art. 11 only; the royal decree of 18 May 2008 binding 80435 is not in the copy.","Text update 2026-12-08 (second): agreement 96323/CO/124 of 8 October 2009 (pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment) is now archived and was read. It replaces arts. 3 and 4 of 80435 from 1 October 2009. The replaced art. 3 keeps the same wording on the points claimed here: start between 6 and 9 a.m., notification procedure in the work rules, full day of eight hours with other plant tasks at the wage of the normal function (§ 2), and the first five days of the week, now placed as art. 3 § 3 as on the sheet. The claims are unchanged in substance; agreement quotes and a timing entry were added. Not described here: the replaced art. 4 and the new arts. 4bis and 4ter (10-hour day, 11 hours of rest, yearly average of 40 hours, compensatory rest). Still open: the binding royal decrees for 80435 and 96323 are not in the copies; other amendments of arts. 3 and 4 after 2009 were not searched for.","Update 2026-12-09: the royal decrees of 18 May 2008 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18) and 13 June 2010 (pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13) are now archived and were read. They settle the point left open on 8 December ('the binding royal decrees for 80435 and 96323 are not in the copies'): both agreements are generally binding, 80435 from 3 July 2007 at the earliest and the replaced arts. 3 and 4 from 1 October 2009. The Gazette annexes read as the deposited texts on the points claimed here (6 to 9 a.m.; notification procedure 'zoals vastgesteld in het arbeidsreglement'; full day of eight hours with other plant tasks at the wage of the normal function; first five days of the week as art. 3 § 3 in the 2009 text). The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. Still open: amendments of arts. 3 and 4 after 2009 were not searched for; the notification procedure itself is left to each company's work rules.","LR5 improvement 2026-12-11: the actor now cites art. 1 of agreement 80435 in the Gazette annex of the royal decree of 18 May 2008, not only the posting sheet. The open point 'amendments of arts. 3 and 4 after 2009 were not searched for' (text updates of 8 and 9 December) is closed as far as the archive goes: the 2026 amending agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only (timing entry). That agreement is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","LR5 improvement 2026-12-15: an independent review found that the record stated the full 8-hour day of art. 3 § 2 without its derogation. Art. 4bis § 4 (inserted by agreement 96323) allows, above a 24-hour pot recovered as full days, schedules shorter than the art. 3 § 2 duration with a minimum of 6 uninterrupted hours a day and no negative balance, subject to the agreement required by art. 7 § 5 (added by art. 5 of 96323). This exception was added from the Gazette annex of the royal decree of 13 June 2010 (Dutch quotes; the French column reads the same), and the title and action now name it. Whether a given company has introduced that regime with the required agreement and joint-committee approval is a company fact, unknown here. A negative scenario: a worker starting at 9 a.m. in a company without the art. 4bis § 4 regime who is sent home after 6 hours is outside the exception, so the full 8-hour day applies.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-ee114bef-2619-46df-b06d-c72364bead7c

- inputSha256: `52791963d4e8cc1f5db59af111b09f269aae958ad101778ccb2efe1b4f3cb231`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-90c779544b3dee3c80f784c6 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c3ef18a6eb5e9f1dd163031b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-e534c30dabedefad43d0c96b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-98289d18cea630c10b4f5fc9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-f28ab27064dec2a14d508d13 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee114bef-2619-46df-b06d-c72364bead7c","kind":"financial","title":"PC 124 special-works wage supplements paid only for time spent, on the conventional wage (2011 art. 22; art. 2 of agreement 123049/CO/124 from 1 July 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"is de werkgever verantwoordelijk voor de arbeidsveiligheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-98289d18cea630c10b4f5fc9","quote":"De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c3ef18a6eb5e9f1dd163031b","quote":"De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e6","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e7","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e8","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e9","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e10","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e11","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e12","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-33a8a433b17da8ccb8efe4e3","quote":"lité d’assurer la sécurité du travail incombe à l’employeur. ver verantwoordelijk voor de arbeidsveiligheid."},{"id":"e16","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-33a8a433b17da8ccb8efe4e3","quote":"Les suppléments de salaires prévus au présent article ne sont pas De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot"},{"id":"e17","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-33a8a433b17da8ccb8efe4e3","quote":"destinés à compenser le danger qu’il y aurait à effectuer les prestations compenseren van het gevaar dat eventueel bestaat bij de uitvoering van"},{"id":"e18","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"En conséquence, ces suppléments de salaires sont uniquement dus Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd"},{"id":"e19","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"Les pourcentages indiqués doivent être calculés sur le salaire De aangeduide percentages moeten berekend worden op het rege-"},{"id":"e20","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"conventionnel et ne doivent être payés qu’aux seuls ouvriers travaillant lingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"aux diverses hauteurs citées et pour les heures consacrées à ces travaux. werken op de verschillende aangeduide hoogten en voor de uren die"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers whose workers perform the special works listed in Art. 22 of the 2011 agreement (art. 2 of agreement 123049/CO/124 from 1 July 2014).","evidenceIds":["e2"]},"action":{"text":"Must pay the listed percentage wage supplements, calculated on the regulated (conventional) wage, only for the hours actually spent on those works. The article states that the employer remains responsible for work safety and that the supplements are not intended to compensate any danger in performing the work.","evidenceIds":["e2","e3","e1","e4","e18","e19","e20","e21","e15","e16","e17"]},"conditions":[{"text":"The height-related percentages are paid only to the workers working at the stated heights, for the hours spent on those works.","evidenceIds":["e3","e19","e20","e21"]}],"timing":[{"text":"Art. 22 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 2 repeats the rule with the same wording. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e23","e22","e24"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter X (arts. 22-24) was replaced from 1 July 2014 by art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), whose art. 2 repeats these sentences with the same wording (see timing).","Requires hour-level recording of time per task type to compute; this proposition does not authorise automatic payroll calculation.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: currency settled from the archived binding text: art. 2 of agreement 123049/CO/124, generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition), repeats from 1 July 2014 the employer's responsibility for safety, the statement that the supplements do not compensate danger, the time-only rule and the calculation on the conventional wage ('regelingsloon') for the hours spent at the stated heights; quoted and dated by a timing entry and legalValidity. The safety and no-danger-compensation statement was moved from the conditions into the action, since it is context, not a prerequisite; the condition now records the height rule. The cumulation rule (art. 24 of the 2011 agreement, art. 4 of agreement 123049: not within the same article, total at most 50% of the normal wage) is in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 and is not repeated here. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e5","e23","e22","e24","e13","e14"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 2 of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 2 of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-ef249b10-115b-424c-9502-a48d47669865

- inputSha256: `da1fe2ed1ed5b902bf20896abd7494bc3e31e1ca66c09a78744652575bba6b5a`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-e5fcf6d48d2a7c74efde7579 (context), pc124-cao-2011-10-13-conditions/p-d3936c8a1bdd2e370c1b1b37 (cited), pc124-cao-2011-10-13-conditions/p-f1e6c10349f3f1f41e70674e (cited), pc124-cao-2011-10-13-conditions/p-87499f1d8f7595fc555fdee2 (context), pc124-cao-2014-06-12-worker-categories/p-3acc66e2a51a845db13ece8e (context), pc124-cao-2014-06-12-worker-categories/p-816e27f930a336af4d77439a (cited), pc124-cao-2014-06-12-worker-categories/p-7207cce3b408a1f752c3ca3c (cited), pc124-cao-2014-06-12-worker-categories/p-329bf2281c057d8c08e6b249 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef249b10-115b-424c-9502-a48d47669865","kind":"definition","title":"PC 124 lorry drivers: 18 tonnes or more payload, or 3 years' experience, assimilated to category III","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d3936c8a1bdd2e370c1b1b37","quote":"Les chauffeurs de véhicules automobiles de 18 ton-"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d3936c8a1bdd2e370c1b1b37","quote":"nes et plus de charge utile sont assimilés à des ou-"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f1e6c10349f3f1f41e70674e","quote":"camions sont également assimilés à des ouvriers de"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f1e6c10349f3f1f41e70674e","quote":"ais zij ten minste 3 jaren ervaring hebben."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"Les chauffeurs de véhicules automobiles de 18 ton-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"camions sont également assimilés à des ouvriers de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"als zij ten minste 3 jaren ervaring hebben."},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e17","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e18","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e19","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"Les chauffeurs de véhicules automobiles de 18 tonnes et plus de"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."}],"actor":{"text":"Blue-collar drivers of motor vehicles employed by PC 124 employers.","evidenceIds":["e1","e5"]},"action":{"text":"Drivers of motor vehicles with a payload of 18 tonnes or more are assimilated to category III; drivers of other lorries are also assimilated to category III if they have at least 3 years' experience.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e20","e21"]},"conditions":[{"text":"For drivers of other lorries: at least 3 years' experience.","evidenceIds":["e4","e7"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves the drivers' rule (art. 8, category III, of the 2014 agreement) unchanged.","evidenceIds":["e15","e16","e17","e18","e19"]}],"quantities":[{"text":"Payload threshold 18 tonnes; experience threshold 3 years.","evidenceIds":["e2","e4","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","Drivers of commercial vehicles under 18 tonnes payload are category II A (existing proposition lk-e6c17041-c675-454d-a202-c4d5122f36b8, from the 2011 royal decree text). Whether 'lorry' (vrachtwagen/camion) has a narrower meaning than 'commercial vehicle' was not analysed. The minimum hourly wages for each category are set by the wage-scale agreements and are not part of this proposition.","The 18-tonne sentence is in passages outside the assigned packages (2011 p-d3936c8a1bdd2e370c1b1b37, 2014 p-816e27f930a336af4d77439a) and is cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-11: the royal decree binding the amendment of 30 September 2019 is now archived; see the LR5 improvement line.] Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the royal decree of 6 March 2020 (Gazette of 13 May 2020) making the amendment of 30 September 2019 (155214/CO/124) generally binding is archived as pc124-cao-binding-2020-03-06-worker-categories-155214 and was read; its art. 3 only amends art. 5 (category I A), so it does not touch the drivers' rule, and a timing entry quoting it was added. The action now also cites the generally binding wording in the annex to the royal decree of 10 April 2015 (p-e66567acab60cdc8a8565a3b, French and Dutch in two columns, so only contiguous fragments are quoted). The stale 'Still open' sentence was replaced.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-f4103216-c5dc-43c5-94a2-ad609f9d6423

- inputSha256: `eeba3efb4468203e3c66fed2f6b1a72aab1a36493efdb61f10dea8d54e28c7eb`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f4103216-c5dc-43c5-94a2-ad609f9d6423","kind":"reference","title":"Hierarchy of sources in employment relations (art. 51)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"4. de geschreven individuele overeenkomst;"},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"6. het arbeidsreglement;"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"9. het gebruik."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"7. de aanvullende bepalingen van de wet;"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"8. de mondelinge individuele overeenkomst;"}],"actor":{"text":"Employers and employees determining which source governs a term of employment.","evidenceIds":["e1"]},"action":{"text":"Apply the order: mandatory law; generally binding agreements (National Labour Council, joint committee, subcommittee); non-generally-binding agreements signed by the employer or its organisation; written individual agreement; non-generally-binding joint-body agreement for unaffiliated employers in the remit; work rules; supplementary law; oral individual agreement; custom.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified.","Neighbouring passage p-920f95048c6992602c4a3b16 (art. 51) read to resolve art. 26; it is not in the assigned package. Hierarchy alone does not resolve favourability questions between sources.","No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e

- inputSha256: `d40e89392e3a5f6210ff37e878dedbb63ce9520ba971dacd79426902860d3208`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-c9faba6655ada2982482704f (context), unemployment-royal-decree-1991/p-1b00c3cf5b71c9cf9f27a4af (cited), unemployment-royal-decree-1991/p-874426532a6b1fafebd749d5 (context), unemployment-royal-decree-1991/p-61fcc159e358d4a319ffbb44 (context), unemployment-royal-decree-1991/p-c734ecdb86d005566dd7348b (cited), unemployment-royal-decree-1991/p-786cafd17b9a85fb46bc64f8 (context), unemployment-royal-decree-1991/p-a1ce8706e68be2c9c2d54e9d (context), unemployment-royal-decree-1991/p-7dbdcf88602cf0cecf45196f (cited), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), programme-act-2025-07-18/p-30cb69966f4b709c4988641b (context), programme-act-2025-07-18/p-3c5cee74ff3fcd54e58f86b9 (cited), programme-act-2025-07-18/p-8349ff01b7b8f63703482921 (context), programme-act-2025-07-18/p-ebe24ebf3805e4c83facc77c (context), programme-act-2025-07-18/p-e0248fbfe8e85f927a8679e2 (cited), programme-act-2025-07-18/p-13b57b28b333082b4f6a0453 (cited), programme-act-2025-07-18/p-6345d95e8a5b729bbece2fc0 (context), constitutional-court-2026-096/p-d6870d87509b4feb0a693587 (context), constitutional-court-2026-096/p-26440d515adca4511ed4ce74 (cited), constitutional-court-2026-096/p-d902262b15c8344036c03534 (context), constitutional-court-2026-096/p-40f8fb0a2029586cf8f5ce02 (context), constitutional-court-2026-096/p-61983bbc908d0494764a38ef (cited), constitutional-court-2026-096/p-199a9e9b8c47004f353761ea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e","kind":"threshold","title":"Unemployment royal decree arts. 30, 33 and 42bis: from 1 March 2026 a full-time worker needs 312 working days in 36 months for benefits; temporarily unemployed full-time and voluntary part-time workers are exempt from the waiting period","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"moet de voltijdse werknemer een wachttijd doorlopen hebben die 312 arbeidsdagen in de loop van de 36 maanden onmiddellijk voorafgaand aan de uitkeringsaanvraag omvat."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"De in het eerste lid bedoelde referteperiode wordt verlengd met het aantal dagen dat begrepen is in de periode:"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"(1)<W 2025-07-18/06, art. 98, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"tewerkgesteld zijn geweest in een deeltijdse arbeidsregeling die normaal gemiddeld per week ten minste 12 uren bedraagt"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"een wachttijd doorlopen hebben van evenveel halve arbeidsdagen als het aantal arbeidsdagen bepaald"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"wordt de voltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"wordt de vrijwillig deeltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"(1)<KB 2022-07-07/01, art. 2, 302; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"(2)<W 2025-07-18/06, art. 113, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"Voor het bepalen van het vereiste aantal arbeidsdagen wordt geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen die een eerdere toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33 voorafgaan."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"Moet evenmin wachttijdvoorwaarden vervullen de leerling bedoeld in artikel 27, 2°, c, die tijdelijk werkloos wordt gesteld"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"(1)<W 2025-07-18/06, art. 101, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e13","sourceId":"programme-act-2025-07-18","passageId":"p-3c5cee74ff3fcd54e58f86b9","quote":"In afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026."},{"id":"e14","sourceId":"programme-act-2025-07-18","passageId":"p-e0248fbfe8e85f927a8679e2","quote":"De werknemer die, in toepassing van artikel 30, 32 of 33 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, vóór 1 maart 2026 tot het recht op uitkeringen werd toegelaten en die nog toelaatbaar is op basis van artikel 42 van het voormelde koninklijk besluit, zoals van toepassing tot 28 februari 2026, behoudt dit recht op uitkeringen onder de hierna vermelde voorwaarden, ten laatste tot 30 juni 2030."},{"id":"e15","sourceId":"programme-act-2025-07-18","passageId":"p-13b57b28b333082b4f6a0453","quote":"De paragrafen 1 tot 3 zijn niet meer van toepassing indien de werknemer, wanneer hij na een onderbreking bedoeld in artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991, vanaf 1 maart 2026 een uitkeringsaanvraag indient als volledig werkloze voor alle dagen van de week, de toelaatbaarheidsvoorwaarden van artikel 30 of 33, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026, vervult."},{"id":"e16","sourceId":"programme-act-2025-07-18","passageId":"p-13b57b28b333082b4f6a0453","quote":"(NOTA : bij arrest nr. 96/2026 van 10-09-2026 (2026-09-10/16, B.St. 13-11-2026, p. 60378), heeft het Grondwettelijk Hof artikel 212"},{"id":"e17","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"- vernietigt artikel 212, § 1, tweede lid, 4° tot 6°, van de programmawet van 18 juli 2025,"},{"id":"e18","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"in zoverre die bepaling voor de erin bedoelde werknemers in een kortere duur van het recht op"},{"id":"e19","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"werkloosheidsuitkeringen voorziet dan de duur van twaalf maanden die in de regel voortvloeit"},{"id":"e20","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"- verwerpt de beroepen voor het overige."},{"id":"e21","sourceId":"constitutional-court-2026-096","passageId":"p-61983bbc908d0494764a38ef","quote":"tot 6°, van de wet van 18 juli 2025, slechts negen, acht of zes maanden. In werkelijkheid zijn"},{"id":"e22","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"derde bedraagt van het normaal gemiddeld wekelijks aantal arbeidsuren van de (maatpersoon)"},{"id":"e23","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"een uitkering heeft ontvangen ingevolge de Belgische wetgeving inzake de ziekte- of invaliditeitsverzekering"},{"id":"e24","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"van de uitoefening gedurende een periode van ten minste drie maanden van een beroep waardoor de werknemer niet onder de sociale zekerheid, sector werkloosheid, valt"},{"id":"e25","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"het genot van onderbrekingsuitkeringen werd toegekend"},{"id":"e26","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"van voorlopige hechtenis of vrijheidsberoving"}],"actor":{"text":"Workers applying for unemployment benefits.","evidenceIds":["e1"]},"action":{"text":"To be admitted, a full-time worker must have completed a waiting period of 312 working days in the 36 months before the benefit application; a voluntary part-time worker needs at least 12 hours a week (or one third of a full-time week) and as many half working days.","evidenceIds":["e1","e4","e5","e22"]},"conditions":[{"text":"The 36-month reference period is extended by periods of sickness or invalidity benefits, certain non-insured occupations, career-break benefits and detention.","evidenceIds":["e2","e23","e24","e25","e26"]},{"text":"Working days and assimilated days that precede an earlier admission to benefits under art. 30 or 33 are not counted again.","evidenceIds":["e10"]}],"exceptions":[{"text":"A full-time worker or voluntary part-time worker who becomes temporarily unemployed is admitted with exemption from the waiting period (art. 42bis).","evidenceIds":["e6","e7","e8"]},{"text":"An apprentice meant in art. 27, 2°, c, who is placed on temporary unemployment while in alternating or part-time training and no longer subject to compulsory education need not meet waiting-period conditions either.","evidenceIds":["e11"]}],"timing":[{"text":"Art. 30 in this wording and the amended art. 33 apply from 1 March 2026 (Act of 18 July 2025); art. 42bis in its current wording from 1 July 2022, as amended with effect from 1 March 2026.","evidenceIds":["e3","e12","e8","e9"]},{"text":"Transitional rules (Programme Act of 18 July 2025, arts. 207 to 216): the amending sections take effect on 1 March 2026. A worker admitted before 1 March 2026 under the earlier arts. 30, 32 or 33 and still admissible under the earlier art. 42 keeps the right to benefits for a limited period, at the latest until 30 June 2030 (art. 212 § 1, with durations of 6 to 24 months by situation and separate rules from age 55 or with a long career); those rules stop applying once he meets the new admission conditions on a later application as fully unemployed. Justel notes that the Constitutional Court (judgment no. 96/2026 of 10 September 2026) annulled art. 212 § 1, second paragraph, 4° to 6° in part; the scope is recorded in the next timing claim. These rules concern fully unemployed workers; the art. 42bis exemption for temporarily unemployed workers has no transitional limit in the passages read.","evidenceIds":["e13","e14","e15","e16"]},{"text":"Constitutional Court judgment no. 96/2026 of 10 September 2026: the Court annuls art. 212 § 1, second paragraph, 4° to 6° of the Programme Act of 18 July 2025 in so far as it gives the workers it covers (those in the third compensation period, for whom the Act set nine, eight or six months) a shorter duration of the right to unemployment benefits than the twelve months that as a rule follow from the new general scheme of art. 169 of the same Act. It rejects the actions for the rest, so the 312-day admission condition, the twelve-month general limit and the other transitional rules stand.","evidenceIds":["e17","e18","e19","e21","e20"]}],"quantities":[{"text":"312 working days in 36 months (full-time); weekly part-time regime of at least 12 hours.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-5f5a793b0325b657f423f7349f963c58 (p-1b00c3cf5b71c9cf9f27a4af, p-c734ecdb86d005566dd7348b); Research package rq-02c424b01aca8784044125388dc7007f (p-7dbdcf88602cf0cecf45196f).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026 follow-up: the transitional rules were read in the archived Programme Act of 18 July 2025 (source programme-act-2025-07-18, arts. 207 to 216) and are summarised in a timing claim; the durations per situation and the age-55 and long-career rules of art. 212 §§ 2 and 3 and art. 214 are not recorded in detail. For Flie, a temporarily unemployed construction worker does not need a qualifying period; Flie need not compute waiting periods.","9 December 2026, archived texts: Constitutional Court judgment no. 96/2026 is archived (source constitutional-court-2026-096, Dutch text) and its operative part and considerations B.53 to B.62 were read; the scope of the annulment is now a timing claim. The operative part does not maintain the effects of the annulled provision and sets no date; how the RVA applies the annulment to rights that already ended, and whether the legislature has since replaced the annulled durations, is not in the saved texts. The judgment concerns fully unemployed workers admitted before 1 March 2026; nothing in the parts read concerns the art. 42bis exemption for temporarily unemployed workers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2025-07-18, unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-fe18a541-36b3-48e0-8188-5f2ab590fd72

- inputSha256: `f3026089cc3f68669b15199d95b0ab0200361a74ac72ed8a08139b42f18e23d5`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (context), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe18a541-36b3-48e0-8188-5f2ab590fd72","kind":"financial","title":"PC 124 mobility allowance rates per kilometre (2011-2012)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"0 tot 59 km 0,0485 EUR 0,0516 EUR"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"260 km en meer 0,0680 EUR 0,0723 EUR"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"0 tot 59 km 0,0516 EUR"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"260 km en meer 0,0723 EUR"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers paying the mobility allowance.","evidenceIds":["e1"]},"action":{"text":"Must pay the mobility allowance for all actually travelled kilometres once the 10 km minimum distance is reached.","evidenceIds":["e1"]},"conditions":[{"text":"Train: daily amount = rate x kilometres on the train ticket.","evidenceIds":["e2"]},{"text":"Other own means: daily amount = base rate (by actual total daily distance band) x total actually travelled kilometres.","evidenceIds":["e3","e4","e5"]},{"text":"A worker transporting staff outside working hours in an employer vehicle receives a corrected mobility allowance per actually travelled km from the first km; above 2 hours travel per trip there are two drivers.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 the 2011 amounts bound all PC 124 employers through the decree only from 11 October 2011 at the earliest. Before that date they bound the signatory organisations and their member employers (art. 19); their effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e22","e23","e17","e18","e24"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 5 of the 2014 agreement keeps the 10 km condition and the 2012 rates: 0.0870 EUR per km for train travel, 0.0516 EUR (0 to 59 km) to 0.0723 EUR (260 km and more) for other means, and 0.1316 EUR per km for a worker driving staff. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. From 1 July 2014 a worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5 (art. 6 of 123377/CO/124).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"Train: 0.0818 EUR/km, 0.0870 EUR/km from 1 January 2012.","evidenceIds":["e2"]},{"text":"Other means: from 0.0485/0.0516 EUR/km (0-59 km) to 0.0680/0.0723 EUR/km (260 km and more), 2011/2012 amounts.","evidenceIds":["e4","e5"]},{"text":"Driver transporting staff: 0.1237 EUR/km, 0.1316 EUR/km from 1 January 2012.","evidenceIds":["e6"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rule is art. 5 of the PC 124 travel agreement of 30 September 2019: 10 km condition and 2019 base amounts in lk-110377b1-8485-4e3d-a7bd-856be708a419, driver amounts in lk-4c0758e1-a6d5-407f-b86e-24cff272902b and lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778, the 2023 company-vehicle table in lk-626f9514-9255-4ffa-bcc1-726b7479ea6b; daily amounts in force from 1 February 2026 (union copy, secondary) in lk-5309b0e4-be5c-462b-ac73-1713538c8623 and lk-b8a1565d-56d8-401f-b010-ab69549d513a. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 5 of the annexed text was quoted: the 2012 rates recorded here continued unchanged from 1 July 2014 until the 2019 agreement. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","LR5 improvement 2026-12-11: a timing entry now records that the 2011 text binds generally only from 11 October 2011 (art. 32 of the Act of 5 December 1968; Gazette of 11 October 2012), and the 2014 timing entry notes the bicycle allowance of art. 6 of 123377 that replaces the mobility allowance for cyclists from 1 July 2014. The two exceptions in art. 30, § 3, of the 2011 text (train travel; from 1 January 2012, travel from home to a mobile site with own means at the employer's request) are exceptions to the under-10-km exemption for the reimbursement of travel costs only ('Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten', p-150b85320014a83cf4898dfc); on the text they do not lift the 10 km minimum for the mobility allowance, so they are not recorded as exceptions here and are recorded in lk-8b66ad3e-e77a-4eea-9afc-831601c0d947.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d

- inputSha256: `0b51414ec9b3dddc49b9588165ab6225e4e9ed39605a5e29f4caf41a1df9d243`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (cited), fps-employment-posting-sheet-pc124-en/p-d8d80f6cf587bdce99268966 (context), fps-employment-posting-sheet-pc124-en/p-662cacc9c5b5b38d3436fcdb (cited), fps-employment-posting-sheet-pc124-en/p-826a3ddff4badd39074a973e (cited), fps-employment-posting-sheet-pc124-en/p-b0e705ea26b68bb4922309fc (context), fps-employment-posting-sheet-pc124-fr/p-ad89dc7cf6123530493c5567 (context), fps-employment-posting-sheet-pc124-fr/p-51bf59dda4d2799b79e95c31 (cited), fps-employment-posting-sheet-pc124-fr/p-82bec81c5947adebbe0506d3 (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (cited), fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5ce04b79083f3ce32b9bb53 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-66010546c6e6480ad1d6cd0b (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-32af23e4046d664e29b8d8b3 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-4d5c8eba83559f29ccd78abc (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-af79276fca6ec5c6abe54c5a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6a5a2f9f8b0ea80540768c2e (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e20d759a4ea58abe5f765a46 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-bfed1ca2fe44426c717d0937 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-78732f57abcfe695be19e42f (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d","kind":"threshold","title":"PC 124 ready-mixed concrete: up to 10 hours a day, average 40 hours a week over 1 April to 31 March, kept as a rule by rest days; above a 24-hour pot, also by shorter days of at least 6 uninterrupted hours with the agreement of art. 7 § 5; no negative balance; schedules introduced after the information procedure of arts. 7 and 8","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"As far as the conditions laid down by art.4bis are respected, the working week is observed by granting"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"hours. The working day cannot be interrupted. A negative balance shall not be tolerated."},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"est interdit d'avoir des soldes négatifs."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-67c76f2de85f22a2a95fbd7d","quote":"Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-662cacc9c5b5b38d3436fcdb","quote":"§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in"},{"id":"e10","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"arbeidsduur vastgesteld worden op 10 uren per dag."},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5ce04b79083f3ce32b9bb53","quote":"gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"§ 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e29","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde"},{"id":"e30","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"§ 2. De compensatie gebeurt naar rato van één rustdag per 8"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-502f72b2177cc902cc147674","quote":"de interne limiet van 65 uren, bedoeld in artikel 26bis van de"},{"id":"e33","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"is de rusttijd tussen twee prestaties ten minste 11 uren."},{"id":"e34","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"§ 2. De werkgever overhandigt aan de syndicale afvaardiging de"},{"id":"e35","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"diging tekenen een ontvangstbewijs en overhandigen dit aan de"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne-"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"king van een bericht in de lokalen van de onderneming met de tekst"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin-"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"komst. Een kopie van het ontvangstbewijs wordt bij deze informatie"},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"worden aangeplakt in de onderneming en maken integrerend deel uit"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"van het arbeidsreglement vanaf de verzending aan de voorzitter van"},{"id":"e42","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e43","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e44","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"}],"actor":{"text":"Employer of manual workers in a ready-mixed concrete company.","evidenceIds":["e1","e27","e28"]},"action":{"text":"May set working time at 10 hours per day, provided the average weekly working time over 1 April to 31 March does not exceed 40 hours, kept by paid full rest days and/or shorter schedules.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"As a rule the 40-hour average is kept by granting rest days (art. 4bis § 1), at one rest day per 8 additional hours worked (§ 2); the compensatory rest must fall on a day the worker would normally have worked. Rest must also be granted in full days when the internal limit of 65 hours of art. 26bis of the Labour Act of 16 March 1971 is reached, or when the days of §§ 1 and 2 do not suffice before the end of the 12-month period (§ 3).","evidenceIds":["e29","e30","e31","e32"]},{"text":"Beyond a pot of 24 hours recovered as full days, shorter schedules are allowed with a minimum of 6 hours a day, without interruption, and no negative balance.","evidenceIds":["e4","e5","e6","e7","e9"]},{"text":"The shorter-schedule regime of art. 4bis § 4 may be introduced only with the agreement of the union delegation or, where there is none, of the workers; that agreement is submitted through an employers' organisation to the joint committee for approval (art. 7 § 5 of agreement 80435 as completed by agreement 96323).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Where the starting time is changed under art. 3 § 1, the rest between two shifts is at least 11 hours (art. 4 § 1, third paragraph, as replaced).","evidenceIds":["e33"]},{"text":"Introduction of the new schedules (art. 7 of agreement 80435): the employer hands the agreement's text to the union delegation and informs its members beforehand, who sign a receipt (§ 2); without a union delegation, the workers are informed beforehand by posting a notice with the agreement's text in the company premises, and they sign a receipt, which may be a list of names and signatures (§ 3); after that prior information the company informs the chair of the joint committee, attaching a copy of the receipt (§ 4). The schedules are posted and form part of the work rules from the sending of that information to the chair (art. 8).","evidenceIds":["e34","e35","e36","e37","e38","e39","e40","e41"]}],"timing":[{"text":"The rules summarised here are art. 4 of agreement 80435/CO/124 as replaced, and art. 4bis as inserted, by art. 3 of agreement 96323/CO/124 of 8 October 2009, in force from 1 October 2009. Agreement 96323 was made generally binding by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); agreement 80435 by the royal decree of 18 May 2008. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 October 2009 is less than a year before 20 August 2010, so the replaced art. 4 and the new art. 4bis bind generally from 1 October 2009.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"No later amendment of arts. 4 and 4bis is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e42","e43","e44"]}],"quantities":[{"text":"Overtime allowance due above 10 hours a day or 1,752 hours in the reference period.","evidenceIds":["e8"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-662cacc9c5b5b38d3436fcdb, p-67c76f2de85f22a2a95fbd7d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA of 26 June 2006 (80435), amended by CLA of 8 October 2009 (96323), as summarised on the sheet; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-b0e705ea26b68bb4922309fc and p-67c76f2de85f22a2a95fbd7d (art. 4ter, art. 5) are context; art. 4ter keeps the inner limit of 130 hours under the CLA of 29 September 2005.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the royal decree of 13 June 2010 binding agreement 96323 is now archived as pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 (Gazette of 20 August 2010, annex in Dutch and French) and was read, with the royal decree of 18 May 2008 binding 80435 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18). They settle what the sheet only asserted: art. 4 § 1 (10 hours a day), art. 4 § 2 (weekly average of 40 hours over 1 April to 31 March, kept by paid full rest days and/or shorter schedules, subject to art. 4bis) and art. 4bis § 4 (above a pot of 24 hours recovered in full days, shorter schedules of at least 6 hours a day, without interruption, no negative balance) read as summarised here and are generally binding from 1 October 2009. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Not described here and in the annex: art. 4 § 1 keeps 11 hours of rest between two shifts when the start time is changed under art. 3 § 1; art. 4bis §§ 1 to 3 make rest days the rule (one rest day per 8 additional hours, to be granted on bad-weather days or in periods of lack of work, and in full days when the internal limit of 65 hours is reached); under the new art. 7 § 5 the art. 4bis § 4 regime needs the agreement of the union delegation or, without one, of the workers with approval by the joint committee. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. The overtime thresholds are art. 5 of 80435 in the 2008 Gazette annex (supplement due when working time exceeds 10 hours a day or 1,752 hours over the period of art. 4 § 2), which 96323 does not change. Still open: amendments after 2009 were not searched for.","LR5 improvement 2026-12-11: the title now states rest days as the rule (art. 4bis § 1) and shorter days only above the 24-hour pot with the art. 7 § 5 agreement; conditions were added for art. 4bis §§ 1 to 3 (rest days, full days at the 65-hour internal limit), the 11-hour rest of art. 4 § 1 and the introduction procedure of arts. 7 §§ 2-4 and 8 (Gazette annex of 2008, which 96323 completes only with § 5); the actor now cites art. 1 of 80435. The open point 'amendments after 2009 were not searched for' is closed as far as the archive goes: agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only; it is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 14. § 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverleners in de bouwsector vermelden:
1° de naam en het ondernemingsnummer van de verzekeringsonderneming;
2° het nummer van de verzekeringsovereenkomst.
§ 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector
```

### construction-liability-insurance-act-2019 p-893d9d1ad9451b3191a4c9f1 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 15. § 1. Onverminderd de bevoegdheden van de politieambtenaren van de lokale en federale politie, zijn de door de Koning aangestelde ambtenaren gemachtigd om toezicht te houden op de toepassing van deze wet en haar uitvoeringsbesluiten.
§ 2. Aan elke natuurlijke of rechtspersoon, die de bepalingen van deze wet of haar uitvoeringsbesluiten niet naleeft, kan door deze ambtenaren een waarschuwing worden gericht.
De waarschuwing vermeldt:
1° de ten laste gelegde feiten en de geschonden bepalingen;
2° het gevolg dat aan de waarschuwing wordt gegeven en de termijn waarbinnen dit gebeurt;
3° dat, indien aan de waarschuwing geen gevolg wordt gegeven, ofwel de procureur des Konings ingelicht zal worden ofwel de transactieprocedure bedoeld in paragraaf 4 toegepast zal worden. De waarschuwing vermeldt de gekozen actie.
§ 3. Het door deze ambtenaren opgestelde proces-verbaal heeft bewijskracht tot bewijs van het tegendeel.
Een afschrift van het proces-verbaal wordt binnen vijftien dagen na vaststelling van de inbreuk aan de overtreder bij aangetekende zending toegestuurd.
§ 4. Op basis van het proces-verbaal bedoeld in paragraaf 3, kunnen de door de Koning aangestelde ambtenaren een som voorstellen, waarvan de vrijwillige betaling door de overtreder de strafvordering doet vervallen.
De tarieven alsook de betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.
De geldsom bedoeld in het tweede lid mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
In geval van toepassing van het eerste lid wordt het proces-verbaal pas toegezonden aan de procureur des Konings als de overtreder niet is ingegaan op het voorstel tot transactie of de voorgestelde geldsom niet heeft betaald binnen de daarvoor bepaalde termijn.
De binnen de aangegeven termijn uitgevoerde betaling doet de strafvordering vervallen, behalve indien tevoren een klacht gericht werd aan de procureur des Konings, de onderzoeksrechter verzocht werd een onderzoek in te stellen of indien het feit bij een rechtbank aanhangig gemaakt werd. In deze gevallen worden de betaalde bedragen aan de overtreder teruggestort.
§ 5. De inbreuken van de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro.
HOOFDSTUK 7. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de architect
```

### construction-liability-insurance-act-2019 p-1bfecd6ae9e1585825b27295 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 16.De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten worden bestraft met [1 hetzij]1 een strafrechtelijke geldboete van 26 tot 10 000 euro [1 , hetzij met een administratieve geldboete van 26 tot 10.000 euro]1.
----------
(1)<W 2024-02-09/19, art. 189, 002; Inwerkingtreding : 31-03-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### construction-liability-insurance-act-2019 p-a04e18598b0c42384496a347 (cited by lk-73a58596-6c29-4f6e-86e2-2560537d7ab7, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 9. In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering als bedoeld in het eerste lid, is de overheid of een daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden, onder dezelfde voorwaarden als de verzekeringsonderneming binnen de limieten van de waarborg voorzien in de wet van 4 april 2014 betreffende de verzekeringen; op hen zijn met name de nadere regelen en voorwaarden van toepassing van de verzekeringen voorzien bij deze wet en haar uitvoeringsbesluiten.
HOOFDSTUK 4. - Tariferingsbureau
```

### construction-liability-insurance-act-2019 p-9b8a1f94c3eaeebbcd536811 (cited by lk-73a58596-6c29-4f6e-86e2-2560537d7ab7, lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 10. § 1. Het Tariferingsbureau vermeld in hoofdstuk 4 van de wet betreffende de verplichte verzekering inzake de tienjarige burgerlijke aansprakelijkheid, is eveneens bevoegd om de premie en de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de markt, vast te stellen.
§ 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. Het kan zelf voorwaarden opleggen om het risico dat de verzekeringnemer vertoont te verminderen.
Indien het Bureau een risico weigert te dekken, motiveert het zijn beslissing.
§ 3. De Koning legt de voorwaarden vast voor de werking van het Bureau en de verplichtingen van de verzekeringsondernemingen.
```

### construction-liability-insurance-act-2019 p-7b5a14f1f0db0017e80fc5e4 (context by lk-73a58596-6c29-4f6e-86e2-2560537d7ab7)

```text
Art. 11. § 1. De minister erkent, onder de voorwaarden die door de Koning bepaald zijn, een compensatiekas die als opdracht heeft, de resultaten van het beheer van de risico's die onder de voorwaarden van het Bureau zijn getarifeerd te verdelen, en te voorzien in de werkingskosten van het Bureau.
De Compensatiekas kan dezelfde zijn als deze voorzien bij artikel 10/1 van de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid.
§ 2. De minister keurt de statuten goed en regelt de controle op de activiteiten van de Compensatiekas. Hij wijst de handelingen aan die in het Belgisch Staatsblad moeten worden bekendgemaakt. Zo nodig stelt de minister de Compensatiekas in.
§ 3. De verzekeringsondernemingen die de verzekering burgerlijke aansprakelijkheid uitbating en de verzekering burgerlijke beroepsaansprakelijkheid in de bouwsector aanbieden, zijn hoofdelijk gehouden aan de Compensatiekas de stortingen te doen die nodig zijn voor het volbrengen van haar opdracht en om haar werkingskosten te dragen, voor wat betreft de risico's getarifeerd op basis van artikel 10.
Indien de Compensatiekas door de minister is ingesteld, legt een ministerieel besluit de regels vast voor het berekenen van de stortingen die door de verzekeringsondernemingen moeten worden gedaan.
§ 4. De minister kan de erkenning intrekken indien de Compensatiekas niet handelt overeenkomstig de wetten, reglementen of haar statuten.
In dat geval kan de FSMA alle passende maatregelen nemen tot vrijwaring van de rechten van de verzekeringnemers, de verzekerden en de benadeelden.
HOOFDSTUK 5. - Bewijs
```

### construction-liability-insurance-act-2019 p-1f7017abbd18c125a0c5a22c (context by lk-8306a325-c983-4b9a-99d7-83de15fec9d4, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 4. De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:
1° 1 500 000 euro voor de schade voortvloeiend uit lichamelijke letsels;
2° 500 000 euro voor het totaal van de materiële en immateriële schade;
3° 10 000 euro voor de voorwerpen die aan de verzekerde zijn toevertrouwd door de bouwheer;
met een jaarlijkse limiet van 5 000 000 euro, alle schadegevallen gecombineerd.
Het bedrag in de bepaling onder 1° van het eerste lid is gekoppeld aan het indexcijfer der consumptieprijzen. De basisindex is deze van de maand april 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
De bedragen in de bepalingen onder 2° en 3°, van het eerste lid zijn gekoppeld aan de ABEX-index. De basisindex is deze van het eerste semester van 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
```

### construction-liability-insurance-act-2019 p-b0700d21ca9adac7f4d0f627 (cited by lk-8306a325-c983-4b9a-99d7-83de15fec9d4)

```text
Art. 5. Mogen enkel uitgesloten worden van de dekking:
1° de schade ingevolge radioactiviteit;
2° de schade voortvloeiend uit lichamelijke letsels ingevolge de blootstelling aan wettelijk verboden producten;
3° schade ten gevolge van de gehele of gedeeltelijke niet-uitvoering van contractuele verbintenissen, daaronder begrepen:
a) de gevolgen van het niet respecteren van een verplichting om eender welke verzekeringsovereenkomst af te sluiten of in stand te houden of om een borgstelling neer te leggen;
b) de opgelopen vertraging in de uitvoering van een opdracht of een prestatie;
c) de gemaakte kosten om een slecht uitgevoerde prestatie te herbeginnen of te verbeteren;
4° de contractuele, administratieve of economische boeten;
5° de vorderingen betreffende de adviezen die werden verstrekt in verband met:
a) keuze en plaats van een installatie, voor zover die vorderingen betrekking hebben op het financiële of economische nadeel dat volgt uit die keuze en niet op de intrinsieke kwaliteiten van de installatie, inzonderheid haar stabiliteit of haar werking;
b) conjunctuur of marktsituatie, financiële verrichtingen;
6° de vorderingen betreffende overschrijdingen van kostenramingen of budgetten, het ontbreken van controles of het maken van fouten in de kostenberekening alsook iedere vordering betreffende betwistingen of inhoudingen van honoraria en kosten;
7° schade ten gevolge van financiële verrichtingen, misbruik van vertrouwen, oplichting, verduistering of alle dergelijke handelingen, alsook oneerlijke concurrentie of aantasting van intellectuele rechten zoals uitvindingsoctrooien, handelsmerken, tekeningen of modellen en auteursrechten;
8° de vorderingen tot schadeloosstelling wegens milieuaantasting en de schade die hier het gevolg van is;
9° de burgerrechtelijke aansprakelijkheid van de maatschappelijke lasthebbers van de verzekerde onderneming krachtens de geldende wetgeving betreffende de fouten in het beheer die zij zouden begaan in hun hoedanigheid van bestuurder of zaakvoerder;
10° schade veroorzaakt door motorrijtuigen in de gevallen van aansprakelijkheid als beoogd door de wetgeving op de verplichte verzekering van motorrijtuigen;
11° schade voor dewelke de regelgeving in een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.
Na raadpleging van de Commissie voor Verzekeringen, kan de Koning in andere uitsluitingen voorzien.
De uitsluitingen bedoeld in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing.
```

### construction-liability-insurance-act-2019 p-b7222e5753448f40383e695b (context by lk-8306a325-c983-4b9a-99d7-83de15fec9d4)

```text
Art. 6. De verzekeringswaarborg geldt voor de vorderingen tot vergoeding die tijdens de looptijd van de verzekeringsovereenkomst schriftelijk worden ingesteld tegen de verzekerden of de verzekeringsonderneming op basis van een in deze overeenkomst gewaarborgde aansprakelijkheid en die betrekking hebben op schade die zich tijdens dezelfde looptijd heeft voorgedaan.
Worden ook in aanmerking genomen, op voorwaarde dat ze schriftelijk worden ingesteld tegen de verzekerde of de verzekeringsonderneming binnen een termijn van zesendertig maanden te rekenen van het einde van de verzekeringsovereenkomst, de vorderingen tot vergoeding die betrekking hebben op:
1° schade die zich tijdens de looptijd van deze overeenkomst heeft voorgedaan indien bij het einde van deze overeenkomst het risico niet door een andere verzekeringsonderneming is gedekt;
2° daden of feiten die aanleiding kunnen geven tot schade, die tijdens de duur van deze overeenkomst zijn voorgevallen en aan de verzekeringsonderneming zijn aangegeven.
```

### construction-liability-insurance-act-2019 p-dcd339282cd53a018258d208 (cited by lk-953caae6-39e6-4933-a536-a3f703db20ad, lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidscoördinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
```

### construction-liability-insurance-act-2019 p-70697d083d4a9c116082506a (cited by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 2. Voor de toepassing van deze wet wordt verstaan onder :
1° architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
2° landmeter-expert: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om het beroep van landmeter-expert uit te oefenen in de zin van artikel 2 van de wet van 11 mei 2003 tot bescherming van de titel en van het beroep van landmeter-expert, en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
3° veiligheids- en gezondheidscoördinator: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om de functie van veiligheids- en gezondheidscoördinator uit te oefenen in de zin van artikel 3, § 1, 12° of 13°, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en voor zover hun activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
4° andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateriële prestaties te verrichten in het kader van onroerende werken uitgevoerd in België; onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van één of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben; de Koning kan bepaalde beroepen van deze categorie uitsluiten;
5° verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6° en 7°, van de wet van 4 april 2014 betreffende de verzekeringen;
6° de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid: de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
7° België: het Belgisch grondgebied en de maritieme gebieden onder Belgische jurisdictie, te weten de territoriale zee en de exclusieve economische zone vastgesteld door de wet van 22 april 1999 betreffende de exclusieve economische zone van België in de Noordzee;
8° de FSMA: de Autoriteit voor Financiële Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financiële sector en de financiële diensten;
9° de minister: de minister bevoegd voor Verze-keringen.
HOOFDSTUK 3. - Verplichting tot verzekering
```

### construction-liability-insurance-act-2019 p-c893744171e5782bdb819d14 (cited by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 3. Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector van wie de aansprakelijkheid, met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek, in het gedrang kan komen wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering.
Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten beëindigt.
Voor de persoon die als werknemer in de zin van artikel 2, § 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten.
```

### construction-liability-insurance-act-2019 p-7c49996d36bcd2c6bee63f4d (context by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Definities
```

### construction-liability-insurance-act-2019 p-bb5ccf567c763a8aab1a16c3 (context by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 7. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, het beroep van landmeter-expert, of de functie van veiligheids- en gezondheidscoördinator of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, alsook hun aangestelden.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener van de bouwsector uitoefent, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomité en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon onderworpen aan de verzekeringsplicht bepaald bij artikel 3.
```

### construction-liability-insurance-act-2019 p-24d3860568eda151a45c8b84 (cited by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 32. De bepalingen van deze wet en haar uitvoeringsbesluiten zijn van toepassing op verzekeringsovereenkomsten gesloten vanaf de respectieve data van inwerkingtreding van deze wet en haar uitvoeringsbesluiten.
Zij zijn eveneens van toepassing op de bestaande verzekeringsovereenkomsten die de overeenkomsten inzake immateriële prestaties dekken die worden gesloten na de inwerkingtreding van de wet en haar uitvoeringsbesluiten.
De verzekeringsondernemingen gaan over tot de aanpassing van de verzekeringsovereenkomsten en andere verzekeringsdocumenten aan de bepalingen van deze wet en haar uitvoeringsbesluiten, uiterlijk op de datum van de wijziging, hernieuwing, verlenging of omvorming van de lopende overeenkomsten.
```

### construction-liability-insurance-act-2019 p-0009584c04967a8b5aef8a0b (cited by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 33. Met uitzondering van hoofdstuk 11 dat in werking treedt op 1 juli 2018, treedt deze wet in werking op 1 juli 2019.
```

### construction-liability-insurance-act-2019 p-c8ab0e063341233e5b6b1bb3 (context by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 54 3602 Integraal Verslag : 24 en 25 april 2019
```

### construction-liability-insurance-act-2019 p-fcd5c2bfc2171c724c4cd30a (context by lk-9bfe4e7e-988e-4fe4-8000-67202c2b2d08)

```text
Art. 31. Deze wet wordt ook "Wet betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid in de bouwsector" genoemd".
```

### pc124-cao-2011-10-13-conditions p-4edf397b2ed8c413f5ac613b (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Flet werken met een snijschijf ais tertminste 1 uur Travail à la disqueuse si le travail est fait de manière
lang ononderbroken wordt gewerkt 10 continue pendant au moins 1 heure d'affilée 10
Flet uitgieten van zakken cement in de beton- Vidage des sacs de ciment dans la béton-
molen 12,5 nière 12,5
Behandeling van los cernent wanneer er geen spe- Manipulation du ciment en vrac lorsqu'il n'y a pas
ciale installaties zijn en de arbeider ernstig bloot- d'installations spéciales et que l'ouvrier est sérieuse-
gesteld is aan stuivend cement 12,5 ment exposé aux poussières de ciment 12,5
Belangrijke schraapwerkzaamheden op stukadoors- Travaux importants de décapage de plafonnage ef-
werken door arbeiders stukadoors 12,5 fectués par des ouvriers plafonneurs 12,5
Impregneren van hout door bevochtiging met scha- Imprégnation des bois par trempage avec des pro-
delijke producten en/of bewerking van het aldus be- duits nocifs et/ou façonnage des bois ainsi traités 15
handelde hout 15
Deze loonbijslag is niet toepasselijk op de dakdek- Ce supplément de salaire n'est pas applicable aux
kers. ouvriers-couvreurs.
Herstelling van stookketels (vuurvaste stenen) 25 Réparation de chaudières (briques réfractaires) ... 25
Graven van putten en tunnels met de kaphamer .. 25 Travaux de creusage au marteau-pic de puits ou
tunnels 25
Werken in ingebruik zijnde tunnels 25 Travaux dans les tunnels en service 25
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 18
Werken bij de uitvoering waarvan de arbeider op ern- Travaux pour l'exécution desquels l'ouvrier est sé-
```

### pc124-cao-2011-10-13-conditions p-059ff60975efac927b35cc80 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
stige wijze blootgesteld is aan aanrakingen met in rieusement exposé au contact de matières organi-
ontbinding verkerende organische stoffen, aan de uit- ques en décomposition, à l'influence du feu, de l'eau,
werkselen van vuur, water, radioactieve bestralingen, des radiations radioactives, des marais de la boue,
moerassen, slijk, roet, gassen, bijtende stoffen, zu- des suies, des gaz, de matières corrosives, d'acides,
ren, stof in gesloten lokalen; werken voor ontstopping des poussières dans les locaux fermés; travaux de
van riolen in gebouwen 25 désobstruction d'égouts dans les bâtiments 25
Reinigen en herstellen van oude beerputten; reinigen Nettoyage et réparation d'anciennes fosses d'aisan-
en herstellen van nijverheidsovens, wanneer deze ce; nettoyage et réparation de fours industriels dans
schadelijke gassen uitwasemen; het buitenwerk met le cas où se dégageraient des émanations nocives;
het cementgum 50 travail au cement-gum à l'extérieur 50
Het teren van beerputten, het binnenwerk met het ce- Goudronnage de fosses d'aisance; travail au cernent-
mentgum 100 gum à l'intérieur 100
B. Lijst der hinderlijke of lastige werken B. Liste des travaux incommodes ou pénibles
Toe te kennen loonbijslag Supplément de salaire à accorder
Werkzaamheden van arbeiders belast met werken Travaux des ouvriers chargés effectivement des tra-
van effectieve dakbedekking 4 vaux de couverture 4
Werk van de kalorifugeurs wanneer zij los glaswol Travail des ouvriers calorifugeurs employant l'ouate
gebruiken 5 de verre en vrac 5
Flet hanteren van de betonbreker, het mechanische Maniement du brise-béton, de la dame mécanique ou
heiblok of de pneumatische hamer 10 du marteau pneumatique 10
```

### pc124-cao-2011-10-13-conditions p-673ecefdd10aa02f08382ee5 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Bedienen van een pneumatische boorhamer of be- Maniement du marteau pneumatique perforateur ou
tonbreker van minstens 15 kilo 15 brise béton d'au moins 15 kilos 15
Bestratingwerken 10 Travaux de pavage 10
Uitblazen van bestratingsvoegen met samengeperste Soufflage des joints de pavage par air comprimé . 10
lucht 10
Aanleggen van wegenasfalt: voor de bestuurders van Travaux d'asphaltage des routes: pour les conduc-
de afwerkmachine, de aanstampers, de harkers en teurs de la finisseuse, les latteurs, les ratisseurs et
de walsbestuurders 10 les cylindreurs 10
Grondstabilisatiewerken met kalk met inbegrip van Travaux de stabilisation de sol à la chaux, y compris
de chauffeurs doorlopend tewerkgesteld op een der- les chauffeurs occupés en permanence sur ce genre
gelijke bouwplaats 25 de chantiers 25
Het werken met een thermische lans: Travail à la lance thermique:
- buiten 25 - à l'air libre 25
- binnen 50 - à l'intérieur 50
Werken in samengeperste lucht: Travail dans l'air comprimé:
Druk van: Pression de:
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 19
é
0 tot 1.250 g/cm2 50 0 à 1.250 g/cm2 50
1.251 tot 2.000 g/cm2 100 1.251 à 2.000 g/cm2 100
```

### pc124-cao-2011-10-13-conditions p-3f85f47c66c24b91a7a0b6b2 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
2.001 tot 2.500 g/cm2 200 2.001 à 2.500 g/cm2 200
2.501 tot 3.000 g/cm2 300 2.501 à 3.000 g/cm2 300
De volgende prestaties worden van de arbeiders ge- Les prestations réclamées des ouvriers sont les sui-
vraagd: vantes:
Druk van: Pression de:
0 tot 1.250 g/cm2: 3 ploegen van 8 uur 0 à 1.250 g/cm2: 3 équipes de 8 heures
1.251 tot 2.000 g/cm2: 4 ploegen van 6 uur 1.251 à 2.000 g/cm2: 4 équipes de 6 heures
2.001 tot 2.500 g/cm2: 6 ploegen van 4 uur 2.001 à 2.500 g/cm2: 6 équipes de 4 heures
2.501 tot 3.000 g/cm2: 8 ploegen van 3 uur 2.501 à 3.000 g/cm2: 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van bonen Pour les travaux où l'on se sert de bottes ou de cuis-
of dijlaarzen, moeten deze door de werkgever ver- sardes, celles-ci doivent être fournies par l'em-
schaft worden. ployeur.
Samenvoeging van de loonbijslagen voor bijzon- III. Cumul des suppléments de salaires pour travaux
dere werken spéciaux
```

### pc124-cao-2011-10-13-conditions p-7c4296cc60e5c5d07cb8d749 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 24. In bepaalde gevallen kan men Article 24. Dans certains cas les suppléments de sa-
. de loonbij-
slagen bepaald bij de artikelen 22 en 23 samenvoe- laires prévus aux articles 22 et 23 peuvent être cu-
gen. mulés.
Het samenvoegen van de bijslagen is evenwel niet Toutefois, le cumul des suppléments n'est pas pos-
mogelijk voor de in eenzelfde artikel vermelde wer- sible entre les travaux énumérés dans un même arti-
ken. Bovendien mag de samenvoeging van de loon- cle. De plus, le cumul ne peut conduire à un supplé-
bijslagen niet leiden tot een totaal bedrag dat 50% ment de salaire total supérieur à 50% du salaire nor-
van het normale loon overschrijdt. mal.
Net ais bij de artikelen 22 en 23 zijn deze loonbijsla- Comme pour les articles 22 et 23, c'est en raison de
gen, wegens de bijzondere aard van deze werken, la nature spéciale de ce genre de prestations que
alleen maar verschuldigd voor de tijd waarin bedoel- ces suppléments de salaire sont uniquement dus
de werken inderdaad worden uitgevoerd. pour le temps pendant lequel les travaux en cause
sont réellement effectués.
Hoofdstuk 11 — Beschermingskleding Chapitre 11 — Vêtements de protection
```

### pc124-cao-2011-10-13-conditions p-277fe6d490c8b20243106362 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 25. De werkgevers zijn verplicht bescher- Article 25. Les employeurs sont tenus de fournir des
mingskledij tegen regen en koude ter beschikking te vêtements de protection contre la pluie et le froid aux
stellen van de arbeiders die aan dergelijk weer zijn ouvriers soumis à de semblables intempéries. Les
blootgesteld. De kledij moet de bescherming geven vêtements doivent offrir la protection telle que déter-
zoals bepaald in het ARAB, de codex over het welzijn minée dans le RGPT, le codex sur le bien-être au
op het werk en de welzijnswet van 4 augustus 1996 travail et la loi du 4 août 1996 sur le bien-être et ses
en haar uitvoeringsbesluiten. arrêtés d'exécution.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail —20
d
Hoofdstuk 12— Arbeid in opeenvolgende Chapitre 12 — Travail en équipes successives
ploegen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 11. Cette convention collective de travail est conclue pour une Art. 11. Deze collectieve arbeidsovereenkomst wordt gesloten voor
durée déterminée. Elle entre en vigueur le 1er janvier 2014 et expire le een bepaalde duur. Ze treedt in werking op 1 januari 2014 en verstrijkt
31 décembre 2017. op 31 december 2017.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/200998] [2015/200998]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux suppléments gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
de salaires (1) de loontoeslagen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Suppléments de salaires Loontoeslagen
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123049/CO/124) onder het nummer 123049/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
24700 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
CHAPITRE II. — Suppléments de salaire pour travaux spéciaux HOOFDSTUK II. — Loonbijslagen voor bijzondere werken
I. Travaux pour l’exécution desquels les ouvriers sont exposés à I. Werken bij de uitvoering waarvan de arbeiders gevoelens van
éprouver des sentiments d’insécurité, d’appréhension, d’inquiétude, onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de
en dépit des mesures de sécurité prises getroffen veiligheidsmaatregelen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 7. Les heures prestées la nuit entre 22 et 6 heures sont payées à Art. 7. ’s Nachts gepresteerde uren tussen 22 en 6 uur worden
raison de 125 p.c. du salaire. betaald tegen 125 pct. van het loon.
Dans ce cas également, il est accordé une demi-heure d’interruption In dit geval wordt er eveneens een half uur dienstonderbreking voor
du travail sans perte de rémunération, destinée à la prise d’un repas. schafttijd toegekend, zonder loonverlies.
Pour les travaux subissant l’influence des marées (tels que les travaux Voor de werken die de invloed van de getijden ondergaan (zoals
aux digues et aux brise-lames), les heures prestées le matin entre 6 et werken aan dijken en golfbrekers), worden de ’s ochtends tussen 6 en
7 heures et les heures prestées le soir, entre 18 et 22 heures sont payées 7 uur en ’s avonds tussen 18 en 22 uur gepresteerde uren betaald tegen
à raison de 115 p.c. du salaire. 115 pct. van het loon.
Cette disposition ne peut toutefois pas entraîner la réduction de ce Deze bepaling mag echter niet tot gevolg hebben dat het bedrag
que l’employeur octroyait jusqu’ici en application de dispositions vermindert van hetgeen de werkgever tot hiertoe in het kader van de
propres à l’entreprise. beschikkingen eigen aan de onderneming, toekende.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres X, XII et XIII de la convention 1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer: 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12066] [C − 2015/12066]
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à la modernisa- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tion du droit du travail et la modification de différentes conven- de modernisering van het arbeidsrecht en wijziging van verschil-
tions collectives de travail relatives à l’organisation du temps de lende collectieve arbeidsovereenkomsten over arbeidstijdorganisa-
travail dans les entreprises qui ressortissent à la Commission tie in de ondernemingen die ressorteren onder het Paritair Comité
paritaire de la construction (1) voor het bouwbedrijf (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-e9100432-4505-45e0-8f68-dbe1270807b8, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-ef249b10-115b-424c-9502-a48d47669865, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-e9100432-4505-45e0-8f68-dbe1270807b8, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-ef249b10-115b-424c-9502-a48d47669865, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-e9100432-4505-45e0-8f68-dbe1270807b8, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-ef249b10-115b-424c-9502-a48d47669865, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2011-10-13-conditions p-d1e2aa396eeac74dfa6d3d23 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 34. De werkgever neemt de kosten op zich Article 34. L'employeur prend à sa charge les frais
die verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 18 — Geldigheidsduur Chapitre 18 — Durée de validité
```

### pc124-cao-2011-10-13-conditions p-d46be5e39404138ca48880dd (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 35. Deze CAO treedt in werking op 1 januari Article 35. La présente CCT entre en vigueur le
2011 en vervangt de CAO van 21 juni 2007 betref- 1 er janvier 2011 et remplace la CCT du 21 juin 2007
fende de arbeidsvoorwaarden en de cao van 13 relative aux conditions de travail et la CCT du 13
oktober 2011 betreffende de arbeidsvoorwaarden, octobre 2011 relative aux conditions de travail,
geldig van 1 januari 2009 tot 31 december 2010. valable du 1 janvier 2009 au 31 décembre 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT con-
voor het Bouwbedrijf gesloten CAO's. clues au sein de la Commission Paritaire de la Cons-
truction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij aangete- gnifiée par lettre recommandée, adressée au Prési-
kend schrijven, gericht aan de Voorzitter van het Pa- dent de la Commission Paritaire de la Construction.
ritair Comité voor het Bouwbedrijf.
```

### pc124-cao-2011-10-13-conditions p-67c3598c414a0f595ec91698 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 36. In afwijking op artikel 35, 1 ste lid heeft Article 36. Par dérogation à l'article 35, 1 er alinéa,
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 28
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-e2e8b457c1ae1751f7cca34f (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
ciment ........................................................................................................ 12,5
24702 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Travaux importants de décapage de plafonnage effectués par des Belangrijke schraapwerkzaamheden op stukadoorswerken door arbei-
ouvriers plafonneurs ............................................................................... 12,5 ders stukadoors ........................................................................................ 12,5
Imprégnation des bois par trempage avec des produits nocifs et/ou Impregneren van hout door bevochtiging met schadelijke producten
façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15
Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers.
couvreurs.
Réparation de chaudières (briques réfractaires) ............................... 25 Herstelling van stookketels (vuurvaste stenen) ................................ 25
Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25
Travaux dans les tunnels en service .................................................... 25 Werken in ingebruik zijnde tunnels .................................................... 25
Travaux pour l’exécution desquels l’ouvrier est sérieusement exposé Werken bij de uitvoering waarvan de arbeider op ernstige wijze
au contact de matières organiques en décomposition, à l’influence du blootgesteld is aan aanrakingen met in ontbinding verkerende organi-
feu, de l’eau, des radiations radioactives, des marais, de la boue, des sche stoffen, aan de uitwerkselen van vuur, water, radioactieve
usines, des gaz, de matières corrosives, d’acides, des poussières dans bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren,
les locaux fermés; travaux de désobstruction d’égouts dans les bâti- stof in gesloten lokalen; werken voor ontstopping van riolen in
ments ............................................................................................................. 25 gebouwen ..................................................................................................... 25
Nettoyage et réparation d’anciennes fosses d’aisance; nettoyage et Reinigen en herstellen van oude beerputten; reinigen en herstellen
réparation de fours industriels dans le cas où se dégageraient des van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen;
émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-7a5ef7877bc1f9e45de50333 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-
rieur ............................................................................................................. 100 gum ............................................................................................................ 100
B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken
Supplément de salaires à accorder p.c. Toe te kennen loonbijslag pct.
Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve
ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4
Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5
vrac .................................................................................................................. 5
Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de
pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10
Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van
moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15
Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10
Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10
Travaux d’asphaltage des routes : pour les conducteurs de la Aanleggen van wegenasfalt : voor de bestuurders van de afwerk-
finisseuse, les latteurs, les ratisseurs et les cylindreurs ....................... 10 machine, de aanstampers, de harkers en de walsbestuurders ........... 10
Travaux de stabilisation de sol à la chaux, y compris les chauffeurs Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs
occupés en permanence sur ce genre de chantiers .............................. 25 doorlopend tewerkgesteld op een dergelijke bouwplaats .................. 25
Travail à la lance thermique : Werken met een thermische lans :
- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6606ba3411b9e510e733ee83 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50
Travail dans l’air comprimé : Werken in samengeperste lucht :
Pression de : Druk van :
2
- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50
2
- 1 251 à 2 000 g/cm ........................................................................... 100 - 1 251 tot 2 000 g/cm2 ......................................................................... 100
- 2 001 à 2 500 g/cm2 ........................................................................... 200 - 2 001 tot 2 500 g/cm2 ......................................................................... 200
2
- 2 501 à 3 000 g/cm ........................................................................... 300 - 2 501 tot 3 000 g/cm2 ......................................................................... 300
Les prestations réclamées des ouvriers sont les suivantes : De volgende prestaties worden van de arbeiders gevraagd :
Pression de : Druk van :
- 0 à 1 250 g/cm2 : 3 équipes de 8 heures; - 0 tot 1 250 g/cm2 : 3 ploegen van 8 uur;
- 1 251 à 2 000 g/cm2 : 4 équipes de 6 heures; - 1 251 tot 2 000 g/cm2 : 4 ploegen van 6 uur;
2
- 2 001 à 2 500 g/cm : 6 équipes de 4 heures; - 2 001 tot 2 500 g/cm2 : 6 ploegen van 4 uur;
- 2 501 à 3 000 g/cm2 : 8 équipes de 3 heures; - 2 501 tot 3 000 g/cm2 : 8 ploegen van 3 uur.
Pour les travaux où l’on se sert de bottes ou de cuissardes, celles-ci Voor de werken waarbij men zich bedient van botten of dijlaarzen,
doivent être fournies par l’employeur. moeten deze door de werkgever verschaft worden.
III. Cumul des suppléments de salaires pour travaux spéciaux III. Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c0f9d22cc19a38477e939f5 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64)

```text
Art. 4. Dans certains cas les suppléments de salaires prévus aux Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de
articles 2 et 3 peuvent être cumulés. artikelen 2 en 3 samenvoegen.
Toutefois, le cumul des suppléments n’est pas possible entre les Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de
travaux énumérés dans un même article. De plus, le cumul ne peut in eenzelfde artikel vermelde werken. Bovendien mag de samenvoe-
conduire à un supplément de salaire total supérieur à 50 p.c. du salaire ging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct.
normal. van het normale loon overschrijdt.
Comme pour les articles 2 et 3, c’est en raison de la nature spéciale de Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de
ce genre de prestations que ces suppléments de salaire sont uniquement bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd
dus pour le temps pendant lequel les travaux en cause sont réellement waarin bedoelde werken inderdaad worden uitgevoerd.
effectués.
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24703
CHAPITRE III. — Travail en équipes successives HOOFDSTUK III. — Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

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
Belgisch Staatsblad
Inhoudstafel van 11 oktober 2012
Numac : 2012012040
2012012040
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64, lk-cdffb593-366c-409e-911e-eeb19ccc4d3f, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc, lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### fps-employment-posting-sheet-pc124-en p-1451bf3bdfa57e2783cc87ec (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies.
2.1.2.2 Category I
```

### fps-employment-posting-sheet-pc124-en p-e5eb778782f9f6537dd20f24 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 4: Belong to the category I:
• the workers responsible for the implementation of very simple work, such as cleaning-up the
construction site, cleaning the buildings and of the site hut, as well as activities for which no
specialization is required, such as for moving equipment and materials;
• the workers who begin their working life without having obtained a construction diploma after
full-time education, as well as those who have completed training successfully within the
framework of an industrial apprenticeship or an alternating work-linked training. For these
workers, the employer shall assess and report after nine months, the degree of
professionalism and increase, in case of positive evaluation, the wage to at least those of
Class I A.
2.1.2.3 Category I A
```

### fps-employment-posting-sheet-pc124-en p-96761786145ddd590996d53a (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 5. Belong to the category I A:
• the blue collar workers referred to in Article 4, who demonstrate in the opinion of the employer
more than average ability;
• the blue collar workers who begin their working life and who have obtained a construction
diploma at the end of their full time education. After 6 months their wage amounts minimum
to that of the category II. Within a period of maximum 24 months from the recruitment, they
pass over to the category II A (same employer).The period of 24 months may be reduced by
the employer if the blue collar worker deserves so in his opinion.
JC 124 8
Latest modification: 13/10/2026
• The blue collar workers recruited after completion of an "individuele beroepsopleiding"
(vocational training - IBO via VDAB), a "formation professionnelle individuelle en entreprise"
(individual vocational training in companies - FPle via Bruxelles Formation) and a "Plan
Formation-Insertion" (PFI via FOREM) or an “Individuelle Berufsausbildung im Unternehmen”
(IBU via ADG).
After six months their wage amounts minimum to that of the category II. Within a maximum period of
24 months from recruitment, they shall move to category II A (same employer). At the discretion of the
employer, the period of 24 months can be reduced.
2.1.2.4 Category II
```

### pc124-cao-2014-06-12-worker-categories p-2ecfcfdbc0f61a3e6a642827 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 3. Een aanvullende overeenkomst regelt be- Article 3. Une convention complémentaire régit cer-
paalde arbeidsvoorwaarden van de aan boord van taines des conditions de travail des ouvriers occupés
het baggermaterieel tewerkgestelde arbeiders, als- à bord du matériel de dragage, ainsi que des ouvriers
mede van de arbeiders die na het aanleggen van de occupés à la déverse après confection des digues, à
deen op het stort zijn tewerkgesteld, met uitzonde- l'exclusion de ceux occupés à la préparation de la
ring van diegenen die tewerkgesteld zijn aan de voor- déverse et au surhaussement des digues.
bereiding van het stort en aan het ophogen van de
dijken.
Een andere aanvullende overeenkomst regelt be- Une autre convention complémentaire régit certaines
paalde arbeidsvoorwaarden van de arbeiders tewerk- des conditions de travail des ouvriers occupés dans
gesteld in de betoncentrales die stortklaar beton pro- les centrales à béton qui produisent et fournissent du
duceren en leveren aan derden. béton préparé à des tiers.
Voor de bij deze aanvullende overeenkonnsten niet Les cas non visés par ces conventions complémen-
beoogde gevallen, geldt de huidige CAO. taires tombent sous l'application de la présente con-
vention collective de travail.
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers — 1
Hoofdstuk 2 — Categorieén van arbeiders: Chapitre 2 — Catégories d'ouvriers:
definities définitions
```

### pc124-cao-2014-06-12-worker-categories p-5949c77240f8785fc55561c2 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 4. Categorie I Article 4. Catégorie I
Tot de categorie I behoren de arbeiders: Appartiennent à la catégorie I:
de arbeiders die instaan voor de uitvoering van les ouvriers qui sont chargés de l'exécution de tra-
zeer eenvoudige werken, zoals de opruiming van vaux très simples, tels que le déblai du chantier,
de bouwplaats, het reinigen van de gebouwen en le nettoyage des bâtiments et des baraques, ainsi
van de keet, alsmede de uitvoering van werken que de l'exécution de travaux ne nécessitant au-
waarvoor geen enkele specialisatie vereist is, zo- cune spécialisation, tels que la manutention du
als voor het verplaatsen van materieel en materi- matériel et des matériaux;
alen;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profession-
en die geen bouwdiploma na voltijds onderwijs nelle et qui ne disposent pas d'un diplôme cons-
hebben behaeld, alsook diegenen die een oplei- truction après avoir suivi l'enseignement à temps
ding gevolgd hebben met vrucht in het kader van plein, ainsi que ceux qui ont suivi avec fruit une
het industrieel leerlingenwezen en de elterneren- formation dans le cadre de l'apprentissage indus-
de bouwopleiding. Voor deze arbeiders evalueert triel et l'apprentissage construction. Après 9 mois
de werkgever uiterlijk na 9 maanden de graad van tout au plus, l'employeur évalue le degré de com-
beroepsbekwaamheid en verhoogt, in geval van pétence professionnelle qu'ont atteint ces ouvriers
gunstige evaluatie, het loon tot minimaal dat van et augmente leur salaire dans le cas d'une éva-
categorie I A. luation positive, jusqu'au moins celui de la catégo-
rie I A.
```

### pc124-cao-2014-06-12-worker-categories p-58cee29776f0a9f979466860 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 5. Categorie I A Article 5. Catégorie I A
Tot de categorie I A behoren: Appartiennent à la catégorie I A:
- de arbeiders bedoeld in artikel 4 die naar het oor- - les ouvriers visés à l'article 4 qui selon l'apprécia-
deel van de werkgever blijk geven van een meer tion de l'employeur ont une aptitude supérieure à
dan gemiddelde bekwaamheid; la moyenne;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profes-
en die een bouwdiploma na voltijds onderwijs sionnelle et qui ont décroché un diplôme cons-
'hebben behaald. Na 6 maanden bedraagt hun truction après avoir suivi l'enseignement à temps
loon minimaal dat van categorie II. Binnen een plein. Après 6 mois, leur salaire s'élève à au
periode van maximum 24 maanden vanaf de aan- moins celui de la catégorie II. Dans une période
werving, gaan zij over naar categorie II A (zelfde de maximum 24 mois à compter de l'embauche,
werkgever). Naar het oordeel van de werkgever ils passent à la catégorie II A (même employeur).
kan de periode van 24 maanden verminderd wor- Cette période de 24 mois peut être réduite à l'ap-
den. préciation de l'employeur.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-cao-binding-2015-04-10 p-58984f4370748d1aac169c9d (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. Une convention complémentaire régit certaines des condi- Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-
tions de travail des ouvriers occupés à bord du matériel de dragage, waarden van de aan boord van het baggermaterieel tewerkgestelde
ainsi que des ouvriers occupés à la déverse après confection des digues, arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken
à l’exclusion de ceux occupés à la préparation de la déverse et au op het stort zijn tewerkgesteld, met uitzondering van diegenen die
surhaussement des digues. tewerkgesteld zijn aan de voorbereiding van het stort en aan het
ophogen van de dijken.
Une autre convention complémentaire régit certaines des conditions Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoor-
de travail des ouvriers occupés dans les centrales à béton qui waarden van de arbeiders tewerkgesteld in de betoncentrales die
produisent et fournissent du béton préparé à des tiers. stortklaar beton produceren en leveren aan derden.
Les cas non visés par ces conventions complémentaires tombent sous Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,
l’application de la présente convention collective de travail. geldt de huidige collectieve arbeidsovereenkomst.
CHAPITRE II. — Catégories d’ouvriers : définitions HOOFDSTUK II. — Categorieën van arbeiders : definities
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 4. Catégorie I. Art. 4. Categorie I.
Appartiennent à la catégorie I : Tot de categorie I behoren :
- les ouvriers qui sont chargés de l’exécution de travaux très simples, - de arbeiders die instaan voor de uitvoering van zeer eenvoudige
tels que le déblai du chantier, le nettoyage des bâtiments et des werken, zoals de opruiming van de bouwplaats, het reinigen van de
baraques, ainsi que de l’exécution de travaux ne nécessitant aucune gebouwen en van de keet, alsmede de uitvoering van werken waarvoor
spécialisation, tels que la manutention du matériel et des matériaux; geen enkele specialisatie vereist is, zoals voor het verplaatsen van
materieel en materialen;
- les ouvriers qui entament leur carrière professionnelle et qui ne - de arbeiders die hun beroepsloopbaan beginnen en die geen
disposent pas d’un diplôme construction après avoir suivi l’enseigne- bouwdiploma na voltijds onderwijs hebben behaald, alsook diegenen
ment à temps plein, ainsi que ceux qui ont suivi avec fruit une die een opleiding gevolgd hebben met vrucht in het kader van het
formation dans le cadre de l’apprentissage industriel et l’apprentissage industrieel leerlingenwezen en de alternerende bouwopleiding. Voor
construction. Après 9 mois tout au plus, l’employeur évalue le degré de deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad
compétence professionnelle qu’ont atteint ces ouvriers et augmente leur van beroepsbekwaamheid en verhoogt, in geval van gunstige evaluatie,
salaire dans le cas d’une évaluation positive, jusqu’au moins celui de la het loon tot minimaal dat van categorie I A.
catégorie I A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### fps-employment-posting-sheet-pc124-nl p-e32b843d513904262b4b26ab (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden
bepaald in deze CAO ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen,
zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die
in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### fps-employment-posting-sheet-pc124-nl p-b8cb2c3db9302475c07b874e (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het
baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de
dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de
voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders
tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige CAO.
2.1.2.2 Categorie I
Art.4. Tot de categorie I behoren:
• de arbeiders die instaan voor de uitvoering van zeer eenvoudige werken, zoals de opruiming
van de bouwplaats, het reinigen van de gebouwen en van de keet, alsmede de uitvoering van
werken waarvoor geen enkele specialisatie vereist is, zoals voor het verplaatsen van materieel
en materialen;
• de arbeiders die hun beroepsloopbaan beginnen en die geen bouwdiploma na voltijds
onderwijs hebben behaald, alsook diegenen die een opleiding gevolgd hebben met vrucht in
het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze
arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid
en verhoogt, in geval van gunstige evaluatie, het loon tot minimaal dat van categorie I A.
PC 124 8
Laatste aanpassing: 13/10/2026
```

### fps-employment-posting-sheet-pc124-nl p-b1bf62a76edab3db64df4fe8 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
2.1.2.3 Categorie I A
```

### pc124-cao-2011-10-13-conditions p-f6ea749d90d316010203ffb0 (context by lk-cdffb593-366c-409e-911e-eeb19ccc4d3f)

```text
Artikel 27. Wanneer in drie opeenvolgende ploegen Article 27. Lorsque le travail est organisé en trois
gewerkt wordt krijgt elke ploeg een halfuur dienston- équipes successives, il est accordé à chaque équipe
derbreking voor schafttijd, waarvoor het normale loon une demi-heure d'interruption du travail rémunérée
wordt uitbetaald. au salaire normal, destinée à la prise d'un repas.
Hoofdstuk 13— Arbeidsprestaties buiten de Chapitre 13— Prestations en dehors des
gebruikelijke daguren limites journalières normales
```

### pc124-cao-2011-10-13-conditions p-f58a2035c307a5ee432ba00d (cited by lk-cdffb593-366c-409e-911e-eeb19ccc4d3f)

```text
Artikel 28. 's Nachts gepresteerde uren tussen 22 en Article 28. Les heures prestées la nuit entre 22 et 6
6 uur worden betaald tegen 125% van het loon. heures sont payées à raison de 125% du salaire.
In dit geval wordt er eveneens een half uur dienston- Dans ce cas également, il est accordé une demi-heu-
derbreking voor schafttijd toegekend, zonder loonver- re d'interruption du travail sans perte de rémunéra-
lies. tion, destinée à la prise d'un repas.
Voor de werken die de invloed van de getijden onder- Pour les travaux subissant l'influence des marées
gaan (zoals werken aan dijken en golfbrekers), wor- (tels que les travaux aux digues et aux brise-lames),
den de 's ochtends tussen 6 en 7 uur en 's avonds les heures prestées le matin entre 6 et 7 heures et
tussen 18 en 22 uur gepresteerde uren betaald tegen les heures prestées le soir, entre 18 et 22 heures
115% van het loon. sont payées à raison de 115% du salaire.
Deze bepaling mag echter niet tot gevolg hebben dat Cette disposition ne peut toutefois pas entraîner la
het bedrag vermindert van hetgeen de werkgever tot réduction de ce que l'employeur octroyait jusqu'ici en
hiertoe in het kader van de beschikkingen eigen aan application de dispositions propres à l'entreprise.
de onderneming, toekende.
Hoofdstuk 14 — Gereedschap Chapitre 14 — Outils
```

### pc124-cao-2011-10-13-conditions p-29f822022c4dcec698463269 (context by lk-cdffb593-366c-409e-911e-eeb19ccc4d3f)

```text
Artikel 29. Article 29.
A. Vergoeding voor slijtage aan gereedschap A. Indemnité pour usure d'outils
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 21
1° Een vergoeding voor slijtage aan gereedschap ten 10 Une indemnité pour usure d'outils de € 0,04
belope van € 0,04 per uur werkelijke arbeid, dient l'heure de travail effectif est due aux ouvriers mar-
uitgekeerd te worden aan de marmerbewerkers en briers et tailleurs de pierre en possession des outils
steenhouwers, die in het bezit zijn van het ge- figurant respectivement sur les listes qui les concer-
reedschap, vermeld in de lijsten die op hen betrek- nent.
king hebben.
2° Een vergoeding voor slijtage aan gereedschap ten 20 Une indemnité pour usure d'outils de € 0,04
belope van € 0,04 per uur werkelijke arbeid dient l'heure de travail effectif est due aux ouvriers menui-
uitgekeerd te worden aan de schrijnwerkers, timmer- siers, charpentiers et escaliéteurs, occupés dans les
lieden en trapmakers, werkzaam in een schrijnwer- entreprises de menuiserie, en possession des outils
kerij, en in het bezit van het gereedschap, vermeld in figurant respectivement sur les listes qui les concer-
de lijsten die op hen betrekking hebben. nent.
3° Een vergoeding wegens slijtage aan gereedschap 3° Une indemnité pour usure d'outils de € 0,04
ten belope van € 0,04 per uur werkelijke arbeid dient l'heure de travail effectif est due aux ouvriers plom-
uitgekeerd te worden aan de loodgieters-zink- biers-zingueurs en possession des outils, en bon
bewerkers die in het bezit zijn van het in goede staat état, figurant sur la liste qui les concerne.
verkerende gereedschap, vermeld in de lijst die op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b60663d7928a689521a7070c (context by lk-cdffb593-366c-409e-911e-eeb19ccc4d3f)

```text
Art. 6. Lorsque le travail est organisé en trois équipes successives, il Art. 6. Wanneer in drie opeenvolgende ploegen gewerkt wordt
est accordé à chaque équipe une demi-heure d’interruption du travail krijgt elke ploeg een halfuur dienstonderbreking voor schafttijd,
rémunérée au salaire normal, destinée à la prise d’un repas. waarvoor het normale loon wordt uitbetaald.
CHAPITRE IV HOOFDSTUK IV
Prestations en dehors des limites journalières normales Arbeidsprestaties buiten de gebruikelijke daguren
```

### pc124-cao-2011-10-13-conditions p-260fefe7b37975f05dfcb867 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Het blijft niettemin waar dat het, wegens de bijzon- Il n'en reste pas moins qu'en raison des caractéris-
dere omstandigheden waarin bepaalde taken moeten tiques propres à l'exécution de certaines tâches, il
uitgevoerd worden, gerechtvaardigd is hiervoor een soit justifié d'y attacher un supplément de salaire par-
loonbijslag uit te keren aangezien de arbeiders af te ce que les ouvriers ont à compter avec des contrain-
rekenen hebben met spanningen of emoties verbon- tes ou des émotions résultant de circonstances sor-
den aan buitengewone omstandigheden. tant de l'ordinaire.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd En conséquence, ces suppléments de salaires sont
over de tijd waarin de arbeiders bezig zijn met de uniquement dus pour le temps pendant lequel les ou-
hierna nader omschreven werken: vriers sont occupés à des travaux tels qu'ils se trou-
vent détaillés ci-après:
Toe te kennen loonbijslag Supplément de salaire à accorder
Herstelling van leidaken (natuurlijke of kunstmatige) Réparation de couvertures en ardoises (naturelles ou
of pannendaken op normaal dakwerk gelegen op artificielles) ou en tuiles sur des toitures normales si-
minimum 20 m hoogte wanneer er kroonlijsten ont- tuées à un niveau minimum de 20 mètres au-dessus
breken 10 du sol, quand il n'y a pas de corniche de base 10
Schilderen van metalen gebinten en pylonen op een Peinture de charpentes métalliques et de pylônes à
minimum van 15 m hoogte 10 une hauteur de 15 mètres au minimum 10
Werken met continu glijbekisting op m'inder dan 25 m Travaux avec coffrage glissant continu à moins de 25
hoogte 10 mètres de hauteur 10
Rioleringswerken en andere leidingen uitgevoerd in Travaux d'égouts et autres canalisations exécutés en
```

### pc124-cao-2011-10-13-conditions p-dbdbf67a4dc461a13f79b000 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
nauwe sleuven met een diepte van ten minste 1,70 m tranchées étroites d'au moins 1,70 mètres de profon-
10 deur 10
Werken in galerijen: doorboringswerken tot bij de vol- Travaux en galeries: travaux de percement jusqu'à
tooiing van de voorlopige verlichtings- en ventilatie- l'achèvement des installations provisoires d'éclairage
installaties en tot dat de veiligheid, overeenkomstig et de ventilation et que soit assurée la sécurité con-
het algemeen reglement voor de arbeidsbescher- formément au Règlement Général pour la Protection
ming, is gewaarborgd 10 du Travail 10
Bedienaars van rots-ripmachines ais het werk in Préposés aux machines enripant des roches lorsque
moeilijke omstandigheden moet worden uitgevoerd le travail doit être exécuté dans des conditions diffi-
(rotsachtig talud en gevaarlijke werkomstandigheden) ciles (talus rocheux et conditions d'exécution dange-
10 reuses) 10
Het werk aan de topmachine 15 Travail à la toupie 15
Nieuwe bekledingen van torenspitsen en koepelda- Revêtements neufs de flèches de tours et dômes . 25
ken 25
Bouwen en herstellen van torenspitsen 25 Construction et réparation de flèches de tours 25
Slopingswerken aan gebouwen die in wankele toe- Travaux de démolition des immeubles dont la stabi-
stand verkeren 25 lité est compromise 25
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 15
Werken in de omheining of aan gebouwen van in Travaux dans l'enceinte ou aux bâtiments des raffi-
werking zijnde petroleumraffinaderijen (onder "om- neries de pétrole en activité (on entend par "enceinte
```

### pc124-cao-2011-10-13-conditions p-5e7c493c57440a8a6299238d (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
heining van petroleumraffinaderijen" wordt verstaan des raffineries de pétrole" le lieu où il y a danger et
de plaats waar gevaar bestaat of waar speciale voor- où des précautions spéciales sont imposées en rai-
zorgsmaatregelen wegens gevaar opgelegd zijn), en son de ce danger) et travaux dans la zone chaude
werken in de warme zone van kerncentrales 25 d'une centrale nucléaire 25
Gezien de installaties van de petroleumraffinaderijen Etant donné que les installations des raffineries de
en kemcentrales verschillen van streek tot streek, pétrole et des centrales nucléaires sont différentes
wordt overeengekomen dat de verschillende interpre- de région à région, il est convenu que les différentes
tatiemogelijkheden, die eventueel kunnen opreen possibilités d'interprétation susceptibles de surgir en-
tussen de plaatselijke werknemers- en werkgeversor- tre les organisations locales de travailleurs et des
ganisaties, samen door dezen dienen onderzocht. employeurs devront être examinées en commun par
Gevraagd wordt de bijslag van 25% als een maxi- celles-ci Il est demandé de considérer ce supplé-
mum te beschouwen. ln ieder geval kan deze bijslag ment de 25% comme un maximum. En aucun cas, le
nooit minder dan 15% bedragen. Bij ontstentenis van supplément ne pourra être inférieur à 15%. A défaut
een plaatselijk interpretatievergelijk wordt de normale d'un accord d'interprétation sur le plan local, la procé-
verzoeningsprocedure ingesteld op verzoek van de dure de conciliation normale est instaurée à la de-
meest gerede partij. mande de la partie la plus diligente.
Werken uitgevoerd door de "rotskammers" vanaf 15 Travaux effectués par les "peigneurs de rochers" à
m hoogte in de ruimte 25 partir de 15 mètres de vide 25
Bouwen van fabrieksschoorstenen 40 Construction de cheminées d'usine 40
Deze loonbijslag is toegekend aan de arbeiders die Ce supplément de salaire est accordé aux ouvriers
```

### pc124-cao-2011-10-13-conditions p-e52c3f4d3317dfed09b0e9f1 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
gespecialiseerd zijn in de bouw van fabrieksschoor- dont la spécialité est la construction de cheminées
stenen met uitzondering van hen die op de grond te- d'usine, à l'exclusion de ceux travaillant au soL
werkgesteld zijn.
Herstellingen in opzoeking uitgevoerd aan de bekle- Réparations en recherche effectuées aux revête-
ding van torenspitsen en koepels 50 ments de flèches de tours et dômes 50
Vernieuwing van dakbedekkingen van torenspitsen Renouvellement des couvertures de flèches de tours
en koepels, wanneer er kroonlijsten ontbreken 50 et dômes, lorsqu'il n'y a pas de corniche de base . 50
Herstellingen van fabrieksschoorstenen 50 Réparations de cheminées d'usine 50
Deze loonbijslag is toegekend aan de arbeiders die Ce supplément de salaire est accordé aux ouvriers
gespecialiseerd zijn in het herstellen van fabrieks- dont la spécialité est la réparation de cheminées
schoorstenen met uitzondering van hen die op de d'usine, à l'exclusion de ceux travaillant au soL
grond tewerkgesteld zijn.
Plaatsen, wegnemen en onderhouden van torenha- Pose, enlèvement et entretien de coqs d'église .. 100
nen 100
Plaatsen en herstellingen van dakbekledingen op ro- Pose et réparations de couvertures sur châssis à mo-
lend raam 100 lettes 100
Bouwen van koeltorens in monolietbeton: Construction de réfrigérants en béton monolithe:
- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10
- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 16
```

### pc124-cao-2011-10-13-conditions p-bf37263c5a070647126622bd (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
d
- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30
- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40
De hoogte wordt altijd berekend van de funderings- La hauteur est toujours calculée à partir du radier
plaat at
In de hoogte uitgevoerde ruwbouvvvverken (toren- en Travaux de gros oeuvre (immeubles-tours et buil-
flatgebouwen), wanneer degene die deze werken uit- dings) effectués en hauteur, si celui qui les exécute
voert zich rechtstreeks in de ruimte bevindt: se trouve directement au-dessus du vide:
- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10
- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20
- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30
- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40
Het oprichten en het afbreken van steigers: Le placement et l'enlèvement d'échafaudages:
- meer dan 10m in de ruimte 10 - au-dessus de 10 mètres de vide 10
- meer dan 15 m in de ruimte 25 - au-dessus de 15 mètres de vide 25
Alleen voor stukadoorswerk: werken aan dakgoten, Pour le métier de plafonnage seulement: travail aux
op hangladders, hangende loopplanken, hangbrug- corniches, sur échelles, passerelles, ponts et écha-
gen en hangsteigers 10 faudages suspendus 10
Voor de schilders: het werk aan dakgoten met behulp Pour les peintres: le travail aux corniches à l'aide
van de haakladders, "dakgootladder" genaamd waar- de l'échelle à crochet dite "échelle à corniche", la
```

### pc124-cao-2011-10-13-conditions p-857149795cfe569f168147c7 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
bij genoemde dakgoot zich ten minste 15 m boven de dite corniche se trouvant à minimum 15 mètres du
grond bevindt 10 sol . 10
Voor de loodgieters-zinkbewerkers alleen: werken Pour les plombiers-zingueurs seulement: travaux aux
aan dakgoten in de ruimte en meer dan 15 m hoog corniches au-dessus du vide et à plus de 15 mètres
voorzover de arbeiders zich bevinden op hanglad- de hauteur pour autant que les ouvriers se trouvent
ders, hangende loopplanken, hangbruggen of hang- sur des échelles suspendues, des passerelles sus-
steigers 10 pendues, des ponts suspendus ou des échafaudages
suspendus 10
Werken in de dakgoten zijn uitgesloten. Les travaux exécutés dans les corniches sont exclus.
De loonbijslagen voor het oprichten en het afbreken Les suppléments de salaires pour le placement et
van steigers nneer dan 15 m in de ruimte en voor l'enlèvement d'échafaudages au-dessus de 15 mè-
werken aan dakgoten op hangladders, hangende tres de vide et pour le travail aux corniches, sur
loopplanken, hangbruggen en hangsteigers zijn niet échelles, passerelles, ponts et échafaudages sus-
van toepassing voor de werken uitgevoerd door de pendus ne sont pas applicables aux travaux exé-
dakdekkers. cutés par des ouvriers couvreurs.
De aangeduide percentages moeten berekend wor- Les pourcentages indiqués doivent être calculés sur
den op het regelingsloon en hoeven slechts uitbe- le salaire conventionnel et ne doivent être payés
taald te worden aan de arbeiders die werken op de qu'aux seuls ouvriers travaillant aux diverses hau-
verschillende aangeduide hoogten en voor de uren teurs citées et pour les heures consacrées à ces tra-
die aan deze werken besteed worden. vaux.
```

### pc124-cao-2011-10-13-conditions p-d839e7c2edddee3bafef8f7d (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 17
cf
Ongezonde, hinderlijke of lastige werken Il. Travaux insalubres, incommodes ou pénibles
```

### pc124-cao-2011-10-13-conditions p-63d566f513e3286a09301489 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 21. De ploegbazen Article 21. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen vvordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger ligt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde loon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 10— Loonbijslagen voor Chapitre 10— Suppléments de salaire pour
bijzondere werken travaux spéciaux
I. Werken bij de uitvoering waarvan de arbeiders ge- I. Travaux pour l'exécution desquels les ouvriers sont
voelens van onzekerheid, vrees, onrust, kunnen on- exposés à éprouver des sentiments d'insécurité,
dervinden, in weerwil van de getroffen veiligheids- d'appréhension, d'inquiétude, en dépit des mesures
maatregelen. de sécurité prises.
```

### pc124-cao-2011-10-13-conditions p-fc77b9ad1279c86dde911ccf (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 22. Onverminderd de dwingende bepalingen Article 22. Sans préjudice des dispositions impéra-
van het Algemeen Reglement voor de Arbeidsbe- tives du Règlement Général pour la Protection du
scherming, de codex over het welzijn op het werk en Travail, du Codex sur le bien-être au travail et de la
de welzijnswet van 4 augustus 1996 en haar uitvoe- loi du 4 août 1996 sur le bien-être et ses arrêtés
ringsbesluiten, die verplichtingen opleggen aan de d'exécution, qui imposent des obligations aux ou-
arbeiders, is de werkgever verantwoordelijk voor de vriers, la responsabilité d'assurer la sécurité du tra-
arbeidsveiligheid. vail incombe à l'employeur.
Hierbij wordt hij bijgestaan door de dienst voor be- En cela il est aidé par le service de prévention et de
scherming en preventie op het werk en door de vak- protection au travail et, s'il y en a une, par la déléga-
bondsaivaardiging, indien er één is. tion syndicale.
De in dit artikel bedoelde loonbijslagen zijn dus niet Les suppléments de salaires prévus au présent arti-
bestemd tot compenseren van het gevaar dat even- cle ne sont pas destinés à compenser le danger qu'il
tueel bestaat bij de uitvoering van de betrokken pres- y aurait à effectuer les prestations en cause.
tati es .
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 14
Aile voorzorgsmaatregelen en aangepaste maatrege- En effet, toutes précautions et mesures appropriées
len moeten immers steeds getroffen zijn om de uit- doivent toujours être prises pour que le travail puisse
voering van het werk mogelijk te maken in omstan- s'effectuer dans les conditions de sécurité et de pro-
digheden die voldoende veiligheid en bescherming tection suffisante.
waarborgen.
```

### fps-employment-posting-sheet-pc124-en p-7dea1eff90987b8f87f8804f (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
JC 124 17
Latest modification: 13/10/2026
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies
2.2.7.2 Categories of blue collar workers
```

### fps-employment-posting-sheet-pc124-en p-f2ad57b0bf83df9a11db3621 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage
supplement, according to the appreciation of the employer. This allowance is calculated based on the
wages of a blue collar worker of the category III and the employer determines the amount of the wage
allowance.
The so-called "first millers" however, may be entitled to allowances of at least 10% that are calculated
based on the wage of the worker of category III.
2.2.7.3 Validity
Art.35. This CLA comes into effect on 1 January 2011 and is concluded for an indefinite period
CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)
2.2.7.4 Wage allowances for special work
Activities during the execution of which the blue collar workers may experience feelings of uncertainty,
fear, unrest, in spite of the affected security measures
```

### fps-employment-posting-sheet-pc124-en p-ab2d696b6c32661e6a9302ee (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 2 Due to the particular circumstances in which certain tasks have to be performed, it is justified to
pay a wage allowance for this, since the blue collar workers are confronted to tensions or emotions
linked to extraordinary circumstances.
These wage allowances are consequently only payable for the period during which the blue collar
workers perform the further defined tasks:
• Repairing slate roofs (natural or artificial) or tile roofs on normal roofing situated at a height of
min. 20 meters when the cornices are missing: 10%
• Painting metal skeletons and pylons at a height of min of 15 meters: 10%
• Working with continuously sliding formwork at a height of less than 25 meters: 10%
• Sewerage and other pipes work executed in close slots with a depth of at least 1,70 meters:
10%
• Working in galleries: at boring work until the completion of the provisional lighting and
ventilation-installations and until the safety is guaranteed, in accordance to the general
regulations for labour protection: 10%
• Operators of rock-rip machines if the work is to be performed in difficult circumstances (rocky
embankment and dangerous working conditions): 10%
• Work on the top machine: 15%
• New roof coverings of spires and dome roofs: 25%
• Building and restoring of spires: 25%
• Demolition work to unstable buildings: 25%
```

### fps-employment-posting-sheet-pc124-en p-580b3607063b82a16b0b9547 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
building site: 25%
• Working with a thermal lance:
o outside: 25%
o inside: 50%
• Working in compressed air under a pressure of
o 0 to 1,250 g / cm ²: 50%
o 1,251 to 2,000 g / cm ²: 100%
o 2,001 to 2,500 g / cm ² 200%
o 2,501 to 3,000 g / cm ²: 300%
• The following performances are required from the blue collar workers under a pressure of
o 0 to 1,250 g / cm ²: 3 shifts of 8 hours
o 1,251 to 2,000 g / cm ²: 4 shifts of 6 hours
o 2,001 to 2,500 g / cm ²: 6 shifts of 4 hours
o 2,501 to 3,000 g / cm ²: 8 shifts of 3 hours.
2.2.7.6 Aggregation of the wage allowances for special works
```

### fps-employment-posting-sheet-pc124-en p-d462fa77aca15a4ce58f3444 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 4. In certain cases, the wage allowances referred to by the Articles 2 and 3 may be merged.
Merging the allowances is however not possible for the activities mentioned in the same section.
Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the
normal wage.
Just as it is the case for the Articles 2 and 3, given the particular nature of these activities, these wage
allowances are only due for the time during which the activities referred are actually performed.
2.2.7.7 Validity
This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period
2.2.8 Specific allowances in companies that produce and / or supply ready-mixed
concrete
CLA of 26 June 2006 (80435) (R.D.18/05/2008 - B.O.G.03/07/2008)
amended by the CLA of 8 October 2009 (96323) (R.D.13/06/2010 - B.O.G.20/08/2010)
2.2.8.1 Scope
```

### fps-employment-posting-sheet-pc124-en p-ebd8c5efc7ba1245654f3f0d (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 1.This CLA applies to:
1. the blue collar workers employed by companies producing and / or supply ready-mixed
concrete;
2. the employers who employ blue collar workers referred to under 1 °.
JC 124 21
Latest modification: 13/10/2026
2.2.8.2 Organisation and
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-board-lodging p-cf93a8d426df4a629ab9b45f (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 7. De werkgever neemt de kosten op zich die Article 7. L'employeur prend à sa charge les frais
verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Durée de validité
```

### pc124-cao-2014-06-12-board-lodging p-698215664c3a50b2aa2e7747 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 8. Deze CAO treedt in werking op 1 juli 2014 Article 8. La présente CCT entre en vigueur le
en vervangt de hoofdstukken 11, 14, 16 en 17 van de 1er juillet 2014 et remplace les chapitres 11, 14, 16
CAO van 13 oktober 2011 betreffende de et 17 de la CCT du 13 octobre 2011 relative aux
arbeidsvoorwaarden (registratienummer: 106851/C0/ conditions de travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Diverse arbeidsvoorwaarden - CAO - 12/06/2014 - CCT - Conditions de travail diverses - 4
```

### pc124-cao-2014-06-12-travel-costs p-e2915084e2999628771dc720 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 10. De ondernemingen werken op Article 10. Les entreprises établissent un plan de
bedrijfsniveau een mobiliteitsplan uit in overleg met mobilité au niveau de l'entreprise en concertation
de syndicale delegatie en de werknemers. avec la délégation syndicale et les travailleurs.
De werkgever zal de principes opstellen voor het L'employeur établira les principes pour le transport
vervoer van de arbeiders naar de bouwplaatsen, des ouvriers vers les chantiers, en tenant compte
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 4
waarbij zal rekening gehouden worden met volgende des éléments suivants: l'emplacement du chantier, le
elementen: de plaats van de bouwplaats, de lieu de résidence des ouvriers et les compétences
woonplaats van de arbeiders en de competenties nécessaires sur le chantier.
nodig op de bouwplaats.
```

### pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le
2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT
oktober 2011 betreffende de arbeidsvoorwaarden du 13 octobre 2011 relative aux conditions de travail
(reg istratienummer: 106851/C0/1240000). (numéro d'enregistrement: 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties, moyen-
in achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014 — CCT — Intervention dans les frais de déplacement —5
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.07.2014)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
```

### pc124-cao-2014-06-12-travel-costs p-cb953e0223bae1ca12747afc (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Carte train Montant journalier Carte train Montant journalier
hebdomadaire hebdomadaire
10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-33a8a433b17da8ccb8efe4e3 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 2. Sans préjudice des dispositions impératives du Règlement Art. 2. Onverminderd de dwingende bepalingen van het Algemeen
Général pour la Protection du Travail, du Codex sur le bien-être au Reglement voor de Arbeidsbescherming, de codex over het welzijn op
travail et de la loi du 4 août 1996 sur le bien-être et ses arrêtés het werk en de welzijnswet van 4 augustus 1996 en haar uitvoerings-
d’exécution, qui imposent des obligations aux ouvriers, la responsabi- besluiten, die verplichtingen opleggen aan de arbeiders, is de werkge-
lité d’assurer la sécurité du travail incombe à l’employeur. ver verantwoordelijk voor de arbeidsveiligheid.
En cela il est aidé par le service de prévention et de protection au Hierbij wordt hij bijgestaan door de dienst voor bescherming en
travail et, s’il y en a une, par la délégation syndicale. preventie op het werk en door de vakbondsafvaardiging, indien er
één is.
Les suppléments de salaires prévus au présent article ne sont pas De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot
destinés à compenser le danger qu’il y aurait à effectuer les prestations compenseren van het gevaar dat eventueel bestaat bij de uitvoering van
en cause. de betrokken prestaties.
En effet, toutes précautions et mesures appropriées doivent toujours Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers
être prises pour que le travail puisse s’effectuer dans les conditions de steeds getroffen zijn om de uitvoering van het werk mogelijk te maken
sécurité et de protection suffisante. in omstandigheden die voldoende veiligheid en bescherming waar-
borgen.
Il n’en reste pas moins qu’en raison des caractéristiques propres à Het blijft niettemin waar dat het, wegens de bijzondere omstandig-
l’exécution de certaines tâches, il soit justifié d’y attacher un supplé- heden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaar-
ment de salaire parce que les ouvriers ont à compter avec des digd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af
contraintes ou des émotions résultant de circonstances sortant de te rekenen hebben met spanningen of emoties verbonden aan buiten-
l’ordinaire. gewone omstandigheden.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b43fada2203d1ffa2198c653 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
En conséquence, ces suppléments de salaires sont uniquement dus Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd
pour le temps pendant lequel les ouvriers sont occupés à des travaux waarin de arbeiders bezig zijn met de hierna nader omschreven
tels qu’ils se trouvent détaillés ci-après : werken :
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Réparation de couvertures en ardoises (naturelles ou artificielles) ou Herstelling van leidaken (natuurlijke of kunstmatige) of pannen-
en tuiles sur des toitures normales situées à un niveau minimum de daken op normaal dakwerk gelegen op minimum 20 m hoogte wanneer
20 mètres au-dessus du sol, quand il n’y a pas de corniche de er kroonlijsten ontbreken ........................................................................... 10
base .............................................................................................................. 10
Peinture de charpentes métalliques et de pylônes à une hauteur de 15 Schilderen van metalen gebinten en pylonen op een minimum van
mètres au minimum ................................................................................... 10 15 m hoogte ................................................................................................. 10
Travaux avec coffrage glissant continu à moins de 25 mètres de Werken met continu glijbekisting op minder dan 25 m hoogte .... 10
hauteur .......................................................................................................... 10
Travaux d’égouts et autres canalisations exécutés en tranchées Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven
étroites d’au moins 1,70 mètres de profondeur .................................... 10 met een diepte van ten minste 1,70 m .................................................... 10
Travaux en galeries : travaux de percement jusqu’à l’achèvement des Werken in galerijen: doorboringswerken tot bij de voltooiing van de
installations provisoires d’éclairage et de ventilation et que soit assurée voorlopige verlichtings- en ventilatieinstallaties en tot dat de veilig-
la sécurité conformément au Règlement général pour la Protection du heid, overeenkomstig het algemeen reglement voor de arbeidsbescher-
Travail ........................................................................................................... 10 ming, is gewaarborgd ................................................................................ 10
Préposés aux machines enripant des roches lorsque le travail doit être Bedienaars van rots-ripmachines als het werk in moeilijke omstan-
exécuté dans des conditions difficiles (talus rocheux et conditions digheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-f28ab27064dec2a14d508d13 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
d’exécution dangereuses) .......................................................................... 10 werkomstandigheden) ............................................................................... 10
Travail à la toupie ................................................................................... 15 Het werk aan de topmachine ............................................................... 15
Revêtements neufs de flèches de tours et dômes ............................. 25 Nieuwe bekledingen van torenspitsen en koepeldaken ................ 25
Construction et réparation de flèches de tours ................................. 25 Bouwen en herstellen van torenspitsen .............................................. 25
Travaux de démolition des immeubles dont la stabilité est compro- Slopingswerken aan gebouwen die in wankele toestand
mise ............................................................................................................... 25 verkeren ....................................................................................................... 25
Travaux dans l’enceinte ou aux bâtiments des raffineries de pétrole en Werken in de omheining of aan gebouwen van in werking zijnde
activité (on entend par ″enceinte des raffineries de pétrole″ le lieu où il petroleumraffinaderijen (onder ″omheining van petroleumraffinade-
y a danger et où des précautions spéciales sont imposées en raison de rijen″ wordt verstaan de plaats waar gevaar bestaat of waar speciale
ce danger) et travaux dans la zone chaud d’une centrale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de
nucléaire ....................................................................................................... 25 warme zone van kerncentrales ................................................................ 25
Etant donné que les installations des raffineries de pétrole et des Gezien de installaties van de petroleumraffinaderijen en kerncentra-
centrales nucléaires sont différentes de région à région, il est convenu les verschillen van streek tot streek, wordt overeengekomen dat de
que les différentes possibilités d’interprétation susceptibles de surgir verschillende interpretatiemogelijkheden, die eventueel kunnen oprij-
entre les organisations locales de travailleurs et des employeurs zen tussen de plaatselijke werknemers- en werkgeversorganisaties,
devront être examinées en commun par celles-ci. Il est demandé de samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van
considérer ce supplément de 25 p.c. comme un maximum. En aucun 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag
cas, le supplément ne pourra être inférieur à 15 p.c. A défaut d’un nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk
accord d’interprétation sur le plan local, la procédure de conciliation interpretatievergelijk wordt de normale verzoeningsprocedure inge-
normale est instaurée à la demande de la partie la plus diligente. steld op verzoek van de meest gerede partij.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b5a540f7fc67f963490559fc (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Travaux effectués par les ″peigneurs de rochers″ à partir de 15 mètres Werken uitgevoerd door de ″rotskammers″ vanaf 15 meter hoogte in
de vide .......................................................................................................... 25 de ruimte ...................................................................................................... 25
Construction de cheminées d’usine .................................................... 40 Bouwen van fabrieksschoorstenen ...................................................... 40
Ce supplément de salaire est accordé aux ouvriers dont la spécialité Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd
est la construction de cheminées d’usine, à l’exclusion de ceux zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die
travaillant au sol. op de grond tewerkgesteld zijn.
Réparations en recherche effectuées aux revêtements de flèches de Herstellingen in opzoeking uitgevoerd aan de bekleding van toren-
tours et dômes ............................................................................................. 50 spitsen en koepels ....................................................................................... 50
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24701
Renouvellement des couvertures de flèches de tours et dômes, Vernieuwing van dakbedekkingen van torenspitsen en koepels,
lorsqu’il n’y a pas de corniche de base .................................................. 50 wanneer er kroonlijsten ontbreken .......................................................... 50
Réparations de cheminées d’usine ...................................................... 50 Herstellingen van fabrieksschoorstenen ............................................. 50
Ce supplément de salaire est accordé aux ouvriers dont la spécialité Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd
est la réparation de cheminées d’usine, à l’exclusion de ceux travaillant zijn in het herstellen van fabrieksschoorstenen met uitzondering van
au sol. hen die op de grond tewerkgesteld zijn.
Pose, enlèvement et entretien de coqs d’église ............................... 100 Plaatsen, wegnemen en onderhouden van torenhanen ............... 100
Pose et réparations de couvertures sur châssis à molettes ........... 100 Plaatsen en herstellingen van dakbekledingen op rollend
raam ........................................................................................................... 100
Construction de réfrigérants en béton monolithe : Bouwen van koeltorens in monolietbeton :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c08e612312e2041214b4815 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
La hauteur est toujours calculée à partir du radier. De hoogte wordt altijd berekend van de funderingsplaat af.
Travaux de gros œuvre (immeubles-tours et buildings) effectués en In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen),
hauteur, si celui qui les exécute se trouve directement au-dessus du wanneer degene die deze werken uitvoert zich rechtstreeks in de
vide : ruimte bevindt :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
Le placement et l’enlèvement d’échafaudages : Het oprichten en het afbreken van steigers:
- au-dessus de 10 mètres de vide ........................................................ 10 - meer dan 10 meter in de ruimte ....................................................... 10
- au-dessus de 15 mètres de vide ........................................................ 25 - meer dan 15 meter in de ruimte ....................................................... 25
Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,
échelles, passerelles, ponts et échafaudages suspendus ...................... 10 hangende loopplanken, hangbruggen en hangsteigers ....................... 10
Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de
crochet dite ″échelle à corniche″, la dite corniche se trouvant à haakladders, ″dakgootladder″ genaamd waarbij genoemde dakgoot
minimum 15 mètres du sol ....................................................................... 10 zich ten minste 15 meter boven de grond bevindt .............................. 10
Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich
que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of
des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10
suspendus ..................................................................................................... 10
Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten.
Les suppléments de salaires pour le placement et l’enlèvement De loonbijslagen voor het oprichten en het afbreken van steigers
d’échafaudages au-dessus de 15 mètres de vide et pour le travail aux meer dan 15 meter in de ruimte en voor werken aan dakgoten op
corniches, sur échelles, passerelles, ponts et échafaudages suspendus ne hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn
sont pas applicables aux travaux exécutés par des ouvriers couvreurs. niet van toepassing voor de werken uitgevoerd door de dakdekkers.
Les pourcentages indiqués doivent être calculés sur le salaire De aangeduide percentages moeten berekend worden op het rege-
conventionnel et ne doivent être payés qu’aux seuls ouvriers travaillant lingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die
aux diverses hauteurs citées et pour les heures consacrées à ces travaux. werken op de verschillende aangeduide hoogten en voor de uren die
aan deze werken besteed worden.
II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens
de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de
sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd.
réellement effectués.
A. Liste des travaux insalubres A. Lijst der ongezonde werken
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Travail au chalumeau à gaz ou à l’arc électrique sur métaux ayant été Werken met de steekvlam met gas of met elektrische boogvlam op
peints, galvanisés ou plombés .................................................................. 10 geschilderde, gegalvaniseerde of verloodde metalen .......................... 10
Travaux de peinture au pistolet et de vaporisation ......................... 10 Pistoolschilderwerken en verstuivingwerken .................................. 10
Travail au pistolet dans les travaux de plafonnage ......................... 10 Het werk met pistool in de stukadoorwerken ................................. 10
Nettoyage au jet de sable ...................................................................... 10 Reinigen met zandstralen ...................................................................... 10
Travail effectué par les ouvriers affectés à l’épandage à la lance de Werk uitgeoefend door arbeiders die met de spuit koolwaterstof-
produits hydrocarbonés (goudron ou bitume) sous forme liquide et houdende producten (teer of bitumen) in de vorm van vloeistof en
sous pression ou qui sont en contact direct avec ces produits .......... 10 onder druk spreiden, of die rechtstreeks in contact komen met die
producten ..................................................................................................... 10
Travail à la disqueuse si le travail est fait de manière continue Het werken met een snijschijf als tenminste 1 uur lang ononder-
pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10
Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5
Manipulation du ciment en vrac lorsqu’il n’y a pas d’installations Behandeling van los cement wanneer er geen speciale installaties zijn
spéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5
```

### pc124-training-employment-cao-2021-12-16 p-814e4223f3eeffab6eae5920 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 5. De plaatselijke representatieve Article 5. Les organisations représentatives des
werkgeversorganisaties krijgen een prioritaire rol employeurs au plan local ont un rôle prioritaire
toebedeeld bij de promotie van de opleidingscultuur dans la promotion de la culture de formation dans
in de ondernemingen bedoeld in artikel 1 en in de les entreprises visées à l'article 1er et dans la
bij deze overeenkomst bepaalde opleidings- en te- promotion des régimes de formation et d'emploi
werkstellingsregelingen. déterminés par cette convention.
```

### pc124-training-employment-cao-2021-12-16 p-e6bca10949a10df821933ddb (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 6. § 1. Om gebruik te kunnen maken van de Article 6. § 1er• Pour pouvoir accéder aux
verschillende opleidings- en tewerkstellingsre- différents régimes de formation et d'emploi
gelingen die door de bepalingen van deze organisés par les dispositions de cette convention
collectieve arbeidsovereenkomst worden collective de travail, l'employeur visé à l'article 1er
georganiseerd, moet de in artikel 1 bedoelde est tenu d'utiliser et de compléter le tableau de
werkgever de opleidingstabel gebruiken en formation.
invullen.
Wordt met de opleidingstabel gelijkgesteld de eer- Est assimilée au tableau de formation la première
ste aanvraag om gebruik te kunnen maken van één demande d'accès à l'un des régimes de formation
van de opleidingsstelsels geregeld door deze over- et d'emploi organisés par les dispositions de cette
eenkomst ingediend door een werkgever bedoeld convention introduite par un employeur visé à
in artikel 1. l'article 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 2
```

### pc124-training-employment-cao-2021-12-16 p-905df2e6c119c52c9b1490e6 (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
§ 2. Deze opleidingstabel bedoeld in § 1, wordt ver- § 2. Le tableau de formation visé au § 1er est
spreid door de lokale werkgeversorganisaties. De diffusé par les organisations patronales locales.
werkgever bedoeld in artikel 1 die de tabel heeft in- Lorsqu'il a été complété par l'employeur visé à
gevuld, moet ze terugsturen naar de lokale werkge- l'article 1er, ce tableau doit être renvoyé à une
versorganisatie, die de opleidingstabel vervolgens organisation patronale locale. Celle-ci transmet le
overmaakt aan de bevoegde regiomanager van tableau de formation ensuite au manager régional
Constructiv. de Constructiv compétent.
```

### pc124-training-employment-cao-2021-12-16 p-da1f2123a8a9e715e76bf712 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
§ 3. De regiomanager van Constructiv neemt § 3. Le manager régional de Constructiv prend
contact op met de werkgever om de contact avec l'employeur afin de mettre en œuvre
opleidingsregelingen aangeduid op de au niveau de l'entreprise les régimes de formation
opleidingstabel bedoeld in § 1 op het niveau van de désignés dans tableau de formation visé au § 1er
onderneming in werking te stellen en om het et de constituer le dossier de formation pour
opleidingsdossier voor de onderneming samen te l'entreprise.
stellen.
Het opleidingsdossier bevat enkel de opleidingsta- Le dossier de formation contient uniquement le
bei bedoeld in § 1 en een kopie van de documenten tableau de formation visé au § 1er et la copie des
nodig voor het in werking stellen van de regelingen documents requis par la mise en œuvre des
aangeduid op de opleidingstabel. régimes visés par le tableau de formation.
```

### pc124-training-employment-cao-2021-12-16 p-9ea9fd02413f94bd6d36f399 (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
§ 4. Naar analogie van artikel 8 van de collectieve § 4. Par analogie à l'article 8 de la convention
arbeidsovereenkomst nr. 9 van 9 maart 1972, raad- collective de travail n° 9 du 9 mars 1972,
pleegt de werkgever de syndicale afvaardiging over l'employeur consulte la délégation syndicale sur
de toepassingsmodaliteiten in de onderneming van les modalités d'application dans l'entreprise des
de verschillende opleidingsregelingen aangeduid différents régimes de formation désignés dans le
op de opleidingstabel bedoeld in § 1. tableau de formation.
Titel II. Opleiding en tewerkstelling van Titre II. Formation et emploi
jongeren desjeunes
Hoofdstu k 1. Sectoraal referentiekader Chapitre 1. Cadre de référence sectoriel
```

### pc124-training-employment-cao-2021-12-16 p-399fb23ea6b7f9ca79c21a07 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 7. Het Beheerscomité bedoeld in artikel 23 Article 7. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv legt het sectoraal des statuts de Constructiv définit le cadre de
referentiekader vast waarin de acties van de référence sectoriel dans lequel les actions des
regionale oriëntatiegroepen bedoeld in Titel V, groupes d'orientation régionaux visés au Titre V,
Hoofdstuk 2 van deze overeenkomst zullen worden Chapitre 2 de cette convention vont s'inscrire pour
ondergebracht om hun strategie te bepalen définir leur stratégie vis-à-vis des jeunes qui suivent
tegenover de jongeren die een alternerende une formation en alternance organisée par les
opleiding volgen georganiseerd door de communautés et les régions et reconnue sur la
gemeenschappen en gewesten en erkend op basis base de l'article 2, § 3 de cette convention.
van artikel 2, § 3 van deze overeenkomst.
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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
Belgisch Staatsblad
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### pc124-cao-2011-10-13-conditions p-ac0faafb8a5de6bd4f7f48a5 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
-leidingen: al de monteerders-lassers; les: tous les monteurs-soudeurs;
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 7
f) in de ondernemingen voor stukadoors-, cernent- en f) dans les entreprises s'occupant de plafonnage, ci-
voegwerk en in die waar ornemanisten en stafwer- mentage, rejointoyage et dans celles occupant des
kers tewerkgesteld zijn: de geschoolde arbeiders ornemanistes et staffeurs: les ouvriers qualifiés dé-
"stukadoorsafschrijvers van lijstwerk" en "similistuk- nommés "plafonneurs-traceurs de moulures" et "pla-
adoors" genaamd. fonneurs de simili".
Onder "afschrijver van lijstvverk" wordt verstaan de Par "traceur de moulures" on entend l'ouvrier capable
arbeider die de nodige bekwaamheid bezit om zelf de prendre toutes les dispositions nécessaires pour
het lijstwerk af te schrijven en uit te voeren en hiertoe tracer et exécuter lui-même des moulures.
al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwij- g) dans les entreprises de démolition et/ou de retrait
dering van asbest of van asbesthoudende materi- d'asbeste ou de matériaux contenant de l'asbeste:
alen: de arbeiders die zelfstandig de werkplaats kun- les ouvriers qui peuvent préparer le chantier d'une
nen klaarmaken. manière indépendante.
```

### pc124-cao-2011-10-13-conditions p-7668530130a39db10013edce (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Artikel 11. Graad van beroepsbekwaamheid van ge- Article 11. Degré de qualification professionnelle
schoolde arbeiders die tewerkgesteld zijn in de on- pour les ouvriers qualifiés occupés par les entrepri-
dernemingen van schrijn- en timmerwerk, steenhou- ses de menuiserie et charpentes, de taille de pierre,
werij, marmerbewerking, schilder- en decorwerk. de marbrerie, de peinture et décor.
In de ondernemingen van schrijn- en timmerwerk ku- Dans les entreprises de menuiserie et de charpentes
nen de geschoolde arbeiders, volgens de beoorde- en bois, les ouvriers qualifiés peuvent, selon l'appré-
ling van de werkgever een loonbijslag bekomen. ciation de l'employeur, obtenir un supplément de sa-
Deze bijslag wordt berekend op basis van het loon laire. Ce supplément est calculé sur la base du salai-
van de arbeider van de categorie III en de werkgever re de l'ouvrier de la catégorie III et le montant est
bepaalt het bedrag van deze loonbijslag. laissé à l'appréciation de l'employeur.
De zogenaannde "eerste frezers" kunnen evenwel Toutefois, les ouvriers dénommés "premiers tou-
recht hebben op een loonbijslag van tén minste 10% pieurs" peuvent avoir droit à un supplément de salai-
berekend op basis van het loon van de arbeider van re d'au moins 10% calculé sur la base du salaire de
de categorie l'ouvrier de la catégorie III.
In de ondernemingen van marmerbewerking en in Dans les entreprises de marbrerie et de taille de
diegene waar witte en blauwe steen wordt gehou- pierre bleue et blanche, les ouvriers qualifiés ont droit
wen, hebben de geschoolde arbeiders recht op een à un supplément de salaire. Ce supplément est cal-
loonbijslag. Deze bijslag wordt berekend op basis culé sur la base du salaire de l'ouvrier de la catégorie
van het loon van de arbeider van de categorie III en III et le montant est laissé à l'appréciation de l'em-
de werkgever bepaalt het bedrag van deze loonbij- ployeur.
```

### pc124-cao-2011-10-13-conditions p-eff2cf0878af2d4201320838 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
slag.
ln de ondernemingen van schilder- en decorwerk, Dans les entreprises de peinture et décor, les ou-
kunnen de geschoolde arbeiders naar de beoordeling vriers qualifiés peuvent obtenir, selon l'appréciation
van de werkgever een loonbijslag ontvangen. Deze de l'employeur, un supplément de salaire. Ce supplé-
bijslag wordt berekend op het loon van arbeider van ment est calculé sur la base du salaire de l'ouvrier de
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### pc124-cao-2011-10-13-conditions p-8067b2b2f3dadbe5e6c624b2 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Artikel 12. Graad van beroepsbekwaamheid van de Article 12. Degré de qualification professionnelle
arbeiders die zekere taken of functies eigen aan het pour les ouvriers exerçant certaines tâches ou fonc-
werk van stortklaar beton uitvoeren. tions inhérentes au travail du béton préparé.
De taken en functies van de arbeiders die zich bezig- Les tâches et fonctions des ouvriers qui s'occupent
houden met de bereiding of het vervoer van stort- de la fabrication et/ou du transport du béton préparé
klaar beton en met het onderhoud worden beloond ainsi que de l'entretien sont rémunérées au niveau
aan het niveau dat tegenover hun kwalificatie staat: de la qualification figurant en regard de chacune d'el-
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 8
les:
a) arbeiders die zich bezighouden met de bereiding a) ouvriers occupés à la fabrication et/ou au transport
en/of vervoer van stortklaar beton: du béton préparé:
categorie I: werklui belast met het schoonmaken - catégorie I: préposés au nettoyage des cours, lo-
van binnenplaatsen, lokalen, eetzalen, sanitair, caux, réfectoires, sanitaires, passerelles et gara-
transportbanden en garages; ges;
- categorie II: laders, lossers; - catégorie II: chargeurs, déchargeurs;
- categorie III: hulp bij de productie, hulp bij de catégorie III: aide à la production, aide aux pom-
pomp, hulplaborant, nieuwkomers in het beroep pes, aide laborantin, nouveaux entrants dans le
van betonmixerchauffeur en pompbedienaar; métier de chauffeur camion-mixer et de préposé
aux pompes;
categorie IV: betonmixerchauffeur en pompbe- - catégorie IV: chauffeur camions-mixer et préposé
```

### pc124-cao-2014-06-12-worker-categories p-cdf6e9aff1e7d964f9ae0119 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
-leidingen: al de monteerders-lassers; les: tous les monteurs-soudeurs;
f) in de ondernemingen voor stukadoors-, cernent- en f) dans les entreprises s'occupant de plafonnage, ci-
voegwerk en in die waar ornemanisten en stafwer- mentage, rejointoyage et dans celles occupant des
kers tewerkgesteld zijn: de geschoolde arbeiders ornemanistes et staffeurs: les ouvriers qualifiés dé-
"stukadoorsafschrijvers van lijstwerk" en "similistuk- nommés "plafonneurs-traceurs de moulures" et "pla-
adoors" genaamd. fonneurs de simili".
Onder "afschrijver van lijstwerk" wordt verstaan de Par "traceur de moulures" on entend l'ouvrier capable
arbeider die de nodige bekwaamheid bezit om zelf de prendre toutes les dispositions nécessaires pour
het lijstwerk af te schrijven en uit te voeren en hiertoe tracer et exécuter lui-même des moulures.
al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwij- g) dans les entreprises de démolition et/ou de retrait
dering van asbest of van asbesthoudende materi- d'asbeste ou de matériaux contenant de l'asbeste:
alen: de arbeiders die zelfstandig de werkplaats kun- les ouvriers qui peuvent préparer le chantier d'une
nen klaarmaken. manière indépendante.
Àrlikel 10. Graad van beroepsbekwaamheid van ge- Article 10. Degré de qualification professionnelle
schoolde arbeiders die tewerkgesteld zijn in de on- pour les ouvriers qualifiés occupés par les entrepri-
dernemingen van schrijn- en timmerwerk, steenhou- ses de menuiserie et charpentes, de taille de pierre,
werij, marmerbewerking, schilder- en decorwerk. de marbrerie, de peinture et décor.
In de ondernemingen van schrijn- en timmerwerk ku- Dans les entreprises de menuiserie et de charpentes
nen de geschoolde arbeiders, volgens de beoorde- en bois, les ouvriers qualifiés peuvent, selon l'appré-
```

### pc124-cao-2014-06-12-worker-categories p-97667117f5b89efadaa3cc46 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
ling van de werkgever een loonbijslag bekomen. ciation de l'employeur, obtenir un supplément de sa-
Deze bijslag wordt berekend op basis van het loon laire. Ce supplément est calculé sur la base du salai-
van de arbeider van de categorie III en de werkgever re de l'ouvrier de la catégorie III et le montant est
bepaalt het bedrag van deze loonbijslag. laissé à l'appréciation de l'employeur.
De zogenaamde "eerste frezers" kunnen evenwel Toutefois, les ouvriers dénommés "premiers tou-
recht hebben op een loonbijslag van ten minste 10% pleurs" peuvent avoir droit à un supplément de salai-
berekend op basis van het loon van de arbeider van re d'au moins 10% calculé sur la base du salaire de
de categorie III. l'ouvrier de la catégorie III.
In de ondernemingen van marmerbewerking en in Dans les entreprises de marbrerie et de taille de
diegene waar witte en blauwe steen wordt gehou- pierre bleue et blanche, les ouvriers qualifiés ont droit
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 7
wen, hebben de geschoolde arbeiders recht op een à un supplément de salaire. Ce supplément est cal-
loonbijslag. Deze bijslag wordt berekend op basis culé sur la base du salaire de l'ouvrier de la catégorie
van het bon van de arbeider van de categorie III en Ill et le montant est laissé à l'appréciation de l'em-
de werkgever bepaalt het bedrag van deze loonbij- ployeur.
slag.
In de ondernemingen van schilder- en decorwerk, Dans les entreprises de peinture et décor, les ou-
kunnen de geschoolde arbeiders naar de beoordeling vriers qualifiée peuvent obtenir, selon l'appréciation
van de werkgever een loonbijslag ontvangen. Deze de l'employeur, un supplément de salaire. Ce supplé-
bijslag wordt berekend op het bon van arbeider van ment est calculé sur la base du salaire de l'ouvrier de
```

### pc124-cao-2014-06-12-worker-categories p-962be97e12d8f45b9f0182ed (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### fps-employment-posting-sheet-pc124-nl p-18eebf43e349d77f253fba54 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het
baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de
dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de
voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders
tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
PC 124 18
Laatste aanpassing: 13/10/2026
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige CAO
2.2.7.2 Categorieën van arbeiders
```

### fps-employment-posting-sheet-pc124-nl p-96d4ca69b9258b6768cb1cc8 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. In de ondernemingen van schrijn- en timmerwerk kunnen de geschoolde arbeiders, volgens de
beoordeling van de werkgever een loonbijslag bekomen. Deze bijslag wordt berekend op basis van het
loon van de arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
De zogenaamde "eerste frezers" kunnen evenwel recht hebben op een loonbijslag van tenminste 10%
berekend op basis van het loon van de arbeider van de categorie III.
2.2.7.3 Geldigheidsduur
```

### fps-employment-posting-sheet-pc124-nl p-efbf655ea85b73a369b7dbd2 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011. Zij wordt gesloten
voor een onbepaalde tijd
CAO van 12 juni 2014 (123049) (K.B. 10/04/2015 - B.S. 06/05/2015)
2.2.7.4 Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen
ondervinden, in weerwil van de getroffen veiligheidsmaatregelen
```

### fps-employment-posting-sheet-pc124-fr p-f7b9c11f4cdc795d4be71d6b (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. Une convention complémentaire régit certaines des conditions de travail des ouvriers occupés
à bord du matériel de dragage, ainsi que des ouvriers occupés à la déverse après confection des
digues, à l'exclusion de ceux occupés à la préparation de la déverse et au surhaussement des digues.
Une autre convention complémentaire régit certaines des conditions de travail des ouvriers occupés
dans les centrales à béton qui produisent et fournissent du béton préparé à des tiers.
CP 124 18
Dernière adaptation: 13/10/2026
Les cas non visés par ces conventions complémentaires tombent sous l'application de la présente
CCT.
2.2.7.2 Catégories d’ouvriers
```

### fps-employment-posting-sheet-pc124-fr p-787f9032cfdcf1d377d914ac (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. Dans les entreprises de menuiserie et de charpentes en bois, les ouvriers qualifiés peuvent,
selon l'appréciation de l'employeur, obtenir un supplément de salaire. Ce supplément est calculé sur la
base du salaire de l'ouvrier de la catégorie III et le montant est laissé à l'appréciation de l'employeur.
Toutefois, les ouvriers dénommés "premiers toupieurs" peuvent avoir droit à un supplément de salaire
d'au moins 10% calculé sur la base du salaire de l'ouvrier de la catégorie III.
2.2.7.3 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-54741bc3473ecff206aaf3a2 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 35. La présente convention collective de travail entre en vigueur le 1er janvier 2011 Elle est
conclue pour une durée indéterminée
CCT du 12 juin 2014 (123049) (A.R. 10/04/2015 – M.B. 06/05/2015)
2.2.7.4 Suppléments de salaire pour travaux spéciaux
I. Travaux pour l'exécution desquels les ouvriers sont exposés à éprouver des sentiments d'insécurité,
d'appréhension, d'inquiétude, en dépit des mesures de sécurité prises.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-176325024dd1390703c07732 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 9. Categorie III
Tot de categorie III behoren de arbeiders die hun vak grondig kennen, welke kennis slechts verworven wordt dankzij een ernstige leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit vak sedert tenminste drie jaar met een normale vaardigheid en een normaal rendement uitoefenen.
Dit driejarig tijdvak kan naar het oordeel van de werkgever worden verminderd :
- voor de arbeiders die in het bezit zijn van een einddiploma, uitgereikt door een vakschool;
- voor de afbrekers en verwijderaars van asbest of van asbesthoudende materialen.
Voor zover aan bovenvermelde eisen is voldaan, worden onder meer volgende taken en beroepen door arbeiders van de categorie III uitgeoefend :
- Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen; bestuurders van een voertuig met grindzuiger; betonpolijsters-specialisten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten; bestuurders van stampen trilmachines voor wegenwerken; bouwbeeldhouwers; behangers; cementeerders; gidsen van de bedienaar van grondwerkrriachines; gipsvormers en kartonneerders; glazenmakers voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidingen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van verluchtingsinstallaties; monteerders van thermische isolatie; mozaïekbewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafonneerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; steigermakers; schilders; steenhouwers van witte of blauwe steen; tegelleggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor galerijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende zager-bereider van stenen volgens plan;
- Werken in samengeperste lucht : sasmeester (voor het versassen van personeel); aangestelden voor de erektor; ringplaatsers; duikers;
- Allerlei : boorders (putten); kraanmannen; machinisten van mechanische werktuigen; machinisten van locomotieven; mecaniciens voor het onderhoud; monteerders van pylonen; peilers; plaatsers van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III. De bestuurders van de andere vrachtvvagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-54b25dbd55c9d19a80c164ce (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 10. Categorie IV
Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III.
Hun aantal ten opzichte van het totaal der arbeiders kan variëren naar gelang van de beschouwde beroepen, onder meer :
a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één jaar teruggebracht voor arbeiders die in centra voor bestuurders van machines van burgerlijke bouwkunde erkend door het "Fonds voor Vakopleiding voor het bouwbedrijf", met succes vakcursussen of cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asfaltgietmachines met doseerinrichting en silo's;
- drukwalsen op ballast banden, motorisch aange- dreven of gesleept;
- dieseldumpers;
- emmergraafmachines op rupsbanden, diesel of elektrisch;
- portaalkranen;
- torenkranen met een minimumcapaciteit van 50 ton/meter;
- wegenschaafmachines voor koolwaterstofverhardingen;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
- nivelleermachines met dieselmotor;
- lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch, diesel of dieselelektrisch;
- lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;
- grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- duwtractoren op luchtbanden;
- dieselwalsrollen (type "driewieler" of "tandem") met gladde loopvlakken, motorisch aangedreven trilwalsen met gladde loopvlakken;
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b510aee7af0fca0ca9be736f (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
- trekkers op rupsbanden uitgerust met hydraulisch bediende angledozer of bulldozer, diesel, met handbediende of automatische oveffirenging;
- trilafwerkmachines met effenaar voor betonwegen;
- trilafwerkmachines voor koolwaterstofverhardingen, met of zonder toevoerband, met of zonder laadtrechter;
- trilafwerkmachines voor cementbetonwegen.
Worden eveneens beschouwd als arbeiders van de categorie IV :
- polyvalente arbeiders;
- ovenmetsers;
- de bestuurders van kranen op luchtbanden waarvan de luchtbanden noodzakelijk zijn voor de uitvoering van de werken op de bouwplaats;
- de werkhuismecaniciens werkzaam in het werkhuis of die herstellingen uitvoeren op de bouwplaats;
- de mecaniciens die voertuigen kunnen onderhouden en herstellen, de lassers, de elektriciens die tewerkgesteld zijn in de reparatieen onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-installateurs die tewerkgesteld worden door de ruwbouwondernemingen die meewerken aan de inrichting en het onderhoud van bouwplaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde voorwaarden;
- de bedienaars van teersproeimachines op vrachtwagen voor bestrijking.
b) in de dakbedekkingsondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op drie tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten;
c) in de ondernemingen voor het plaatsen van sanitaire installaties, gasverwarmingsinstallaties, de ondernemingen van lood- en zinkbewerking, kan het aantal arbeiders van de categorie IV, de verhouding van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de beroepsbekwaamheid van deze laatsten;
d) in de tegelzettersondernemingen, al de zogenaamde "tegelplaatsers-plaatsers van gleiswerk";
e) in de ondernemingen voor het plaatsen van centrale verwarmingsinstallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) in de ondernemingen voor stukadoors-, cementen voegwerk en in die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde arbeiders "stukadoorsafschrijvers van lijstwerk" en "similistukadoors" genaamd.
Onder "afschrijver van lijstwerk" wordt verstaan : de arbeider die de nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te voeren en hiertoe al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwijdering van asbest of van asbesthoudende materialen : de arbeiders die zelfstandig de werkplaats kunnen klaarmaken.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
- excavateurs à godets sur chenilles, diesel ou électriques; - emmergraafmachines op rupsbanden, diesel of elektrisch;
- grues-portique; - portaalkranen;
- grues-tour d’une capacité minimum de 50 tonnes/mètre; - torenkranen met een minimumcapaciteit van 50 ton/meter;
- machines racleuses pour revêtement hydrocarboné; - wegenschaafmachines voor koolwaterstofverhardingen;
- motor-scrapers diesel à 2 ou 3 essieux, autochargeurs, diesel- - dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
électriques;
- niveleuses automotrices diesel; - nivelleermachines met dieselmotor;
- pelles mécaniques, excavateurs à grappin ou draglines, sur - lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch,
chenilles, électriques, diesel ou die- sel-électrique; diesel of dieselelektrisch;
- pelles mécaniques, excavateurs à grappin ou draglines sur châssis- - lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
camion;
- pelles mécaniques et excavateurs à commande hydraulique sur - hydraulische bediende lepelexcavatoren en graaf- machines, op
chenilles ou sur châssis-camion; rupsbanden of op vrachtwagen ge- monteerd;
- pelleteuses et chargeurs diesel, sur chenilles ou sur pneus; - grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- pushers dozers sur pneus; - duwtractoren op luchtbanden;
- rouleaux compresseurs diesel tricycles ou tandem à bandages lisses, - dieselwalsrollen (type ″driewieler″ of ″tandem″) met gladde
vibrants à bandages lisses automoteurs; loopvlakken, motorisch aangedreven trilwalsen met gladde loop-
vlakken;
- tracteurs sur chenilles équipés avec angledozer ou bulldozer à - trekkers op rupsbanden uitgerust met hydraulisch bediende
commande hydraulique, diesel, à transmission mécanique ou power angledozer of bulldozer, diesel, met handbediende of automatische
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-96e003066a128ab2a4de4261 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-627ec4fcdbb885d3c86f02c3 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-9a63ae6a49cbc3c1df1ce297 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-17104f53c206fbaf2713a53e (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-22999a4469bac289f2390aff (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ba8afcf862e55dadc8dc80f5 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-13d771029f473ad6c454af37 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 14 novem-
14 november 2019 onder het nummer 155214/CO/124) bre 2019 sous le numéro 155214/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ad5c41d5de691f84b0cb7a60 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-a76bfce169f3edcfbba54941 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Elle a pour but de modifier la convention collective de travail
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de du 12 juin 2014 relative aux catégories d’ouvriers (numéro d’enregis-
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- trement : 123570/CO/124).
gen.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-97e942f67aa2d19acfc56197 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve Art. 3. L’article 5 (catégorie I A) de la convention collective de travail
arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiderscatego- précitée du 12 juin 2014 relative aux catégories d’ouvriers, est complété
rieën wordt aangevuld met het volgende streepje : par le tiret suivant :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé une ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation) duelle en entreprise″ (FPIe via Bruxelles Formation) et un ″Plan
en een ″Plan Formation-Insertion″ (PFI via FOREM). Na 6 maanden Formation-Insertion″ (PFI via le FOREM). Après 6 mois, leur salaire
bedraagt hun loon minimaal dat van categorie II. Binnen een periode s’élève à au moins celui de la catégorie II. Dans une période de
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar maximum 24 mois à compter de l’embauche, ils passent à la catégorie
categorie II A (zelfde werkgever). Naar het oordeel van de werkgever II A (même employeur). Cette période de 24 mois peut être réduite à
kan de periode van 24 maanden verminderd worden.″. l’appréciation de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-0fea81d1ee1ffa7ef86d4108 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. le 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-0da39344a29de0f7ba4b84e5 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 11. Graad van beroepsbekwaamheid van geschoolde arbeiders die tewerkgesteld zijn in de ondernemingen van schrijnen timmerwerk, steenhouwerij, marmerbewerking, schilderen decorwerk.
In de ondernemingen van schrijnen timmerwerk kunen de geschoolde arbeiders, volgens de beoordeling van de werkgever een loonbijslag bekomen. Deze bijslag wordt berekend op basis van het loon van de arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
De zogenaamde "eerste frezers" kunnen evenwel recht hebben op een loonbijslag van tenminste 10 pct. berekend op basis van het loon van de arbeider van de categorie III.
In de ondernemingen van marmerbewerking en in diegene waar witte en blauwe steen wordt gehouwen, hebben de geschoolde arbeiders recht op een loonbijslag. Deze bijslag wordt berekend op basis van het loon van de arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
In de ondernemingen van schilderen decorwerk, kunnen de geschoolde arbeiders naar de beoordeling van de werkgever een loonbijslag ontvangen. Deze bijslag wordt berekend op het loon van arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
```

### fps-employment-posting-sheet-pc124-en p-c4d553fb5bbca9df40fa5cb1 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 3. This additional salary is only granted for the time spent on work performed on the places
concerned.
2.2.9.2 Entry into force
Art.4. This CLA comes into effect on 1 April 1990 and is concluded for an indefinite period.
3 Reimbursement of Travel, Board and Lodging
expenses
As from 30 July 2020, the allowances will have to be paid to posted workers only under the conditions
mentioned in Article 5, paragraph 1, subparagraph 2, of the Act of 5 March 2002 concerning the
working, remuneration and employment conditions in case of posting of workers in Belgium and the
monitoring thereof. In other words, they will only have to be paid when the posted workers have to
move to or from their usual workplace in Belgium, or when they are temporarily sent by their employer
from that workplace to another workplace).
On the other hand, they may not apply to travel between the country of origin and the workplace in
Belgium.
3.1 Boarding and housing costs
CLA of 12 June 2014 (123026) (R.D.21/04/2015 - B.O.G. 08/05/2015)
indexed housing allowance: EURO 16.95 (10/2026)
indexed boarding reimbursement: EURO 35.48 (10/ 2026)
3.1.1 Boarding and housing
```

### fps-employment-posting-sheet-pc124-en p-251ed14753465ac73626eff0 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. When the blue collar worker is employed on a building site that is far away from his place of
residence and returning home daily is impossible, the employer shall provide him proper boarding and
housing.
```

### fps-employment-posting-sheet-pc124-en p-39503ec3858501d21cafc093 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 5. The employer may discharge himself of his obligations provided for in art.4 by paying a
compensation for boarding and housing per day.
The compensations applicable from 1 July 2014 onwards are:
• Housing allowance: EUROS 12.47;
• Boarding Reimbursement: EUROS 26.11.
JC 124 23
Latest modification: 13/10/2026
These amounts are adapted at the beginning of each quarter to the evolution of the consumer price
index. The new rates of the allowances equal to the basic amounts multiplied by the new index and
divided by the initial index.
For the purposes of the 3rd paragraph shall apply:
• Basic amounts: the amount valid on 1 July 2014;
• The new index: the average of the indices of consumer prices for the first two months of the
quarter preceding the quarter in which the adjustment is made;
• The starting index: 100.355.
The amount of such compensations shall, however, be adjusted only when the linkage to the index has
the following repercussions:
a. increase or decrease with EUROS 0.02 for the housing allowance;
b. increase or decrease with EUROS 0.05 for the boarding allowance.
3.1.2 Validity
```

### fps-employment-posting-sheet-pc124-en p-c159ab0b42f9f54164fee580 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art.8. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period
3.2 Intervention in the travel expenses
CLA of 30 September 2019 (156421) (R.D. 06/09/2020 – B.O.G. 07/10/2020)
amended by the CLA of 5 February 2026 (198496) (The binding force has been requested.)
amended by CLA of 26 June 2023 (181686) (R.D. 01/09/2024 B.O.G. 07/01/2025)
art5§4 and art6 of CLA 156421 are amended by CLA 181686
```

### fps-employment-posting-sheet-pc124-en p-978a8636a5bbd65fa3ba785a (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 2. For work within the confines of petrochemical installations in operation, an indexed wage
supplement shall be paid. This wage supplement is fixed per 1 October 2001 at 0.466 EUR per hour.
```

### fps-employment-posting-sheet-pc124-fr p-ac99cfdccdfe9ea8d0499e3b (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. Cette CCT entre en vigueur le 1er avril 1990 et est conclue pour une durée indéterminée.
3 Remboursement des dépenses de Voyage, de
Logement et de Nourriture
A partir du 30 juillet 2020, les indemnités devront être payées aux travailleurs détachés uniquement
dans les conditions mentionnées par l’article 5, paragraphe 1 er, alinéa 2, de la loi du 5 mars 2002
concernant les conditions de travail, de rémunération et d’emploi en cas de détachement de
travailleurs en Belgique et le respect de celles-ci. Autrement dit, elles ne devront être payées
que lorsque les travailleurs détachés doivent se déplacer vers ou depuis leur lieu de travail habituel en
CP 124 24
Dernière adaptation: 13/10/2026
Belgique, ou lorsqu’ils sont temporairement envoyés par leur employeur de ce lieu de travail vers un
autre lieu de travail).
Elles ne pourront par contre pas s’appliquer aux déplacements effectués entre le pays d’origine et le
lieu de travail en Belgique.
3.1 Nourriture et logement
CCT du 12 juin 2014 (123026) (A.R. 21/04/2015 - M.B. 08/05/2015)
Indemnité de logement indexée : 16,95 EUR (10/2026)
Indemnité de nourriture indexée: 35,48 EUR (10/2026)
3.1.1 Logement et nourriture
```

### fps-employment-posting-sheet-pc124-fr p-b34c658e79da1f0b87cb66b1 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. Lorsque l'ouvrier est occupé sur un lieu de travail situé à une telle distance de son domicile qu'il
ne peut rentrer journellement chez lui, l'employeur est tenu de lui fournir un logis et une nourriture
convenables
```

### fps-employment-posting-sheet-pc124-fr p-1eff2d88249700b155883a44 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 5. L'employeur peut se soustraire à l'obligation prévue à l'article 4, moyennant paiement, par jour
ouvrable, d'une indemnité de logement et d'une indemnité de nourriture.
Le montant des indemnités valables à partir du 1er juillet 2014 s'élève à :
• Indemnité de logement : 12,47 EUR ;
• Indemnité de nourriture : 26,11 EUR.
Ces montants sont adaptés au début de chaque trimestre à l'évolution de l’indice des prix à la
consommation. Les nouveaux montants des indemnités sont égaux aux montants de base, multipliés
par le nouvel indice et divisés par l’indice de départ
Pour l'application de l'alinéa 3, il faut entendre par :
• montants de base : les montants en vigueur au 1er juillet 2014 ;
• le nouvel indice : la moyenne des indices des prix à la consommation des deux premiers mois
du trimestre qui précède le trimestre au cours duquel l'adaptation a lieu;
• l'indice de départ : 100,355.
Toutefois, le montant de ces indemnités n'est modifié que lorsque l'incidence de la liaison à l'indice
implique les changements suivants :
a. une augmentation ou diminution de 0,02 EUR pour l'indemnité de logement ;
b. une augmentation ou diminution de 0,05 EUR pour l'indemnité de nourriture.
3.1.2 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-a51072880fcf1d19696f7960 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 3. Ce supplément de salaire n’est octroyé que pour le temps consacré aux travaux exécutés sur
les lieux concernés.
2.2.9.2 Entrée en vigueur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2c0ae38e398888d86f59aae (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er janvier 2013 et cesse de produire ses effets le 31 décembre 2014. 1 januari 2013 en houdt op van kracht te zijn op 31 december 2014.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201112] [2015/201112]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014 conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à diverses condi- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tions de travail (1) diverse arbeidsvoorwaarden (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Diverses conditions de travail Diverse arbeidsvoorwaarden
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123026/CO/124) onder het nummer 123026/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
du 3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
CHAPITRE II. — Vêtements de protection HOOFDSTUK II. — Beschermingskleding
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-13894706699c67e8ae12d0c3 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
bre 1963 (Moniteur belge du 21 septembre 1963). verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad
van 21 september 1963).
Le paiement de l’indemnité pour usure d’outils est subordonné à la De betaling van de vergoeding wegens slijtage aan gereedschap
possession de la totalité des outils indiqués dans la liste. wordt afhankelijk gesteld van het bezitten van alle in de lijst
opgenomen werktuigen.
L’absence occasionnelle de certains outils non nécessaires à l’exécu- Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodza-
tion du travail du jour, ne peut être un motif de non-paiement de kelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag
l’indemnité. geen reden betekenen om de vergoeding niet te betalen.
Les indemnités doivent être payées deux fois par an, soit respective- De vergoedingen moeten tweemaal per jaar worden uitgekeerd, dit
ment au 15 avril et au 15 octobre (lorsque l’ouvrier cesse d’appartenir wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de
à l’entreprise, il faut lui payer la somme due en même temps que le arbeider niet meer tot het bedrijf behoort, dient men hem het
décompte final de salaire). verschuldigde bedrag uit te betalen tegelijk met de eindloon-
afrekening).
B. Fourniture d’outils B. Verlening van gereedschap
Les entreprises de gros œuvre sont tenues de fournir la totalité des De ruwbouwondernemingen zijn verplicht aan de grondwerkers en
outils dont les ouvriers terrassiers et ferrailleurs ont besoin pour ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun
effectuer leur travail. werk nodig hebben.
CHAPITRE IV. — Logement et nourriture HOOFDSTUK IV. — Kost en huisvesting
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-24a1683fb97071a42659221f (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 4. Lorsque l’ouvrier est occupé sur un lieu de travail situé à une Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo
telle distance de son domicile qu’il ne peut rentrer journellement chez ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar
lui, l’employeur est tenu de lui fournir un logis et une nourriture huis kan terugkeren, moet de werkgever hem naar behoren kost en
convenables. huisvesting verstrekken.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-62a424969c50b5880c737b80 (cited by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 5. L’employeur peut se soustraire à l’obligation prévue à Art. 5. De werkgever kan zich door uitkering van een vergoeding
l’article 4, moyennant paiement, par jour ouvrable, d’une indemnité de voor kost en huisvesting per werkdag, van de verplichting voorzien bij
logement et d’une indemnité de nourriture. artikel 4 kwijten.
Le montant des indemnités valables à partir du 1er juillet 2014 s’élève De vergoedingen geldig vanaf 1 juli 2014 bedragen :
à:
- indemnité de logement : 12,47 EUR; - huisvestingsvergoeding : 12,47 EUR;
- indemnité de nourriture : 26,11 EUR. - kostvergoeding : 26,11 EUR.
Ces montants sont adaptés chaque trimestre à l’évolution de l’indice Deze bedragen worden bij het begin van elk kwartaal aangepast aan
des prix à la consommation. Les nouveaux montants des indemnités de evolutie van het indexcijfer der consumptieprijzen. De nieuwe
sont égaux aux montants de base, multipliés par le nouvel indice et bedragen van de vergoedingen zijn gelijk aan de basisbedragen
divisés par l’indice de départ. vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het
aanvangsindexcijfer.
Pour l’application de l’alinéa 3, il faut entendre par : Voor de toepassing van het 3de lid wordt verstaan onder :
- ″montants de base″ : les montants en vigueur au 1 juillet 2014;
er
- ″basisbedragen″ : de bedragen geldig op 1 juli 2014;
- ″le nouvel indice″ : la moyenne des indices des prix à la - ″het nieuwe indexcijfer″ : het gemiddelde van de indexcijfers van de
consommation des 2 premiers mois du trimestre qui précède le consumptieprijzen voor de eerste 2 maanden van het kwartaal
trimestre au cours duquel l’adaptation a lieu; voorgaand aan het kwartaal waarin de aanpassing gebeurt;
- ″l’indice de départ″ : 100,355. - ″het aanvangsindexcijfer″ : 100,355.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3a91be3ac39eb5894fabed00 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Toutefois, le montant de ces indemnités n’est modifié que lorsque Het bedrag van die vergoedingen wordt evenwel slechts aangepast
l’incidence de la liaison à l’indice implique les changements suivants : wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) une augmentation ou diminution de 0,02 EUR pour l’indemnité de a) verhoging of verlaging met 0,02 EUR voor de huisvestings-
logement; vergoeding;
b) une augmentation ou diminution de 0,05 EUR pour l’indemnité de b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
nourriture.
CHAPITRE V. — Frais liés à la sélection médicale et au tachygraphe HOOFDSTUK V. — Kosten verbonden aan medische schifting en tachograaf
```

### fps-employment-posting-sheet-pc124-fr p-274536de03295477ba07d998 (context by lk-d942da52-c3f2-494c-b5a4-cb5241019c29)

```text
Art. 8. La présente convention collective de travail entre en vigueur le 1er juillet 2014. Elle est conclue
pour une durée indéterminée.
CP 124 25
Dernière adaptation: 13/10/2026
3.2 Frais de déplacement
CCT du 30 septembre 2019 (156421) (A.R. 06/09/2020 -M.B. 07/10/2020)
modifié par la CCT du 5 février 2026 (198496) (La force obligatoire est demandée.)
modifiée par la CCT du 26 juin 2023 (181686) (A.R. 01/09/2024 – M.B. 07/01/2025
(Art5§4 et art6 sont modifiés par la CCT 181686)
(Art6 est modifié par la CCT 198496)
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-57a3981b8a3fa0ab127feb5b (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7. Categorie II
Tot de categorie II behoren de arbeiders die niet volledig vertrouwd zijn met één der in de artikelen 9 en 10 opgesomde beroepen.
Behoren verder tot deze categorie : de arbeiders die bij de uitvoering van hun gewoon werk enige vaardigheid aan de dag leggen.
Onder meer worden volgende taken door de arbeiders van categorie II uitgeoefend :
- Algemene bouwwerken : aanstampers van kasseiwerken; bestuurders van betonmengmachines; dekapeerders met zandstraal; gasfitters; gewone betonwerkers; gewone polijsters van beton; grondwerkers; helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekisting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Werken in samengeperste lucht : boutenklinkers; cementspuiters; loodmateerders;
- Afbraak en/of verwijdering van asbest of van asbesthoudende materialen : arbeiders die specifieke beschermingsmiddelen gebruiken en die blootgesteld zijn aan het asbestrisico;
- Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste of beweegbare stoommachines; voerlui.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f873fcda1d69ae500b49e940 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 8. Categorie II A
Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid.
ln de ondernemingen van marmerbewerking en in de ondernemingen waar witte en blauwe steen wordt gehouwen, worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A.
De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd als arbeiders van de categorie II A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 8. Catégorie III. Art. 8. Categorie III.
Appartiennent à la catégorie III, les ouvriers qui possèdent la Tot de categorie III behoren de arbeiders die hun vak grondig
connaissance approfondie d’un métier qui ne s’acquiert qu’à la faveur kennen, welke kennis slechts verworven wordt dankzij een ernstige
d’un apprentissage sérieux, soit à l’atelier ou sur un chantier, soit dans leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit
une école professionnelle et exercent celui-ci depuis trois ans au moins vak sedert ten minste drie jaar met een normale vaardigheid en een
avec une habileté et un rendement normal. normaal rendement uitoefenen.
Cette période de trois ans peut être réduite, selon l’appréciation de Dit driejarig tijdvak kan naar het oordeel van de werkgever worden
l’employeur : verminderd :
- pour les ouvriers porteurs d’un diplôme de fin d’études d’une école - voor de arbeiders die in het bezit zijn van een einddiploma,
professionnelle; uitgereikt door een vakschool;
- pour les ouvriers affectés à la démolition et au retrait de l’asbeste ou - voor de afbrekers en verwijderaars van asbest of van asbest-
de matériaux contenant de l’asbeste. houdende materialen.
Sont notamment exercés par des ouvriers de la catégorie III, Voor zover aan bovenvermelde eisen is voldaan, worden onder meer
pour autant que soient remplies les conditions formulées ci-dessus, volgende taken en beroepen door arbeiders van de categorie III
les fonctions et métiers suivants : uitgeoefend :
- Travaux généraux de construction : asphalteurs; bétonneurs- - Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-
spécialistes; boiseurs de galeries; boute-feux; carreleurs; charpentiers; profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen;
charpentierscoffreurs; conducteurs de camion-mixer; conducteurs de bestuurders van een voertuig met grindzuiger; betonpolijstersspecialis-
véhicule avec aspirateur de grenailles; couvreurs en ardoises ou en ten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten;
tuiles; cimentiers; débiteurs-appareilleurs de pierres opérant de manière bestuurders van stamp- en trilmachines voor wegenwerken; bouw-
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-ef249b10-115b-424c-9502-a48d47669865)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### fps-employment-posting-sheet-pc124-en p-1d5b285dd64e15ecd5b38c1c (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
and welders;
e) in the enterprises engaged in plastering, cementing and jointing work and those employing
ornementists and staff workers: the skilled blue collar workers known as “plasterers-copyists
of mouldings "and " simili- plasterers". Under "copyist of mouldings" are to be understood the
blue collar workers having the necessary competence to copy the mouldings themselves and
to execute them and to do all that is needed to do so.
f) the enterprises for demolition and / or removal of asbestos or asbestos-containing materials:
the blue collar workers capable of preparing the workshop all by themselves.
```

### fps-employment-posting-sheet-pc124-en p-d2868f06c25eb3f900be961d (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 11. The degree of professionalism of the blue collar workers who perform certain tasks or
functions specific to the work with ready-mixed concrete.
The activities and functions of the blue collar workers engaged in preparing or transporting the ready-
mixed concrete and in maintenance shall be paid at the rate that suits their qualification.
JC 124 10
Latest modification: 13/10/2026
Art.11bis. The provisions concerning the division into categories for workers engaged in the
demolition and/or removal of asbestos or materials containing asbestos also apply to workers
engaged in the processing and removal of weakly-bound asbestos waste.
2.1.3 Assessment of professional competence
```

### fps-employment-posting-sheet-pc124-en p-f713545b5b1871805a26fa26 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The
employer shall also determine the corresponding wages on the basis of the scale of the control
wages.
2.1.4 Lower managerial staff
2.1.4.1 The foremen.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-5d3c72d6230f9f5f9e269a01 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
sector van het bouwbedrijf secteur de (a construction.
De nieuwkomers die binnen het jaar na Les nouveaux entrants qui dans l'année suivant
cao Arbeiderscategorieën - 20/01/2022 - CCT Catégorie d'ouvriers-1
aanwerving niet werden ingeschreven in een l'engagement n'ont pas été inscrits à une formation
opleiding om het bedoelde persoonscertificaat te afin d'obtenir le certifcat de personne visé, passent
halen, gaan na 1 jaar automatisch over naar automatiquement après 1 ans dans la catégorie "
ceieqotte tl A" A»
Commentaar: Commentaire:
In uitvoering van het sectoraal akkoord 2021-2022 En exécution de l'accord sectoriel 2021-2022, les
geven de ondertekende sociale partners de partenaires sociaux signataires chargent
opdracht aan Constructiv een standaard Constructiv avec l'élaboration d'un formulaire
evaluatieformulier op te maken, te bekrachtigen standard d'évaluation, à valider par le groupe de
door de werkgroep asbest tegen uiterlijk 31 maart travail amiante pour le 31 mars 2022 au plus tard.
2022.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-9275227a0b851ddee03343ee (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 4. Hoofdstuk 2 van de voormelde cao van Article 4. Le chapitre 2 de la CCT du 12 juin 2014
12 juni 2014 wordt aangevuld met een artikel 11bis précitée est complété avec un article 11 bis rédigé
luidende als volgt: comme suit:
"Artikel 11bis. De bepalingen over de indeling in "Article 11bis. Les dispostions concernant la
categorieën wat betreft de arbeiders tewerkgesteld répartition en catégories en ce qui concerne les
aan de afbraak en/of verwijderdering van asbest of ouvriers occupés à la démolition et/ou retrait
van asbesthoudende materialen, zijn eveneens d'amiante ou de matériaux contenant de l'amiante,
van toepassing op de arbeiders actief in de sont également d'application aux ouvriers actifs
verwerking en het afvoeren van zwak gebonden dans le traitement et le retrait des déchets
asbestafval. ss d'amiante faiblement lié. »
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2022-01-20-worker-categories-amendment p-30efff3526f54986a3bf4401 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 5. Deze cao treedt in werking op Article 5. Cette CCT entre en vigueur le
1 december 2021. 1er décembre 2021.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
juni 2014 betreffende de arbeiderscategorieën die précitée du 12 juin 2014 relative aux catégories
zij wijzigt. d'ouvriers.qu'elle modifie.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-6d62e17a1c752ed7f0b250e7 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 6. De arbeiders bedoeld in artikel 3 van Article 6. Les ouvriers visés à t'article 3 de la
deze cao die in dienst zijn op de datum van présente CCT qui sont en service à la date de
inwerkingtreding van deze cao, en die het l'entrée en vigueur de cette CCT, et qui n'ont
bedoelde persoonscertificaat nog niet behaald encore obtenu le certificat de personne visé,
hebben, dienen vóór 1 april 2023 ingeschreven te doivent être inscrits avant le 1er avril 2023 dans
worden in een opleiding om dit persoonscertificaat une formation afin d'obtenir ce certificat de
te halen, zoniet gaan zij op dat ogenblik personne, sinon ils passent automatiquement à ce
automatisch over naar categorie II A. moment à la catégorie II A.
cao Arbeiderscategorieën - 20/01/2022 - CCT Catégorie d'ouvriers - 2
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3fe03841ddcede5f989af9e3 (context by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt.
Net als bij de artikelen 22 en 23 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
HOOFDSTUK XI. - Beschermingskleding
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1ff947e94d116ec1264d4bcc (cited by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld. De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
HOOFDSTUK XII. - Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-a767ecdbd12bc9b418962c83 (context by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 26. Bij het berekenen van de vergoeding voor ploegwerk, wordt enkel rekening gehouden met het tijdstip van het etmaal waarop de werken worden uitgevoerd.
Ongeacht de benaming van de verschillende ploegen en ongeacht het uur waarop het werk wordt aangevat of beëindigd, worden de uurprestaties tussen :
- 6 en 14 uur betaald tegen 110 pct. van het loon;
- 14 en 22 uur betaald tegen 110 pct. van het loon;
- 22 en 6 uur betaald tegen 125 pct. van het loon.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-2070dd04b192864bc462a631 (cited by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 2. Les employeurs sont tenus de fournir des vêtements de Art. 2. De werkgevers zijn verplicht beschermingskledij tegen regen
protection contre la pluie et le froid aux ouvriers soumis à de en koude ter beschikking te stellen van de arbeiders die aan dergelijk
semblables intempéries. Les vêtements doivent offrir la protection telle weer zijn blootgesteld. De kledij moet de bescherming geven zoals
que déterminée dans le RGPT, le codex sur le bien-être au travail et la bepaald in het ARAB, de codex over het welzijn op het werk en de
loi du 4 août 1996 sur le bien-être et ses arrêtés d’exécution welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
CHAPITRE III. — Outils HOOFDSTUK III. — Gereedschap
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-87eb9dd7bed8e7ac61130178 (context by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 3. A. Indemnité pour usure d’outils Art. 3. A. Vergoeding voor slijtage aan gereedschap
1o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 1o Een vergoeding voor slijtage aan gereedschap ten belope van
effectif est due aux ouvriers marbriers et tailleurs de pierre en 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
possession des outils figurant respectivement sur les listes qui les marmerbewerkers en steenhouwers, die in het bezit zijn van het
concernent. gereedschap, vermeld in de lijsten die op hen betrekking hebben.
2o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 2o Een vergoeding voor slijtage aan gereedschap ten belope van
effectif est due aux ouvriers menuisiers, charpentiers et escaliéteurs, 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
occupés dans les entreprises de menuiserie, en possession des outils schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijn-
figurant respectivement sur les listes qui les concernent. werkerij, en in het bezit van het gereedschap, vermeld in de lijsten die
op hen betrekking hebben.
3o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 3o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers plombiers-zingueurs en possession des 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
outils, en bon état, figurant sur la liste qui les concerne. loodgieters-zinkbewerkers, die in het bezit zijn van het in goede staat
verkerende gereedschap, vermeld in de lijst die op hen betrekking
heeft.
4o Une indemnité pour usure d’outils de 0,035 EUR l’heure de travail 4o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers plafonneurs en possession des outils 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
figurant sur la liste qui les concerne. stukadoors, die in het bezit zijn van het gereedschap, vermeld in de lijst
die op hen betrekking heeft.
5o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 5o Een vergoeding wegens slijtage aan gereedschap ten belope van
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-4a9e5ea5e179cd4bc81ce6b5 (context by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
travail pendant la fermeture annuelle). Sont intégrés en outre au calcul opgenomen in de berekening de eindejaarspremie, het werkgeversaan-
la prime de fin d’année, la part patronale des tickets repas, le simple deel van de maaltijdtickets, het enkel vakantiegeld en de 1/2 van het
pécule et la 1/2 du double pécule de vacances. dubbel vakantiegeld.
CHAPITRE III. — Validité HOOFDSTUK III. — Geldigheid
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-413664857022c437399ab350 (cited by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-79954457e6b2d80951e2e9bf (context by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 6. En application des articles 4bis, 4ter et 4quater de la convention Art. 6. Met toepassing van de artikelen 4bis, 4ter en 4quater van
collective de travail n° 17, telle que modifiée par la convention collectieve arbeidsovereenkomst nr. 17, zoals gewijzigd door collectieve
collective de travail n° 17tricies du 19 décembre 2006, le droit au arbeidsovereenkomst nr. 17tricies van 19 december 2006, wordt het
complément d’entreprise accordé aux travailleurs licenciés dans le recht op de bedrijfstoeslag toegekend aan de werknemers die ontslagen
cadre de la présente convention collective de travail est maintenu à werden in het kader van deze collectieve arbeidsovereenkomst behou-
charge du dernier employeur, lorsque ces travailleurs reprennent le den ten laste van de vorige werkgever, wanneer deze werknemers het
travail comme salarié auprès d’un employeur autre que celui qui les a werk als loontrekkende hervatten bij een andere werkgever dan die
licenciés et n’appartenant pas à la même unité technique d’exploitation welke hen ontslagen heeft en die niet behoort tot dezelfde technische
que l’employeur qui les a licenciés. bedrijfseenheid als de werkgever die hen ontslagen heeft.
Le droit au complément d’entreprise accordé aux travailleurs licen- Het recht op de bedrijfstoeslag toegekend aan de werknemers die
ciés dans le cadre de la présente convention collective de travail est ontslagen zijn in het kader van deze collectieve arbeidsovereenkomst
également maintenu à charge du dernier employeur, en cas d’exercice wordt eveneens behouden ten laste van de vorige werkgever in geval
d’une activité indépendante à titre principal à condition que cette van uitoefening van een zelfstandige hoofdactiviteit, op voorwaarde
activité ne soit pas exercée pour le compte de l’employeur qui les a dat deze activiteit niet uitgeoefend wordt voor rekening van de
licenciés ou pour le compte d’un employeur appartenant à la même werkgever die hen ontslagen heeft of voor rekening van een werkgever
unité technique d’exploitation que l’employeur qui les a licenciés. die behoort tot dezelfde technische bedrijfseenheid als de werkgever
die hen ontslagen heeft.
Les travailleurs visés dans le présent article conservent le droit au De werknemers bedoeld in dit artikel behouden het recht op de
complément d’entreprise une fois qu’il a été mis fin à leur occupation bedrijfstoeslag zodra een einde werd gemaakt aan hun tewerkstelling
dans les liens d’un contrat de travail ou à l’exercice d’une activité in het kader van een arbeidsovereenkomst of van de uitoefening van
```

### pc124-training-employment-cao-2021-12-16 p-edc060ba716d6479065d7fd7 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 11. Een aanmoedigingspremie van € 700 Article 11. Une prime d'encouragement de 700 €
wordt door Constructiv toegekend aan de jongere est octroyée par Constructiv au jeune qui, après
die met succes een door de gemeenschappen en avoir terminé avec succès une formation en
gewesten georganiseerde alternerende opleiding alternance d'une durée minimale d'1 an organisée
met een minimale duur van ten minste één jaar par les communautés et les régions qui a été
heeft voltooid, die door het in artikel 23 van de reconnue par le Comité de gestion prévu à l'article
statuten van Constructiv overeenkomstig artikel 23 des statuts de Constructiv conformément à
2, § 3 van deze overeenkomst bedoelde l'article 2, § 3 de cette convention, est embauché
Beheerscomité is erkend wordt aangeworven in een dans une entreprise visée à l'article 1er de cette
onderneming bedoeld bij artikelivan deze convention dans le cadre d'une convention
overeenkomst in het kader van een d'emploi-tremplin construction (ETC) telle que
bouwingroeibaanovereenkomst (BIB), zoals définie par le Chapitre 5 de la CCT du 16 décembre
bepaald bij Hoofdstuk 5 van de cao van 16 2021 relative à l'insertion durable, réinsertion et
december 2021 over duurzame beroepsintegratie, formation professionnelle des groupes à risque.
herintegratie en opleiding van risicogroepen.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 4
```

### pc124-training-employment-cao-2021-12-16 p-629c777fcf0d167ccf2d736c (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 12. § 1. Wanneer een door de Article 12. § 1er. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van se déroule sur une durée de 2 ans, une prime
twee jaar wordt georganiseerd, dan wordt door d'encouragement de 400 € est octroyée par
Constructiv een aanmoedigingspremie van € 400 Constructiv au jeune qui a terminé avec succès sa
toegekend aan de jongere die met succes zijn première année pour autant qu'il soit toujours actif
eerste jaar heeft voltooid, op voorwaarde dat hij aan à la fin du premier trimestre de sa deuxième année
het einde van het eerste kwartaal van zijn tweede de formation.
opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la première année de formation.
van het eerste opleidingsjaar.
```

### pc124-training-employment-cao-2021-12-16 p-2ec382bb78d5af87b807cd43 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Wanneer een jongere die met succes een § 2. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bepaald bij § 1 van dit artikel conditions prévues par Ie § 1er de cet article est
wordt aangeworven in een onderneming bedoeld bij embauché dans une entreprise visée à l'article 1er
artikelivan deze overeenkomst in het kader van de cette convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB), zoals d'emploi-tremplin construction (ETC), telle que
bepaald bij Hoofdstuk 5 van de cao van 16 définie par le Chapitre 5 de la CCT du 16 décembre
december 2021 wordt de aanmoedigingspremie 2021, la prime d'encouragement prévue par l'article
bedoeld bij artikel 11 van deze overeenkomst hem 11 de cette convention lui est octroyée par
door Constructiv toegekend. Constructiv.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-training-employment-cao-2021-12-16 p-e8ecb322b4eee6b04224865a (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 13. § 1. Wanneer een door de Article 13. § t=. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van drie se déroule sur une durée de 3 ans, une prime
jaar wordt georganiseerd, wordt door Constructiv d'encouragement de 400 € est octroyée par
een aanmoedigingspremie van € 400 toegekend Constructiv au jeune qui a terminé avec succès sa
aan de jongere op voorwaarde dat hij aan het einde première année pour autant qu'il soit toujours actif
van het eerste kwartaal van zijn tweede à la fin du premier trimestre de sa deuxième année
opleidingsjaar nog actief is. de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la deuxième année de formation.
van het tweede opleidingsjaar.
```

### pc124-training-employment-cao-2021-12-16 p-d384a3d8257f36907a3ceb98 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Wanneer de jongere met succes zijn tweede § 2. Lorsque le jeune a terminé avec succès sa
opleidingsjaar heeft voltooid, dan wordt door deuxième année de formation, une prime
Constructiv een aanmoedigingspremie van € 500 d'encouragement de 500 € est octroyée par
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 5
aan het einde van het eerste kwartaal van zijn derde actif à la fin du premier trimestre de sa troisième
opleidingsjaar nog actief is. année de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald eind december van payée au plus tôt à la fin du mois de décembre de
het derde opleidingsjaar. la troisième année de formation.
```

### pc124-training-employment-cao-2021-12-16 p-ba088acb410d403240c0918b (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 3. Wanneer een jongere met succes een § 3. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bedoeld bij paragraaf 1 van dit conditions prévues par le paragraphe 1er de cet
artikel wordt aangeworven in een onderneming article est embauché dans une entreprise visée à
bedoeld bij artikelivan deze overeenkomst in het l'article 1er de cette convention dans le cadre d'une
kader van een bouwingroeibaanovereenkomst convention d'emploi-tremplin construction (ETC),
(BIB), zoals bepaald bij Hoofdstuk 5 van de cao van telle que définie par le Chapitre 5 de la CCT du 16
16 december 2021 over de duurzame décembre 2021 relative à l'insertion durable,
beroepsintegratie, herintegratie en opleiding van réinsertion et formation professionnelle des
risicogroepen, dan wordt de aanmoedigingspremie groupes à risque, la prime d'encouragement prévue
bepaald bij artikel 11 van deze overeenkomst hem par l'article 11 de cette convention lui est octroyée
door Constructiv toegekend. par Constructiv.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-training-employment-cao-2021-12-16 p-c7256056988e0c8c23a7b7a4 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre
van de bouwingroeibaanregeling (BIB-regeling) du régime de l'emploi-tremplin construction (ETC),
wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée
de jongere die een premie genoot overeenkomstig au jeune qui a bénéficié d'une prime conformément
```

### pc124-training-employment-cao-2021-12-16 p-e091b962b8895edd79bb0faf (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
artikel 13 van deze overeenkomst. Deze à l'article 13 de cette convention. Cette prime
aanvullende premie wordt bepaald door de complémentaire est déterminée par les dispositions
bepalingen van Hoofdstuk 5 van de cao van 16 du Chapitre 5 de la CCT du 16 décembre 2021
december 2021 over de duurzame relative à l'insertion durable, réinsertion et
beroepsintegratie, herintegratie en opleiding van formation professionnelle des groupes à risque.
risicogroepen.
Artikel15. Het Beheerscomité bedoeld in artikel23 Article 15. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv bepaalt, zo nodig, des statuts de Constructiv détermine, si nécessaire,
• wat bedoeld wordt onder "jongere die met • ce qu'il y a lieu d'entendre par "jeune qui a
succes een alternerende opleiding heeft terminé avec succès une formation en
voltooid", alternance",
• aanvullende praktische modaliteiten voor de • des modalités pratiques complémentaires pour
betaling van de door artikelen 11 tot 14 van le paiement des primes définies aux articles 11
deze overeenkomst bepaalde premies. à 14 de cette convention.
Deze premies worden binnen de grenzen van de Ces primes sont payées dans les limites des
beschikbare middelen van Constructiv uitbetaald. disponibilités budgétaires de Constructiv.
Hoofdstuk 3. Andere maatregelen Chapitre 3. Autres dispositifs
```

### pc124-training-employment-cao-2021-12-16 p-63614f227be4331467de9740 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 16. De regimes van alternerende opleiding Article 16. Les régimes de formation en alternance
ontwikkeld door de gemeenschappen en gewesten organisés par les communautés et les régions et
en erkend op basis van artikel 2, § 3 van deze reconnus sur la base de l'article 2, § 3 de cette
overeenkomst beletten niet dat andere regelingen of convention ne font pas obstacle à l'application par
instrumenten ter bevordering van de opleiding en de les entreprises visées à l'article 1er d'autres régimes
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 6
leerplicht zijn onderworpen, worden toegepast door formation des jeunes soumis à l'obligation scolaire
de ondernemingen bedoeld in artikel 1. à temps partiel.
Het verdient aanbeveling dat die andere stelsels of II est recommandé que ces autres régimes ou
instrumenten ter bevordering van de opleiding en de instruments en faveur de l'emploi et de la formation
tewerkstelling van jongeren voldoen aan de des jeunes rencontrent les objectifs fixés dans le
doelstellingen die in het sectoraal referentiekader cadre de référence sectoriel.
zijn vastgelegd.
TitellIl. Opleidings- en Titre III. Régimes de formation et
tewerkstellingsregelingen voor d'emploi des ouvriers
arbeiders
Hoofdstuk 1. Algemene bepalingen Chapitre 1er• Dispositions générales
```

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Service public fédéral Emploi, Travail et Federale overheidsdienst
Concertation sociale Werkgelegenheid, Arbeid
en SociaalOverleg
DIRECTION GÉNÉRALE ALGEMENE DIRECTIE
RELATIONS COLLECTIVES DU COLLECTIEVE ARBEIDSBE-
TRAVAIL TREKKINGEN
Direction du Greffe Directie van de Griffie
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n? 181689/CO/124 CAO nr. 181689/CO/124
du 26/06/2023 van 26/06/2023
Correction du texte néerlandais : Verbetering van de Nederlandstalige tekst:
Le 1er alinéa de l' article 13, § 1er doit être modifié - Het 1ste lid van artikel 13, § 1 moet als volgt
comme suit: « ... een aanmoedigingspremie van verbeterd worden : " ... een aanmoedigingspre-
€ 400 toegekend aan de jongere die met succes mie van € 400 toegekend aan de jongere die
zijn eerste opleidingsjaar heeft voltooid op met succes zijn eerste opleidingajaar heeft
voorwaarde dat ... ». voltooid op voorwaarde dat ... ".
L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-
suit: « ... die gedurende een aaneengesloten peri- den: " ... die gedurende een aaneengesloten pe-
ode van meer dan zes weken afwezig is, ... ». riode van meer dan zes weken afwezig is, ... ".
```

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Correction du texte français : Verbetering van de Franstalige tekst:
Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd
« Chapitre-4 5. Le régime des formations ... ». worden: "Chapitre-4 5. Le régime des forma-
tions ... ".
Correction dans les deux langues : Verbetering van beide talen:
Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet "Afdeling I."
supprimée. geschrapt worden."
Décision du Beslissing van
n :.l
Neerlegging-Dépôt: 24107/2023
Regisl.-Enregistr.: 21/08/2023
W: 181689/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Organisatie van opleidings- en Organisation des régimes de
tewerkstellingsstelsels formation et d'emploi
Titel I. Algemene bepalingen Titre 1er• Dispositions générales
Hoofdstuk 1. Toepassingsgebied, Chapitre 1er• Champ d'application,
referenties en definities références et définitions
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a68d5f1da3c7c6d9c6998080 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Wanneer een jongere die met succes een alternerende opleiding heeft voltooid, die voldoet aan de voorwaarden bepaald bij § 1 van dit artikel, wordt aangeworven in een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB), zoals bepaald bij hoofdstuk V van de collectieve arbeidsovereenkomst van 16 december 2021 wordt de aanmoedigingspremie bedoeld bij artikel 11 van deze overeenkomst hem door Constructiv toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald aan het einde van het eerste kwartaal dat volgt op de aanwerving in het kader van een BIB.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-9970c457d749caf1cde21394 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 13. § 1. Wanneer een door de gemeenschappen en gewesten georganiseerde alternerende opleiding die door het in artikel 23 van de statuten van Constructiv overeenkomstig artikel 2, § 3 van deze overeenkomst bedoelde beheerscomité is erkend, over een duurtijd van drie jaar wordt georganiseerd, wordt door Constructiv een aanmoedigingspremie van 400 EUR toegekend aan de jongere op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn tweede opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald de tweede maand van het eerste trimester dat aansluit op het einde van het tweede opleidingsjaar.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-91dfe164eb42e539457dcba7 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Wanneer de jongere met succes zijn tweede opleidingsjaar heeft voltooid, dan wordt door Constructiv een aanmoedigingspremie van 500 EUR toegekend aan de jongere op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn derde opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald eind december van het derde opleidingsjaar.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-0bf86f4b71cd13b9acd83447 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Article 1er. Sont rendues obligatoires :
a) la convention collective de travail du 16 décembre 2021, reprise en annexe 1ère, conclue au sein de la Commission paritaire de la construction, relative à l'organisation des régimes de formation et d'emploi;
b) la convention collective de travail du 12 mai 2022, reprise en annexe 2, conclue au sein de la Commission paritaire de la construction, modifiant la convention collective de travail du 16 décembre 2021 relative à l'organisation des régimes de formation et d'emploi.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-5a0fc4c9de80002889a0f837 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de l'exécution du présent arrêté.
Donné à Bruxelles, le 7 octobre 2022.
PHILIPPE
Par le Roi :
Le Ministre du Travail,
P.-Y. DERMAGNE
_______
Note
(1) Référence au Moniteur belge :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Annexe 1ère
Commission paritaire de la construction
Convention collective de travail du 16 décembre 2021
Organisation des régimes de formation et d'emploi (Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)
TITRE Ier. - Dispositions générales
CHAPITRE Ier. - Champ d'application, références et définitions
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-f382171b5dd06a4d658b1a6d (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Article 1er. Cette convention est applicable aux employeurs et aux ouvriers des entreprises qui ressortissent à la Commission paritaire de la construction.
Par « ouvriers », on entend : les ouvriers et ouvrières.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-18273e6b5f913087acec935f (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Lorsqu'un jeune ayant terminé avec succès une formation en alternance répondant aux conditions prévues par le § 1er de cet article est embauché dans une entreprise visée à l'article 1er de cette convention dans le cadre d'une convention d'emploi-tremplin construction (ETC), telle que définie par le chapitre V de la convention collective de travail du 16 décembre 2021, la prime d'encouragement prévue par l'article 11 de cette convention lui est octroyée par Constructiv.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt à la fin du premier trimestre suivant l'engagement dans le cadre d'un ETC.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-2179d509b7516c1465eba1d2 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 13. § 1er. Lorsqu'une formation en alternance organisée par les communautés et les régions et reconnue par le comité de gestion prévu à l'article 23 des statuts de Constructiv conformément à l'article 2, § 3 de cette convention se déroule sur une durée de 3 ans, une prime d'encouragement de 400 EUR est octroyée par Constructiv au jeune qui a terminé avec succès sa première année pour autant qu'il soit toujours actif à la fin du premier trimestre de sa deuxième année de formation.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt le deuxième mois du premier trimestre qui suit la deuxième année de formation.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-330aec7694b59b72192fb91e (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Lorsque le jeune a terminé avec succès sa deuxième année de formation, une prime d'encouragement de 500 EUR est octroyée par Constructiv au jeune pour autant qu'il soit toujours actif à la fin du premier trimestre de sa troisième année de formation.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt à la fin du mois de décembre de la troisième année de formation.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a7bab99b026ba7588647e0d1 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 3. Wanneer een jongere met succes een alternerende opleiding heeft voltooid, die voldoet aan de voorwaarden bedoeld bij paragraaf 1 van dit artikel, wordt aangeworven in een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB), zoals bepaald bij hoofdstuk V van de collectieve arbeidsovereenkomst van 16 december 2021 over de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen, dan wordt de aanmoedigingspremie bepaald bij artikel 11 van deze overeenkomst hem door Constructiv toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald aan het einde van het eerste kwartaal dat volgt op de aanwerving in het kader van een BIB.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-d5f623e0e6a30c7bc4ac8aaa (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 3. Lorsqu'un jeune ayant terminé avec succès une formation en alternance répondant aux conditions prévues par le paragraphe 1er de cet article est embauché dans une entreprise visée à l'article 1er de cette convention dans le cadre d'une convention d'emploi-tremplin construction (ETC), telle que définie par le chapitre V de la convention collective de travail du 16 décembre 2021 relative à l'insertion durable, la réinsertion et la formation professionnelle des groupes à risque, la prime d'encouragement prévue par l'article 11 de cette convention lui est octroyée par Constructiv.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt à la fin du premier trimestre suivant l'engagement dans le cadre d'un ETC.
```

### pc124-cao-2014-06-12-travel-costs p-5f1435077f86f1b3a1164769 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Neerlegging-Dépôt: 20/06/2014
Regist.-Enregistr.: 16/09/2014
N°: 1233771C01124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 12 juni 2014 CCT du 12 juin 2014
Tegemoetkoming in de reiskosten Intervention dans les frais de
déplacement
```

### pc124-cao-2014-06-12-travel-costs p-7b48f22c0e61087a1fe0bf73 (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1er. La présente convention collective de
van toepassing op de werkgevers van de travail s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la cons-
het Bouwbedrijf ressorteren en op de arbeiders die truction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
Onder "arbeiders" verstaat men, de arbeiders en ar- On entend par "ouvriers", les ouvriers et les
beidsters tewerkgesteld krachtens een arbeidsover- ouvrières occupés en vertu d'un contrat de travail
eenkomst voor werklieden, bedoeld in artikel 2 van d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
de wet van 3 juli 1978 betreffende de arbeidsover- relative aux contrats de travail.
eenkomsten.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Article 12.
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2016-02-11-travel-baremas p-e24172c63dd45c4a7977409e (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 1. Deze cao is van toepassing op de werk- Article 1er• La présente convention collective de tra-
gevers van de ondernemingen die ressorteren onder vail s'applique aux employeurs des entreprises res-
het Paritair Comité voor het Bouwbedrijf en op de ar- sortissant à la Commission paritaire de la Construc-
beiders die zij tewerkstellen. tion et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les ouvrières
arbeidsters tewerkgesteld krachtens een arbeids- occupés en vertu d'un contrat de travail d'ouvrier, vi-
overeenkomst voor werklieden, bedoeld in artikel 2 sé à l'article 2 de la loi du 3 juillet 1978 relative aux
van de wet van 3 juli 1978 betreffende de contrats de travail.
arbeidsovereenkomsten.
```

### pc124-cao-2016-02-11-travel-baremas p-8d994aa9657e5de7c9726964 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la
2014 betreffende de tegoemoetkoming in de CCT du 12 juin 2014 relative à l'intervention dans les
reiskosten (registratienummer: 123377/CO/124) te frais de déplacement (numéro d'enregistrement:
wijzigen. 123377/CO/124).
Hoofdstuk 2 - Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 3. Artikel 3, lid 2, van de voormelde cao van Article 3. L'article 3, alinéa 2, de la CGT précitée du
12 juni 2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, wordt vervangen door de volgende déplacement, est remplacé par la disposition
bepaling: suivante:
"Indien de berekeningswijze niet is vastgelegd op "Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting, wordt het treprise ou en cas de contestation, le nombre de kilo-
aantal te vergoeden kilometers bepaald: mètres à indemniser est alors déterminé:
- Tot 31 januari 2016 met toepassing van de - Jusqu'au 31 janvier 2016, à l'aide du calculateur
routeplanner Mappy beschikbaar op het internet d'itinéraires Mappy, disponible sur internet
(http://www.mappy.be); (http://www.mappy.be);
- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur
routeplanner Google Maps beschikbaar op het d'itinéraires Google Maps, disponible sur internet
internet (https://www.google.be/maps). Bij het (https://www.google.be/maps). Lors de l'usage de
gebruik van deze routeplanner moet rekening ce calculateur d'itinéraires, il y a lieu de tenir
gehouden worden met het reëel afgelegde compte du trajet réellement parcouru."
traject."
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 1
Hoofdstuk 3 - Nieuwe barema's A en B Chapitre 3 - Nouveaux barèmes A et B
```

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 4. Conform artikel 4, 4e lid van de voormelde Article 4. Conformément à l'article 4, alinéa 4 de la
cao van 12 juni 2014, worden de bedragen van de CCT précitée du 12 juin 2014, les montants du
terugbetaling van de reiskosten aangepast aan de remboursement des frais de déplacement sont
wijziging van de tarieven van de NMBS per 1 februari adaptés à la modification des tarifs de la SNCB au
2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir
2016 zijn als bijlage bij deze cao gevoegd. du 1er février 2016 sont mis en annexe de la présente
CCT.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le
2016. 1er février 2016.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de dénonciation
opzegmodaliteiten als de voormelde cao van 12 juni sont identiques à celles de la CCT précitée du
2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, die zij wijzigt. déplacement, qu'elle modifie.
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -:-Intervention frais de déplacement - 2
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km uotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
1 10,05 39 36,00 3,3930
2 10,05 40 37,80 3,4800
3 10,05 41 37,80 3,5670
4 10,95 42 37,80 3,6540
5 11,85 0,4350 43 39,60 3,7410
6 12,60 0,5220 44 39,60 3,8280
```

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
7 13,35 0,6090 45 39,60 3,9150
8 14,25 0,6960 46 41,40 4,0020
9 15,00 0,7830 47 41,40 4,0890
10 15,60 0,8700 48 41,40 4,1760
11 16,50 0,9570 49 43,50 4,2630
12 17,10 1,0440 50 43,50 4,3500
13 18,00 1,1310 51 43,50 4,4370
14 18,60 1,2180 52 44,70 4,5240
15 19,50 1,3050 53 44,70 4,6110
16 20,40 1,3920 54 44,70 4,6980
17 21,00 1,4790 55 45,90 4,7850
18 21,90 1,5660 56 . 45,90 4,8720
19 22,50 1,6530 57 45,90 4,9590
20 23,40 1,7400 58 47,40 5,0460
21 24,00 1,8270 59 47,40 5,1330
22 24,90 1,9140 60 47,40 5,2200
23 25,50 2,0010 61 49,20 5,3070
24 26,40 2,0880 62 49,20 5,3940
25 27,00 2,1750 63 49,20 5,4810
26 27,90 2,2620 64 49,20 5,5680
```

### fps-employment-posting-sheet-pc124-en p-73c63ccbbc4ca3b9710e677c (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 3. § 1. The normal starting time of the working day may be established between 6 a.m. and
maximum 9 a.m.. The starting time may change daily and individually provided that the notification
procedure laid down in the Labour Act is respected.
```

### fps-employment-posting-sheet-pc124-en p-41b446d05349fe404d59b5d4 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Regardless of the starting time of work, the blue collar worker shall be entitled to a full working
day of 8 working hours.
In order to guarantee a daily task of the 8 working hours the workers may be deployed to other tasks
or assignments than those they normally carry out, inherent to the operation of the concrete mills. In
such a case, the wages of their normal function are guaranteed.
```

### fps-employment-posting-sheet-pc124-en p-927f346d78496cc2a107dc6d (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. The working hours are spread over the first five days of the week.
```

### fps-employment-posting-sheet-pc124-en p-e88ca8b9108ecb41a68007ab (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per
day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of
the following year may not exceed 40 hours.
As far as the conditions laid down by art.4bis are respected, the working week is observed by granting
paid full rest days and / or by entering schedules with a duration that is shorter than the weekly
working time set out in paragraph 1 of this section.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e5aea19b5570f74d9e619730 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. La présente convention collective de
heeft tôt doel nieuwe arbeidsregelingen in te travail a pour objet la mise en œuvre de nouveaux
voeren in de ondernemingen bedoeld in artikel 1. régimes de travail dans les entreprises visées à
l'article 1 e r .
Zij is gesloten in uitvoering van de bepalingen van
Elle est conclue en exécution des dispositions de
de wet van 17 maart 1987 en de collectieve
la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987
collective de travail n° 42 du 2 juin 1987 relatives à
betreffende de invoering van nieuwe
l'instauration de nouveaux régimes de travail dans
arbeidsregelingen in de ondernemingen
les entreprises.
Hoofdstuk 2 - Organisatie en arbeidsduur Chapitre 2 - Organisation et durée du
travail
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e9314f53589aeb32f3931dde (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 3. §1 Het normale aanvangsuur van de Article 3. § 1 e r . L'heure normale de début de la
arbeidsdag kan worden vastgesteld tussen 6 uur journée de travail peut être fixée entre 6 et 9
en maximum 9 uur 's morgens. Het aanvangsuur heures du matin au plus tard. L'heure de début
kan individueel en dagelijks wijzigen op peut être modifiée individuellement et de jour en
voorwaarde dat de procédure van verwittiging jour, à la condition que la procédure de notification
zoals vastgesteld in het arbeidsreglement wordt telle que fixée par le règlement de travail soit
gerespecteerd. respectée.
NEERLEGGING-DÉPÔT REGISTR.-ENREGISTR.
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
1 9 -07- 2006
1 1 -07- 2006
NR.
Nc
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-fba98551d6ff4b4a6abe13e4 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de § 2. Quelle que soit l'heure de début des activités,
arbeider recht op een volledige arbeidsdag van l'ouvrier se voit garantir une journée complète de
acht arbeidsuren. huit heures de travail.
Ten einde een dagtaak van acht uren te kunnen Afin de garantir la journée complète de huit heures
waarborgen, kunnen de arbeiders ingezet worden de travail, les ouvriers peuvent être affectés à
om andere taken of opdrachten inhérent aan de d'autres tâches ou missions inhérentes à
exploitatie van de betoncentrales uit te voeren dan l'exploitation des centrales à béton que celles qu'ils
deze die zij normaal uitoefenen. In dergelijk geval effectuent habituellement. Dans ce cas, le salaire
is het loon van hun normale functie gewaarborgd. de leur fonction normale est garanti.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-510eeb102fe6545ae73a5de3 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. § 1. In uitvoering van de bepalingen van Article 4. § 1 e r . En exécution des dispositions
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-8e621a5018fba82c21b5d594 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. De gemiddelde wekelijkse arbeidsduur § 2. La durée hebdomadaire moyenne du travail,
berekend op jaarbasis gaande van 1 april tôt 31 calculée sur une période d'un an débutant le 1 e r
maart van het daaropvolgend jaar kan de 40 uren avril et se terminant le 31 mars de l'année
ni et overschrijden. suivante, ne peut excéder 40 heures.
De inhaalrust wordt toegekend in voile dagen. Le repos compensatoire est attribué sous forme de
journées complètes.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-541d74391833e1f1e27a5fac (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de § 3. Les prestations de travail sont réparties sur les
eerste vijf dagen van de week. cinq premiers jours de la semaine.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e82fb505221191bf9f81339f (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 5. De toeslag voor overuren is verschuldigd Article 5. Le supplément de salaire pour heures
wanneer de arbeidstijd ofwel 10 uren per dag ofwel supplémentaires est dû lorsque le temps de travail
1752 uren tijdens de période zoals vastgesteld in dépasse soit 10 heures par jour soit 1752 heures
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-2daf2afadd7924b219a2c77c (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de CAO van 22 juni 2006 tôt uitwerking pour objet de modifier la CCT du 22 juin 2006
van nieuwe arbeidsregelingen in de ondernemingen relative à la mise en œuvre de nouveaux régimes de
bedoeld in artikel 1 te wijzigen. travail dans les entreprises visées à l'article 1 er .
Zij is gesloten in uitvoering van de bepalingen van Elle est conclue en exécution des dispositions de la
de wet van 17 maart 1987 en de collectieve arbeids- loi du 17 mars 1987 et de la convention collective de
overeenkomst nr. 42 van 2 juni 1987 betreffende de travail n° 42 du 2 juin 1987 relatives à l'instauration
invoering van nieuwe arbeidsregelingen in de de nouveaux régimes de travail dans les entreprises.
ondernemingen.
Hoofdstuk 2 - Organisatie en arbeidsduur Chapitre 2 - Organisation et durée du travail
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-bd9b4d8616997908cff4aecb (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 3. De artikelen 3 en 4 van de voormelde Article 3. Les articles 3 et 4 de la CCT du 22 juin
CAO van 22 juni 2006 worden vervangen door de 2006 précitée sont remplacés par les dispositions
volgende bepalingen: suivantes:
"Artikel 3. § 1. Het normale aanvangsuur van de "Article 3. § 1er. L'heure normale de début de la
arbeidsdag kan worden vastgesteld tussen 6 uur en journée de travail peut être fixée entre 6 et 9 heures
maximum 9 uur 's morgens. Het aanvangsuur kan du matin au plus tard. L'heure de début peut être
individueel en dagelijks wijzigen op voorwaarde dat modifiée individuellement et de jour en jour, à la
de procédure van verwittiging zoals vastgesteld in condition que la procédure de notification telle que
het arbeidsreglement wordt gerespecteerd. fixée par le règlement de travail soit respectée.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-4d92c63a1e92b15b9297791e (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de § 2. Quelle que soit l'heure de début des activités,
arbeider recht op een volledige arbeidsdag van acht l'ouvrier se voit garantir une journée complète de
arbeidsuren. huit heures de travail.
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 1
Ten einde een dagtaak van acht uren te kunnen Afin de garantir la journée complète de huit heures
waarborgen, kunnen de arbeiders ingezet worden de travail, les ouvriers peuvent être affectés à
om andere taken of opdrachten inhérent aan de d'autres tâches ou missions inhérentes à
exploitatie van de betoncentrales uit te voeren dan l'exploitation des centrales à béton que celles qu'ils
deze die zij normaal uitoefenen. In dergelijk geval is effectuent habituellement. Dans ce cas, le salaire de
het loon van hun normale functie gewaarborgd. leur fonction normale est garanti.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-687f69158c9553dc25e22d3b (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de § 3. Les prestations de travail sont réparties sur les
eerste vijf dagen van de week. cinq premiers jours de la semaine.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-6c32c084910966b48b099de7 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. § 1. In uitvoering van de bepalingen van Article 4. § 1 er . En exécution des dispositions visées
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-676c6abd1bf6909b1f5b5326 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. Artikel 7 van de voormelde CAO van 22 Article 4. L'article 7 de la CCT du 22 juin 2006
juni 2006 wordt aangevuld met volgende bepaling: précitée est complété par la disposition suivante:
"§ 5. De door paragraaf 4 van artikel 4bis bepaalde "§ 5. Le régime de travail visé au paragraphe 4 de
arbeidsregeling kan in de in artikel 1 bedoelde l'article 4bis peut être instauré dans les entreprises
ondernemingen worden ingevoerd mits akkoord van visées à l'article 1 er moyennant l'accord de la
de syndicale afvaardiging. délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan A défaut de délégation syndicale, ce régime peut
deze arbeidsregeling mits akkoord van de werk- être instauré moyennant l'accord des travailleurs.
nemers worden ingevoerd. Dit akkoord wordt via een Cet accord est soumis par une organisation
werkgeversorganisatie aan het Paritair Comité ter patronale à la Commission paritaire pour
goedkeuring voorgelegd. approbation.
De organisaties die deze collectieve arbeidsovereen- Les organisations signataires de cette convention
komst hebben ondertekend, verbinden zich uitdruk- collective de travail s'engagent expressément à ne
kelijk niet te onderhandelen over bijkomende voor- pas négocier d'avantages supplémentaires lors de
delen bij de invoering van deze arbeidsregeling." l'introduction de ce régime de travail. "
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 3
Hoofdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-cf6bacf9d2b81d5c8cbabc7a (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. Cette convention entre en vigueur le 1 er
treedt in werking op 1 oktober 2009. Zij heeft octobre 2009. Elle a une durée identique et des
dezelfde geldigheidsduur en dezelfde opzeggings- modalités de préavis identiques à la convention
modaliteiten als de collectieve arbeidsovereenkomst collective de travail qu'elle modifie,
die zij wijzigt.
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 4
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e6ec5df21883f33f8b677d52 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
35496 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7e4aa98d8a98db856e7a15cd (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 3. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 3. La présente convention collective de travail est conclue pour
een bepaalde duur. Ze treedt in werking op 1 juni 2007 en houdt op van une durée déterminée. Elle entre en vigueur le 1er juin 2007 et expire le
kracht te zijn op 31 december 2008. 31 décembre 2008.
De ondertekenende partijen gaan de verbintenis aan om tegen Les parties signataires s’engagent à transformer ce barème en un
uiterlijk 1 januari 2009 dit barema te wijzigen in een anciënniteitbarema. barème d’ancienneté pour le 1er janvier 2009 au plus tard. Ils souhaitent
De motivering berust bij het feit dat zij een ander regime voor de en effet instaurer un autre régime pour le travail à temps partiel des
deeltijdse arbeid voor leerplichtigen wensen in te voeren. jeunes en obligation scolaire.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 19 mars 2008.
19 maart 2008.
De Minister van Werk, Le Ministre de l’Emploi,
J. PIETTE J. PIETTE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2200 [C − 2008/12612] F. 2008 — 2200 [C − 2008/12612]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006, collective de travail du 26 juin 2006, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot uitwer- Commission paritaire de la construction, concernant la mise en
king van nieuwe arbeidsregelingen voor bepaalde ondernemingen œuvre de nouveaux régimes de travail dans certaines entreprises
die ressorteren onder het Paritair Comité voor het bouwbedrijf (1) ressortissant à la Commission paritaire de la construction (1)
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1e3abba3a25342132e80ac79 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-666ea0bd8932b84f56b5ad24 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2006, geslo- du 26 juin 2006, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, tot uitwerking van paritaire de la construction, concernant la mise en œuvre de nouveaux
nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorte- régimes de travail dans certaines entreprises ressortissant à la Commis-
ren onder het Paritair Comité voor het bouwbedrijf. sion paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1704ad5484a9f18c80b6c444 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargée de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 18 mei 2008. Donné à Bruxelles, le 18 mai 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2006 Convention collective de travail du 26 juin 2006
Uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemin- Mise en œuvre de nouveaux régimes de travail dans certaines
gen die ressorteren onder het Paritair Comité voor het bouwbedrijf entreprises ressortissant à la Commission paritaire de la construc-
(Overeenkomst geregistreerd op 19 juli 2007 onder het num- tion (Convention enregistrée le 19 juillet 2007 sous le
mer 80435/CO/124) numéro 80435/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7106f84ffa33bb2975393248 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, is van toepassing Article 1er. La présente convention collective de travail est applica-
op : ble :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen 1° aux ouvriers et ouvrières occupés dans les entreprises qui
die stortklaar beton produceren en/of leveren; produisent et/ou fournissent du béton prêt à l’emploi;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° 2° aux employeurs qui occupent des ouvriers et ouvrières visés au 1°.
tewerkstellen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-b6a8003232284f9638d4c1f6 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins
ondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente
bevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente
overeenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être
komsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.
bepaald in artikel 17.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a93bbef6228a10cf6903ad8f (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 17. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 17. La présente convention est conclue pour une durée
een onbepaalde tijd. Zij treedt in werking op 1 juli 2006. Zij kan worden indéterminée. Elle entre en vigueur le 1er juillet 2006. Elle peut être
opgezegd door één der partijen met een opzegtermijn van zes maanden dénoncée par chacune des parties moyennant un préavis de six mois
betekend bij een ter post aangetekende brief gericht aan de voorzitter notifié par lettre recommandée à la poste adressée au président de la
van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-d7cddc7fb9cd4e9e696565c1 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 18. Het Paritair Comité voor het bouwbedrijf zal de toepassing Art. 18. La Commission paritaire de la construction effectuera une
van deze collectieve arbeidsovereenkomst evalueren op aanvraag van évaluation de l’application de cette convention collective de travail à la
de meeste gerede partij. demande de la partie la plus diligente.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 18 mai 2008.
18 mei 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2201 [C − 2008/12543] F. 2008 — 2201 [C − 2008/12543]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 13 sep- collective de travail du 13 septembre 2007, conclue au sein de la
tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van 16 novem- collective de travail du 16 novembre 2006 instaurant un ″Fonds de
ber 2006 tot oprichting van een ″Fonds voor bestaanszekerheid sécurité d’existence pour les pensions complémentaires des ouvriers
voor de aanvullende pensioenen van de werklieden uit het de la construction″ (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-4b770df28f2cecafbb0ed788 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
54222 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2883 [2010/202919] F. 2010 — 2883 [2010/202919]
13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 13 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 8 okto- collective de travail du 8 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à la modification
betreffende de wijziging van de collectieve arbeidsovereenkomst de la convention collective de travail du 22 juin 2006 relative à la
van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids- mise en œuvre de nouveaux régimes de travail dans certaines
regelingen voor bepaalde ondernemingen die ressorteren onder entreprises ressortissant à la Commission paritaire de la construc-
het Paritair Comité voor het bouwbedrijf (1) tion (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-c4c4a49c2fcce1687a6241e7 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-2370a287d063c54bcc66f9da (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 8 oktober 2009, du 8 octobre 2009, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la modification de la convention
wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 collective de travail du 22 juin 2006 relative à la mise en œuvre de
betreffende de uitwerking van nieuwe arbeidsregelingen voor bepaalde nouveaux régimes de travail dans certaines entreprises ressortissant à
ondernemingen die ressorteren onder het Paritair Comité voor het la Commission paritaire de la construction.
bouwbedrijf.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5a701f8e812e1ea890d1b5ef (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le Ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 13 juni 2010. Donné à Bruxelles, le 13 juin 2010.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 8 oktober 2009 Convention collective de travail du 8 octobre 2009
Wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 Modification de la convention collective de travail du 22 juin 2006
betreffende de uitwerking van nieuwe arbeidsregelingen voor relative à la mise en œuvre de nouveaux régimes de travail dans
bepaalde ondernemingen die ressorteren onder het Paritair Comité certaines entreprises ressortissant à la Commission paritaire de la
voor het bouwbedrijf (Overeenkomst geregistreerd op 10 decem- construction (Convention enregistrée le 10 décembre 2009 sous le
ber 2009 onder het nummer 96323/CO/124) numéro 96323/CO/124)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-0e937fb4b3b1387dc9f25c84 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5c57316e61ae87e00f7eaf6 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. Artikel 7 van de voormelde collectieve arbeidsovereenkomst Art. 5. L’article 7 de la convention collective de travail du 22 juin 2006
van 22 juni 2006 wordt aangevuld met volgende bepaling : précitée est complété par la dispositions suivante :
″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling ″ § 5. Le régime de travail visé au paragraphe 4 de l’article 4bis peut
kan in de in artikel 1 bedoelde ondernemingen worden ingevoerd mits être instauré dans les entreprises visées à l’article 1er moyennant
akkoord van de syndicale afvaardiging. l’accord de la délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre- A défaut de délégation syndicale, ce régime peut être instauré
geling mits akkoord van de werknemers worden ingevoerd. Dit moyennant l’accord des travailleurs. Cet accord est soumis par une
akkoord wordt via een werkgeversorganisatie aan het paritair comité organisation patronale à la commission paritaire pour approbation.
ter goedkeuring voorgelegd.
De organisaties die deze collectieve arbeidsovereenkomst hebben Les organisations signataires de cette convention collective de travail
ondertekend, verbinden zich uitdrukkelijk niet te onderhandelen over s’engagent expressément à ne pas négocier d’avantages supplémentai-
bijkomende voordelen bij de invoering van deze arbeidsregeling.″. res lors de l’introduction de ce régime de travail.″.
HOOFDSTUK III. — Slotbepalingen CHAPITRE III. — Dispositions finales
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5acc2e6829642847142b06f8 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le
1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde 1er octobre 2009. Elle a une durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij identiques à la convention collective de travail qu’elle modifie.
wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 13 juin 2010.
13 juni 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2884 [2010/203216] F. 2010 — 2884 [2010/203216]
15 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 15 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 6 okto- collective de travail du 6 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor de maatschappijen Commission paritaire pour les sociétés de prêts hypothécaires,
voor hypothecaire leningen, sparen en kapitalisatie, tot wijziging d’épargne et de capitalisation, modifiant la convention collective de
van de collectieve arbeidsovereenkomst van 19 september 2001 tot travail du 19 septembre 2001 déterminant l’intervention de
vaststelling van de tussenkomst van de werkgever in de vervoers- l’employeur dans les frais de transport des travailleurs (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-9ff901e9d70df7ccfee1d7a4 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
kosten van de werknemers (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-1871a46469b2d5845039bf58 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour objet de
collectieve arbeidsovereenkomst van 22 juni 2006 tot uitwerking van modifier la convention collective de travail du 22 juin 2006 relative à la
nieuwe arbeidsregelingen in de ondernemingen bedoeld in artikel 1 te mise en œuvre de nouveaux régimes de travail dans les entreprises
wijzigen. visées à l’article 1er.
Zij is gesloten in uitvoering van de bepalingen van de wet van Elle est conclue en exécution des dispositions de la loi du 17 mars 1987
17 maart 1987 en de collectieve arbeidsovereenkomst nr. 42 van et de la convention collective de travail no 42 du 2 juin 1987 relatives à
2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in l’instauration de nouveaux régimes de travail dans les entreprises.
de ondernemingen.
BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE 54223
HOOFDSTUK II. — Organisatie en arbeidsduur CHAPITRE II. — Organisation et durée du travail
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-e912e9fa29063c71aaeaa0eb (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover- Art. 3. Les articles 3 et 4 de la convention collective de travail du
eenkomst van 22 juni 2006 worden vervangen door de volgende 22 juin 2006 précitée sont remplacés par les dispositions suivantes :
bepalingen :
″Art. 3. § 1. Het normale aanvangsuur van de arbeidsdag kan worden ″Art. 3. § 1er. L’heure normale de début de la journée de travail peut
vastgesteld tussen 6 uur en maximum 9 uur ’s morgens. Het être fixée entre 6 et 9 heures du matin au plus tard. L’heure de début
aanvangsuur kan individueel en dagelijks wijzigen op voorwaarde dat peut être modifiée individuellement et de jour en jour, à la condition
de procedure van verwittiging zoals vastgesteld in het arbeidsregle- que la procédure de notification telle que fixée par le règlement de
ment wordt gerespecteerd. travail soit respectée.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-97ba58746f2ae32abe6948fd (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de arbeider recht op § 2. Quelle que soit l’heure de début des activités, l’ouvrier se voit
een volledige arbeidsdag van acht arbeidsuren. garantir une journée complète de huit heures de travail.
Teneinde een dagtaak van acht uren te kunnen waarborgen, kunnen Afin de garantir la journée complète de huit heures de travail, les
de arbeiders ingezet worden om andere taken of opdrachten inherent ouvriers peuvent être affectés à d’autres tâches ou missions inhérentes
aan de exploitatie van de betoncentrales uit te voeren dan deze die zij à l’exploitation des centrales à béton que celles qu’ils effectuent
normaal uitoefenen. In dergelijk geval is het loon van hun normale habituellement. Dans ce cas, le salaire de leur fonction normale est
functie gewaarborgd. garanti.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-67d96507cd12dc7b40c24541 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen § 3. Les prestations de travail sont réparties sur les cinq premiers
van de week. jours de la semaine.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-7f3cfc57f909cb76c372e81e (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. § 1. In uitvoering van de bepalingen van artikel 2, kan de Art. 4. § 1er. En exécution des dispositions visées à l’article 2, la
arbeidsduur vastgesteld worden op 10 uren per dag. durée du travail par jour peut être fixée à 10 heures.
De regel, zoals vastgesteld in de 1ste alinea, doet geen afbreuk aan de La règle fixée à l’alinéa 1er ne porte pas préjudice au temps de
toepassing van de beschikbaarheidstrijd zoals vastgesteld door het disponibilité tel que défini par l’arrêté royal portant exécution de
koninklijk besluit ter uitvoering van artikel 19, lid 3, 2o van de l’article 19, alinéa 3, 2o de la loi sur le travail du 16 mars 1971 dans les
arbeidswet van 16 maart 1971 in de ondernemingen bedoeld in artikel entreprises visées à l’article 1er de cette convention collective de travail.
1 van deze collectieve arbeidsovereenkomst.
Wanneer een beroep gedaan wordt op de bepaling van artikel 3, § 1, Lorsqu’il est fait application de l’article 3, § 1er, l’intervalle de repos
is de rusttijd tussen twee prestaties ten minste 11 uren. entre deux présentations est de minimum 11 heures.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-fe7a0fca80c7dcf63e80acee (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel nieuwe Art. 2. La présente convention collective de travail a pour objet la
arbeidsregelingen in te voeren in de ondernemingen bedoeld in mise en œuvre de nouveaux régimes de travail dans les entreprises
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-68f439d28bc7cbd10352b8cb (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
W: 199091/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Wijziging van de coUectieve Modification de la convention
arbeidsovereenkomst van 22 juni collective de travail du 22 juin 2006
2006 tot uitwerking van nieuwe relative à la mise en œuvre de
arbeidsregetingen voor bepaaLde nouveaux régimes de travail dans
ondernemingen die ressorteren certaines entreprises
onder het Paritair Comité voor het ressortissant à la Commission
Bouwbedrijf paritaire de la Construction
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er. Cette convention collective de
komst, is van toepassing op: travail est applicable:
1° de arbeiders en arbeidsters tewerkgesteld 1° aux ouvriers et ouvrières occupés dans les
door de ondernemingen die stortklaar beton entreprises qui produisent et/ou fournissent du
produceren en/of leveren; béton prêt à l'emploi;
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-fd76cd7cb0360c900aedb733 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
2° de werkgevers die de arbeiders en 2° aux employeurs qui occupent des ouvriers et
arbeidsters bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention
overeenkomst van 22 juni 2006 tot uitwerking collective de travail du 22 juin 2006 relative à la
van nieuwe arbeidsregelingen in de onder- mise en œuvre de nouveaux régimes de travail
nemingen bedoeld in artikel 1 (registratie- dans les entreprises visées à l'article 1er (n°
nummer 80435/CO/124) zoals reeds gewijzigd d'enregistrement 80435/CO/124), telle que
door de collectieve arbeidsovereenl<omst van déjà modifiée par la convention collective de
s oktober 2009 (registratienummer 96323/ travail du 8 octobre 2009 (n" d'enregistrement
CO/124) te wijzigen. 96323/CO/124).
Zij is gesloten in uitvoering van de bepalingen Elle est conclue en exécution des dispositions
van de wet van 17 maart 1987 en de collectieve de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe relatives à l'instauration de nouveaux régimes
arbeidsregelingen in de ondernemingen. de travail dans les entreprises.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 - CCT - Nouveaux régimes de travail centrales à béton - 1
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artlkel 3. Vanaf 1 april 2026 worden de Article3.Apartirdu 1eravril2026, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la convention collective
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-a8b019ec8bb31274bada1a60 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
bovengenoemde collectieve arbeidsovereen- de travail du 22 juin 2006 précitée sont
I<omst van 22 juni 2006 verhoogd met € 0,50. augmentés de 0,50 €. A cette fin, l'article 11 est
Daartoe wordt artil<el 11 vervangen door de remplacé par la disposition suivante:
volgende bepaling:
"Artikel11. Een maaltijdvergoeding van € 6,00 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,00 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,25 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,25 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-aa493a0d36f8041619027106 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 4. Vanaf 1 april 2027 worden de Article 4. A partir du 1er avril 2027, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la CCT du 22 juin 2006
bovengenoemde cao van 22 juni 2006 verhoogd précitée sont augmentés de 0,50 €. A cette fin,
met € 0,50. Daartoe wordt artil<el 11 vervangen l'article 11 est remplacé par la disposition
door de volgende bepaling: suivante:
"Artikel11. Een maaltijdvergoeding van € 6,50 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,50 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,75 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
Hootdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-502f72b2177cc902cc147674 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De rust moet ook in volledige dagen op andere ogenblikken dan § 3. Le repos doit aussi être octroyé sous forme de journées complètes
bedoeld in paragraaf 2 worden toegekend wanneer : à d’autres moments que ceux visés au paragraphe 2 dans les cas où :
— de interne limiet van 65 uren, bedoeld in artikel 26bis van de — la limite interne de 65 heures visée à l’article 26bis de la loi sur le
arbeidswet van 16 maart 1971, werd bereikt; travail du 16 mars 1971 est atteinte;
— de dagen of periodes die in paragrafen 1 en 2 worden bepaald, — les journées ou périodes déterminées par les paragraphes 1er et 2
onvoldoende zijn om het saldo van bijkomende uren weg te werken sont insuffisantes pour résorber le solde d’heures complémentaires
vóór het einde van de ononderbroken periode van 12 maanden, avant la fin de la période ininterrompue de 12 mois visée à
bedoeld in artikel 4, § 2. l’article 4, § 2.
54224 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-207049a491c4d0ee30d27243 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Boven een pot van 24 uren die onder de vorm van volledige § 4. Au-delà d’un pot de 24 heures à récupérer sous forme de journées
dagen moeten gerecupereerd worden, kan de in artikel 4, § 2 complètes, le respect de la durée hebdomadaire fixée à l’article 4, § 2
vastgestelde wekelijkse duur worden nageleefd door het invoeren van peut être réalisé par l’introduction d’horaires d’une durée inférieure à
uurrelingen van kortere duur dan in de artikel 3, § 2 van deze la durée fixée à l’article 3, § 2 de cette convention. Dans ce cas, la durée
overeenkomst voorgeschreven duur. In dat geval mag de minimale minimale de travail par jour ne peut être inférieure à 6 heures. La
dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet journée de travail ne peut pas être entrecoupée. Il est interdit d’avoir
onderbroken worden. Het is verboden om negatieve saldi te hebben. des soldes négatifs.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-3b9debf016b10b94e07b14fe (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. Artikel 4bis doet geen afbreuk aan de toepassing van de Art. 4ter. L’article 4bis ne porte pas préjudice à l’application de la
regel van de interne grens van 130 uren, vastgesteld bij artikel 3 van de règle de la limite interne des 130 heures, déterminée par l’article 3 de la
collectieve arbeidsovereenkomst van 29 september 2005 ter uitvoering convention collective de travail du 29 septembre 2005 portant exécution
van artikel 26bis van de arbeidswet van 16 maart 1971.″. de l’article 26bis de la loi sur le travail du 16 mars 1971.″.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-90c779544b3dee3c80f784c6 (context by lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 21. De ploegbazen
Onder ploegbaas wordt verstaan de arbeider die geholpen wordt door verschillende arbeiders en die toezicht houdt op de uit te voeren werken waarbij hij handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat tenminste 10 pct. hoger ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met verschillende beroepsbekwaamheden dan mag het aan deze ploegbaas verschuldigde loon niet lager liggen dan het regelingsloon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd met 10 pct.
HOOFDSTUK X. - Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de getroffen veiligheidsmaatregelen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c3ef18a6eb5e9f1dd163031b (cited by lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 22. Onverminderd de dwingende bepalingen van het Algemeen Reglement voor de Arbeidsbescherming, de codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten, die verplichtingen opleggen aan de arbeiders, is de werkgever verantwoordelijk voor de arbeidsveiligheid.
Hierbij wordt hij bijgestaan door de dienst voor bescherming en preventie op het werk en door de vakbondsafvaardiging, indien er één is.
De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar dat eventueel bestaat bij de uitvoering van de betrokken prestaties.
Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers steeds getroffen zijn om de uitvoering van het werk mogelijk te maken in omstandigheden die voldoende veiligheid en bescherming waarborgen.
Het blijft niettemin waar dat het, wegens de bijzondere omstandigheden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaardigd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af te rekenen hebben met spanningen of emoties verbonden aan buitengewone omstandigheden.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :
Toe te kennen loonbijslag (pct.)
Herstelling van leidaken (natuurlijke of kunstmatige) of pannendaken op normaal dakwerk gelegen op minimum 20 meters hoogte wanneer er kroonlijsten ontbreken . . . . . 10
Schilderen van metalen gebinten en pylonen op een minimum van 15 meters hoogte . . . . . 10
Werken met continu glijbekisting op minder dan 25 meters hoogte . . . . . 10
Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 m . . . . . 10
Werken in galerijen : doorboringswerken tot bij de voltooiing van de voorlopige verlichtings- en ventilatieinstallaties en tot dat de veiligheid, overeenkomstig het algemeen reglement voor de arbeidsbescherming, is gewaarborgd . . . . . 10
Bedienaars van rots-ripmachines als het werk in moeilijke omstandigheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke werkomstandigheden) . . . . . 10
Het werk aan de topmachine . . . . . 15
Nieuwe bekledingen van torenspitsen en koepeldaken . . . . . 25
Bouwen en herstellen van torenspitsen . . . . . 25
Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25
Werken in de omheining of aan gebouwen van in werking zijnde petroleumraffinaderijen (onder "omheining van petroleumraffinaderijen" wordt verstaan : de plaats waar gevaar bestaat of waar speciale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de warme zone van kerncentrales . . . . . 25
Gezien de installaties van de petroleumraffinaderijen en kemcentrales verschillen van streek tot streek, wordt overeengekomen dat de verschillende interpre- tatiemogelijkheden, die eventueel kunnen oprijzen tussen de plaatselijke werknemers en werkgeversorganisaties, samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk interpretatievergelijk wordt de normale verzoeningsprocedure ingesteld op verzoek van de meest gerede partij.
Werken uitgevoerd door de "rotskammers" vanaf 15 meters hoogte in de ruimte . . . . . 25
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-e534c30dabedefad43d0c96b (context by lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Bouwen van fabrieksschoorstenen . . . . . 40
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
Herstellingen in opzoeking uitgevoerd aan de bekleding van torenspitsen en koepels . . . . . 50
Vernieuwing van dakbedekkingen van torenspitsen en koepels, wanneer er kroonlijsten ontbreken . . . . . 50
Herstellingen van fabrieksschoorstenen . . . . . 50
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in het herstellen van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
Plaatsen, wegnemen en onderhouden van torenhanen . . . . . 100
Plaatsen en herstellingen van dakbekledingen op rolend raam . . . . . 100
Bouwen van koeltorens in monolietbeton :
- werken op een hoogte van 25 tot 40 meters . . . . . 10
- werken op een hoogte van 40 tot 60 meters . . . . . 20
- werken op een hoogte van 60 tot 80 meters . . . . . 30
- werken op een hoogte van 80 meters en hoger . . . . . 40
De hoogte wordt altijd berekend van de funderingsplaat af.
In de hoogte uitgevoerde ruwbouvvwerken (toren- en flatgebouwen), wanneer degene die deze werken uitvoert zich rechtstreeks in de ruimte bevindt :
- werken op een hoogte van 25 tot 40 meters . . . . . 10
- werken op een hoogte van 40 tot 60 meters . . . . . 20
- werken op een hoogte van 60 tot 80 meters . . . . . 30
- werken op een hoogte van 80 meters en hoger . . . . . 40
Het oprichten en het afbreken van steigers :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-98289d18cea630c10b4f5fc9 (cited by lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
- meer dan 10 meters in de ruimte . . . . . 10
- meer dan 15 meters in de ruimte . . . . . 25
Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders, hangende loopplanken, hangbruggen en hangsteigers . . . . . 10
Voor de schilders : het werk aan dakgoten met behulp van de haakladders, "dakgootladder" genaamd waarbij genoemde dakgoot zich tenminste 15 meters boven de grond bevindt . . . . . 10
Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in de ruimte en meer dan 15 meters hoog voorzover de arbeiders zich bevinden op hangladers, hangende loopplanken, hangbruggen of hangsteigers . . . . . 10
Werken in de dakgoten zijn uitgesloten.
De loonbijslagen voor het oprichten en het afbreken van steigers meer dan 15 meters in de ruimte en voor werken aan dakgoten op hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers.
De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden.
II. Ongezonde, hinderlijke of lastige werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f2508cdd54ddf66605b8e6a5 (context by lk-ee114bef-2619-46df-b06d-c72364bead7c)

```text
Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd.
A. Lijst der ongezonde werken
Toe te kennen loonbijslag (pct.)
Werken met de steekvlam met gas of met elektrische boogvlam op geschilderde, gegalvaniseerde of verloodde metalen . . . . . 10
Pistoolschilderwerken en verstuivingwerken . . . . . 10
Het werk met pistool in de stukadoorwerken . . . . . 10
Reinigen met zandstralen . . . . . 10
Werk uitgeoefend door arbeiders die met de spuit koolwaterstofhoudende producten (teer of bitumen) in de vorm van vloeistof en onder druk spreiden, of die rechtstreeks in contact komen met die producten . . . . . 10
Het werken met een snijschijf als tenminste 1 uur lang ononderbroken wordt gewerkt . . . . . 10
Het uitgieten van zakken cernent in de betonmolen . . . . . 12,5
Behandeling van los cement wanneer er geen spe- ciale installaties zijn en de arbeider ernstig blootgesteld is aan stuivend cement . . . . . 12,5
Belangrijke schraapwerkzaamheden op stukadoorswerken door arbeiders stukadoors . . . . . 12,5
lmpregneren van hout door bevochtiging met schadelijke producten en/of bewerking van het aldus behandelde hout . . . . . 15
Deze loonbijslag is niet toepasselijk op de dakdekkers.
Herstelling van stookketels (vuurvaste stenen) . . . . . 25
Graven van putten en tunnels met de kaphamer . . . . . 25
Werken in ingebruik zijnde tunnels . . . . . 25
Werken bij de uitvoering waarvan de arbeider op ernstige wijze blootgesteld is aan aanrakingen met in ontbinding verkerende organische stoffen, aan de uitwerkselen van vuur, water, radioactieve bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren, stof in gesloten lokalen; werken voor ontstopping van riolen in gebouwen . . . . . 25
Reinigen en herstellen van oude beerputten; reinigen en herstellen van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen; het buitenwerk met het cementgum . . . . . 50
Het teren van beerputten, het binnenwerk met het cementgum . . . . . 100
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-ee114bef-2619-46df-b06d-c72364bead7c, lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-cao-2011-10-13-conditions p-e5fcf6d48d2a7c74efde7579 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
specialisten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 4
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2011-10-13-conditions p-d3936c8a1bdd2e370c1b1b37 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personeel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
Allerlei: boorders (putten); kraanmannen; machi- Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en méer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-cao-2011-10-13-conditions p-f1e6c10349f3f1f41e70674e (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie Ill s'ils possèdent une expérience de 3
ais zij ten minste 3 jaren ervaring hebben. ans au moins.
```

### pc124-cao-2011-10-13-conditions p-87499f1d8f7595fc555fdee2 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 10. Categorie IV Article 10. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan vareen naar gelang van de beschouwde beroe- suivant les métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, ais zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail —5
a
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
```

### pc124-cao-2014-06-12-worker-categories p-3acc66e2a51a845db13ece8e (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
- Algemene bouwwerken: asfaltwerkers; asfalthak- - Travaux généraux de construction: asphalteurs;
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
special isten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2014-06-12-worker-categories p-816e27f930a336af4d77439a (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester - Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personnel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
- Allerlei: boorders (putten); kraanmannen; machi- - Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en meer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-cao-2014-06-12-worker-categories p-7207cce3b408a1f752c3ca3c (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie III s'ils possèdent une expérience de 3
als zij ten minste 3 jaren ervaring hebben. ans au moins.
Arbeiderscategorieën — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 4
```

### pc124-cao-2014-06-12-worker-categories p-329bf2281c057d8c08e6b249 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 9. Categorie IV Article 9. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan varièren naar gelang van de beschouwde beroe- suivant les' métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, als zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
ders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les
van burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-f4103216-c5dc-43c5-94a2-ad609f9d6423)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-f4103216-c5dc-43c5-94a2-ad609f9d6423)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-f4103216-c5dc-43c5-94a2-ad609f9d6423)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### unemployment-royal-decree-1991 p-c9faba6655ada2982482704f (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
2° de werknemer die de integratieuitkering geniet bedoeld in artikel 131quater en tewerkgesteld is in een deeltijdse arbeidsregeling, behalve indien hij, op het tijdstip van de indiensttreding, uitkeringen geniet als vrijwillig deeltijdse werknemer;
3° de werknemer die de herinschakelingsuitkering geniet bedoeld in artikel 131quinquies en tewerkgesteld is in een deeltijdse arbeidsregeling, behalve indien hij op het tijdstip van de indiensttreding uitkeringen geniet als vrijwillig deeltijdse werknemer;
4° (opgeheven) <KB 2001-12-19/39, art. 19, 104; Inwerkingtreding : 01-01-2002, met beperkingen>
§ 4. (Wordt geacht een vrijwillig deeltijdse werknemer te zijn de werknemer die geen voltijdse werknemer is in de zin van artikel 28 en niet voldoet aan de voorwaarden van de (§§ 2 of 2bis) van onderhavig artikel. <KB 1995-11-22/31, art. 2, 051; Inwerkingtreding : 01-01-1996>
§ 5. (De werknemer die in toepassing van § 2 of § 2bis de hoedanigheid heeft bekomen van deeltijdse werknemer met behoud van rechten wordt voor de toepassing van artikel 42 geacht een uitkering te hebben genoten de dag dat hij in deze deeltijdse arbeidsregeling getreden is.) <KB 1995-04-07/75, art. 1, 050; Inwerkingtreding : 18-05-1995>
----------
(1)<KB 2014-07-08/13, art. 1, 233; Inwerkingtreding : 01-01-2015>
(2)<W 2025-07-18/06, art. 97, 329; Inwerkingtreding : 01-03-2026>
(3)<W 2026-05-18/10, art. 6, 333; Inwerkingtreding : 01-03-2026>
HOOFDSTUK II. - Toelaatbaarheidsvoorwaarden.
Afdeling 1. - Wachttijd.
Onderafdeling 1. - Arbeid in loondienst.
```

### unemployment-royal-decree-1991 p-1b00c3cf5b71c9cf9f27a4af (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 30.[1 Om toegelaten te worden tot het recht op werkloosheidsuitkeringen moet de voltijdse werknemer een wachttijd doorlopen hebben die 312 arbeidsdagen in de loop van de 36 maanden onmiddellijk voorafgaand aan de uitkeringsaanvraag omvat.
Voor het bepalen van het vereiste aantal arbeidsdagen wordt geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen die een eerdere toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33 voorafgaan.
De in het eerste lid bedoelde referteperiode wordt verlengd met het aantal dagen dat begrepen is in de periode:
1° waarvoor de werknemer een uitkering heeft ontvangen ingevolge de Belgische wetgeving inzake de ziekte- of invaliditeitsverzekering, de schadeloosstelling voor arbeidsongevallen, ongevallen op de weg naar en van het werk en beroepsziekten of krachtens een andere regeling inzake sociale zekerheid, een prestatie wegens een arbeidsongeschiktheid of een invaliditeit heeft genoten. De dagen bedoeld in artikel 38, § 1, eerste lid, 6°, verlengen de referteperiode evenwel niet;
2° van de uitoefening gedurende een periode van ten minste drie maanden van een beroep waardoor de werknemer niet onder de sociale zekerheid, sector werkloosheid, valt, voor zover voor die periode geen uitkeringen werden toegekend en voor zover de in deze periode gelegen dagen niet als arbeidsdagen of gelijkgestelde dagen in aanmerking kunnen worden genomen. Die verlenging mag niet meer dan vijftien jaar bedragen;
3° waarvoor aan de werknemer die zijn beroepsloopbaan onderbreekt of zijn arbeidsprestaties vermindert het genot van onderbrekingsuitkeringen werd toegekend;
4° van voorlopige hechtenis of vrijheidsberoving tijdens een periode van tewerkstelling of tijdens een periode van volledige werkloosheid.]1
----------
(1)<W 2025-07-18/06, art. 98, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-874426532a6b1fafebd749d5 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 31.
<Opgeheven bij W 2025-07-18/06, art. 99, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-61fcc159e358d4a319ffbb44 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 32.
<Opgeheven bij W 2025-07-18/06, art. 100, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-c734ecdb86d005566dd7348b (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 33.<KB 1995-11-22/31, art. 4, 051; Inwerkingtreding : 01-01-1996> Om toegelaten te worden tot het recht op werkloosheidsuitkeringen moet de vrijwillig deeltijdse werknemer aan de volgende voorwaarden voldoen :
1° tewerkgesteld zijn geweest in een deeltijdse arbeidsregeling die normaal gemiddeld per week ten minste 12 uren bedraagt of ten minste één derde bedraagt van het normaal gemiddeld wekelijks aantal arbeidsuren van de (maatpersoon). Voor de vaststelling van de wekelijkse arbeidsduur wordt rekening gehouden met de recentste periode van ten minste vier weken tijdens dewelke de werknemer in dienst was bij eenzelfde werkgever als vrijwillig deeltijdse werknemer; de wekelijkse arbeidsduur wordt berekend op grond van het aantal uren gelegen in de hele periode van deze tewerkstelling, zonder evenwel rekening te houden met de periode voorafgaand aan de laatste twaalf maanden; <KB 20014-06-10/60, art. 60, 097; Inwerkingtreding : 01-01-2003>
2° een wachttijd doorlopen hebben van evenveel halve arbeidsdagen als het aantal arbeidsdagen bepaald [1 in artikel 30]1 [1 ...]1.
[1 Voor het bepalen van het vereiste aantal arbeidsdagen wordt geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen die een eerdere toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33 voorafgaan.]1
----------
(1)<W 2025-07-18/06, art. 101, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-786cafd17b9a85fb46bc64f8 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 34. (opgeheven) <KB 2003-04-08/47, art. 4, 128; Inwerkingtreding : 01-04-2003>
Onderafdeling 2. - (Studies, leertijd, opleiding en jeugd- en seniorvakantie) <KB 2007-01-24/32, art. 1, 160; Inwerkingtreding : 01-01-2007>
```

### unemployment-royal-decree-1991 p-a1ce8706e68be2c9c2d54e9d (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 42.[1 De werknemer die opnieuw uitkeringen aanvraagt als volledig werkloze, is vrijgesteld van de wachttijd en kan opnieuw toegelaten worden tot het stelsel waarin hij laatst werd vergoed, indien hij een uitkeringsaanvraag verricht tijdens de periode waarin hij recht op uitkeringen heeft in toepassing van artikel 63, § 2, of artikel 114, in voorkomend geval verlengd in toepassing van artikel 63, § 3, of artikel 116, §§ 1 en 2.]1
----------
(1)<W 2025-07-18/06, art. 112, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-7dbdcf88602cf0cecf45196f (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 42bis.[1 In afwijking [2 van artikel 30]2 wordt de voltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd. In afwijking van artikel 33 wordt de vrijwillig deeltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd.
Moet evenmin wachttijdvoorwaarden vervullen de leerling bedoeld in artikel 27, 2°, c, die tijdelijk werkloos wordt gesteld en alternerend onderwijs of onderwijs met beperkt leerplan of een erkende deeltijdse opleiding of een alternerende opleiding volgt zonder nog onderworpen te zijn aan de leerplicht.]1
----------
(1)<KB 2022-07-07/01, art. 2, 302; Inwerkingtreding : 01-07-2022>
(2)<W 2025-07-18/06, art. 113, 329; Inwerkingtreding : 01-03-2026>
Afdeling 3. - Vreemde en staatloze werknemers.
```

### unemployment-royal-decree-1991 p-27b97e15f0e3639db444a94f (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 43.§ 1. Onverminderd de voorgaande bepalingen wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De in België verrichte arbeid komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De artikelen 35, 36, 37, § 2 en 38, § 2, zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst. Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976 houdende goedkeuring van de bilaterale akkoorden betreffende de tewerkstelling in België van buitenlandse werknemers.
§ 2. [1 De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten.]1
Het voorgaande lid is niet toepasselijk op:
1° de werknemer die de toelating heeft zich met zijn gezin in België te vestigen;
2° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
3° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK III. - Toekenningsvoorwaarden.
Afdeling 1. - Onvrijwillig zonder arbeid en zonder loon zijn.
```

### programme-act-2025-07-18 p-30cb69966f4b709c4988641b (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 206. In artikel 92, § 2, van hetzelfde ministerieel besluit, laatstelijk gewijzigd bij ministerieel besluit van 20 juni 2024, wordt het vierde lid opgeheven.
Afdeling 4. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2025-07-18 p-3c5cee74ff3fcd54e58f86b9 (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 207. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
In afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026.
In afwijking van de vorige leden, treedt artikel 151 in werking vanaf 1 januari 2026.
```

### programme-act-2025-07-18 p-8349ff01b7b8f63703482921 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 208. Artikel 118, 1°, is van toepassing in geval van het verlaten van een passende dienstbetrekking na 28 februari 2026.
```

### programme-act-2025-07-18 p-ebe24ebf3805e4c83facc77c (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 211. De werknemer die vrijgesteld is in toepassing van artikel 89, 89/1 of 94bis van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, behoudt deze vrijstelling, binnen de perken van de artikelen 209, 210 en 212.
```

### programme-act-2025-07-18 p-e0248fbfe8e85f927a8679e2 (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e; excerpt; retrieve the complete passage with source.passages)

```text
Art. 212.§ 1. De werknemer die, in toepassing van artikel 30, 32 of 33 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, vóór 1 maart 2026 tot het recht op uitkeringen werd toegelaten en die nog toelaatbaar is op basis van artikel 42 van het voormelde koninklijk besluit, zoals van toepassing tot 28 februari 2026, behoudt dit recht op uitkeringen onder de hierna vermelde voorwaarden, ten laatste tot 30 juni 2030.
De duur van het recht op uitkeringen voor de werknemers bedoeld in het eerste lid, wordt in functie van de vergoedingsperiode bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, beperkt tot:
1° 24 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de eerste vergoedingsperiode en bovendien minstens vijf jaar beroepsverleden heeft;
2° 12 maanden, verhoogd met een maand per periode van beroepsverleden van 104 arbeidsdagen of gelijkgestelde dagen, of 104 halve arbeidsdagen of gelijkgestelde dagen indien het gaat om een toelating in toepassing van artikel 33 van het voormelde koninklijk besluit van 25 november 1991, met een maximum van in totaal 24 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de eerste vergoedingsperiode, maar geen vijf jaar beroepsverleden heeft;
3° 12 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de tweede vergoedingsperiode;
4° 9 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de derde vergoedingsperiode en op de datum van 31 december 2024 in totaal minder dan 2.496 volle of halve uitkeringen heeft ontvangen in toepassing van artikel 100 of 103 van het voormelde koninklijk besluit van 25 november 1991;
5° 8 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de derde vergoedingsperiode en op de datum van 31 december 2024 in totaal minstens 2.496, maar minder dan 6.240 volle of halve uitkeringen he
[... 4075 characters after]
```

### programme-act-2025-07-18 p-13b57b28b333082b4f6a0453 (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
§ 2. In afwijking van paragraaf 1, behoudt de werknemer die op 30 juni 2025 de leeftijd van 55 jaar heeft bereikt en een voldoende beroepsverleden heeft, bepaald overeenkomstig artikel 214, het recht op uitkeringen, zonder dat de beperking in de tijd bedoeld in artikel 114, § 1, van het voormelde koninklijk besluit van 25 november 1991 vanaf 1 maart 2026 van toepassing is.
Voor de toepassing van het eerste lid op de werknemer die op 30 juni 2025 niet effectief werkloosheidsuitkeringen geniet, ofwel omdat hij voor het eerst uitkeringen vraagt na deze datum, ofwel omdat er op die datum een onderbreking loopt in de zin van artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991 die het gevolg is van een tewerkstelling als loontrekkende of een vestiging als zelfstandige in hoofdberoep, wordt er rekening gehouden met de datum van de eerste nieuwe uitkeringsaanvraag bedoeld in artikel 133, § 1, 1° of 2°, van het voormelde koninklijk besluit.
De werknemer bedoeld in deze paragraaf heeft recht op het volgende dagbedrag:
1° in het geval de werknemer op 30 juni 2025 vergoed wordt overeenkomstig de eerste vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026:
a) gedurende de rest van die periode, zoals bepaald op basis van de artikelen 114 en 116, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, het bedrag in functie van de fase van de eerste vergoedingsperiode waarin de werknemer zich bevindt;
b) daarna, gedurende een periode gelijk aan het verschil tussen 24 maanden en het gedeelte van de eerste vergoedingsperiode dat gelegen is na 30 juni 2025 of, indien van toepassing, na de datum bedoeld in het tweede lid, het bedrag dat overeenstemt met de eerste fase van de tweede vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026;
c) daarna het bedrag bedoeld in artikel 115, § 1, eerste lid, 1°, b), 2°, b) of 3°, d), van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026;
2° in het geval de werknemer op 30 juni 2025 vergoed wordt overeenkomstig de tweede vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026:
a) gedurende 12 maanden, het bedrag dat overeenstemt met de fase van de tweede vergoedingsperiode waarin de werknemer zich bevindt op 30 juni 2025;
b) daarna het bedrag bedoeld in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, d), van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026;
3° in het geval de werknemer op 30 juni 2025 vergoed wordt overeenkomstig de derde vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026:
a) tot 28 februari 2026: het bedrag bedoeld in artikel 114, § 3, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026;
b) vanaf 1 maart 2026: het bedrag bedoeld in artikel 115, § 1, eerste lid, 1°, b), 2°, b) of 3°, d), van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026.
Voor de toepassing van het derde lid op de werknemer die op 30 juni 2025 niet effectief werkloosheidsuitkeringen geniet, ofwel omdat hij voor het eerst uitkeringen vraagt na deze datum, ofwel omdat er op die datum een onderbreking loopt in de zin van artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991 die het gevolg is van een tewerkstelling als loontrekkende of een vestiging als zelfstandige in hoofdberoep, wordt er rekening gehouden met de datum van de eerste nieuwe uitkeringsaanvraag bedoeld in artikel 133, § 1, 1° of 2°, van het voormelde koninklijk besluit van 25 november 1991.
Tijdens de periode waarvoor de werknemer bedoeld in deze paragraaf het recht op uitkeringen behouden, wordt het bedrag van de uitkering verder bepaald in toepassing van artikel 114, §§ 1, 2, 3, 4, 5, 5bis en 7, artikel 116, §§ 2 en 4, en artikel 118, §§ 1 en 2, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026.
§ 3. De bepalingen van paragraaf 2 zijn van toepassing op de werknemer die een voldoende beroepsverleden bewijst, zonder de leeftijd van 55 jaar te hebben bereikt.
Zijn recht op uitkeringen wordt evenwel beperkt in toepassing van paragraaf 1.
§ 4. De paragrafen 1 tot 3 zijn niet meer van toepassing indien de werknemer, wanneer hij na een onderbreking bedoeld in artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991, vanaf 1 maart 2026 een uitkeringsaanvraag indient als volledig werkloze voor alle dagen van de week, de toelaatbaarheidsvoorwaarden van artikel 30 of 33, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026, vervult.
(NOTA : bij arrest nr. 96/2026 van 10-09-2026 (2026-09-10/16, B.St. 13-11-2026, p. 60378), heeft het Grondwettelijk Hof artikel 212, § 1, tweede lid, 4° tot 6°, van de programmawet van 18 juli 2025, in zoverre die bepaling voor de erin bedoelde werknemers in een kortere duur van het recht op werkloosheidsuitkeringen voorziet dan de duur van twaalf maanden die in de regel voortvloeit uit de nieuwe algemene regeling waarin artikel 169 van dezelfde wet voorziet vernietigd)
```

### programme-act-2025-07-18 p-6345d95e8a5b729bbece2fc0 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
Art. 213. De werknemer die de anciënniteitstoeslag geniet bedoeld in artikel 126 het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, behoudt deze toeslag nog tot uiterlijk 30 juni 2026, doch in ieder geval beperkt tot de periode bedoeld in artikel 212.
In afwijking van het eerste lid, behoudt de werknemer de toeslag zonder beperking indien hij een beroepsverleden van 30 jaar bewijst, berekend volgens de regels voorzien in artikel 214.
```

### constitutional-court-2026-096 p-d6870d87509b4feb0a693587 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
opleiding die zij vóór 1 januari 2026 zijn begonnen.
B.76. Artikel 216, § 1, van de wet van 18 juli 2025 bepaalt dat de werknemers die, op de
datum waarop hun recht op uitkeringen wordt beëindigd, een opleiding volgen ter
voorbereiding op de uitoefening van een knelpuntberoep die werd aangevat vóór 1 januari 2026
ECLI:BE:GHCC:2026:ARR.096
55
en waarvoor zij een vrijstelling hebben verkregen, hun recht op uitkeringen behouden tijdens
de volledige duur van die opleiding, maar tot ten laatste 30 juni 2030.
Zodoende behandelt het voormelde artikel 216, § 1, de werknemers die, op 1 januari 2026,
een opleiding volgen ter voorbereiding op een knelpuntberoep en de werknemers die, op
dezelfde datum, een opleiding volgen ter voorbereiding op een beroep dat niet als
knelpuntberoep wordt beschouwd, op een verschillende manier.
B.77. Dat verschil in behandeling berust op de identificatie « als knelpuntberoep » van het
beroep waarop de door de werknemers gevolgde opleiding hen voorbereidt. Dat criterium van
onderscheid is objectief.
B.78. Met het verschil in behandeling wordt een legitiem doel nagestreefd, namelijk de
werkgelegenheidsgraad verhogen, door de gerechtigden op uitkeringen aan te sporen tot het
volgen van een opleiding in een knelpuntberoep.
B.79. Zoals de verzoekende partijen opmerken, draagt het volgen van een opleiding,
ongeacht of zij al dan niet voorbereidt op een knelpuntberoep, weliswaar bij tot het verhogen
```

### constitutional-court-2026-096 p-26440d515adca4511ed4ce74 (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
van de kansen van de gerechtigden om opnieuw toe te treden tot de arbeidsmarkt. Het is echter
niet onredelijk om te oordelen dat een opleiding in een knelpuntberoep de kansen van de
gerechtigden om opnieuw toe te treden tot de arbeidsmarkt in hogere mate doet stijgen,
aangezien knelpuntsectoren per definitie meer tewerkstellingskansen bieden. De wetgever
vermocht redelijkerwijs te oordelen dat het aangewezen was om de gerechtigden op
werkloosheidsuitkeringen ertoe aan te zetten een opleiding te beginnen die leidt tot een
knelpuntberoep teneinde hun kansen om opnieuw toe te treden tot de arbeidsmarkt te verhogen
en arbeidskrachten ter beschikking te stellen in de knelpuntsectoren.
B.80. Het tweede onderdeel in de zaak nr. 8577 van het tweede middel is niet gegrond.
ECLI:BE:GHCC:2026:ARR.096
56
Om die redenen,
het Hof
- vernietigt artikel 212, § 1, tweede lid, 4° tot 6°, van de programmawet van 18 juli 2025,
in zoverre die bepaling voor de erin bedoelde werknemers in een kortere duur van het recht op
werkloosheidsuitkeringen voorziet dan de duur van twaalf maanden die in de regel voortvloeit
uit de nieuwe algemene regeling waarin artikel 169 van dezelfde wet voorziet;
- verwerpt de beroepen voor het overige.
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 10 september 2026.
```

### constitutional-court-2026-096 p-d902262b15c8344036c03534 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
De griffier, De voorzitter,
Nicolas Dupont Pierre Nihoul
ECLI:BE:GHCC:2026:ARR.096
```

### constitutional-court-2026-096 p-40f8fb0a2029586cf8f5ce02 (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
§ 1, van de wet van 18 juli 2025 op discriminerende wijze afbreuk doet aan het recht op arbeid
en aan het recht op sociale zekerheid van de werknemers die vóór 1 maart 2026 tot het recht op
werkloosheidsuitkeringen werden toegelaten, doordat die bepaling in de eerste plaats de
werknemers treft die het langst werkloos zijn.
B.54. De wet van 18 juli 2025 maakt allereerst een onderscheid tussen werknemers die
vóór 1 maart 2026 tot het recht op werkloosheidsuitkeringen werden toegelaten en werknemers
die vanaf 1 maart 2026 tot het recht op werkloosheidsuitkeringen werden of zullen worden
toegelaten.
Voor die laatste categorie geldt de nieuwe algemene regeling die, zoals vermeld is in B.19,
het recht op werkloosheidsuitkeringen in beginsel beperkt tot twaalf maanden. Het Hof heeft
de middelen die zijn gericht tegen die algemene regeling, zoals bepaald in het voormelde
```

### constitutional-court-2026-096 p-61983bbc908d0494764a38ef (cited by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
artikel 169, verworpen.
B.55. Voor de werknemers die vóór 1 maart 2026 tot het recht op
werkloosheidsuitkeringen werden toegelaten, geldt een andere regeling, die de wetgever als
« overgangsregeling » aanmerkt, maar die in wezen voor een categorie van de betrokken
werknemers een afwijkende regeling inhoudt. Dat is met name het geval voor de werknemers
die op 30 juni 2025 werden vergoed volgens de derde vergoedingsperiode, zoals bedoeld in
B.13.2, en dus het langst werkloos zijn.
Terwijl de « overgangsregeling » voor de overige betrokken werknemers, wat de duur van
het recht op werkloosheidsuitkeringen betreft, minimaal voorziet in twaalf maanden, is die duur
voor de werknemers in de derde vergoedingsperiode, bedoeld in artikel 212, § 1, tweede lid, 4°
tot 6°, van de wet van 18 juli 2025, slechts negen, acht of zes maanden. In werkelijkheid zijn
die periodes nog korter, aangezien zij reeds vóór de bekendmaking van de wet van 18 juli 2025
zijn aangevangen, zoals is vermeld in B.52.2.
ECLI:BE:GHCC:2026:ARR.096
48
B.56. Zoals in B.26.2 is vermeld, is de wetgever, rekening houdend met de budgettaire
context en de begeleidende maatregelen die hij heeft genomen, binnen de grenzen van zijn
beoordelingsvrijheid gebleven door het recht op werkloosheidsuitkeringen in beginsel tot
twaalf maanden te beperken.
Het Hof dient evenwel na te gaan of dat eveneens het geval is wat de « overgangsregeling »
```

### constitutional-court-2026-096 p-199a9e9b8c47004f353761ea (context by lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e)

```text
betreft, in zoverre zij geldt voor de werknemers in de derde vergoedingsperiode, bedoeld in
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-605abf84e2d27269a214178b (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4a124631df4b1cfc024252cc (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
§ 5. Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand
per dag Mobiliteitsvergoeding per km heen en terug Distance totale
réllement parcourue
par jour Indemnité de mobilité par km aller et retour
Bedrag per 1 januari 2011 Bedrag vanaf 1 januari 2012 Montant au
1er janvier 2011 Montant à partir
du 1er janvier 2012
0 tot 59 km 0,0485 EUR 0,0516 EUR 0 à 59 km 0,0485 EUR 0,0516 EUR
60 tot 77 km 0,0529 EUR 0,0563 EUR 60 à 77 km 0,0529 EUR 0,0563 EUR
78 tot 103 km 0,0548 EUR 0,0583 EUR 78 à 103 km 0,0548 EUR 0,0583 EUR
104 tot 129 km 0,0567 EUR 0,0603 EUR 104 à 129 km 0,0567 EUR 0,0603 EUR
130 tot 155 km 0,0605 EUR 0,0644 EUR 130 à 155 km 0,0605 EUR 0,0644 EUR
156 tot 207 km 0,0641 EUR 0,0682 EUR 156 à 207 km 0,0641 EUR 0,0682 EUR
208 tot 259 km 0,0661 EUR 0,0703 EUR 208 à 259 km 0,0661 EUR 0,0703 EUR
260 km en meer 0,0680 EUR 0,0723 EUR 260 km et plus 0,0680 EUR 0,0723 EUR
De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op en gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-84ef1c28f35ee93a2936a3f2 (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
De bestuurder die geen personeel vervoert ontvangt de mobiliteitsvergoeding "passagier".
```

### pc124-travel-cao-binding-2015-04-10 p-d9f4596174759da3571e8d14 (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
autobus, véhicule personnel, etc.) pour son déplacement, l’intervention meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel,
doit être calculée séparément pour le trajet pour lequel l’ouvrier utilise enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het
le train (barème A) et pour le trajet pour lequel il utilise d’autres traject dat de arbeider per trein aflegt (barema A) en voor het traject dat
moyens de transport (barème B), et les montants ainsi obtenus sont hij met andere vervoermiddelen aflegt (barema B), en worden de aldus
ensuite additionnés. bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2015-04-10 p-86ce34c41bf059fa55b0816c (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 5. Pour autant que la distance totale réelle parcourue par jour Art. 5. Voor zover de werkelijke totale afstand die per dag wordt
est d’au moins 10 km, l’indemnité de mobilité est due pour tous les afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-
kilomètres réellement parcourus. schuldigd voor alle werkelijk afgelegde kilometers.
Pour les ouvriers qui se déplacent en train, le mon- tant journalier de Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag
l’indemnité de mobilité est égal à 0,0870 EUR multiplié par le nombre van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd
de kilomètres mentionné sur la carte-train ou sur le site web de la met het aantal kilometers vermeld op de treinkaart of op de website van
SNCB. de NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant de l’indemnité de mobilité varie en fonction de la middel dan de trein verplaatsen is het basisbedrag van de mobiliteits-
distance totale réellement parcourue par jour, conformément au tableau vergoeding vastgesteld in functie van de werkelijke totale afstand die
ci-après. Le montant journalier de l’indemnité de mobilité est obtenu en per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel.
multipliant le montant de base par le nombre total de kilomètres Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt
réellement parcourus. bekomen door het basisbedrag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Distance totale Indemnité de mobilité Werkelijke totale Mobiliteitsvergoeding
réellement parcourue par jour par km aller et retour afgelegde afstand per dag per km heen en terug
0 à 59 km 0,0516 EUR 0 tot 59 km 0,0516 EUR
60 à 77 km 0,0563 EUR 60 tot 77 km 0,0563 EUR
78 à 103 km 0,0583 EUR 78 tot 103 km 0,0583 EUR
104 à 129 km 0,0603 EUR 104 tot 129 km 0,0603 EUR
```

### pc124-travel-cao-binding-2015-04-10 p-f9690e14723a534efa59fd75 (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
130 à 155 km 0,0644 EUR 130 tot 155 km 0,0644 EUR
156 à 207 km 0,0682 EUR 156 tot 207 km 0,0682 EUR
208 à 259 km 0,0703 EUR 208 tot 259 km 0,0703 EUR
260 km et plus 0,0723 EUR 260 km en meer 0,0723 EUR
L’ouvrier qui conduit du personnel jusqu’au et du lieu de travail, en De arbeidser die personeel naar en van de werkplaats vervoert,
dehors des heures de travail, avec un véhicule mis à disposition par buiten de werkuren met een voertuig ter beschikking gesteld door de
l’employeur, a droit, eu égard aux distances à parcourir et aux frais werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en
particuliers exposés pour compte de l’employeur, à une indemnité de bijzondere onkosten eigen aan de werkgever, recht ten titel van
corrigée de mobilité à titre de compensation forfaitaire. Celle-ci est forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding.
égale à 0,1316 EUR par kilomètre réellement parcouru dès le premier Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf
kilomètre. Les défraiements de frais existants, au moins équivalents, de eerste kilometer. Bestaande onkostenvergoedingen die minstens
restent d’application. gelijkwaardig zijn blijven van kracht.
Si, par déplacement, le temps de parcours dépasse 2 heures, il doit y Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
avoir deux chauffeurs.
24714 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Le chauffeur qui, à la demande de l’employeur, conduit du personnel De chauffeur die in opdracht van de werkgever personeel naar de
jusqu’au lieu de travail et/ou retour avec un véhicule de l’employeur plaats van tewerkstelling vervoert en/of terug met een voertuig van de
reçoit l’indemnité de mobilité ″chauffeur″ pour le trajet complet, donc werkgever, ontvangt de mobiliteitsvergoeding chauffeur voor de
également pour le trajet qu’il parcourt seul. volledig rit, dus ook voor het traject dat hij alleen rijdt.
Le chauffeur qui ne conduit pas de personnel reçoit l’indemnité De bestuurder die geen personeel vervoert ontvangt de mobiliteits-
```

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
″passager″. vergoeding passagier.
```

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die onder het Paritair Comité
de la construction et aux ouvriers qu’ils occupent. voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstel-
len.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 10. Les entreprises établissent un plan de mobilité au niveau de Art. 10. De ondernemingen werken op bedrijfsniveau een mobili-
l’entreprise en concertation avec la délégation syndicale et les tra- teitsplan uit in overleg met de syndicale delegatie en de werknemers.
vailleurs.
L’employeur établira les principes pour le transport des ouvriers vers De werkgever zal de principes opstellen voor het vervoer van de
les chantiers, en tenant compte des éléments suivants : l’emplacement arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden
du chantier, le lieu de résidence des ouvriers et les compétences worden met volgende elementen : de plaats van de bouwplaats, de
nécessaires sur le chantier. woonplaats van de arbeiders en de competenties nodig op de
bouwplaats.
```

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 11. La présente convention collective de travail entre en vigueur Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace le chapitre 15 de la convention collective 1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-
de travail du 13 octobre 2011 relative aux conditions de travail (numéro komst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (regis-
d’enregistrement : 106851/CO/124). tratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyen- nant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois. La dénonciation est signifiée par lettre recommandée, van een opzeggingstermijn van zes maanden. De opzegging wordt
adressée au président de la Commission paritaire de la construction. berekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24715
Annexe à la convention collective de travail du 12 juin 2014, conclue au sein
de la Commission paritaire de la construction, relative à l’intervention dans les frais de déplacement
—
```

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Bijlage aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten
in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten
Barème A : Ouvriers qui se déplacent par chemin de fer
—
Barema A : Arbeiders die met de trein reizen
(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)
Déplacement Indemnité Déplacement Indemnité
quotidien de mobilité quotidien de mobilité
— — — —
Treinkaart Dagbedrag Treinkaart Dagbedrag
Distance en km per week Distance en km per week
— —
Afstand in km Carte train Montant Afstand in km Carte train Montant
hebdomadaire journalier hebdomadaire journalier
— — — —
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
1 10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
```

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Art. 7. L’intervention patronale est scindée pour sa comptabilisation Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn
en deux parties. La première concerne le déplacement normal courant berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de
entre le domicile et le siège social ou l’endroit de prise en charge. La normale verplaatsing tussen de woonplaats en de sociale zetel of de
deuxième concerne le déplacement excédentaire jusqu’au chantier. opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot
aan de werf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
339 102,00 24,5097 44,6124
340 102,00 24,5820 44,7440
341 102,00 24,6543 44,8756
342 102,00 24,7266 45,0072
343 102,00 24,7989 45,1388
344 102,00 24,8712 45,2704
345 102,00 24,9435 45,4020
346 102,00 25,0158 45,5336
347 102,00 25,0881 45,6652
348 102,00 25,1604 45,7968
349 102,00 25,2327 45,9284
350 102,00 25,3050 46,0600
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-fe18a541-36b3-48e0-8188-5f2ab590fd72)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2012-10-11&lg_txt=n&numac_search=2012012040 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012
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

### fps-employment-posting-sheet-pc124-en p-d8d80f6cf587bdce99268966 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1. As a rule, the weekly working hours set by art. 4, §2, are observed by granting rest days.
```

### fps-employment-posting-sheet-pc124-en p-662cacc9c5b5b38d3436fcdb (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in
```

### fps-employment-posting-sheet-pc124-en p-826a3ddff4badd39074a973e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
art. 4 § 2, may be observed by entering schedules of shorter duration than the duration prescribed in
the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6
hours. The working day cannot be interrupted. A negative balance shall not be tolerated.
```

### fps-employment-posting-sheet-pc124-en p-b0e705ea26b68bb4922309fc (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. Art.4bis does not affect the application of the rule of the inner limit of 130 hours established
by art. 3 of the CLA of 29 September 2005 implementing art.26bis of the Labour Act of 16 March
1971.
```

### fps-employment-posting-sheet-pc124-fr p-ad89dc7cf6123530493c5567 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1er. En règle, le respect de la durée hebdomadaire fixée à l'article 4, § 2 est réalisé par
l'octroi de jours de repos.
```

### fps-employment-posting-sheet-pc124-fr p-51bf59dda4d2799b79e95c31 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Au-delà d'un pot de 24 heures à récupérer sous forme de journées complètes, le respect de la
durée hebdomadaire fixée à l'article 4, § 2 peut être réalisé par l'introduction d'horaires d'une durée
inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de
travail par jour ne peut être inférieure à 6 heures. La journée de travail ne peut pas être entrecoupée. Il
est interdit d'avoir des soldes négatifs.
```

### fps-employment-posting-sheet-pc124-fr p-82bec81c5947adebbe0506d3 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. L'article 4bis ne porte pas préjudice à l'application de la règle de la limite interne des 130
heures, déterminée par l'article 3 de la CCT du 29 septembre 2005 portant exécution de l'article 26bis
de la loi sur le travail du 16 mars 1971."
CP 124 23
Dernière adaptation: 13/10/2026
```

### fps-employment-posting-sheet-pc124-en p-67c76f2de85f22a2a95fbd7d (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours
during the period fixed art.4 § 2.
2.2.8.3 Wage Supplement
```

### fps-employment-posting-sheet-pc124-en p-5888d9675434a7b370962362 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work
performed before 7 a.m. and after 7 p.m.
A wage supplement of 25% is granted for the performances rendered after 10 p.m. and before 6 a.m..
This supplement cannot be combined with a wage supplement as provided in the preceding
paragraph.
2.2.8.4 Meal allowance
Amended by the CLA of 19 March 2026 (199091) (The binding force has been requested.)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5ce04b79083f3ce32b9bb53 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De gemiddelde wekelijkse arbeidsduur berekend op jaarbasis § 2. La durée hebdomadaire moyenne du travail, calculée sur une
gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40 période d’un an débutant le 1er avril et se terminant le 31 mars de
uren niet overschrijden. l’année suivante, ne peut excéder 40 heures.
Voor zover de door artikel 4bis vastgelegde voorwaarden worden Pour autant que les conditions fixées par l’article 4bis soient
gerespecteerd, geschiedt het naleven van de wekelijkse arbeidsduur respectées, le respect de la durée hebdomadaire s’opère par l’octroi de
door de toekenning van betaalde volledige rustdagen en/of door het jours complets de repos rémunérés et/ou par l’introduction d’horaires
invoeren van uurregelingen met een duur die korter is dan de in alinea de travail d’une durée inférieure à la durée hebdomadaire fixée à
1 van deze paragraaf vastgestelde wekelijkse duur. l’alinéa 1er de ce paragraphe.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-66010546c6e6480ad1d6cd0b (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde Art. 4bis. § 1er. En règle, le respect de la durée hebdomadaire fixée à
wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd. l’article 4, § 2 est réalisé par l’octroi de jours de repos. Ce repos
De inhaalrust moet samenvallen met een dag waarop de arbeider compensatoire doit coïncider avec un jour durant lequel l’ouvrier aurait
normaal zou hebben gewerkt indien deze arbeider geen inhaalrust had normalement travaillé si cet ouvrier n’avait pas bénéficié du repos
genomen. compensatoire.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-32af23e4046d664e29b8d8b3 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De compensatie gebeurt naar rato van één rustdag per 8 § 2. La compensation s’opère à raison d’un jour de repos par tranche
gepresteerde bijkomende uren. de 8 heures complémentaires prestées.
Zij moet aan de arbeiders worden toegekend tijdens de ononderbro- Elle doit être octroyée aux ouvriers durant la période ininterrompue
ken periode van 12 maanden, bedoeld in artikel 4, § 2 zodra : de 12 mois visée à l’article 4, § 2 dès que survient :
— één of meerdere dagen slecht weer voorkomen die, indien er geen — une ou plusieurs journées d’intempéries qui, à défaut de repos,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- auraient justifié la mise en chômage temporaire de ces ouvriers;
ders zouden gerechtvaardigd hebben;
— zich een periode van gebrek aan werk aandient die, indien er geen — une période de manque de travail pour causes économiques qui,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- à défaut de repos, aurait justifié la mise en chômage temporaire de ces
ders zou gerechtvaardigd hebben. ouvriers.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-4d5c8eba83559f29ccd78abc (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 7. § 1. Deze collectieve arbeidsovereenkomst heeft een directe Art. 7. § 1er. La présente convention collective de travail a un effet
uitwerking in de ondernemingen bedoeld in artikel 1. direct dans les entreprises visées à l’article 1er.
35498 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-af79276fca6ec5c6abe54c5a (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De werkgever overhandigt aan de syndicale afvaardiging de § 2. Lorsqu’il y a une délégation syndicale dans l’entreprise,
tekst van deze collectieve arbeidsovereenkomst en informeert vooraf- l’employeur remet le texte de la présente convention collective de
gaandelijk de leden van de syndicale afvaardiging over de invoering travail et informe les membres de la délégation syndicale préalablement
van de nieuwe arbeidsuurroosters. De leden van de syndicale afvaar- à l’introduction des nouveaux horaires de travail. Les membres de la
diging tekenen een ontvangstbewijs en overhandigen dit aan de délégation syndicale signent un accusé de réception et le remettent à
werkgever. l’employeur.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6a5a2f9f8b0ea80540768c2e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne- § 3. Lorsqu’il n’y a pas de délégation syndicale dans l’entreprise,
ming, informeert de werkgever de arbeiders. Deze informatie gaat de l’employeur procède à une information de ses travailleurs. Cette
invoering van de nieuwe arbeidsuurroosters vooraf, via een aanplak- information a lieu préalablement à l’introduction des nouveaux
king van een bericht in de lokalen van de onderneming met de tekst horaires de travail par affichage d’un avis et du texte de la présente
van deze collectieve arbeidsovereenkomst. De arbeiders van de onder- convention collective de travail dans les locaux de l’entreprise. Les
neming tekenen een ontvangstbewijs. Dit ontvangstbewijs kan de vorm travailleurs de l’entreprise signent un accusé de réception. Cet accusé
aannemen van een lijst met de naam van de arbeider, gevolgd door zijn de réception peut prendre la forme d’une liste reprenant le nom du
handtekening. travailleur et sa signature.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e20d759a4ea58abe5f765a46 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin- § 4. Au terme de la période d’information préalable, les entreprises
gen bedoeld in artikel 1 de voorzitter van het Paritair Comité voor het visées à l’article 1er informent par courrier le président de la Commis-
bouwbedrijf over de toepassing van deze collectieve arbeidsovereen- sion paritaire de la construction de l’application de la présente
komst. Een kopie van het ontvangstbewijs wordt bij deze informatie convention collective de travail dans l’entreprise. Une copie de l’accusé
gevoegd. de réception est jointe en annexe au courrier.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-bfed1ca2fe44426c717d0937 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 8. De arbeidsuurroosters opgesteld overeenkomstig de bepalin- Art. 8. Les horaires de travail établis en application des dispositions
gen van hoofdstuk II van deze collectieve arbeidsovereenkomst, du chapitre II de la présente convention collective de travail sont
worden aangeplakt in de onderneming en maken integrerend deel uit affichés dans l’entreprise et font partie intégrante du règlement de
van het arbeidsreglement vanaf de verzending aan de voorzitter van travail dès l’envoi du courrier visé à l’article 7, § 4, au président de la
het Paritair Comité voor het bouwbedrijf van de informatie bedoeld in Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-78732f57abcfe695be19e42f (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
artikel 7, § 4.
```

