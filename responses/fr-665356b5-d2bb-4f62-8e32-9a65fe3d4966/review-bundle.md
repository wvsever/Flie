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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at 9a8a7fd71573b91d9f92bc590c970b10f50406b3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 9a8a7fd71573b91d9f92bc590c970b10f50406b3"
 }
]
```

## lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b

- inputSha256: `c26114a132c673ec2ed39c8dfb79b81c6547cbc8bf4d5aa1cdd3b2c6f149a41d`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","kind":"obligation","title":"Machinery instructions and product model identification","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Supply the Annex III instructions and information with the product and clearly identify the product model they relate to; the instructions may be provided in digital format under the conditions of Article 10(7).","evidenceIds":["e1"]},"conditions":[{"text":"Where the instructions are provided in digital format, the manufacturer must: (a) indicate on the product or, where that is not possible, on its packaging or in an accompanying document how the digital instructions can be accessed; (b) make them available in a format that lets the user print, download and save them on an electronic device so they can be consulted at any time, in particular on a failure of the product, also where they are integrated in the product’s software; (c) make them accessible online for the expected lifetime of the product and for at least ten years after it was placed on the market.","evidenceIds":["e2","e3","e4","e5"]},{"text":"If the user asks for it at the time of purchase, the manufacturer must supply the instructions on paper free of charge within one month.","evidenceIds":["e6"]},{"text":"For products intended for, or under reasonably foreseeable conditions likely to be used by, non-professional users, the manufacturer must supply on paper the safety information essential to put the product into service and use it safely.","evidenceIds":["e7"]},{"text":"The instructions, the safety information and the Annex III information must be in a language easily understood by users, as determined by the Member State concerned, and be clear, understandable and legible.","evidenceIds":["e8"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the conditions of Article 10(7) for digital instructions, paper on request, paper safety information for non-professional users and language are stated with their quotations. The language set by Belgium is not recorded here.","LR5 improvement 2026-12-26: split by rule, because Article 10(7) sets five rules with their own triggers: the base duty to supply the Annex III instructions and information with a clear model description (lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7), the digital-format duties (a) to (c) (lk-6da20170-bc70-4c2d-9865-9eb41762a97c), paper instructions on request at purchase (lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35), paper safety information for products used by non-professional users (lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35) and the language rule with the Annex III, point 1.7.4, derogation for maintenance instructions (lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e). The original text is kept for history."],"lifecycle":{"state":"SPLIT","reason":"Compound record: Article 10(7) of Regulation (EU) 2023/1230 sets independently amendable rules with their own triggers (base supply duty, digital-format duties, paper on request, paper safety information for non-professional users, language). Original meaning and history are kept.","successorIds":["lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7","lk-6da20170-bc70-4c2d-9865-9eb41762a97c","lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35","lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35","lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e"]}}
```

## lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35

- inputSha256: `eeb090ae7e60d38d9a3b0d7283373ee827096c660e997fedfaa5c81c19309399`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 10(7): if the user so requests at the time of purchase, the manufacturer supplies the instructions on paper free of charge within one month","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e3"]},"action":{"text":"Supply the instructions on paper, free of charge, within one month.","evidenceIds":["e3"]},"conditions":[{"text":"The user requests the paper instructions at the time of purchase.","evidenceIds":["e3"]},{"text":"The sentence follows the duties for instructions provided in digital format, which Article 10(7) permits, and is introduced by 'echter' (however); the archived text does not otherwise state its scope.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 10(7), sentence after point (c), only. The other rules of Article 10(7) are in lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e. The one-month period is stated without a starting point; whether it runs from the request or the purchase is not stated in the archived text and stays unknown.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b; one rule of Article 10(7) of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","evidenceIds":["e3"],"note":"Atomic successor: paper copy on request at purchase."}]}
```

## lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e

- inputSha256: `9465d9c8b3307abc1642ec131ed4836b93a39f0e0f89d8fc4e22fede4976a3db`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context), eu-machinery-regulation-2023-1230/p-35b3a89282b7c75593232f15 (context), eu-machinery-regulation-2023-1230/p-fc0343e1d78d56eeb3976817 (cited), eu-machinery-regulation-2023-1230/p-5bb257bcd368534227ab6449 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 10(7), last sentence: instructions, safety information and Annex III information are in a language easily understood by users as determined by the Member State, and are clear, understandable and legible; maintenance instructions for the manufacturer's specialised personnel need only one Union language they understand (Annex III, point 1.7.4)","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-fc0343e1d78d56eeb3976817","quote":"In afwijking van artikel 10, lid 7, hoeven onderhoudsinstructies die bestemd zijn voor gespecialiseerd personeel dat voor de fabrikant of de gemachtigde van de fabrikant werkt, slechts in één van de door dat personeel begrepen officiële talen van de Unie te worden verstrekt."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Draw up the instructions, the safety information and the information set out in Annex III in a language which can be easily understood by users, as determined by the Member State concerned, and make them clear, understandable and legible.","evidenceIds":["e1"]},"exceptions":[{"text":"By derogation from Article 10(7), maintenance instructions intended for specialised personnel working for the manufacturer or the manufacturer's authorised representative need be supplied in only one of the official languages of the Union which that personnel understands (Annex III, point 1.7.4, second paragraph).","evidenceIds":["e2"]}],"limitations":["Article 10(7), last sentence, and Annex III, point 1.7.4, second paragraph, only. The other rules of Article 10(7) are in lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35. The language determined by Belgium is not archived and stays unknown.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b; one rule of Article 10(7) of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","evidenceIds":["e1"],"note":"Atomic successor: language, clarity and legibility rule."}]}
```

## lk-4cd55bfa-a31b-4b13-970f-27fb326eea82

- inputSha256: `5180f3377dd5488583f8834a0f684dc9ec7e1a0ae8fb1bbc3e915e8e1478742e`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-66e9b21b2aecce1ee3e7ffb4 (context), eu-machinery-regulation-2023-1230/p-f35c1dd7ba5047ff85262872 (cited), eu-machinery-regulation-2023-1230/p-3d5eb110efd7488dd3ad4f43 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4cd55bfa-a31b-4b13-970f-27fb326eea82","kind":"obligation","title":"Regulation (EU) 2023/1230, Annex III point 6.2: hold-to-run controls for the carrier movements of person-lifting machinery and exceptions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"De bedieningsorganen voor de in de eerste alinea bedoelde bewegingen moeten van het “hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager volledig omsloten is. Indien er geen risico bestaat dat personen of voorwerpen op de drager botsen of vallen en er geen andere risico’s verbonden zijn het laten stijgen en dalen van de drager, mogen bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, worden gebruikt in plaats van bedieningsorganen van het “hold-to-run”-type."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen te laten uitvoeren."},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-f35c1dd7ba5047ff85262872","quote":"Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4)."}],"actor":{"text":"Manufacturer of machinery or related product within the scope of the cited provision","evidenceIds":["e1"]},"action":{"text":"Make the control devices for the movements referred to in point 6.2, first paragraph (raising and lowering the carrier and, where appropriate, its other movements) of the hold-to-run type, except when the carrier is fully enclosed; controls with automatic stops at preset positions may be used instead where there is no risk of persons or objects on the carrier colliding or falling and no other risk from raising and lowering the carrier.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Machinery or related product presenting specific hazards due to the lifting of persons (Annex III chapter 6).","evidenceIds":["e3"]},{"text":"The control devices concerned are those for the movements referred to in point 6.2, first paragraph: raising and lowering the carrier and, where appropriate, making it perform other movements. The third paragraph identifies the control devices by these movements and does not limit them to the control devices that the first paragraph requires as a rule inside the carrier.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Fully enclosed carrier: hold-to-run not required.","evidenceIds":["e1"]},{"text":"Controls with automatic stops at preset positions may replace hold-to-run controls where there is no risk of persons or objects on the carrier colliding or falling and no other risk from raising and lowering the carrier.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: the movements covered are stated (controls inside the carrier for raising, lowering and other carrier movements, Annex III point 6.2, first paragraph) and the chapter 6 scope is added; the two exceptions are stated separately.","LR5 improvement 2026-12-26: the hold-to-run rule is stated for the control devices for the movements referred to in point 6.2, first paragraph (raising, lowering and, where appropriate, other carrier movements), as the third paragraph identifies them, without limiting it to the control devices located in the carrier."]}
```

## lk-5f1be6f7-c108-483e-bd34-07280ebf60ad

- inputSha256: `420fce7f56a24c2f78223349c659cb840254636bd8048f43393e97642125e63b`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-c29bf470229fe4df0787f386 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2d2b5e550fd4aa1f77c7d719 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8eb248211980f1f29b602aba (context), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (cited), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f1be6f7-c108-483e-bd34-07280ebf60ad","kind":"obligation","title":"Flemish decree of 20 December 2013 on exceptional transport, arts. 8-9: the traffic coordinator, designated in writing by name by the user, has the general lead of the convoy, takes all measures needed for the journey to go well and gives directions to the drivers of the other convoy vehicles, with the escorts working under those directions; the coordinator follows the route and the permit conditions, reports in time to the road manager obstacles to be removed for the passage, checks before departure that the vehicles and convoy meet the administrative provisions of the permit and the decree and, except for weighing, that the vehicles' technical characteristics match the permit, and the departure signal may be given only once those conditions are met","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"Hij wordt met naam en toenaam schriftelijk aangeduid door de gebruiker."},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden."},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Met uitzondering van het wegen van de massa's controleert de verkeersco"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld."},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"rdinator heeft de algemene leiding van het konvooi."},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"rdinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit."},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"rdinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning."},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"Hij treft alle maatregelen die nodig zijn voor het goede verloop van de tocht. Hij geeft richtlijnen aan de bestuurders van de andere voertuigen van het konvooi."},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"De begeleider werkt volgens de richtlijnen van de verkeerscoördinator."},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5735a62f2d011337dc9263ea","quote":"In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet"},{"id":"e13","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;"}],"actor":{"text":"The user of the exceptional transport (written designation of the traffic coordinator) and the traffic coordinator, the escort who leads the exceptional transport (art. 1, 5°); the escorts work under the coordinator's directions.","evidenceIds":["e1","e13","e11"]},"action":{"text":"Designate the traffic coordinator in writing by name; the coordinator leads the convoy, takes the measures needed, instructs the other drivers, follows the route and permit conditions, reports obstacles to the road manager in time and carries out the pre-departure checks.","evidenceIds":["e1","e7","e10","e2","e8","e3","e9"]},"conditions":[{"text":"Before departure the coordinator checks that vehicles and convoy meet the administrative provisions of the permit and the decree and, except for weighing the masses, that the technical characteristics match the permit.","evidenceIds":["e8","e3","e9"]},{"text":"The departure signal may be given only once those pre-departure conditions are met.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 12 § 1: by way of derogation from arts. 8-11 (and art. 7 except § 2, first paragraph, 5° to 7°), an agricultural vehicle meeting the cumulative conditions of art. 12 § 1 may be signalled by a single warning vehicle only.","evidenceIds":["e12"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Several quotes start just after the 'ö' of 'verkeerscoördinator'; each occurs in the archived text.","The coordinator's and escorts' duty to watch over the journey and their powers to regulate traffic (art. 10) are a separate rule in lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912. Recognition of the coordinator (art. 11) is not covered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-26: split by actor. The user's written designation of the traffic coordinator (art. 8, second sentence) and the coordinator's own duties under arts. 8-9 are now lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a and lk-f4724431-01e4-42e8-a562-402138445be0; this record is kept unchanged as history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b019e1cd-6ca3-451a-a384-eb3c3f0b16ef","evidenceIds":["e1","e2","e3","e4","e7","e8","e9"],"note":"Successor holding the arts. 8-9 designation and duties of the traffic coordinator of the compound original, from the same archived text."}],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the user's duty to designate the traffic coordinator in writing by name with the coordinator's own duties under arts. 8-9, different actors. Original meaning and history are kept unchanged.","successorIds":["lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a","lk-f4724431-01e4-42e8-a562-402138445be0"]}}
```

## lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a

- inputSha256: `c90106aca47f37c84d330b00e401d3bc0df1901c67d7939773e06a63f866508d`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-c29bf470229fe4df0787f386 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2d2b5e550fd4aa1f77c7d719 (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (context), flemish-exceptional-transport-road-protection-decree-2013/p-d29ffd2058d82c605b74d2fb (context), flemish-exceptional-transport-road-protection-decree-2013/p-fffbe15065f518d591668aab (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (cited), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context)

```json
{"schemaVersion":"1.2.0","kind":"obligation","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"id":"lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a","title":"Flemish decree of 20 December 2013 on exceptional transport, art. 8: the user of the exceptional transport designates the traffic coordinator, who has the general lead of the convoy, in writing by name","evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"Hij wordt met naam en toenaam schriftelijk aangeduid door de gebruiker."},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"De verkeerscoördinator heeft de algemene leiding van het konvooi."},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;"},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Eén begeleidingsvoertuig met verkeerscoördinator is noodzakelijk als het uitzonderlijk voertuig voldoet aan minstens een van de volgende voorwaarden"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Twee begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-fffbe15065f518d591668aab","quote":"Drie begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5735a62f2d011337dc9263ea","quote":"In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet"}],"actor":{"text":"The user (gebruiker) of the exceptional transport.","evidenceIds":["e1"]},"action":{"text":"Designate the traffic coordinator, who has the general lead of the convoy, in writing and by name.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The person designated is the traffic coordinator, the escort who leads the exceptional transport (art. 1, 5°). Art. 7 §§ 1-3 require one, two or three escort vehicles, one of them with a traffic coordinator, for the exceptional transports they list.","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Art. 12 § 1: by way of derogation from arts. 8-11 (and art. 7 except § 2, first paragraph, 5° to 7°), an agricultural vehicle meeting the cumulative conditions of art. 12 § 1 may be signalled by a single warning vehicle only.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","The archived decree does not define 'gebruiker' (user). The decree of 3 May 2013 on the protection of road infrastructure in special road transport, under which this decree was adopted, is not archived.","Art. 8 states no deadline or further form for the designation beyond writing and name.","The coordinator's own duties under arts. 8-9 are in lk-f4724431-01e4-42e8-a562-402138445be0; the art. 7 escort thresholds are in lk-1d59f05b-95ca-4b50-ad9b-47d8c304402f; the art. 10 duty and powers of the coordinator or escort are in lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912. Recognition of the coordinator (art. 11) is not covered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-26: new record split from lk-5f1be6f7-c108-483e-bd34-07280ebf60ad; the user's written designation of the traffic coordinator (art. 8, second sentence) has a different actor from the coordinator's own duties under arts. 8-9."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5f1be6f7-c108-483e-bd34-07280ebf60ad","evidenceIds":["e1","e2"],"note":"Successor holding the user's art. 8 duty to designate the traffic coordinator in writing by name, from the same archived text."}]}
```

## lk-6da20170-bc70-4c2d-9865-9eb41762a97c

- inputSha256: `5f56e49582c7b88a23705d1cb77fcbd434ab031d42f934dfd7895c4873435cb6`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6da20170-bc70-4c2d-9865-9eb41762a97c","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 10(7), points (a) to (c): where the instructions are provided in digital format, the manufacturer indicates how to access them, makes them printable, downloadable and storable, and keeps them online for the expected lifetime and at least ten years","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben."},{"id":"e2","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;"},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;"},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e2"]},"action":{"text":"(a) Indicate on the machinery or related product or, where that is not possible, on its packaging or in an accompanying document how the digital instructions can be accessed; (b) make the instructions available in a format that enables the user to print, download and save them on an electronic device so that they can be consulted at any time, in particular during a failure of the product, also where the instructions are integrated in the product's software; (c) make the instructions accessible online for the expected lifetime of the product and for at least ten years after it is placed on the market.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Applies where the manufacturer provides the instructions in digital format, which Article 10(7), first paragraph, permits.","evidenceIds":["e1","e2"]}],"limitations":["Article 10(7), second paragraph, points (a) to (c), only. The other rules of Article 10(7) are in lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b; one rule of Article 10(7) of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","evidenceIds":["e2","e3","e4","e5"],"note":"Atomic successor: duties of the digital-format route, Article 10(7) points (a) to (c)."}]}
```

## lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7

- inputSha256: `1bc249945df564ce624790c102e66866081f92ab30f7e2945473c8f2606b297f`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 10(7), first paragraph: the manufacturer ensures that machinery or a related product is accompanied by the Annex III instructions and information, which clearly describe the product model; the instructions may be digital","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Ensure that the machinery or related product is accompanied by the instructions and information set out in Annex III; the instructions and information must give a clear description of the product model to which they relate. The instructions may be provided in digital format.","evidenceIds":["e1"]},"limitations":["Article 10(7), first paragraph, only. The other rules of Article 10(7) are in lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e. The content requirements of Annex III are not stated here.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b; one rule of Article 10(7) of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","evidenceIds":["e1"],"note":"Atomic successor: base duty of Article 10(7), first paragraph."}]}
```

## lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3

- inputSha256: `b6f961635db6556842a19dc179758d6b9f26d6c6031e1c057e36c4959e6cfe5f`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-7eb5932ddcbf0dae8a0629f9 (cited), eu-machinery-directive-2006-42/p-34ccaa1c6d3a6e580c6718e7 (cited), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context), eu-machinery-directive-2006-42/p-7e8f0b6a9500190c8da4313d (context), eu-machinery-directive-2006-42/p-62d69c2fe0bee7b26a22ae0a (context), eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (cited), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (context), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3","kind":"obligation","title":"Directive: pesticide machinery application rate adjustment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-34ccaa1c6d3a6e580c6718e7","quote":"De machines moeten uitgerust zijn met een voorziening waarmee de dosering gemakkelijk, precies en betrouwbaar kan worden ingesteld."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7eb5932ddcbf0dae8a0629f9","quote":"„Machines voor de toepassing van pesticiden”: machines die specifiek bedoeld zijn voor de toepassing van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009"},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt."},{"id":"e4","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b8f648b0edf8a653a62b4d25","quote":"Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e7","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e8","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of pesticide application machinery.","evidenceIds":["e1"]},"action":{"text":"Equip machinery with a device for easy, precise and reliable adjustment of the dose.","evidenceIds":["e1"]},"conditions":[{"text":"The machinery is machinery for pesticide application: machinery specifically intended for the application of plant protection products within the meaning of Article 2(1) of Regulation (EC) No 1107/2009 (Annex I point 2.4.1).","evidenceIds":["e2"]},{"text":"The requirement applies only where the hazard concerned exists when the machinery is used as intended by the manufacturer or its authorised representative, or in foreseeable abnormal conditions (Annex I, general principle 2).","evidenceIds":["e3"]}],"exceptions":[{"text":"Where, given the state of the art, the objective cannot be met, the machinery must be designed and constructed to approach it as far as possible (Annex I, general principle 3).","evidenceIds":["e4"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day (Article 54).","evidenceIds":["e5","e6"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Manufacturer design duty for machinery placed on the market or put into service under Directive 2006/42/EC; it is not a duty of the buyer or user of the machinery. The Belgian transposition of the Directive is not archived and is not verified here. The corresponding requirement of Annex III to Regulation (EU) 2023/1230 is not identified in this record. No executable rule.","LR5 improvement 2026-12-26: added the scope definition of Annex I point 2.4.1 and general principle 2 as conditions and general principle 3 as an exception; added the end of application of the Directive (repealed with effect from 20 January 2027 by Regulation (EU) 2023/1230, art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation; the role limitation now states that this is not a buyer or user duty and that the Belgian transposition is not archived."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Annex I point 2.4 was inserted by Directive 2009/127/EC (marked M2 in the archived consolidation). That amending directive is not archived, so the date from which point 2.4 applies is not verified here. The Belgian transposition is not archived either."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e5","e6","e8"],"note":"Exclusive: the last day is 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2)) and applies from that date (Article 54). The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-26"}}
```

## lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35

- inputSha256: `eb911ad204ef563197bdc892c05f909fa5d204fd74eab9b34a7b9f56284efb1c`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (context), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (cited), eu-machinery-regulation-2023-1230/p-817127f1b6d13ffc79ccd89e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35","kind":"obligation","title":"Regulation (EU) 2023/1230, Article 10(7): for machinery or related products intended for, or reasonably foreseeably used by, non-professional users, the manufacturer supplies on paper the safety information essential to put the product into service and use it safely","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ba72fc77938e68cf91a9bcc3","quote":"In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Supply on paper the safety information that is essential to put the machinery or related product into service and to use it in a safe manner.","evidenceIds":["e1"]},"conditions":[{"text":"The machinery or related product is intended for non-professional users or, under reasonably foreseeable conditions, is likely to be used by non-professional users, even if not intended for them.","evidenceIds":["e1"]}],"limitations":["Article 10(7), third paragraph, only. The other rules of Article 10(7) are in lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule.","LR5 improvement 2026-12-26: split from lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b; one rule of Article 10(7) of Regulation (EU) 2023/1230 per record, quotations re-checked against the archived text.","Research proposition, not validated; archived wording only (EUR-Lex consolidated text, not the authentic Official Journal text). Verify scope, role, applicable version and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b","evidenceIds":["e1"],"note":"Atomic successor: paper safety information for products used by non-professional users."}]}
```

## lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3

- inputSha256: `f33085560a5cf721769476c08a17f40a59fc91594a456d4f148ed03afdd8b40b`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-34ccaa1c6d3a6e580c6718e7 (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (cited), eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (context), eu-machinery-directive-2006-42/p-7e8f0b6a9500190c8da4313d (context), eu-machinery-directive-2006-42/p-7eb5932ddcbf0dae8a0629f9 (cited), eu-machinery-regulation-2023-1230/p-58f086783b2cfe1429105f78 (context), eu-machinery-regulation-2023-1230/p-26ead602469a1923ba8f064a (cited), eu-machinery-regulation-2023-1230/p-bd60525390b43d8906f5cfe8 (cited), eu-machinery-regulation-2023-1230/p-ab77056e3d31317fb839b4f1 (context), eu-machinery-regulation-2023-1230/p-a06daab11490f2b92f419673 (cited), eu-machinery-regulation-2023-1230/p-675aef8eeba53e2d08597e00 (context), eu-machinery-regulation-2023-1230/p-db41a88cfdc049dcde96a703 (context), eu-machinery-regulation-2023-1230/p-134b4650c569fd5d76d35979 (cited), eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3","kind":"obligation","title":"Directive: pesticide machinery calibration and maintenance instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e3a40ed350dc690956c1f770","quote":"specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;"},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7eb5932ddcbf0dae8a0629f9","quote":"„Machines voor de toepassing van pesticiden”: machines die specifiek bedoeld zijn voor de toepassing van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009"},{"id":"e3","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-26ead602469a1923ba8f064a","quote":"Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken."},{"id":"e4","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a06daab11490f2b92f419673","quote":"Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ ."},{"id":"e5","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-bd60525390b43d8906f5cfe8","quote":"De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden."},{"id":"e6","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-134b4650c569fd5d76d35979","quote":"Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)"}],"actor":{"text":"Manufacturer of pesticide application machinery","evidenceIds":["e1"]},"action":{"text":"Specify calibration, daily maintenance, winter preparation and other checks necessary for correct operation in the instructions.","evidenceIds":["e1"]},"conditions":[{"text":"The machinery is machinery for pesticide application: machinery specifically intended for the application of plant protection products within the meaning of Article 2(1) of Regulation (EC) No 1107/2009 (Annex I point 2.4.1).","evidenceIds":["e2"]}],"timing":[{"text":"The Directive applies up to and including 19 January 2027. Regulation (EU) 2023/1230 repeals it with effect from 20 January 2027 (Article 51(2)) and applies in general from that day (Article 54).","evidenceIds":["e3","e4"]},{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with the Directive before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer duty on the content of the instructions for machinery placed on the market or put into service under Directive 2006/42/EC. It does not itself oblige the buyer or user to calibrate or check the machine, and it sets no interval. The professional user's own duty to calibrate and technically check application equipment regularly is a separate national rule (royal decree of 19 March 2013 on the sustainable use of plant protection products, art. 25; lk-df3eb193-1062-4d05-a58a-60b12efc2ff6); the mandatory inspection of sprayers under the royal decree of 13 March 2011 is not archived. The Belgian transposition of the Directive is not archived and is not verified here. The corresponding requirement of Annex III to Regulation (EU) 2023/1230 is not identified in this record. No executable rule.","LR5 improvement 2026-12-26: added the scope definition of Annex I point 2.4.1 as a condition; added the end of application of the Directive (repealed with effect from 20 January 2027 by Regulation (EU) 2023/1230, art. 51(2); Regulation applicable from that date, art. 54; art. 52(1) for products placed on the market before then) as timing claims and legalValidity, quoted from the archived Regulation; the role limitation now separates the manufacturer's instruction duty from the user's calibration and inspection duties and states that the Belgian transposition is not archived."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Annex I point 2.4 was inserted by Directive 2009/127/EC (marked M2 in the archived consolidation). That amending directive is not archived, so the date from which point 2.4 applies is not verified here. The Belgian transposition is not archived either."},"applicationUntil":{"status":"KNOWN","value":"2027-01-20","evidenceIds":["e3","e4","e6"],"note":"Exclusive: the last day is 19 January 2027. Regulation (EU) 2023/1230 repeals Directive 2006/42/EC with effect from 20 January 2027 (Article 51(2)) and applies from that date (Article 54). The date is the corrected one: the archived consolidation marks it C1, for the corrigendum in OJ L 169 of 4 July 2023, p. 35."},"transitional":[{"text":"Member States may not impede the making available on the market of products placed on the market in accordance with Directive 2006/42/EC before 20 January 2027 (Regulation (EU) 2023/1230, Article 52(1)).","evidenceIds":["e5"]}],"verifiedOn":"2026-12-26"}}
```

## lk-f4724431-01e4-42e8-a562-402138445be0

- inputSha256: `d64a91b325e5b2b6330b6e7d85db2eddbf43a4046633520ba92faa284c70417a`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-622e3560f43484b167742bcf (context), flemish-exceptional-transport-road-protection-decree-2013/p-c29bf470229fe4df0787f386 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-2d2b5e550fd4aa1f77c7d719 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8eb248211980f1f29b602aba (context), flemish-exceptional-transport-road-protection-decree-2013/p-1c6865e04b44c6768b848751 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5a7eee1e83fc36bc7bc9a389 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-4c3203adb749151dfa997634 (context), flemish-exceptional-transport-road-protection-decree-2013/p-8db9db0dceb81639ba56fbd9 (context), flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (cited), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (context)

```json
{"schemaVersion":"1.2.0","kind":"obligation","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"id":"lk-f4724431-01e4-42e8-a562-402138445be0","title":"Flemish decree of 20 December 2013 on exceptional transport, arts. 8-9: the traffic coordinator has the general lead of the convoy, takes all measures needed for the journey to go well and gives directions to the drivers of the other convoy vehicles, with the escorts working under those directions; the coordinator follows the route and the permit conditions, reports in time to the road manager obstacles to be removed for the passage, checks before departure that the vehicles and convoy meet the administrative provisions of the permit and the decree and, except for weighing, that the vehicles' technical characteristics match the permit, and the departure signal may be given only once those conditions are met","evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"De verkeerscoördinator heeft de algemene leiding van het konvooi."},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"Hij treft alle maatregelen die nodig zijn voor het goede verloop van de tocht. Hij geeft richtlijnen aan de bestuurders van de andere voertuigen van het konvooi."},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-c29bf470229fe4df0787f386","quote":"De begeleider werkt volgens de richtlijnen van de verkeerscoördinator."},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"De verkeerscoördinator is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden."},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Voor het vertrek gaat de verkeerscoördinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit."},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Met uitzondering van het wegen van de massa's controleert de verkeerscoördinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning."},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-2d2b5e550fd4aa1f77c7d719","quote":"Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld."},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5a7eee1e83fc36bc7bc9a389","quote":"verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;"},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-5735a62f2d011337dc9263ea","quote":"In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet"}],"actor":{"text":"The traffic coordinator, the escort who leads the exceptional transport (art. 1, 5°).","evidenceIds":["e8","e1"]},"action":{"text":"Lead the convoy, take the measures needed for the journey to go well, give directions to the drivers of the other convoy vehicles, follow the route and the permit conditions, report in time to the road manager obstacles to be removed for the passage, and carry out the pre-departure checks.","evidenceIds":["e1","e2","e4","e5","e6"]},"conditions":[{"text":"Before departure the coordinator checks that vehicles and convoy meet the administrative provisions of the permit and the decree and, except for weighing the masses, that the vehicles' technical characteristics match the permit.","evidenceIds":["e5","e6"]},{"text":"The departure signal may be given only once those pre-departure conditions are met.","evidenceIds":["e7"]},{"text":"The escorts work according to the coordinator's directions.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 12 § 1: by way of derogation from arts. 8-11 (and art. 7 except § 2, first paragraph, 5° to 7°), an agricultural vehicle meeting the cumulative conditions of art. 12 § 1 may be signalled by a single warning vehicle only.","evidenceIds":["e9"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","The user's written designation of the coordinator (art. 8, second sentence) is in lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a. The coordinator's and escorts' duty to watch over the journey and their powers to regulate traffic (art. 10) are in lk-5a22ab92-b7ca-43ce-b3ea-bae05c802912. Recognition of the coordinator (art. 11) is not covered.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-26: new record split from lk-5f1be6f7-c108-483e-bd34-07280ebf60ad; holds the traffic coordinator's duties under arts. 8-9, without the user's designation duty, which has a different actor."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5f1be6f7-c108-483e-bd34-07280ebf60ad","evidenceIds":["e1","e2","e4","e5","e6","e7"],"note":"Successor holding the traffic coordinator's arts. 8-9 duties, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (context by lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
Artikel 10
Verplichtingen van fabrikanten van machines en verwante producten
1.
Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Voordat zij een machine of verwant product in de handel brengen of in bedrijf stellen, stellen fabrikanten de in bijlage IV, deel A, beschreven technische documentatie op en voeren zij de in artikel 25 bedoelde relevante conformiteitsbeoordelingsprocedure uit of laten deze uitvoeren.
Wanneer door middel van die conformiteitsbeoordelingsprocedure is aangetoond dat de machine of het verwante product voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage III, stellen de fabrikanten overeenkomstig artikel 21 de EU-conformiteitsverklaring op en brengen zij overeenkomstig artikel 24 de CE-markering aan.
3.
De fabrikanten houden de technische documentatie en de EU-conformiteitsverklaring gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
De fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van machines of verwante producten die in serie worden geproduceerd met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de machine of het verwante product en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om een machine of verwant product conform te verklaren.
Indien dit rekening houdend met de risico’s van machines of verwante producten passend wordt geacht, voeren fabrikanten ter bescherming van de gezondheid en veiligheid van de gebruikers steekproeven uit op machines of verwante producten die op de markt worden aangeboden en onderzoeken zij de resultaten hiervan. Zo nodig houden fabrikanten een register bij van klachten, niet-conforme machines of verwante producten en teruggeroepen machines of verwante producten en houden zij de distributeurs op de hoogte van de controle hiervan.
5.
De fabrikanten zorgen ervoor dat op de machines of verwante producten die zij in de handel brengen of in bedrijf stellen, minstens een aanduiding van de machine of het model van het verwante product, de serie of het type, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, en elk bestaand partij- of serienummer, dan wel ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de machine of het verwante product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de machine of het verwante product gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de machine of het verwante product, of wanneer dit niet mogelijk is, op de verpakking of in een bij de machine of het verwante product gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de gebruikers en markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben.
Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (cited by lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-87d47b3f-9dcc-4261-9c5d-c3e3cfa52ac7, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;
c)
de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht.
Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier.
In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken.
De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III.
De digitale EU-conformiteitsverklaring wordt online toegankelijk gemaakt gedurende de verwachte levensduur van de machine of het verwante product en in elk geval gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte of in bedrijf gestelde machine of een door hen in de handel gebracht of in bedrijf gesteld verwant product niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die machine of dat verwante product in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de machine of het verwante product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de machine of het verwante product op de markt hebben aangeboden of in bedrijf hebben gesteld hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle getroffen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s van de machine die of het verwante product dat zij in de handel hebben gebracht of in bedrijf hebben gesteld, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-817127f1b6d13ffc79ccd89e (context by lk-18ae5e93-3887-42d7-a356-7dfb2c2eb21b, lk-2009f4c9-41e5-43dd-a6fe-7ea808ebaa35, lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e, lk-6da20170-bc70-4c2d-9865-9eb41762a97c, lk-d858075e-f09a-4957-bc0d-c1ccd26b6e35)

```text
Artikel 11
Verplichtingen van fabrikanten van niet voltooide machines
1.
Wanneer fabrikanten een niet voltooide machine in de handel brengen, waarborgen zij dat deze overeenkomstig de relevante essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Alvorens niet voltooide machines in de handel te brengen, stellen fabrikanten de in bijlage IV, deel B, beschreven technische documentatie op.
Wanneer in de in bijlage IV, deel B, beschreven technische documentatie is aangetoond dat een niet voltooide machine voldoet aan de relevante essentiële veiligheids- en gezondheidseisen van bijlage III, stellen fabrikanten de EU-inbouwverklaring op overeenkomstig artikel 22.
3.
De fabrikanten houden de technische documentatie en de EU-inbouwverklaring gedurende ten minste tien jaar nadat de niet voltooide machine in de handel is gebracht ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante essentiële gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
Fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van een in serie geproduceerde niet voltooide machine met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de niet voltooide machine en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om de conformiteit van een niet voltooide machine te verklaren of te verifiëren.
5.
De fabrikanten zorgen ervoor dat op de niet voltooide machines die zij in de handel brengen, minstens een aanduiding van de niet voltooide machine, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, het model en de serie of het type en elk bestaand partij- of serienummer, dan wel een ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de niet voltooide machine niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de niet voltooide machine gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de niet voltooide machine, of wanneer dit niet mogelijk is, op de verpakking of in een bij de niet voltooide machine gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de persoon die de niet voltooide machine in een machine inbouwt, en de markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
Fabrikanten zorgen ervoor dat de niet voltooide machine vergezeld gaat van de montagehandleiding in bijlage XI.
De montagehandleiding mag door de fabrikant worden verstrekt in digitaal formaat.
Wanneer de montagehandleiding wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-35b3a89282b7c75593232f15 (context by lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e)

```text
Nadat de energietoevoer is onderbroken, moet de in de stroomkringen van de machine of het verwante product resterende of opgeslagen energie kunnen worden afgevoerd zonder dat daarbij risico voor personen ontstaat.
In afwijking van het voorschrift dat in bovenstaande alinea’s is neergelegd, mogen bepaalde stroomkringen aangesloten blijven op hun energiebron, bijvoorbeeld om bepaalde onderdelen op hun plaats te houden, bepaalde informatie te behouden of inwendige gedeelten te verlichten. In dit geval moeten speciale maatregelen worden getroffen om de veiligheid van de bediener te waarborgen.
1.6.4. Ingreep door de bediener
Machines en verwante producten moeten zodanig zijn ontworpen, gebouwd en uitgerust dat de bediener slechts in beperkte mate hoeft in te grijpen. Wanneer de bediener toch moet ingrijpen, moet de ingreep gemakkelijk en veilig kunnen verlopen.
1.6.5. Reiniging van inwendige delen
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat de inwendige delen ervan die voorheen gevaarlijke stoffen of mengsels bevatten, kunnen worden gereinigd zonder dat de inwendige delen betreden hoeven te worden; eventuele blokkering moet ook van buitenaf kunnen worden verholpen. Indien het betreden van de inwendige delen onvermijdelijk is, moeten de machines en verwante producten zodanig zijn ontworpen en gebouwd dat zij op een veilige manier kunnen worden gereinigd.
1.7. Informatie
1.7.1. Informatie en waarschuwingen op machines en verwante producten
Informatie en waarschuwingen op machines en verwante producten moeten bij voorkeur worden verstrekt in de vorm van gemakkelijk te begrijpen symbolen of pictogrammen.
Schriftelijke of verbale informatie en waarschuwingen moeten worden gesteld in een taal die de gebruikers gemakkelijk verstaan, zoals bepaald door de betrokken lidstaat.
1.7.1.1. Informatie en informatiesystemen
De informatie die nodig is voor de bediening van machines en verwante producten, moet in een ondubbelzinnige en gemakkelijk te begrijpen vorm worden verstrekt. Deze informatie mag niet zo uitgebreid zijn dat te hoge eisen aan de bediener worden gesteld.
Beeldschermen en andere interactieve middelen die bestemd zijn voor communicatie tussen de bediener en de machine of het verwante product, moeten gemakkelijk te begrijpen en te gebruiken zijn.
1.7.1.2. Waarschuwingssystemen
Indien de gezondheid of veiligheid van personen in gevaar kan komen als gevolg van de gebrekkige werking van machines of verwante producten die zonder toezicht werken, moeten die machines en verwante producten zijn uitgerust met een inrichting die een passend geluids- of lichtsignaal afgeeft.
Indien machines of verwante producten zijn uitgerust met een waarschuwingssysteem, moeten de signalen die daardoor worden afgegeven ondubbelzinnig zijn en gemakkelijk kunnen worden opgemerkt. De bediener moet te allen tijde kunnen nagaan of deze waarschuwingssystemen naar behoren functioneren.
De voorschriften van de specifieke rechtshandelingen van de Unie inzake kleuren en veiligheidssignalen moeten in acht worden genomen.
1.7.2. Waarschuwing voor restrisico’s
Indien er ondanks de maatregelen die eigen zijn aan een veilig ontwerp en de genomen en aanvullende beschermingsmaatregelen risico’s blijven bestaan, moet in de nodige waarschuwingen en waarschuwingssystemen worden voorzien.
1.7.3. Markeringen op machines en verwante producten
```

### eu-machinery-regulation-2023-1230 p-fc0343e1d78d56eeb3976817 (cited by lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e)

```text
In aanvulling op de in de artikelen 10 en 24 vastgestelde markeringseisen moeten op machines en verwante producten zichtbare, duidelijk leesbare en onuitwisbare markeringen worden aangebracht.
Machines en verwante producten die onder de hoofdstukken 2 tot en met 6 van deze bijlage vallen, moeten ook overeenkomstig de in die hoofdstukken vastgestelde aanvullende eisen worden gemarkeerd.
Indien een machine of verwant product is ontworpen en gebouwd om gebruikt te worden in een omgeving met ontploffingsgevaar, moet dit eveneens worden vermeld.
Op machines en verwante producten moet bovendien volledige informatie worden vermeld over het type machine of verwant product, alsook essentiële informatie voor het veilige gebruik ervan. Deze informatie is onderworpen aan de in punt 1.7.1 opgenomen eisen.
Indien tijdens het gebruik van een machine of verwant product een onderdeel moet worden verplaatst met behulp van hijs- of hefwerktuigen, moet de massa van dit onderdeel leesbaar, onuitwisbaar en ondubbelzinnig worden aangegeven.
1.7.4. Gebruiksaanwijzing
In aanvulling op de in artikel 10, lid 7, vastgestelde verplichtingen moet een gebruiksaanwijzing worden opgesteld, zoals hieronder uiteengezet.
In afwijking van artikel 10, lid 7, hoeven onderhoudsinstructies die bestemd zijn voor gespecialiseerd personeel dat voor de fabrikant of de gemachtigde van de fabrikant werkt, slechts in één van de door dat personeel begrepen officiële talen van de Unie te worden verstrekt.
1.7.4.1. Algemene beginselen voor de opstelling van de gebruiksaanwijzing
a)
In de inhoud van de gebruiksaanwijzing mag niet alleen worden uitgegaan van het beoogde gebruik van machines en verwante producten, maar moet tevens rekening worden gehouden met elk redelijkerwijs voorzienbaar verkeerd gebruik daarvan.
b)
Indien machines of verwante producten bestemd zijn voor gebruik door niet-professionele bedieners, moet bij de formulering en presentatie van de gebruiksaanwijzing rekening worden gehouden met het algemene opleidingsniveau en inzicht dat redelijkerwijs van deze bedieners kan worden verwacht.
1.7.4.2. Inhoud van de gebruiksaanwijzing
1. De gebruiksaanwijzing moet, indien van toepassing, ten minste de volgende informatie bevatten:
a)
de firmanaam en het volledige adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant;
b)
de typeaanduiding van de machine of het verwante product als aangegeven op de machine of het verwante product zelf, met uitzondering van het serienummer (zie punt 1.7.3);
c)
```

### eu-machinery-regulation-2023-1230 p-5bb257bcd368534227ab6449 (context by lk-2cfe919f-de8f-468e-abd1-19f2d39c3b5e)

```text
de EU-conformiteitsverklaring of het internetadres of de machineleesbare code waar de EU-conformiteitsverklaring kan worden geraadpleegd, overeenkomstig artikel 10, lid 8;
d)
een algemene beschrijving van de machine of het verwante product;
e)
de tekeningen, schema’s, beschrijvingen en toelichtingen die nodig zijn om de machine of het verwante product te gebruiken, te onderhouden en te repareren, en om de correcte werking ervan te controleren;
f)
een beschrijving van de werkplek(ken) die de bedieners naar alle waarschijnlijkheid zullen innemen;
g)
een beschrijving van het beoogde gebruik van de machine of het verwante product;
h)
waarschuwingen betreffende te ontraden gebruik dat, naar uit ervaring is gebleken, van de machine of het verwante product kan worden gemaakt;
i)
instructies voor de montage, installatie en aansluiting van de machine of het verwante product, met inbegrip van tekeningen, schema’s en bevestigingsmiddelen, alsmede de aanduiding van het chassis of de installatie waarop de machine of het verwante product moet worden gemonteerd;
j)
instructies voor een zodanige installatie en montage dat geluid of trillingen worden beperkt;
k)
instructies voor de inbedrijfstelling en het gebruik van de machine of het verwante product, en zo nodig instructies voor de opleiding van bedieners;
l)
informatie over de restrisico’s die ondanks de geïntegreerde veiligheid bij ontwerp en de genomen en aanvullende beschermingsmaatregelen blijven bestaan;
m)
```

### eu-machinery-regulation-2023-1230 p-66e9b21b2aecce1ee3e7ffb4 (context by lk-4cd55bfa-a31b-4b13-970f-27fb326eea82)

```text
indien nodig, een testverslag met details betreffende de statische en dynamische tests die door of voor de fabrikant zijn verricht;
e)
voor hijs- of hefmachines of verwante producten die niet in de lokalen van de fabrikant gebruiksklaar worden gemonteerd, de nodige instructies voor het nemen van de in punt 4.1.3 bedoelde maatregelen vóór de eerste inbedrijfstelling ervan.
5. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN DIE BESTEMD ZIJN VOOR GEBRUIK BIJ ONDERGRONDSE WERKZAAMHEDEN
Machines en verwante producten bestemd om bij ondergrondse werkzaamheden te worden gebruikt, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
5.1. Risico door onvoldoende stabiliteit
Wandelondersteuningen moeten zodanig zijn ontworpen en gebouwd dat bij verplaatsing ervan een goede oriëntatie mogelijk is en dat zij niet kantelen voor en tijdens het onder druk brengen en na het wegnemen van de druk. Zij moeten zijn voorzien van verankeringen voor de kopplaten van de afzonderlijke hydraulische steunbalken.
5.2. Doortocht
Wandelondersteuningen moeten personen een ongehinderde doortocht bieden.
5.3. Bedieningsorganen
De bedieningsorganen voor het versnellen en afremmen van op rails rijdende machines moeten met de hand worden bediend. Vrijgavevoorzieningen mogen echter met voetbediening zijn uitgevoerd.
De bedieningsorganen van wandelondersteuningen moeten zodanig zijn ontworpen en aangebracht dat de bedieners tijdens het schiften beschut zijn door een ter plaatse aanwezige stut. De bedieningsorganen moeten beschermd zijn tegen iedere ongewilde inschakeling.
5.4. Stoppen
Machines op rails met eigen aandrijving die bestemd zijn voor ondergrondse werkzaamheden, moeten zijn uitgerust met een vrijgavevoorziening die ingrijpt op het circuit dat de beweging van de machine bepaalt, zodat de verplaatsing wordt stopgezet wanneer de bediener de verplaatsing niet langer beheerst.
5.5. Brand
Het vereiste van punt 3.5.2, punt b), is verplicht voor machines en verwante producten die sterk ontvlambare delen bevatten.
Het remsysteem van machines en verwante producten die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, moet zodanig zijn ontworpen en geconstrueerd dat het geen vonken of brand kan veroorzaken.
Machines en verwante producten met een verbrandingsmotor die bestemd zijn om bij ondergrondse werkzaamheden te worden gebruikt, mogen uitsluitend zijn uitgerust met een motor waarbij een brandstof met lage dampspanning wordt gebruikt en waarbij elektrische vonken uitgesloten zijn.
5.6. Uitstoot van gassen
De uitstoot van uitlaatgassen van verbrandingsmotoren mag niet naar boven worden afgevoerd.
```

### eu-machinery-regulation-2023-1230 p-f35c1dd7ba5047ff85262872 (cited by lk-4cd55bfa-a31b-4b13-970f-27fb326eea82)

```text
6. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN VOOR MACHINES EN VERWANTE PRODUCTEN WAARAAN SPECIFIEKE RISICO’S IN VERBAND MET HET HEFFEN VAN PERSONEN ZIJN VERBONDEN
Machines en verwante producten waaraan specifieke risico’s in verband met het heffen of hijsen van personen verbonden zijn, moeten aan alle in dit hoofdstuk opgenomen relevante essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
6.1. Algemeen
6.1.1. Mechanische sterkte
De drager en eventuele luiken moeten zodanig ontworpen en gebouwd zijn dat zij qua ruimte en sterkte berekend zijn op het maximale aantal personen dat is toegelaten op de drager en de maximale werklast.
De in de punten 4.1.2.4 en 4.1.2.5 bepaalde gebruikscoëfficiënten voor componenten zijn niet voldoende voor machines of verwante producten die bestemd zijn voor het heffen of hijsen van personen, en moeten in de regel worden verdubbeld. Machines en verwante producten die bestemd zijn voor het heffen van personen of personen en goederen, moeten voorzien zijn van een ophangings- of ondersteuningsinrichting voor de drager die zodanig is ontworpen en gebouwd dat een aanvaardbaar algemeen veiligheidsniveau wordt gegarandeerd en dat wordt voorkomen dat de drager valt.
Wanneer de drager aan kabels of kettingen is opgehangen, zijn in de regel ten minste twee onafhankelijke kabels of kettingen vereist, elk met een eigen verankering.
6.1.2. Controle van de belasting voor machines of verwante producten die worden aangedreven door een andere krachtbron dan menskracht
De eisen van punt 4.2.2 zijn van toepassing ongeacht de waarden van de maximale werklast en het maximale kantelmoment, tenzij de fabrikant kan aantonen dat er geen risico voor overbelasting of kantelen bestaat.
6.2. Bedieningsorganen
Wanneer de veiligheidseisen niet verplichten tot andere oplossingen, moet de drager in de regel zodanig zijn ontworpen en gebouwd dat de personen in de drager beschikken over bedieningsorganen om de drager te laten stijgen en dalen en in voorkomend geval andere verplaatsingen te laten uitvoeren.
Tijdens bedrijf moeten deze bedieningsorganen voorrang hebben op alle andere bedieningsorganen voor dezelfde bewegingen, behalve op de noodstopinrichtingen.
De bedieningsorganen voor de in de eerste alinea bedoelde bewegingen moeten van het “hold-to-run”-type (waarbij de bediening moet worden aangehouden) zijn, behalve indien de drager volledig omsloten is. Indien er geen risico bestaat dat personen of voorwerpen op de drager botsen of vallen en er geen andere risico’s verbonden zijn het laten stijgen en dalen van de drager, mogen bedieningsorganen die bewegingen met automatische stilstand op van tevoren ingestelde posities mogelijk maken, worden gebruikt in plaats van bedieningsorganen van het “hold-to-run”-type.
6.3. Risico’s voor personen in of op de drager
6.3.1. Risico’s in verband met bewegingen van de drager
Machines en verwante producten voor het heffen of hijsen van personen moeten zodanig zijn ontworpen, gebouwd of uitgerust dat versnelling of vertraging van de drager geen risico voor personen oplevert.
6.3.2. Risico van het uit of van de drager vallen
De drager mag niet zodanig hellen dat er risico voor vallen van de vervoerde personen ontstaat, ook niet tijdens de bewegingen van de machine of het verwante product en drager.
Indien de drager is ontworpen om als werkplek te worden gebruikt, moet de stabiliteit ervan worden gewaarborgd en moeten gevaarlijke bewegingen worden voorkomen.
Indien de in punt 1.5.15 bedoelde maatregelen niet voldoende zijn, moet de drager zijn uitgerust met voldoende passende verankeringspunten voor het aantal personen dat zich in de drager mag bevinden. De verankeringspunten moeten sterk genoeg zijn om de persoonlijke beschermingsmiddelen tegen vallen te bevestigen.
```

### eu-machinery-regulation-2023-1230 p-3d5eb110efd7488dd3ad4f43 (context by lk-4cd55bfa-a31b-4b13-970f-27fb326eea82)

```text
Luiken in het grondvlak of het plafond of zijdeuren moeten zodanig zijn ontworpen en gebouwd dat zij niet onopzettelijk kunnen worden geopend, en dat de openingsrichting ervan het risico van vallen bij onverwacht opengaan ondervangt.
6.3.3. Risico in verband met voorwerpen die op de drager vallen
Indien het risico bestaat dat voorwerpen op de drager vallen en personen in gevaar brengen, moet de drager voorzien zijn van een beschermdak.
6.4. Machines en verwante producten die vaste stopplaatsen bedienen
6.4.1. Risico’s voor personen die zich in of op de drager bevinden
De drager moet zodanig zijn ontworpen en gebouwd dat risico’s in verband met contacten tussen personen en/of voorwerpen in of op de drager, en vaste of bewegende elementen worden voorkomen. Indien nodig moet de drager zelf daartoe volledig worden omsloten en worden uitgerust met deuren die voorzien zijn van een vergrendelingsmechanisme dat gevaarlijke bewegingen van de drager verhindert zolang de deuren niet gesloten zijn. De deuren moeten gesloten blijven wanneer de drager stopt tussen stopplaatsen en als er gevaar bestaat voor uit of van de drager vallen.
Machines en verwante producten moeten zodanig zijn ontworpen en gebouwd, en indien nodig uitgerust zijn met inrichtingen, dat onbeheerste bewegingen van de drager naar boven of naar beneden worden voorkomen. De inrichtingen moeten in staat zijn om een drager met de maximale werklast bij de voorzienbare maximumsnelheid te stoppen.
De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager.
6.4.2. Besturingssysteem bij de stopplaatsen
De bedieningsorganen bij stopplaatsen, met uitzondering van de noodinrichtingen, mogen geen bewegingen van de drager teweegbrengen wanneer:
a)
de bedieningsorganen in of op de drager worden bediend;
b)
de drager niet bij een stopplaats is.
6.4.3. Toegang tot de drager
De afschermingen bij de stopplaatsen en op de drager moeten zodanig zijn ontworpen en gebouwd dat een veilige overgang naar en van de drager wordt gewaarborgd, rekening houdend met het voorzienbare scala van goederen en personen die moeten worden gehesen of geheven.
6.5. Merktekens
Op de drager moet de noodzakelijke informatie met het oog de veiligheid zijn aangebracht, met inbegrip van:
a)
het maximumaantal personen dat in of op de drager is toegestaan;
```

### flemish-exceptional-transport-road-protection-decree-2013 p-622e3560f43484b167742bcf (context by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Onderafdeling 3. [1 Verkeerscoördinator en begeleider]1
----------
(1)<BVR 2020-10-30/20, art. 39, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-c29bf470229fe4df0787f386 (cited by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 8. De verkeerscoördinator heeft de algemene leiding van het konvooi. Hij wordt met naam en toenaam schriftelijk aangeduid door de gebruiker. Hij treft alle maatregelen die nodig zijn voor het goede verloop van de tocht. Hij geeft richtlijnen aan de bestuurders van de andere voertuigen van het konvooi.
De begeleider werkt volgens de richtlijnen van de verkeerscoördinator.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-2d2b5e550fd4aa1f77c7d719 (cited by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 9. De verkeerscoördinator is belast met het volgen van de reisweg en de voorwaarden die voorgeschreven zijn in de vergunning, en voor het tijdig melden aan de beheerder van de hindernissen die voor de doortocht van het uitzonderlijk vervoer verwijderd moeten worden.
Voor het vertrek gaat de verkeerscoördinator na of de voertuigen en het konvooi voldoen aan de administratieve bepalingen van de vergunning en dit besluit. Met uitzondering van het wegen van de massa's controleert de verkeerscoördinator in het bijzonder of de technische kenmerken van de voertuigen van het uitzonderlijk vervoer voldoen aan de kenmerken die zijn opgenomen in de vergunning.
Het vertreksein mag pas gegeven worden als al de voorwaarden, vermeld in lid 2, zijn vervuld.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8eb248211980f1f29b602aba (context by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 10. De verkeerscoördinator of begeleider waakt over het goede verloop van de tocht en geeft aan de weggebruikers de nodige aanwijzingen om de verkeersinfrastructuur te beschermen en om de doortocht van het uitzonderlijk vervoer te vergemakkelijken.
De verkeerscoördinator of begeleider is bevoegd om :
1° op kruispunten waar het verkeer niet geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten stil te leggen;
2° op kruispunten waar het verkeer geregeld wordt door verkeerslichten, het verkeer in de dwarsstraten dat door het rode licht is stilgelegd, stilstaand te houden voor de duur die het konvooi nodig heeft om het kruispunt te ontruimen;
3° tegenliggers en het verkeer dat in de rijrichting rijdt, te doen stilstaan op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;
4° het achteropkomende verkeer dat in dezelfde richting rijdt als het transport, te verhinderen om in te halen of voorbij te steken.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8db9db0dceb81639ba56fbd9 (context by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 11.[1 Een verkeerscoördinator van een konvooi als vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 1 of type 2 als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest.
Een verkeerscoördinator of een begeleider van een ander konvooi dan het konvooi, vermeld in artikel 7, § 1, van dit besluit, is erkend als begeleider uitzonderlijk vervoer type 2, als vermeld in het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, of beschikt over een gelijkwaardige erkenning uit een ander gewest.
Een begeleider of verkeerscoördinator als vermeld in het eerste en tweede lid, kan op elk moment een geldige legitimatiekaart voorleggen bij het uitvoeren van zijn activiteiten als begeleider of verkeerscoördinator.]1
----------
(1)<BVR 2020-10-30/20, art. 40, 003; Inwerkingtreding : 01-04-2022>
Afdeling 3. [1 - Specifieke voorschriften voor landbouwvoertuigen]1
----------
(1)<BVR 2020-10-30/20, art. 41, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-5735a62f2d011337dc9263ea (cited by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 12. § 1. In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet :
1° het is een uitzonderlijk voertuig als vermeld in het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport, waarvan de lengte kleiner is dan of gelijk is aan 27,00 meter, de breedte groter is dan 3,50 meter maar kleiner is dan of gelijk is aan 4,25 meter, en de hoogte en de massa's voldoen aan de bepalingen van het algemeen reglement op de politie van het wegverkeer en het technisch reglement;
2° het is een uitzonderlijk voertuig waarvan de lading uitsluitend bestaat uit een landbouwmachine of uit landbouwmaterieel.
§ 2. Het waarschuwingsvoertuig rijdt vooraan in het konvooi. Als het landbouwvoertuig echter op een weg rijdt die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor iedere rijrichting, rijdt het waarschuwingsvoertuig achteraan.
In uitzonderlijke omstandigheden mag er van het eerste lid worden afgeweken om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen.
HOOFDSTUK IV. - Afwijken van de reisweg
```

### flemish-exceptional-transport-road-protection-decree-2013 p-22a16a19c987c1fa0c7b6c80 (context by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 13. § 1. In de volgende gevallen mag afgeweken worden van de opgelegde reiswegen :
1° over een afstand van maximaal vijf kilometer in vogelvlucht tussen het werkelijke vertrekpunt en de opgelegde reisweg;
2° over een afstand van maximaal vijf kilometer in vogelvlucht tussen de opgelegde reisweg en het werkelijke eindpunt;
3° over een totale afstand van maximaal vijf kilometer via andere wegen in geval van overmacht of van een hindernis die niet te voorzien is bij de verkenning en die de doorgang van het uitzonderlijk vervoer onmogelijk maakt gedurende een periode van minimaal zes uur.
§ 2. De afwijkingen, vermeld in paragraaf 1, zijn alleen toegelaten onder de volgende voorwaarden :
1° de aslasten blijven beperkt tot 7,5 ton per meter per asgroep en de aslasten per as bedragen niet meer dan 12 ton. Een asgroep is een groep assen die minder dan 1,8 meter uit elkaar staan. In een asgroep die bestaat uit precies twee assen die minimaal 1,34 meter uit elkaar staan, mag elk van die assen echter een last hebben van maximaal 12 ton. Een individuele as mag een aslast hebben van maximaal 12 ton. De last van een asgroep wordt als volgt berekend : voor alle assen uit de groep wordt de verhouding gemaakt tussen de grootste aslast in ton per kleinste tussenafstand en de volgende as in meter. Uit al die waarden wordt de grootste waarde genomen. Die waarde moet kleiner zijn dan 7,5 ton per meter;
2° er worden geen kunstwerken overreden met een opening van meer dan 4,5 meter of waarvan de totale lengte meer dan 5 meter bedraagt;
3° verbodstekens betreffende onder meer maximale massa, maximale hoogte en maximale breedte worden gerespecteerd;
4° de maximale snelheid van het transport bedraagt 30 km per uur over het hele traject als afgeweken wordt van de opgelegde reisweg;
5° het traject wordt vooraf verkend en er wordt een schriftelijke of grafische wegbeschrijving opgemaakt;
6° het uitzonderlijk voertuig bevindt zich op de zichtbare kunstwerken zonder andere voertuigen;
7° ook op de afwijkende reisweg worden alle vergunningsvoorwaarden nageleefd. Eisen in de vergunning die strenger zijn dan de eisen, vermeld in dit artikel, blijven onverminderd gelden.
HOOFDSTUK V. - Slotbepalingen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-1c6865e04b44c6768b848751 (context by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Tekst
HOOFDSTUK 1. - Definities en categorieën van uitzonderlijke voertuigen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-5a7eee1e83fc36bc7bc9a389 (cited by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Artikel 1. In dit besluit wordt verstaan onder :
1° minister : de Vlaamse minister, bevoegd voor de openbare werken;
2° uitzonderlijk voertuig : een voertuig of een sleep waarvan de afmetingen, de eigenmassa, de massa onder de assen of de massa in beladen toestand, vanwege zijn constructie of zijn ondeelbare lading, de maxima, vermeld in het algemeen reglement op de politie van het wegverkeer en het technisch reglement, overschrijden;
3° werkdag : elke dag van de week, zaterdagen, zondagen en officiële feestdagen uitgesloten;
4° begeleidingsvoertuig : het voertuig dat een uitzonderlijk voertuig begeleidt, met uitzondering van de voertuigen van politiediensten;
5° verkeerscoördinator : de begeleider die de leiding heeft over het uitzonderlijk vervoer;
6° begeleider : de bestuurder of passagier van een begeleidingsvoertuig;
7° konvooi : het geheel van het uitzonderlijk voertuig of, in de omstandigheden, vermeld in artikel 12, de uitzonderlijke voertuigen, en de begeleidings-, ondersteunings- of waarschuwingsvoertuigen;
8° landbouwvoertuig : elk voertuig of elke sleep van twee voertuigen als vermeld in artikel 1, § 2, punt 59 tot 61 en 76 van het koninklijk besluit van 15 maart 1968, die uitsluitend gebruikt worden in het kader van een landbouwactiviteit;
9° waarschuwingsvoertuig : elke personenauto, auto voor dubbelgebruik of lichte vrachtauto als vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968, die een landbouwvoertuig als vermeld in artikel 12, signaleren;
10° technisch reglement : het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen en de aanpassingen ervan;
11° algemeen reglement op de politie van het wegverkeer : het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg en de daaruit volgende toepassingsbesluiten.
```

### flemish-exceptional-transport-road-protection-decree-2013 p-4c3203adb749151dfa997634 (context by lk-5f1be6f7-c108-483e-bd34-07280ebf60ad, lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a, lk-f4724431-01e4-42e8-a562-402138445be0)

```text
Art. 2.§ 1. De uitzonderlijke voertuigen bestaan uit de volgende vier categorieën uitzonderlijke voertuigen :
1° categorie 1, waarvan de voertuigen voldoen aan de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is kleiner dan of gelijk aan 19,00 meter;
b) de lengte van een sleep [1 of een gelede bus]1 is kleiner dan of gelijk aan 27,00 meter;
c) de breedte is kleiner dan of gelijk aan 3,50 meter;
d) de hoogte en massa voldoen aan bepalingen van het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968;
2° categorie 2, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 19,00 meter en kleiner dan of gelijk aan 22,00 meter;
b) de lengte van een sleep is groter dan 27,00 meter en kleiner dan of gelijk aan 30,00 meter;
c) de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,25 meter;
d) de hoogte overschrijdt de grenzen, vermeld in het koninklijk besluit van 1 december 1975 en het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 4,50 meter;
e) de massa overschrijdt de grenzen, bepaald in het koninklijk besluit van 15 maart 1968, en is kleiner dan of gelijk aan 90,000 ton;
3° categorie 3, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 22,00 meter en kleiner dan of gelijk aan 28,00 meter;
b) de lengte van een sleep is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;
c) de breedte is groter dan 4,25 meter en kleiner dan of gelijk aan 5,00 meter;
d) de hoogte is groter dan 4,50 meter en kleiner dan of gelijk aan 4,80 meter;
e) de massa is groter dan 90,000 ton en kleiner dan of gelijk aan 120,000 ton;
4° categorie 4, waarvan de voertuigen voldoen aan minstens een van de volgende voorwaarden :
a) de lengte van een enkelvoudig voertuig is groter dan 28,00 meter;
```

### flemish-exceptional-transport-road-protection-decree-2013 p-d29ffd2058d82c605b74d2fb (context by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a)

```text
Art. 6/1. [1 In de gevallen en onder de voorwaarden, vermeld in artikel 7 van dit besluit, mag de begeleiding van het uitzonderlijk vervoer alleen worden uitgevoerd door een onderneming die voldoet aan al de volgende voorwaarden:
1° ze is erkend als begeleidingsonderneming uitzonderlijk vervoer conform het besluit van de Vlaamse Regering van 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer of beschikt over een gelijkwaardige erkenning uit een ander gewest;
2° ze werkt met begeleiders die een erkenning begeleider uitzonderlijk vervoer hebben conform het voormelde besluit of een gelijkwaardige erkenning uit een ander gewest;
3° ze beschikt over een passende verzekering burgerrechtelijke aansprakelijkheid als vermeld in artikel 3 van het voormelde besluit.]1
----------
(1)<Ingevoegd bij BVR 2020-10-30/20, art. 37, 003; Inwerkingtreding : 01-04-2022>
Onderafdeling 2. [1 Begeleidingsvoertuigen]1
----------
(1)<Ingevoegd bij BVR 2020-10-30/20, art. 38, 003; Inwerkingtreding : 01-04-2022>
```

### flemish-exceptional-transport-road-protection-decree-2013 p-fffbe15065f518d591668aab (cited by lk-67d6fdc2-a8c7-4c08-bc51-863f79d2f76a)

```text
Art. 7. § 1. Eén begeleidingsvoertuig met verkeerscoördinator is noodzakelijk als het uitzonderlijk voertuig voldoet aan minstens een van de volgende voorwaarden :
1° de lengte is groter dan 30,00 meter en kleiner dan of gelijk aan 35,00 meter;
2° de breedte is groter dan 3,50 meter en kleiner dan of gelijk aan 4,50 meter;
3° de massa is groter dan 90,000 ton.
Het begeleidingsvoertuig rijdt vooraan in het konvooi. Als het uitzonderlijk voertuig echter op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, rijdt het begeleidingsvoertuig achteraan.
§ 2. Twee begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden :
1° de lengte is groter dan 35,00 meter en kleiner dan of gelijk aan 40,00 meter;
2° de breedte is groter dan 4,50 meter en kleiner dan of gelijk aan 5,00 meter;
3° de hoogte is groter dan 4,80 meter;
4° de massa is groter dan 180,000 ton;
5° het uitzonderlijk voertuig voert een van de bewegingen uit, vermeld in artikel 6, § 1;
6° tegenliggers of het verkeer dat in de rijrichting rijdt, worden gestopt op openbare wegen waar de toegelaten maximumsnelheid niet meer dan 70 km per uur bedraagt;
7° het uitzonderlijk voertuig rijdt met een beperkte snelheid op een autosnelweg of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting en waar de toegelaten maximale snelheid meer dan 70 km per uur bedraagt.
Een begeleidingsvoertuig rijdt vooraan in het konvooi, het andere achteraan. Als het uitzonderlijk voertuig echter op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, kunnen beide begeleidingsvoertuigen achteraan rijden.
§ 3. Drie begeleidingsvoertuigen, waarvan één met verkeerscoördinator, zijn noodzakelijk als het uitzonderlijk vervoer voldoet aan minstens één van de volgende voorwaarden :
1° de lengte is groter dan 40,00 meter;
2° de breedte is groter dan 5,00 meter;
3° het uitzonderlijk voertuig rijdt over een brug met behulp van bijkomende voertuigen of met behulp van voorlopige bruggen.
Een van de begeleidingsvoertuigen rijdt vooraan in het konvooi, het andere achteraan. Als het uitzonderlijk voertuig op een autosnelweg rijdt of op een weg die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor elke rijrichting, kunnen de drie begeleidingsvoertuigen achteraan rijden.
§ 4. In uitzonderlijke omstandigheden mag er van paragraaf 1, tweede lid, paragraaf 2, tweede lid, en paragraaf 3, tweede lid, worden afgeweken om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen.
```

### eu-machinery-directive-2006-42 p-7eb5932ddcbf0dae8a0629f9 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
a)
de machine moet zodanig zijn ontworpen, gebouwd of uitgerust dat het te bewerken stuk veilig kan worden geplaatst en geleid; indien het werkstuk met de hand op een werkbank wordt gehouden, moet deze gedurende de bewerking voldoende stabiliteit voor het werkstuk bieden en mag zij de verplaatsing van het werkstuk niet hinderen;
b)
indien de machine gebruikt zou kunnen worden in omstandigheden waarin het gevaar van uitgeworpen werkstukken of delen daarvan bestaat, moet zij zodanig zijn ontworpen, gebouwd of uitgerust dat het uitwerpen wordt voorkomen of, indien dit niet mogelijk is, dat het uitgeworpen materiaal geen gevaar voor de bediener en/of de blootgestelde personen oplevert;
c)
de machine moet zijn uitgerust met automatische remmen die het werktuig binnen voldoende korte tijd tot stilstand brengen, wanneer gevaar voor contact met het werktuig bestaat terwijl dit vertraagt;
d)
wanneer het werktuig deel uitmaakt van een niet geheel automatische machine, moet deze zodanig zijn ontworpen en gebouwd dat het risico van ongewilde verwondingen wordt voorkomen of verminderd.
▼M2
2.4. MACHINES VOOR DE TOEPASSING VAN PESTICIDEN
2.4.1. Definitie
„Machines voor de toepassing van pesticiden”: machines die specifiek bedoeld zijn voor de toepassing van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen ( 10 ).
2.4.2. Algemeen
De fabrikant van machines voor de toepassing van pesticiden of diens gemachtigde garandeert dat er een beoordeling wordt uitgevoerd van de risico’s van onopzettelijke blootstelling van het milieu aan pesticiden, in overeenstemming met de risicobeoordelings- en risicobeperkingsprocedure waarnaar wordt verwezen in punt 1 van de algemene beginselen.
Bij het ontwerp en de bouw van machines voor de toepassing van pesticiden moet rekening worden gehouden met de resultaten van de in de eerste alinea bedoelde risicobeoordeling, zodat de machines kunnen worden bediend, afgesteld en onderhouden zonder dat het milieu onopzettelijk wordt blootgesteld aan pesticiden.
Lekken moeten te allen tijde worden voorkomen.
2.4.3. Controles en monitoring
Het moet mogelijk zijn de toepassing van pesticiden vanaf de bedieningsplaats op een gemakkelijke en nauwkeurige manier te controleren, te monitoren en onmiddellijk stop te zetten.
2.4.4. Vullen en leegmaken
De machines moeten zodanig ontworpen en gebouwd zijn dat het nauwkeurig vullen met de noodzakelijke hoeveelheid pesticiden wordt vergemakkelijkt en gemakkelijk en volledig leegmaken is gewaarborgd, terwijl morsen van pesticide en verontreiniging van de waterbron tijdens deze handelingen worden voorkomen.
```

### eu-machinery-directive-2006-42 p-34ccaa1c6d3a6e580c6718e7 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
2.4.5. Toepassing van pesticiden
2.4.5.1. Dosering
De machines moeten uitgerust zijn met een voorziening waarmee de dosering gemakkelijk, precies en betrouwbaar kan worden ingesteld.
2.4.5.2. Verspreiding, afzetting en drift van pesticiden
De machines moeten zodanig ontworpen en gebouwd zijn dat de pesticiden worden verspreid over de doelgebieden, zodat verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt. In voorkomend geval moet worden gezorgd voor een gelijkmatige verspreiding en homogene afzetting.
2.4.5.3. Tests
Om na te gaan of de relevante onderdelen van de machines beantwoorden aan de in de punten 2.4.5.1 en 2.4.5.2 vermelde vereisten, moet de fabrikant of diens gemachtigde voor elk betrokken type machine passende tests uitvoeren of laten uitvoeren.
2.4.5.4. Verliezen tijdens stilstand
De machines moeten zodanig zijn ontworpen en gebouwd dat verlies van pesticide bij uitgeschakelde spuitfunctie wordt voorkomen.
2.4.6. Onderhoud
2.4.6.1. Schoonmaken
De machines moeten zodanig zijn ontworpen en gebouwd dat zij eenvoudig en grondig kunnen worden schoongemaakt zonder het milieu te verontreinigen.
2.4.6.2. Onderhoudsbeurten
De machines moeten zodanig zijn ontworpen en gebouwd dat de vervanging van versleten onderdelen wordt vergemakkelijkt, zonder het milieu te verontreinigen.
2.4.7. Controles
De nodige meetinstrumenten moeten op eenvoudige wijze op de machines kunnen worden bevestigd om de goede werking van de machine te kunnen controleren.
2.4.8. Markering van spuitdoppen, zeven en filters
Spuitdoppen, zeven en filters moeten gemarkeerd worden zodat het type en de maat ervan duidelijk kunnen worden vastgesteld.
2.4.9. Aanduiding van gebruikt pesticide
In voorkomend geval moeten de machines uitgerust zijn met een specifieke plaats waar de bediener de naam van het pesticide dat op dat moment in de machine zit, kan bevestigen.
```

### eu-machinery-directive-2006-42 p-e3a40ed350dc690956c1f770 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
2.4.10. Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie verschaffen:
a)
voorzorgsmaatregelen die bij het mengen, laden, toedienen, leegmaken, schoonmaken en bij onderhouds- en transportwerkzaamheden moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en vereiste instelling om ervoor te zorgen dat het pesticide wordt afgezet op doelgebieden, verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt, en, in voorkomend geval, om een gelijkmatige verspreiding, en homogene afzetting van het pesticide te verzekeren;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machines kunnen worden gebruikt;
d)
de frequentie van de controles en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn waardoor de correcte werking van de machine wordt beïnvloed, zoals spuitdoppen, zeven en filters;
e)
specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;
f)
typen pesticiden die aanleiding kunnen geven tot een verkeerde werking van de machine;
g)
een vermelding dat de bediener op de in punt 2.4.9 vermelde specifieke plaats de naam van het pesticide dat op dat moment in de machine zit, moet aanbrengen;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren en de noodzakelijke voorzorgsmaatregelen die moeten worden getroffen;
i)
een vermelding dat de machine onderworpen kan zijn aan nationale eisen betreffende regelmatige controle door daarmee belaste instanties, zoals vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden ( 11 );
```

### eu-machinery-directive-2006-42 p-7e8f0b6a9500190c8da4313d (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
de overbrenging van energie naar het ingedreven element plaatsvindt via een intermediair onderdeel dat het werktuig niet verlaat,
—
een beveiligingsinrichting de slag voorkomt indien de machine niet juist en met voldoende druk op het basismateriaal is geplaatst,
—
ongewenste inschakeling wordt voorkomen; indien nodig moeten op de beveiligings- en de bedieningsvoorziening een serie handelingen uitgevoerd worden om de slag teweeg te kunnen brengen,
—
onbedoelde inschakeling tijdens het verplaatsen of bij schokken wordt voorkomen,
—
de handelingen voor het laden en ontladen gemakkelijk en veilig kunnen worden uitgevoerd.
Indien nodig, moet het werktuig kunnen worden voorzien van splinterschermen, die door de fabrikant van de machine moeten worden verstrekt.
2.2.2.2. Gebruiksaanwijzing
De gebruiksaanwijzing moet de noodzakelijke aanwijzingen geven over:
—
gereedschappen en verwisselbare uitrustingsstukken die met de machine kunnen worden gebruikt,
—
passende bevestigings- of andere in te slagen elementen die met de machine kunnen worden gebruikt,
—
in voorkomend geval, de te gebruiken geschikte patronen.
2.3. MACHINES VOOR DE BEWERKING VAN HOUT EN MATERIALEN MET GELIJKAARDIGE FYSIEKE KENMERKEN
Machines voor de bewerking van hout en materialen met vergelijkbare fysieke kenmerken moeten aan de volgende regels voldoen:
```

### eu-machinery-directive-2006-42 p-62d69c2fe0bee7b26a22ae0a (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3)

```text
Artikel 28
Inwerkingtreding
Deze richtlijn treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3)

```text
Artikel 29
Adressaten
Deze richtlijn is gericht tot de lidstaten.
BIJLAGE I
Essentiële veiligheids- en gezondheidseisen betreffende het ontwerp en de bouw van machines
ALGEMENE BEGINSELEN
1. De fabrikant van een machine of diens gemachtigde garandeert dat een risicobeoordeling wordt uitgevoerd om na te gaan welke veiligheids- en gezondheidseisen op die machine van toepassing zijn; bij ontwerp en bouw van de machine moet vervolgens rekening worden gehouden met de resultaten van deze risicobeoordeling.
Via het herhalen van bovenbedoelde risicobeoordeling en -beperking dient de fabrikant of diens gemachtigde:
—
de grenzen van de machines te bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan,
—
na te gaan welke gevaren door de machines kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn,
—
de risico's in te schatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat deze zich voordoet,
—
de risico's te beoordelen teneinde, overeenkomstig de doelstelling van deze richtlijn, te bepalen of risicoreductie vereist is,
—
de gevaren weg te nemen of de aan deze gevaren verbonden risico's te verminderen door de toepassing van beschermende maatregelen in de in punt 1.1.2, onder b) vastgestelde volgorde.
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd.
```

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3)

```text
▼M2
4. Deze bijlage bestaat uit verschillende delen. Het eerste deel heeft een algemene werkingssfeer en is van toepassing op alle soorten machines. In de andere delen wordt verwezen naar bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle toepasselijke essentiële eisen is voldaan. Bij het ontwerpen van machines worden de eisen van het algemene deel en de eisen van een of meer andere delen in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling, uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4.
▼B
1. ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN
1.1. ALGEMEEN
1.1.1. Definities
In deze bijlage wordt verstaan onder:
a)
„gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
„gevarenzone”: zone in en/of rondom een machine waar een persoon blootstaat aan gevaar voor zijn veiligheid of gezondheid;
c)
„blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
„bediener”: persoon die een machine installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
„risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel of aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
„afscherming”: een machineonderdeel dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
```

### eu-machinery-regulation-2023-1230 p-58f086783b2cfe1429105f78 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 50
Sancties
1.
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van deze verordening door marktdeelnemers, en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden toegepast. De sancties moeten doeltreffend, evenredig en afschrikkend zijn, en kunnen in het geval van ernstige overtredingen strafrechtelijke sancties omvatten.
2.
De lidstaten stellen de Commissie uiterlijk op ►C1 20 oktober 2026 ◄ van die voorschriften en maatregelen in kennis en delen haar onverwijld alle latere wijzigingen daarvan mee.
HOOFDSTUK IX
OVERGANGS- EN SLOTBEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-26ead602469a1923ba8f064a (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 51
Intrekkingen
1.
Richtlijn 73/361/EEG wordt ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 73/361/EEG gelden als verwijzingen naar deze verordening.
2.
Richtlijn 2006/42/EG wordt met ingang van ►C1 20 januari 2027 ◄ ingetrokken.
Verwijzingen naar de ingetrokken Richtlijn 2006/42/EG gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XII.
```

### eu-machinery-regulation-2023-1230 p-bd60525390b43d8906f5cfe8 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 52
Overgangsbepalingen
1.
De lidstaten belemmeren niet dat producten die vóór ►C1 20 januari 2027 ◄ overeenkomstig Richtlijn 2006/42/EG in de handel zijn gebracht, op de markt worden aangeboden. Hoofdstuk VI van deze verordening is echter met ingang van ►C1 19 juli 2023 ◄ in plaats van artikel 11 van Richtlijn 2006/42/EG van overeenkomstige toepassing op dergelijke producten, met inbegrip van producten waarvoor al een procedure overeenkomstig dat artikel is ingeleid.
2.
Certificaten van EG-typeonderzoek en goedkeuringsbesluiten die overeenkomstig artikel 12 van Richtlijn 2006/42/EG zijn afgegeven, blijven geldig totdat zij verstrijken.
```

### eu-machinery-regulation-2023-1230 p-ab77056e3d31317fb839b4f1 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 53
Evaluatie en herziening
1.
Uiterlijk op ►C1 20 juli 2028 ◄ en daarna om de vier jaar, dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en herziening van deze verordening. De verslagen worden openbaar gemaakt.
2.
Met inachtneming van de technische vooruitgang en de in de lidstaten opgedane ervaring als bedoeld in artikel 6, neemt de Commissie in haar verslag een evaluatie op van de volgende aspecten van deze verordening:
a)
de essentiële gezondheids- en veiligheidseisen van bijlage III;
b)
de conformiteitsbeoordelingsprocedure voor in bijlage I opgenomen machines en verwante producten.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
3.
Uiterlijk op ►C1 20 juli 2026 ◄ en daarna om de vijf jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in dat specifiek de beoordeling van artikel 6, leden 4 en 5, van deze verordening betreft. De verslagen worden openbaar gemaakt.
De Commissie neemt in haar verslagen de volgende elementen op:
a)
een samenvatting van de gegevens en informatie die de lidstaten overeenkomstig artikel 6, lid 5, tijdens de verslagperiode hebben verstrekt;
b)
een beoordeling van de lijst van categorieën van machines en verwante producten in bijlage I, in het licht van de criteria van artikel 6, lid 4.
In de verslagen gaat de Commissie na of de door de lidstaten verstrekte gegevens en informatie beschikbaar en adequaat zijn, onder andere wat betreft de toereikendheid en geschiktheid ervan voor het maken van vergelijkingen, en stelt zij de eventuele tekortkomingen vast die een doeltreffende werking en handhaving van artikel 6 in de weg staan.
```

### eu-machinery-regulation-2023-1230 p-a06daab11490f2b92f419673 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 54
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van ►C1 20 januari 2027 ◄ .
De volgende artikelen zijn evenwel van toepassing met ingang van de volgende data:
a)
de artikelen 26 tot en met 42 met ingang van ►C1 20 januari 2024 ◄ ;
b)
```

### eu-machinery-regulation-2023-1230 p-675aef8eeba53e2d08597e00 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
artikel 50, lid 1, met ingang van ►C1 20 oktober 2026 ◄ ;
c)
```

### eu-machinery-regulation-2023-1230 p-db41a88cfdc049dcde96a703 (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
02023R1230 — NL — 27.07.2026 — 002.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
(PB L 165 van 29.6.2023, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2024/2748 VAN HET EUROPEES PARLEMENT EN DE RAAD van 9 oktober 2024
L 2748
1
8.11.2024
►M2
VERORDENING (EU) 2026/1744 VAN HET EUROPEES PARLEMENT EN DE RAAD van 8 juli 2026
```

### eu-machinery-regulation-2023-1230 p-134b4650c569fd5d76d35979 (cited by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
L 1744
1
24.7.2026
Gerectificeerd bij:
►C1
Rectificatie, PB L 169, 4.7.2023, blz. 35 ((EU) 2023/1230)
►C2
Rectificatie, PB L 90277, 25.3.2025, blz. 1 (2023/1230)
▼B
VERORDENING (EU) 2023/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 14 juni 2023
betreffende machines en tot intrekking van Richtlijn 2006/42/EG van het Europees Parlement en de Raad en Richtlijn 73/361/EEG van de Raad
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3, lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-directive-2006-42 p-59600590ae86543e3ea22cbb (context by lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3)

```text
j)
de delen van de machine die moeten worden gecontroleerd om de correcte werking ervan te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
▼B
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES
Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. ALGEMEEN
3.1.1. Definities
a)
„Machine waaraan gevaren in verband met haar mobiliteit zijn verbonden”:
—
een machine waarvan de werking vereist hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties,
—
een machine die zonder verplaatsing werkt, maar die kan zijn voorzien van middelen om haar gemakkelijker te doen verplaatsen van de ene plaats naar de andere.
b)
„Bestuurder”: een bediener die belast is met het verplaatsen van een machine. De bestuurder kan hetzij door de machine worden meegevoerd, hetzij de machine te voet begeleiden, hetzij de machine op afstand bedienen.
3.2. WERKPLEKKEN
3.2.1. Bestuurdersplaats
Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine met haar gereedschappen in de voorzienbare werkomstandigheden veilig kan doen werken zonder dat hijzelf of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico's wegens ontoereikend direct zicht, met behulp van passende middelen worden weggenomen.
```

