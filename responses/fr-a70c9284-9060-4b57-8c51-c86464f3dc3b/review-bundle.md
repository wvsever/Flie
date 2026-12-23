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
  "seconds": 22.6,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 }
]
```

## lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28

- inputSha256: `67ecba7ccf13718ba6c8592ac2088db423fa00aefb4eb9945003a4508493b384`
- dependencyDigests: `{}`
- passages: ten-year-liability-insurance-act-2017/p-dacbaa59b1ff199b163302fa (cited), ten-year-liability-insurance-act-2017/p-ed06e887faccc786deb35a7d (cited), ten-year-liability-insurance-act-2017/p-39c70c9b6991eb3d2e283cd4 (context), ten-year-liability-insurance-act-2017/p-1ae061e0838f27ad45322ee4 (cited), ten-year-liability-insurance-act-2017/p-bcb68c6c6370f5c37696ad56 (context), ten-year-liability-insurance-act-2017/p-51e5a2e95055e78541b07969 (context), civil-code-book-7-act-2026/p-0a6c89a60d1c0ab1a60941b6 (context), civil-code-book-7-act-2026/p-a312a9d3346a8a92a60875d6 (cited), civil-code-book-7-act-2026/p-ca60cab7189bb50d0496d2fe (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28","kind":"definition","title":"Ten-year liability insurance, limits and exclusions of the compulsory cover (Act of 31 May 2017, art. 3): the cover is limited to the solidity, stability and watertightness of the closed structural shell where that endangers the solidity or stability of the dwelling, and excludes radioactivity, bodily injury, aesthetic damage, purely immaterial damage, damage visible or known to the insured at provisional acceptance, non-accidental pollution, extra costs of changes or improvements after a claim, material and immaterial damage below EUR 2,500 (ABEX-indexed) and damage covered by terrorism-victim schemes, besides the exclusions of the insurance Act of 4 April 2014","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"beperkt tot de soliditeit, stabiliteit en waterdichtheid van de gesloten ruwbouw, wanneer deze laatste de soliditeit of de stabiliteit van de woning in gevaar brengt, met uitsluiting van:"},{"id":"e2","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de schade ingevolge radioactiviteit;"},{"id":"e3","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de schade voortvloeiend uit lichamelijke letsels"},{"id":"e4","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de schade van esthetische aard;"},{"id":"e5","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de zuivere immateri"},{"id":"e6","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de zichtbare schade of schade die door de verzekerde is gekend op het moment van voorlopige oplevering of die rechtstreeks volgt uit fouten, gebreken of wanprestaties door hem gekend op het moment van voormelde oplevering;"},{"id":"e7","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de schade ingevolge niet-accidentele pollutie;"},{"id":"e8","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de meerkosten voortvloeiend uit de wijzigingen en/of verbeteringen aan de woning na schadegeval;"},{"id":"e9","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"schade lager dan 2 500 euro. Dit bedrag is verbonden met de ABEX-index, met als basisindex deze van het eerste semester van 2007"},{"id":"e10","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"schade voor dewelke de regelgeving een financi"},{"id":"e11","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"De uitsluitingen bepaald in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing."},{"id":"e12","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018"},{"id":"e13","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-1ae061e0838f27ad45322ee4","quote":"Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3."},{"id":"e14","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-dacbaa59b1ff199b163302fa","quote":"een bepaald onroerend werk op woningen die in België gelegen zijn te verrichten waarvoor de tussenkomst van een architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;"},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-a312a9d3346a8a92a60875d6","quote":"worden de woorden \"de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken\" vervangen door de woorden \"artikel 7.4.57 van het Burgerlijk Wetboek dekt, voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk\"."},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"}],"actor":{"text":"A contractor, architect or other construction service provider subject to the compulsory ten-year liability insurance (art. 5: professional acts on dwellings in Belgium; art. 2: works for which an architect is compulsory), and its insurer.","evidenceIds":["e13","e14"]},"action":{"text":"The compulsory ten-year liability insurance is limited to the solidity, stability and watertightness of the closed structural shell where that endangers the solidity or stability of the dwelling, with the exclusions listed in art. 3.","evidenceIds":["e1"]},"conditions":[{"text":"Cover only where the defect of the closed structural shell endangers the solidity or stability of the dwelling.","evidenceIds":["e1"]}],"exceptions":[{"text":"Excluded (art. 3, 1° to 9°): damage from radioactivity; damage resulting from bodily injury; aesthetic damage; purely immaterial damage; damage visible or known to the insured at provisional acceptance or following directly from faults, defects or non-performance known to it then; damage from non-accidental pollution; extra costs from changes or improvements to the dwelling after a claim; material and immaterial damage below EUR 2,500; damage for which regulations provide financial compensation for victims of terrorist acts. The exclusions of the insurance Act of 4 April 2014 also apply.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"Item 9° (terrorism) was added, and in item 2° the words limiting it to exposure to legally prohibited products were deleted, by the Act of 9 May 2019 (art. 23) with effect from 1 July 2018.","evidenceIds":["e12"]},{"text":"The Act of 22 July 2026 inserting Book 7 into the Civil Code (art. 38, in force 1 September 2027) replaces only the words on the liability basis and period in the introductory sentence of art. 3; it does not change the limits and exclusions recorded here (see lk-9ba672dc-336b-4de4-a8d6-77af3888638e). The transitional rule of art. 49 of that Act, written for the provisions of Book 7, is not relevant to the unchanged limits and exclusions.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"Material and immaterial damage below EUR 2,500 is excluded; the amount is linked to the ABEX index, base index of the first half of 2007, applying the index at the time of the claim declaration.","evidenceIds":["e9"]}],"limitations":["Split on 2026-12-16 from lk-3bb1916e-f6cb-46c7-9ea9-18ad0374bda3 (research package rq-e5cfc3b2be2c2fc66be8bf0a6ec27559, passage p-ed06e887faccc786deb35a7d); the liability basis and ten-year period and their amendment from 1 September 2027 are in lk-9ba672dc-336b-4de4-a8d6-77af3888638e.","Source: Justel consolidated Dutch text of the Act of 31 May 2017 (text updated to 21 March 2024; on 9 December 2026 Justel served it byte-identical to the archived copy, last consolidated amending act 2024-02-09/19). Not the Official Gazette text.","The exclusion quotes therefore omit their item numbers and stop at such characters ('de zuivere immateri[ële schade]', 'schade voor dewelke de regelgeving een financi[ële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden]', and item 8° begins 'de materiële en immateriële schade lager dan 2 500 euro' in the original).","Scope: the Act applies to works whose final planning permission was issued after 1 July 2018, with a one-year Breyne Act exception (art. 21, see lk-70808b07). Whether a project falls in scope must be decided by the company, not by Flie. 'Gesloten ruwbouw' is defined in art. 2, 8° (inserted by the Act of 9 May 2019, lk-53074c95). The content of the exclusions of the Act of 4 April 2014 was not researched here.","For Flie: Flie must not decide whether a defect is covered or excluded; it may show the excluded categories as information.","LR5 improvement 2026-12-16: blind Opus initial review run-lr5-opus-w11-1bb0-b found the original combined the unchanged cover limits and exclusions with the 2027 change of the liability basis and period; this successor holds the limits and all nine exclusions (previously partly only in a limitation) with the 2019 amendment marker.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from ten-year-liability-insurance-act-2017 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3bb1916e-f6cb-46c7-9ea9-18ad0374bda3","evidenceIds":["e1","e4","e6","e9"],"note":"Atomic successor for the cover limits and exclusions of art. 3 of the compound original."}]}
```

## lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3

- inputSha256: `a2f68d4fb48d669730ff5de0112eb9a92b44a331ee0ef454379fa0b9cde357a7`
- dependencyDigests: `{}`
- passages: e-invoicing-act-2024-02-06/p-e170a4554de73e6f41a2b130 (context), e-invoicing-act-2024-02-06/p-d87d3365b15a57a74670e78f (cited), e-invoicing-act-2024-02-06/p-1324021cb3b7c19d3b0b302b (context), vat-code-art-53/p-fe67593fad1c912f204d1f6e (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (cited), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-act-2026-02-10/p-949ff5293894432b66514bd2 (context), vat-act-2026-02-10/p-d9d5b6332b4e8f674b6b1eaa (cited), vat-act-2026-02-10/p-ba4eeb05295827d8b3a1607b (context), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), e-invoicing-act-2024-02-06/p-2dd6b3b1019db7057dcf42f5 (context), e-invoicing-act-2024-02-06/p-c19f7a0b73d1a65801fa0749 (cited), e-invoicing-act-2024-02-06/p-d9fc305190d6bf5f734416c2 (context), vat-act-2026-02-10/p-73004f4e18877244839cbedf (context), vat-act-2026-02-10/p-8bd2777ad890a4792ee54968 (cited), vat-act-2026-02-10/p-1bec9bfa82f88c052b0a04fe (context), vat-act-2026-02-10/p-d249ef38fefd9ee28450a294 (context), vat-act-2026-02-10/p-4b897e01956cfb4b2be81cb2 (cited), vat-act-2026-02-10/p-90b4e65f5c88de141a3c65d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3","kind":"obligation","title":"A recipient of a structured e-invoice identified for VAT under VAT Code art. 50, § 1, first paragraph, 1° (1° or 3° until 19 February 2026) must be able to receive it, itself or through a third party, in the format issued, and cannot rely on art. 53 § 2, fourth paragraph (electronic invoices only with the customer's acceptance) (art. 53 § 2bis, fifth paragraph, amended by the Act of 10 February 2026 art. 4, 3°)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;"},{"id":"e2","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid."},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-052e48d15b0e5f08c85e3cfc","quote":"Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer."},{"id":"e4","sourceId":"vat-act-2026-02-10","passageId":"p-d9d5b6332b4e8f674b6b1eaa","quote":"in het vijfde lid, worden de woorden \"of 3° \" opgeheven;"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1°, voor btw-doeleinden is geïdentificeerd:"},{"id":"e6","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-d87d3365b15a57a74670e78f","quote":"De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1° of 3°, voor btw-doeleinden is ge"},{"id":"e7","sourceId":"e-invoicing-act-2024-02-06","passageId":"p-c19f7a0b73d1a65801fa0749","quote":"Art. 6.Deze wet treedt in werking op 1 januari 2026."},{"id":"e8","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1"},{"id":"e9","sourceId":"vat-act-2026-02-10","passageId":"p-8bd2777ad890a4792ee54968","quote":"treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e10","sourceId":"vat-act-2026-02-10","passageId":"p-4b897e01956cfb4b2be81cb2","quote":"Publicatie: 20 februari 2026"}],"actor":{"text":"Recipient of a structured electronic invoice issued under art. 53 § 2bis that is identified for VAT under art. 50, § 1, first paragraph, 1° (from 1 January to 19 February 2026 also under 3°).","evidenceIds":["e5","e6","e4"]},"action":{"text":"Be able to receive the structured electronic invoice, itself or through a third party in its name and for its account, in the format in which it was issued.","evidenceIds":["e1","e5"]},"exceptions":[{"text":"The recipient cannot rely on art. 53 § 2, fourth paragraph, which in the consolidated text says that using an electronic invoice is allowed subject to the customer's acceptance; such a recipient cannot withhold that acceptance.","evidenceIds":["e2","e3"]}],"timing":[{"text":"From 1 January 2026 the duty covered recipients identified under art. 50, § 1, first paragraph, 1° or 3° (Act of 6 February 2024, art. 6); from 20 February 2026 the Act of 10 February 2026, art. 4, 3°, in force on its publication (art. 22; published 20 February 2026), deleted 'of 3°', so it covers only recipients identified under 1°.","evidenceIds":["e7","e6","e4","e5","e8","e9","e10"]}],"limitations":["Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Text read in the archived Justel copy of the Act of 6 February 2024 introducing structured e-invoicing (e-invoicing-act-2024-02-06, Dutch; an amending act, art. 3 inserting VAT Code art. 53 § 2bis) and in the consolidated VAT Code art. 53 (vat-code-art-53, FisconetPlus).","The consolidated § 2bis also has a technical-reasons paragraph under which the issuer need not issue a structured e-invoice when the recipient cannot receive it for technical reasons (lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1); its relation to the recipient duty here is not stated in the text. For Flie: a company identified for VAT must be able to receive structured e-invoices through its provider; Flie does not receive invoices in its current scope.","LR5 improvement 2026-12-11: split from the compound record lk-38ee60ca-eb06-425c-a465-a1efd1f8c8cf, which an LR5 review (ATOMICITY, MAJOR) found joined four rules of VAT Code art. 53 § 2bis, second to fifth paragraphs, with different actors, two of them amended separately by the Act of 10 February 2026. This successor records the recipient's duty to be able to receive and its loss of the § 2, fourth paragraph acceptance, as amended by the Act of 10 February 2026, art. 4, 3°. Its claims and quotations come from the original (evidence renumbered), with the entry into force of the Act of 6 February 2024 (art. 6, p-c19f7a0b73d1a65801fa0749) added; the original keeps all its evidence and history.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-act-2024-02-06, vat-act-2026-02-10 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e7"],"note":"Act of 6 February 2024, art. 6, first paragraph: in force on 1 January 2026."},"verifiedOn":"2026-12-11"},"relationships":[{"type":"SPLIT_FROM","target":"lk-38ee60ca-eb06-425c-a465-a1efd1f8c8cf","evidenceIds":["e1","e2"],"note":"Atomic successor: the recipient duty of § 2bis, fifth paragraph, which the original stated in its action and exception."}]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a

- inputSha256: `0927dacb35a506f9eefc3f58834d0ceaf6de128bae98d5ababf7a4190c727839`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a","kind":"obligation","title":"Industrial building fire-load class determination","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."}],"actor":{"text":"Client (bouwheer) of the industrial building","evidenceIds":["e1"]},"action":{"text":"Determine the fire-load class and, where applicable, the design fire load in which the industrial building or its parts are classified. Failing such a determination, the decree presumes that the building is not used solely for storage and belongs to class C; this presumption is a legal default, not an act of the client.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e4","e5","e6"]},{"text":"Where the industrial building has several compartments, the class or design fire load may be determined per compartment, and the related requirements then apply only to that compartment.","evidenceIds":["e3"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e7","e8","e9","e10","e11"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: actor translated as client (bouwheer), the commissioning principal of the works rather than the owner of the finished building; the class C presumption is stated as the default that applies when no determination is made, and the per-compartment option is added (point 2).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e4","e5","e6"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b

- inputSha256: `7418178c158fc18ad24a430cd379d4f76485a75d1568a9d0f9da526ab2f567bf`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-35038b3a021f7d4a09a86547 (context), fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (cited), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b","kind":"deadline","title":"Automatic industrial fire extinguishing system inspections","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-ba7d4ae9cd7edc03748bf8ee","quote":"De installatie wordt gecontroleerd bij de indienststelling en vervolgens jaarlijks. Voor sprinklerinstallaties gebeurt de controle zesmaandelijks. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [9 erkenningsprocedure]9 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-ba7d4ae9cd7edc03748bf8ee","quote":"Wanneer een industriegebouw of een compartiment uitgerust is met een algemene automatische blusinstallatie, beantwoordt deze aan de volgende voorwaarden."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."}],"actor":{"text":"Duty-holder not stated in point 5.4 (passive wording)","evidenceIds":["e1","e2"]},"action":{"text":"Have the general automatic extinguishing installation inspected at commissioning and then periodically by an inspection body accredited under the Act of 20 July 1990 on the accreditation of conformity assessment bodies, or under an equivalent recognition procedure of another EU Member State, Turkey or an EFTA country party to the EEA Agreement.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e3","e4","e5"]},{"text":"An industrial building or compartment is equipped with a general automatic extinguishing installation; point 5.4 sets conditions for such an installation and does not itself require one.","evidenceIds":["e2"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"At commissioning, then every year; for sprinkler installations every six months.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: the duty-holder is marked as not stated, the installation trigger moved to conditions and the inspection intervals to timing. The decree still names the Act of 20 July 1990; accreditation of conformity assessment bodies is now organised in Book VIII, title 2 of the Code of Economic Law (art. VIII.30, p-534366025901de4129eb0ccd: the national accreditation body manages the accreditation procedure). The provisions that repealed the 1990 Act and redirect references to it are not archived, so the current legal basis of the decree's reference stays unverified; the decree's wording is kept as written. The regular checks and maintenance of point 5.1 are a separate requirement and do not replace these inspections.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e3","e4","e5"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c

- inputSha256: `dae61165320f91824c3a38cf6a8c164e7d2b9a7ace7add548292e3e6beb04a83`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-35038b3a021f7d4a09a86547 (cited), fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (cited), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (context), fire-safety-royal-decree-1994/p-acb932ad25165e09fe3d178f (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c","kind":"obligation","title":"Industrial fire reporting and continuous alarm supervision","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-ba7d4ae9cd7edc03748bf8ee","quote":"Elk begin van brand wordt aan de territoriaal bevoegde brandweer gemeld. Daartoe staan de signalen van de branddetectiecentrale en van automatische blusinstallaties doorlopend onder toezicht van een of meerdere bekwame personen en dit lokaal, op afstand of een combinatie van beide."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-35038b3a021f7d4a09a86547","quote":"Voor de industriegebouwen van de klasse A met een oppervlakte kleiner dan of gelijk aan 2 000 m2 volstaat een branddetectie-installatie met handbediende brandmelders."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."}],"actor":{"text":"Duty-holder not stated in point 5.5 (passive wording)","evidenceIds":["e1"]},"action":{"text":"Report every outbreak of fire to the territorially competent fire brigade; to that end, keep the signals of the fire detection control panel and of automatic extinguishing installations under continuous supervision by one or more competent persons, locally, remotely or by a combination of both.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e3","e4","e5"]},{"text":"Supervision covers the signals of the installations actually present: the fire detection installation of point 5.2 (for class A industrial buildings of at most 2 000 m2 one with manual call points suffices) and any automatic extinguishing installation; point 5.5 does not itself require an extinguishing installation.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: the duty-holder is marked as not stated, the combined local and remote supervision option is kept explicit and the point 5.2 manual call point alternative is added as context. The separate sentence of point 5.5 that the fire brigade must on arrival be able to contact a responsible person of the industrial building is not covered by this record.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e3","e4","e5"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d

- inputSha256: `8e3d2df4035e44c022db5729bdec73b5efa97556aac6d8120d5349ba2ced760e`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d","kind":"threshold","title":"Industrial building distance to property boundary","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Bij de bepaling van de tussenafstand ten opzichte van gebouwen op naburige percelen dient de afstand tot aan de perceelsgrens groter of gelijk te zijn aan de helft van de minimale tussenafstand."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Om te vermijden dat een brand tussen twee tegenoverstaande gebouwen kan overslaan, mag de straling van een brand op de tegenoverstaande gebouwen niet meer dan 15 kW/m2 bedragen."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Een industriegebouw wordt verondersteld hieraan te voldoen als de afstand ten opzichte van tegenoverstaande gebouwen - in functie van de brandweerstand van de gevel en van de openingen in de gevel - groter is dan of gelijk aan de afstand zoals bepaald in tabel 4."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."}],"actor":{"text":"Duty-holder not stated in point 6.2 (the designer of the industrial building is inferred)","evidenceIds":["e1"]},"action":{"text":"When determining spacing from buildings on neighbouring plots, ensure distance to the property boundary is at least half the minimum required separation distance.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e4","e5","e6"]},{"text":"Separation from buildings on neighbouring plots. The minimum separation distance is the table 4 distance by which point 6.1 deems the 15 kW/m2 radiation limit met, depending on the fire resistance of the facade and its openings.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Distance to the plot boundary at least half of the minimum separation distance. No absolute distance follows from the archived text, because table 4 is not archived.","evidenceIds":["e1","e3"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: point 6.2 is now tied to the radiation criterion and table 4 method of point 6.1. Table 4 is archived only as an image (B.St. 15-07-2009, p. 49395), so its distances stay unknown. Point 6.4 halves the table 4 minimum for facades of sprinkler-equipped buildings (lk-3a9b329e-89d8-4778-afec-8e8347b726ce); the text does not say expressly how that halving combines with point 6.2. Common walls of adjoining buildings follow point 6.5 (compartment walls of point 3.4), a separate rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e4","e5","e6"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}]}
```

## lk-3a9b329e-89d8-4778-afec-8e8347b726ce

- inputSha256: `48cc38fe11d9e64af17c555e362ee660ff579d1ef9cf2eba95cb09d1d25ccefd`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a9b329e-89d8-4778-afec-8e8347b726ce","kind":"exception","title":"Industrial building table 4 separation halved for sprinklered facades","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."}],"actor":{"text":"Duty-holder not stated in point 6.4 (the designer of the industrial building is inferred)","evidenceIds":["e1"]},"action":{"text":"The minimum separation distance of table 4 is halved for the facades of buildings equipped with a sprinkler installation.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e2","e3","e4"]},{"text":"The facade belongs to a building equipped with a sprinkler installation (other automatic extinguishing installations do not trigger this relief).","evidenceIds":["e1"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Archived Dutch consolidated Royal Decree (annex 6 point 6.4). Table 4 is archived only as an image (B.St. 15-07-2009, p. 49395), so its distances stay unknown. Confirm the classification, permit date and the fire authority's interpretation. Not a design certificate.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: split from lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000e. The relief only reduces the table 4 distance of point 6.1; no record of point 6.1 exists yet, so no EXCEPTION_TO link is set. It does not remove the compartment-wall rule for common walls (point 6.5).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000e","evidenceIds":["e1"],"note":"Atomic successor: the first sentence of annex 6 point 6.4 (halving for sprinklered facades)."},{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e2","e3","e4"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}]}
```

## lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad

- inputSha256: `9c4680d96852b3246f4397454f597075c535772fa23c36767e445b4662ae3769`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-3493bfdcd7320d734aac9e7c (context), e-invoicing-royal-decree-2025-07-08/p-30c96474815fe956e63b1e7c (cited), e-invoicing-royal-decree-2025-07-08/p-a9427ac4fee4c078a29760f0 (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (context), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (cited), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad","kind":"reference","title":"Structured invoicing for intra-VAT-unit transactions: explanatory report","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-30c96474815fe956e63b1e7c","quote":"Er wordt in herinnering gebracht dat overeenkomstig artikel 53, § 3, tweede lid, van het Wetboek de leden van een btw-eenheid de facturen of bijzondere stukken voor hun handelingen ten aanzien van andere leden van die btw-eenheid overeenkomstig de in dit besluit opgenomen normen moeten uitreiken, als zij er overeenkomstig artikel 53, § 2bis, van het Wetboek gehouden waren geweest om voor die handeling een gestructureerde elektronische factuur uit te reiken wanneer de bestemmeling geen lid was geweest van dezelfde btw-eenheid."},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-ebd5ebb2410ca74994b04280","quote":"De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2."}],"actor":{"text":"Members of a VAT unit issuing invoices or special documents to other members.","evidenceIds":["e1"]},"action":{"text":"The report recalls, and VAT Code art. 53, § 3, third paragraph provides, that the conditions of § 2bis, second to fourth paragraphs (the standards for structured invoices) apply to invoices and special documents between members of a VAT unit when a structured electronic invoice would have been due under § 2bis, first paragraph, had the recipient not belonged to the same VAT unit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Counterfactual obligation under VAT Code art. 53, § 2bis, first paragraph; the rule for intra-unit documents is art. 53, § 3, third paragraph, in the consolidated text (the report cites the second paragraph).","evidenceIds":["e1","e2"]}],"limitations":["Verify implementing decrees and applicability; distinguish the operative text from the explanatory report.","The report to the King (e1) is context; the operative rule is VAT Code art. 53, § 3, third paragraph (e2, vat-code-art-53, FisconetPlus text from 20 February 2026). The report's paragraph reference ('tweede lid') does not match the consolidated numbering.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the archived VAT Code art. 53, § 3, third paragraph is cited as the binding source; the report remains context and its paragraph number is flagged.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f

- inputSha256: `6474090e7437c0931a04e432806aa01ad40891dbc019b72b28beeb6a0a1dd300`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-5e6464ec498059f16dc1e739 (context), procurement-execution-rules-2013/p-53eb6b234052217936e49e2a (cited), procurement-execution-rules-2013/p-34e0145a00c17725cb55a2f9 (context), procurement-execution-rules-2013/p-ff7b03ef762392d0bfadf8bd (context), procurement-execution-rules-2013/p-bf355b96ce2626d94c21c835 (cited), procurement-execution-rules-2013/p-8d82c9f6a3a69ce72bbd158e (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-d281bc665e87b0d940f4d2a4 (cited), civil-code-book-7-act-2026/p-2c26db7cc75caf9bf69ed9e2 (context), civil-code-book-7-act-2026/p-1477e804e70ba716e80208d2 (cited), civil-code-book-7-act-2026/p-4e0b07968594dcc79e269c00 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-5d7861071eca0259415835fd (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (cited), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f","kind":"obligation","title":"Royal decree of 14 January 2013 (general implementing rules for public contracts) art. 84 § 2: from provisional acceptance, and without prejudice to its duties during the guarantee period, the contractor of a public works contract is liable for the stability of the work and the proper execution of the works under old Civil Code arts. 1792 and 2270 (repealed from 1 September 2027 by the Act of 22 July 2026)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"is de aannemer aansprakelijk voor de stevigheid van het bouwwerk en voor de goede uitvoering van de werken, overeenkomstig de artikelen 1792 en 2270 van het Burgerlijk Wetboek."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"Hetzelfde geldt wanneer de aannemer bij het verstrijken van de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 2, niet nakomt."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-d281bc665e87b0d940f4d2a4","quote":"de artikelen 1787 tot 1797;"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-1477e804e70ba716e80208d2","quote":"artikel 2270;"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-70a9addc495eb6389eccae37","quote":"De Koning is bevoegd om elke wettelijke bepaling te wijzigen om de verwijzing naar een bepaling van het oud Burgerlijk Wetboek te vervangen door de overeenkomstige bepalingen van het Burgerlijk Wetboek."}],"actor":{"text":"The contractor (aannemer) of a public works contract within the decree's scope.","evidenceIds":["e1","e3"]},"action":{"text":"Is liable, from provisional acceptance, for the stability of the work and the proper execution of the works, in accordance with old Civil Code arts. 1792 and 2270.","evidenceIds":["e1"]},"conditions":[{"text":"If at the end of the guarantee period the contractor does not meet its obligations under art. 84 § 2, the contracting authority may, after formal notice by report, carry out or have carried out the works for its account (art. 87 § 3, second sentence).","evidenceIds":["e2"]},{"text":"Derogation in the contract documents only in duly justified cases where the special requirements of the contract make it necessary, and expressly justified in the specifications, failing which it is deemed unwritten unless the contract is signed by the parties (art. 9 § 4).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Applies only to public contracts within the decree's scope: contracts within titles 2 and 3 of the Public Procurement Act and title 2 of the Defence and Security Act (art. 5, first paragraph); not to contracts whose estimated amount does not reach EUR 30,000, without prejudice to art. 6 § 5 (contract documents may declare non-mandatory provisions applicable) (art. 5, second paragraph); not, whatever their amount, to the contracts listed in art. 6 § 1. Private works for private clients are outside it.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"From provisional acceptance. The referenced old Civil Code arts. 1792 and 2270 are repealed from 1 September 2027 (Act of 22 July 2026, arts. 45 and 50; art. 44 empowers the King to update references).","evidenceIds":["e1","e8","e9","e10","e11"]}],"limitations":["Civil Code references: the Act of 22 July 2026 repeals old Civil Code arts. 1787 to 1797 (thus art. 1792) and art. 2270 (art. 45, 48° and 82°) from its entry into force on the first day of the twelfth month after its publication (art. 50), i.e. 1 September 2027 given the publication on 23 September 2026 shown in its Justel header; its art. 49 keeps the previous rules for the future effects of earlier legal acts and facts and, unless the parties agree otherwise, for later acts and facts relating to an obligation arising from an earlier one; art. 44 empowers the King to replace references to the old Civil Code. The archived decree (text to 16 September 2024) still refers to arts. 1792 and 2270; no updating royal decree was found in the archive, and how the reference reads for contracts after 1 September 2027 is unknown.","The duration and content of the liability under arts. 1792 and 2270 are not restated here. Contract documents may derogate from this provision only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); the list of derogations is stated at the start of the specifications. The contract documents of a specific tender must be read for the rules that actually apply. Derogations from art. 84 must also be expressly justified in the specifications; without that justification the derogation is deemed unwritten, except in a contract signed by the parties (art. 9 § 4, third and fourth paragraphs).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). Some quotes were cut short where an earlier extraction had decoded characters wrongly. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","For Flie: An accepted work order in Flie is an internal sign-off, not a statutory provisional or final acceptance; Flie must not label it as such. Weather days recorded in Flie are internal records.","LR5 improvement 2026-12-16: split from the compound record lk-e94a1114-409c-495b-a225-4cc82c50d931, which two blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b, package lp-a55c4221f12de617be2c7543) found combined arts. 64, 65 § 2 and 84 with different scopes, actors and triggers; this record states art. 84 § 2 (stability and proper-execution liability from provisional acceptance under old Civil Code arts. 1792 and 2270). Quotations re-checked against the archived text; the art. 5-6 scope, the art. 9 derogation rules and the 1 September 2027 Civil Code repeal are recorded. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from procurement-execution-rules-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e94a1114-409c-495b-a225-4cc82c50d931","evidenceIds":["e1"],"note":"Atomic successor: art. 84 § 2 (stability and proper-execution liability from provisional acceptance under old Civil Code arts. 1792 and 2270)."}]}
```

## lk-8a3cc658-5185-4cf5-8127-a0fc990bc731

- inputSha256: `506824ac4412c0345ae4128758d638e2aace82c64646734c50c8d77c9f4ea237`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-086da93baca3684ce27ff62c (context), e-invoicing-royal-decree-2025-07-08/p-83555dafe009e9aae7826c73 (cited), e-invoicing-royal-decree-2025-07-08/p-41f6ccd18aa15f7864c2368c (context), vat-royal-decree-1-1992/p-df4126039c4e159c195e1fea (context), vat-royal-decree-1-1992/p-a0031e0ab454b41e5ed8269e (cited), vat-royal-decree-1-1992/p-abdad900221c584351f5d345 (cited), vat-royal-decree-1-1992/p-2100b2b27bd83043d5e82ec8 (context), vat-royal-decree-1-1992/p-f8b1565de284a285ec7c2821 (cited), vat-royal-decree-1-1992/p-a7574ae21846d3b590af5bbc (context), vat-royal-decree-1-1992/p-d6795ae1143340511547914e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a3cc658-5185-4cf5-8127-a0fc990bc731","kind":"obligation","title":"Royal decree no. 1, art. 1: a taxable person issues an invoice to a private individual for the listed supplies, including all work in immovable property (art. 20, § 2) and supplies and services for erecting a building (VAT Code art. 64, § 4), when they take place in Belgium or tax becomes chargeable in advance","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-83555dafe009e9aae7826c73","quote":"De belastingplichtige die hierna vermelde leveringen van goederen of diensten die niet zijn vrijgesteld krachtens artikel 44 van het Wetboek en die niet bedoeld zijn in artikel 135, lid 1, punten a) tot g), van Richtlijn 2006/112/EG, verricht voor natuurlijke personen die ze bestemmen voor hun privégebruik, reikt een factuur uit wanneer deze handelingen overeenkomstig de artikelen 14, 14bis, 15 en 21bis van het Wetboek in België plaatsvinden, of wanneer, vóór de handeling, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en 22bis, § 1, derde lid, van het Wetboek"},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"3° de in artikel 20, § 2, vermelde handelingen;"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"4° de leveringen van goederen en de diensten bestemd voor de oprichting van een gebouw bedoeld in artikel 64, § 4, van het Wetboek;"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-f8b1565de284a285ec7c2821","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek."},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"van voor personen- of goederenvervoer bestemde nieuwe of tweedehandse landvoertuigen"},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"b) van jachten en plezierboten;"},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"c) van vliegtuigen, watervliegtuigen, hefschroefvliegtuigen, zweefvliegtuigen"},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"2° de leveringen van goederen bedoeld in artikel 1, § 9, van het Wetboek alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen"},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"5° de verkopen op afbetaling en de huurkopen;"},{"id":"e10","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"6° de leveringen die betrekking hebben op goederen die, gelet op de aard ervan, de wijze waarop zij worden aangeboden, de verkochte hoeveelheden of de toegepaste prijzen, kennelijk bestemd zijn voor een economisch gebruik, alsook de leveringen van goederen van de soort waarin de verkrijger handel drijft of die hij normaal bestemt voor de uitoefening van zijn economische activiteit;"},{"id":"e11","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"7° de leveringen verricht in inrichtingen of op plaatsen die normaal niet toegankelijk zijn voor particulieren;"},{"id":"e12","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"8° de leveringen verricht door voortbrengers- of grossiersbedrijven;"},{"id":"e13","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"9° de leveringen van onderdelen, toebehoren en uitrustingsstukken voor de onder 1° vermelde goederen"},{"id":"e14","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"wanneer de prijs, met inbegrip van de belasting over de toegevoegde waarde, meer bedraagt dan 125 euro;"},{"id":"e15","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"10° de verrichtingen van verhuizing of meubelbewaring en de bij die handelingen behorende prestaties;"},{"id":"e16","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"11° de in artikel 42, § 3, eerste lid, 1° tot 8°, van het Wetboek bedoelde leveringen van goederen en diensten;"},{"id":"e17","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"12° leveringen van beleggingsgoud, gedefinieerd in artikel 1, § 8, van het Wetboek, waarvan het bedrag meer dan 2.500 euro bedraagt"},{"id":"e18","sourceId":"vat-royal-decree-1-1992","passageId":"p-a0031e0ab454b41e5ed8269e","quote":"is de belastingplichtige bedoeld in artikel 50, § 4, van het Wetboek ervan ontheven een factuur uit te reiken voor de diensten die hij verricht."},{"id":"e19","sourceId":"vat-royal-decree-1-1992","passageId":"p-abdad900221c584351f5d345","quote":"(4)<KB 2025-07-08/02, art. 2, 054; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"Taxable person performing the listed supplies of goods or services for natural persons who use them for private purposes.","evidenceIds":["e1"]},"action":{"text":"Issues an invoice for the listed supplies (royal decree no. 1, art. 1, first paragraph, 1° to 12°).","evidenceIds":["e1"]},"conditions":[{"text":"Only supplies not exempt under VAT Code art. 44 and not covered by art. 135(1)(a) to (g) of Directive 2006/112/EC, made for natural persons for their private use, which take place in Belgium under VAT Code arts. 14, 14bis, 15 and 21bis, or for which the tax becomes chargeable before the transaction on all or part of the price under VAT Code arts. 17, § 1, third paragraph, and 22bis, § 1, third paragraph.","evidenceIds":["e1"]},{"text":"Construction items: 3° the operations listed in art. 20, § 2 of the decree, which covers all work in immovable property within VAT Code art. 19, § 2 (and further listed operations to the extent they are not work in immovable property); 4° supplies of goods and services intended for the erection of a building within VAT Code art. 64, § 4.","evidenceIds":["e2","e3","e4"]},{"text":"The other listed supplies: 1° new or second-hand land vehicles (above the engine thresholds), yachts and pleasure boats, and aircraft; 2° supplies of goods within VAT Code art. 1, § 9, and the creation, transfer and re-transfer of rights in rem in them not exempt under art. 44, § 3, 1°; 5° hire-purchase and instalment sales; 6° supplies of goods evidently intended for economic use, or of a kind the customer trades in or normally uses in his economic activity; 7° supplies in establishments or places not normally open to private persons; 8° supplies by producers or wholesalers; 9° parts, accessories and equipment for the goods under 1°, and work on them other than washing, above EUR 125 including VAT; 10° removals and furniture storage; 11° the supplies within VAT Code art. 42, § 3, first paragraph, 1° to 8°; 12° supplies of investment gold above EUR 2,500.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"]}],"exceptions":[{"text":"A taxable person referred to in VAT Code art. 50, § 4 is relieved of issuing an invoice for the services it performs (art. 1, second paragraph).","evidenceIds":["e18"]}],"timing":[{"text":"The introductory sentence of art. 1, first paragraph, was replaced by the royal decree of 8 July 2025, art. 2, in force 1 January 2026.","evidenceIds":["e19"]}],"quantities":[{"text":"EUR 125 including VAT (item 9°) and EUR 2,500 (investment gold, item 12°).","evidenceIds":["e14","e17"]}],"limitations":["Verify the current VAT Code, implementing decrees and applicability; distinguish the operative text from the explanatory report.","This is a distinct invoicing obligation, not a general B2C structured electronic invoicing mandate. The list of art. 1, first paragraph, 1° to 12°, and the second paragraph are quoted from the consolidated royal decree no. 1 (vat-royal-decree-1-1992, Justel updates to 31 December 2025); the passages have no version ID and later amendments were not checked. VAT Code arts. 19, § 2, 64, § 4 and 50, § 4 were not read for this proposition, so the exact reach of items 3° and 4° and of the exemption is not set out here; the 3° summary rests on the first sentences of art. 20, § 2.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the listed supplies of art. 1, first paragraph, 1° to 12° (with 3°, work in immovable property under art. 20, § 2, and 4°, erection of a building, stated separately), the second-paragraph exemption and the 1 January 2026 date of the new introductory sentence were added from the archived royal decree no. 1; the advance-chargeability branch moved from timing to conditions. The original evidence e1 is kept.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08, vat-royal-decree-1-1992 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-ad49bad6-2270-4b3b-b268-50cc670ed884

- inputSha256: `5092f9f5cc64dbd2697f9cc8095d2e1be091beeb50703fb8f8f66351f31d67f5`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-25b1c79d5bd067feb800188f (context), e-invoicing-royal-decree-2025-07-08/p-b3ca8a9011ff5ff7bdc8e2a9 (cited), e-invoicing-royal-decree-2025-07-08/p-c8c45c93000381fff7711ee3 (context), e-invoicing-royal-decree-2025-07-08/p-3524c84a6cabb8144b60d526 (context), e-invoicing-royal-decree-2025-07-08/p-4867f58bde16a3b16bc21d9e (cited), e-invoicing-royal-decree-2025-07-08/p-de072463f7d587d8321cb110 (context), vat-royal-decree-2025-12-17/p-6ad713955179c29b278b6615 (context), vat-royal-decree-2025-12-17/p-8327c79033a12f2ce2455064 (cited), vat-royal-decree-2025-12-17/p-1818cdd815e78e481c157441 (cited), vat-royal-decree-2025-12-17/p-30443adcd3e7263ffa111c65 (context), vat-royal-decree-2025-12-17/p-5d92e9d8e6bb36917069d1f6 (cited), vat-royal-decree-2025-12-17/p-48445c5e7dbca5a043e5a67a (context), vat-royal-decree-2025-12-17/p-39a95f95d8c2e9065d30d211 (context), vat-royal-decree-2025-12-17/p-764c6c3b3c9ace797186c718 (cited), vat-royal-decree-2025-12-17/p-1806d8d4486f191da8e1c44a (context), vat-royal-decree-2025-12-17/p-97d4ad30523fd3fb1f7690ea (context), e-invoicing-royal-decree-2025-07-08/p-71399a57e858cec7c46288aa (cited), e-invoicing-royal-decree-2025-07-08/p-537b3b9f6fbbc93c22c2d25d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad49bad6-2270-4b3b-b268-50cc670ed884","kind":"reference","title":"Structured e-invoice VAT rounding: original explanatory report and repeal marker","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-b3ca8a9011ff5ff7bdc8e2a9","quote":"Overeenkomstig de Europese semantische en syntactische normen inzake elektronische facturering (zie hoger) is er voor gestructureerde elektronische facturen die aan die normen voldoen evenwel alleen afronding mogelijk van het totaalbedrag van de belasting dat op die facturen is opgenomen, en niet per lijn (per handeling) van de gestructureerde elektronische factuur."},{"id":"e2","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-4867f58bde16a3b16bc21d9e","quote":"<Opgeheven bij KB 2025-12-17/06, art. 11, 002; Inwerkingtreding : 01-01-2026>"},{"id":"e3","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-8327c79033a12f2ce2455064","quote":"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen."},{"id":"e4","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026."},{"id":"e5","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-5d92e9d8e6bb36917069d1f6","quote":"In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e6","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-764c6c3b3c9ace797186c718","quote":"Publicatie: 31 december 2025"},{"id":"e7","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-1818cdd815e78e481c157441","quote":"Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven."},{"id":"e8","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-71399a57e858cec7c46288aa","quote":"Dit besluit treedt in werking op 1 januari 2026."}],"actor":{"text":"Taxable person issuing structured electronic invoices under VAT Code art. 53, § 2bis.","evidenceIds":["e3"]},"action":{"text":"The original explanatory report describes total-VAT rather than line-level rounding for conforming structured invoices. Article 4 of the royal decree of 8 July 2025, which the report explains, never applied: article 11 of the royal decree of 17 December 2025 repealed it before the decree of 8 July 2025 entered into force on 1 January 2026, so the report is explanation of a provision that was never in force. The current rule is royal decree no. 8, art. 1, fourth paragraph, added by the royal decree of 17 December 2025, art. 10: structured electronic invoices issued under VAT Code art. 53, § 2bis follow the rounding rules that form part of the standards referred to in art. 13ter of royal decree no. 1.","evidenceIds":["e1","e7","e8","e3"]},"timing":[{"text":"The repeal of article 4 by article 11 of the royal decree of 17 December 2025 enters into force on the day that decree is published in the Belgian Official Gazette (art. 33, second paragraph), which is 31 December 2025. The Justel annotation on article 4 gives 1 January 2026 instead; the decree's own text governs. Either date is no later than 1 January 2026, when the royal decree of 8 July 2025 enters into force, so article 4 never applied.","evidenceIds":["e5","e6","e2","e8"]},{"text":"Chapter 4 of the royal decree of 17 December 2025, which includes art. 10, enters into force on 1 January 2026.","evidenceIds":["e4"]}],"limitations":["Archived explanatory report and amendment marker. The current rule is read from the amending royal decree of 17 December 2025 (vat-royal-decree-2025-12-17); a consolidated text of royal decree no. 8 is not archived. Rounding rules inside EN 16931 and Peppol BIS are not archived.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-11: after review run-lr5-opus-p102-a, the 'verify' note was replaced by a pointer to the current rule (royal decree no. 8, art. 1, fourth paragraph, inserted by the royal decree of 17 December 2025, art. 10, from 1 January 2026) and the actor changed from 'Researcher' to the taxable person.","Remote factory improvement 2026-12-12 (session claude-p1-002-pilot): after reviews run-lr5-opus-r82-a and -b, the repeal date now follows art. 33, second paragraph, of the royal decree of 17 December 2025 (publication day, 31 December 2025) instead of the Justel annotation (1 January 2026), and article 4 is described as never having applied. The difference between the two dates changes no behaviour, because both precede or coincide with the decree's commencement; it is recorded here and in lk-d7e5b888 as documentation only.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from vat-royal-decree-2025-12-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df

- inputSha256: `ac3adb5055d938ccfb49a6b9d44fa315dcb74728eb60ebb5e635bda60ce3cb39`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-1ab08ef04c7d6548a44cd2fe (context), construction-liability-insurance-act-2019/p-298eb01129cc73b233636f84 (cited), construction-liability-insurance-act-2019/p-7df450e3d77f812b244fc45a (context), ten-year-liability-insurance-act-2017/p-5be9be1bc982d0615d1d9626 (context), ten-year-liability-insurance-act-2017/p-d87a78c3d14a5479465333df (cited), ten-year-liability-insurance-act-2017/p-59a3a09c342fa6efc29dc8be (context), ten-year-liability-insurance-act-2017/p-39c70c9b6991eb3d2e283cd4 (context), ten-year-liability-insurance-act-2017/p-1ae061e0838f27ad45322ee4 (cited), ten-year-liability-insurance-act-2017/p-bcb68c6c6370f5c37696ad56 (context), ten-year-liability-insurance-act-2017/p-51e5a2e95055e78541b07969 (context), ten-year-liability-insurance-act-2017/p-dacbaa59b1ff199b163302fa (cited), ten-year-liability-insurance-act-2017/p-ed06e887faccc786deb35a7d (context), ten-year-liability-insurance-act-2017/p-fad626b986c95ac0bc2691fa (context), ten-year-liability-insurance-act-2017/p-9f11a10424ff3fdb970c429d (cited), ten-year-liability-insurance-act-2017/p-cfb8434f6b28a7693cba052f (cited), ten-year-liability-insurance-act-2017/p-64f0c51dda17d33bd532aaa8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df","kind":"exception","title":"Act of 31 May 2017 art. 9 (replaced by art. 24 of the Act of 9 May 2019, applicable from 1 July 2018): by derogation from art. 5, a contractor, architect or other construction service provider who acts as an official of a public authority or of a body dependent on it need not be covered by ten-year civil liability insurance if that authority or body covers the liability; failing insurance, the authority or body is liable towards injured parties under the same conditions as the insurer","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-298eb01129cc73b233636f84","quote":"In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan."},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-298eb01129cc73b233636f84","quote":"Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming"},{"id":"e3","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-d87a78c3d14a5479465333df","quote":"In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.\nBij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet."},{"id":"e4","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-d87a78c3d14a5479465333df","quote":"W 2019-05-09/16, art. 24, 003; Inwerkingtreding : 01-07-2018"},{"id":"e5","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-1ae061e0838f27ad45322ee4","quote":"Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3."},{"id":"e6","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-dacbaa59b1ff199b163302fa","quote":"een bepaald onroerend werk op woningen die in België gelegen zijn te verrichten waarvoor de tussenkomst van een architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;"},{"id":"e7","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-9f11a10424ff3fdb970c429d","quote":"Zij geldt voor werken in onroerende staat waarvan de definitieve stedenbouwkundige vergunning werd afgeleverd na inwerkingtreding van deze wet."},{"id":"e8","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-cfb8434f6b28a7693cba052f","quote":"treedt deze wet in werking op 1 juli 2018."}],"actor":{"text":"A contractor, architect or other construction service provider within the 2017 Act (work on dwellings situated in Belgium for which an architect is compulsory under art. 4 of the Act of 20 February 1939) who carries out the activity as an official of a public authority or of a body dependent on it; and that authority or body.","evidenceIds":["e3","e6"]},"action":{"text":"The professional need not be covered by the ten-year civil liability insurance otherwise required by art. 5. Failing insurance, the authority or body is liable towards injured parties under the same conditions as the insurer, within the limits of the guarantee set by the Insurance Act of 4 April 2014, and the detailed insurance rules and conditions that the King set in implementation of the 2017 Act apply to it.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The professional carries out the activity as an official of the public authority or of a body dependent on it.","evidenceIds":["e3"]},{"text":"The ten-year liability is covered by that authority or body.","evidenceIds":["e3"]}],"timing":[{"text":"The replaced art. 9 applies from 1 July 2018 (Justel note to art. 9), the date the 2017 Act entered into force (art. 22). The Act applies to works whose final planning permission was issued after its entry into force (art. 21).","evidenceIds":["e4","e7","e8"]}],"limitations":["Scope: the 2017 Act concerns ten-year liability for work on dwellings in Belgium for which an architect is compulsory (art. 2 definitions of contractor, architect, other service provider and dwelling; art. 3 limits the insured liability to the solidity, stability and watertightness of the closed shell where these endanger the dwelling's solidity or stability). Works on non-residential buildings are outside it. Art. 21 has further transitional rules for insurance contracts and, for one year, Breyne contracts.","Primary evidence is the consolidated art. 9 of the Act of 31 May 2017 (ten-year-liability-insurance-act-2017, Justel text); e1 and e2 quote the replacing art. 24 of the Act of 9 May 2019, whose wording matches. Not to be confused with art. 9 of the Act of 9 May 2019, which is the corresponding public-official derogation for professional liability insurance.","The Act of 22 July 2026 (in force 1 September 2027) amends arts. 3 and 7 of the 2017 Act according to the Justel change list; art. 9 is not listed as amended.","Implementing royal decrees on the detailed insurance rules were not read; the extent of the authority's liability beyond the quoted wording stays unknown. Research proposition, not validated; empty arrays do not establish the absence of other conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: after the blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b) and the GPT-6.2 follow-up (lp-2fa04a03a9093e49f404b3f8), the consolidated art. 9 of the 2017 Act is cited and named in the title; the authority's liability is stated as the consequence of the derogation (with the 2014 Insurance Act limits and the royal-decree rules) rather than as an exception; the art. 2 dwelling/architect scope and the 1 July 2018 start are recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from ten-year-liability-insurance-act-2017 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION"}
```

## lk-c3344835-16b1-417e-99c4-cffb595d03d0

- inputSha256: `149dee2ae5897d7d86c2758fe82f07e14067f3619744ba0a914da0f4e0735469`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-41f6ccd18aa15f7864c2368c (context), e-invoicing-royal-decree-2025-07-08/p-cb2e19b764a62a143df717d4 (cited), e-invoicing-royal-decree-2025-07-08/p-3524c84a6cabb8144b60d526 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3344835-16b1-417e-99c4-cffb595d03d0","kind":"exception","title":"Agreed European-standard alternative to Peppol","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"In afwijking van het eerste lid en overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek, mag de in het eerste lid bedoelde belastingplichtige, mits akkoord tussen de betrokken partijen, een gestructureerde elektronische factuur uitreiken in een ander formaat dan Peppol BIS in de UBL-versie en desgevallend op enigerlei andere digitale wijze dan via een in het eerste lid, 2°, bedoeld transmissienetwerk, op voorwaarde dat dat formaat voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU."}],"actor":{"text":"Taxable person covered by article 13ter first paragraph.","evidenceIds":["e1"]},"action":{"text":"May issue in a different format and where appropriate another digital transmission method.","evidenceIds":["e1"]},"conditions":[{"text":"Agreement of the parties and conformity with European standard and syntax list.","evidenceIds":["e1"]}],"limitations":["Verify VAT Code article 53 §2bis, current amendments, technical specifications, scope and any transitional administrative measures. Article 6 states 1 January 2026; no independent applicability review.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59

- inputSha256: `6885be57450e0c1c1194b22887be301dca715ac88bb089eedd9ebfa1767f907a`
- dependencyDigests: `{}`
- passages: e-invoicing-royal-decree-2025-07-08/p-41f6ccd18aa15f7864c2368c (context), e-invoicing-royal-decree-2025-07-08/p-cb2e19b764a62a143df717d4 (cited), e-invoicing-royal-decree-2025-07-08/p-3524c84a6cabb8144b60d526 (context), vat-code-art-53/p-052e48d15b0e5f08c85e3cfc (context), vat-code-art-53/p-72f5aef3b5b710f5b8d1cbdc (cited), vat-code-art-53/p-ebd5ebb2410ca74994b04280 (context), vat-code-art-53/p-c9b411e2e9d0e3a98e4a8e2c (cited), vat-code-art-53/p-e4fca6f1cff90b5854bc330c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59","kind":"obligation","title":"Default Peppol structured invoice format and network","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"De belastingplichtige die er overeenkomstig artikel 53, § 2bis, eerste lid, van het Wetboek toe gehouden is een gestructureerde elektronische factuur uit te reiken, reikt die factuur uit:"},{"id":"e2","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"in overeenstemming met de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU zoals geconcretiseerd in het formaat Peppol BIS in de UBL-versie;"},{"id":"e3","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"via het Peppol-transmissienetwerk."},{"id":"e4","sourceId":"e-invoicing-royal-decree-2025-07-08","passageId":"p-cb2e19b764a62a143df717d4","quote":"mits akkoord tussen de betrokken partijen"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen."},{"id":"e6","sourceId":"vat-code-art-53","passageId":"p-72f5aef3b5b710f5b8d1cbdc","quote":"De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2."},{"id":"e7","sourceId":"vat-code-art-53","passageId":"p-c9b411e2e9d0e3a98e4a8e2c","quote":"Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)"}],"actor":{"text":"Taxable person required to issue structured invoices under VAT Code article 53 §2bis first paragraph.","evidenceIds":["e1"]},"action":{"text":"Issue in the European-standard Peppol BIS UBL format and via Peppol.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Article 13ter second paragraph allows alternatives by mutual agreement subject to European standard and syntax requirements; see separate proposition.","evidenceIds":["e4"]},{"text":"Under VAT Code art. 53, § 2bis, last paragraph, in the text from 20 February 2026 (law of 10 February 2026), the issuer need not issue a structured electronic invoice where the recipient cannot, for technical reasons, receive it itself or through a third party; an ordinary invoice under § 2 is still due. The duty that triggers this format rule is then absent.","evidenceIds":["e5","e6","e7"]}],"limitations":["Verify VAT Code article 53 §2bis, current amendments, technical specifications, scope and any transitional administrative measures. Article 6 states 1 January 2026; no independent applicability review.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-11: after review run-lr5-opus-p102-a, the VAT Code art. 53, § 2bis, last-paragraph exception (recipient technically unable to receive) was added from the archived FisconetPlus text from 20 February 2026.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from e-invoicing-royal-decree-2025-07-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e

- inputSha256: `d40e89392e3a5f6210ff37e878dedbb63ce9520ba971dacd79426902860d3208`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-c9faba6655ada2982482704f (context), unemployment-royal-decree-1991/p-1b00c3cf5b71c9cf9f27a4af (cited), unemployment-royal-decree-1991/p-874426532a6b1fafebd749d5 (context), unemployment-royal-decree-1991/p-61fcc159e358d4a319ffbb44 (context), unemployment-royal-decree-1991/p-c734ecdb86d005566dd7348b (cited), unemployment-royal-decree-1991/p-786cafd17b9a85fb46bc64f8 (context), unemployment-royal-decree-1991/p-a1ce8706e68be2c9c2d54e9d (context), unemployment-royal-decree-1991/p-7dbdcf88602cf0cecf45196f (cited), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), programme-act-2025-07-18/p-30cb69966f4b709c4988641b (context), programme-act-2025-07-18/p-3c5cee74ff3fcd54e58f86b9 (cited), programme-act-2025-07-18/p-8349ff01b7b8f63703482921 (context), programme-act-2025-07-18/p-ebe24ebf3805e4c83facc77c (context), programme-act-2025-07-18/p-e0248fbfe8e85f927a8679e2 (cited), programme-act-2025-07-18/p-13b57b28b333082b4f6a0453 (cited), programme-act-2025-07-18/p-6345d95e8a5b729bbece2fc0 (context), constitutional-court-2026-096/p-d6870d87509b4feb0a693587 (context), constitutional-court-2026-096/p-26440d515adca4511ed4ce74 (cited), constitutional-court-2026-096/p-d902262b15c8344036c03534 (context), constitutional-court-2026-096/p-40f8fb0a2029586cf8f5ce02 (context), constitutional-court-2026-096/p-61983bbc908d0494764a38ef (cited), constitutional-court-2026-096/p-199a9e9b8c47004f353761ea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e","kind":"threshold","title":"Unemployment royal decree arts. 30, 33 and 42bis: from 1 March 2026 a full-time worker needs 312 working days in 36 months for benefits; temporarily unemployed full-time and voluntary part-time workers are exempt from the waiting period","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"moet de voltijdse werknemer een wachttijd doorlopen hebben die 312 arbeidsdagen in de loop van de 36 maanden onmiddellijk voorafgaand aan de uitkeringsaanvraag omvat."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"De in het eerste lid bedoelde referteperiode wordt verlengd met het aantal dagen dat begrepen is in de periode:"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"(1)<W 2025-07-18/06, art. 98, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"tewerkgesteld zijn geweest in een deeltijdse arbeidsregeling die normaal gemiddeld per week ten minste 12 uren bedraagt"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"een wachttijd doorlopen hebben van evenveel halve arbeidsdagen als het aantal arbeidsdagen bepaald"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"wordt de voltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"wordt de vrijwillig deeltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"(1)<KB 2022-07-07/01, art. 2, 302; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"(2)<W 2025-07-18/06, art. 113, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"Voor het bepalen van het vereiste aantal arbeidsdagen wordt geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen die een eerdere toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33 voorafgaan."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"Moet evenmin wachttijdvoorwaarden vervullen de leerling bedoeld in artikel 27, 2°, c, die tijdelijk werkloos wordt gesteld"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"(1)<W 2025-07-18/06, art. 101, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e13","sourceId":"programme-act-2025-07-18","passageId":"p-3c5cee74ff3fcd54e58f86b9","quote":"In afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026."},{"id":"e14","sourceId":"programme-act-2025-07-18","passageId":"p-e0248fbfe8e85f927a8679e2","quote":"De werknemer die, in toepassing van artikel 30, 32 of 33 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, vóór 1 maart 2026 tot het recht op uitkeringen werd toegelaten en die nog toelaatbaar is op basis van artikel 42 van het voormelde koninklijk besluit, zoals van toepassing tot 28 februari 2026, behoudt dit recht op uitkeringen onder de hierna vermelde voorwaarden, ten laatste tot 30 juni 2030."},{"id":"e15","sourceId":"programme-act-2025-07-18","passageId":"p-13b57b28b333082b4f6a0453","quote":"De paragrafen 1 tot 3 zijn niet meer van toepassing indien de werknemer, wanneer hij na een onderbreking bedoeld in artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991, vanaf 1 maart 2026 een uitkeringsaanvraag indient als volledig werkloze voor alle dagen van de week, de toelaatbaarheidsvoorwaarden van artikel 30 of 33, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026, vervult."},{"id":"e16","sourceId":"programme-act-2025-07-18","passageId":"p-13b57b28b333082b4f6a0453","quote":"(NOTA : bij arrest nr. 96/2026 van 10-09-2026 (2026-09-10/16, B.St. 13-11-2026, p. 60378), heeft het Grondwettelijk Hof artikel 212"},{"id":"e17","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"- vernietigt artikel 212, § 1, tweede lid, 4° tot 6°, van de programmawet van 18 juli 2025,"},{"id":"e18","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"in zoverre die bepaling voor de erin bedoelde werknemers in een kortere duur van het recht op"},{"id":"e19","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"werkloosheidsuitkeringen voorziet dan de duur van twaalf maanden die in de regel voortvloeit"},{"id":"e20","sourceId":"constitutional-court-2026-096","passageId":"p-26440d515adca4511ed4ce74","quote":"- verwerpt de beroepen voor het overige."},{"id":"e21","sourceId":"constitutional-court-2026-096","passageId":"p-61983bbc908d0494764a38ef","quote":"tot 6°, van de wet van 18 juli 2025, slechts negen, acht of zes maanden. In werkelijkheid zijn"},{"id":"e22","sourceId":"unemployment-royal-decree-1991","passageId":"p-c734ecdb86d005566dd7348b","quote":"derde bedraagt van het normaal gemiddeld wekelijks aantal arbeidsuren van de (maatpersoon)"},{"id":"e23","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"een uitkering heeft ontvangen ingevolge de Belgische wetgeving inzake de ziekte- of invaliditeitsverzekering"},{"id":"e24","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"van de uitoefening gedurende een periode van ten minste drie maanden van een beroep waardoor de werknemer niet onder de sociale zekerheid, sector werkloosheid, valt"},{"id":"e25","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"het genot van onderbrekingsuitkeringen werd toegekend"},{"id":"e26","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"van voorlopige hechtenis of vrijheidsberoving"}],"actor":{"text":"Workers applying for unemployment benefits.","evidenceIds":["e1"]},"action":{"text":"To be admitted, a full-time worker must have completed a waiting period of 312 working days in the 36 months before the benefit application; a voluntary part-time worker needs at least 12 hours a week (or one third of a full-time week) and as many half working days.","evidenceIds":["e1","e4","e5","e22"]},"conditions":[{"text":"The 36-month reference period is extended by periods of sickness or invalidity benefits, certain non-insured occupations, career-break benefits and detention.","evidenceIds":["e2","e23","e24","e25","e26"]},{"text":"Working days and assimilated days that precede an earlier admission to benefits under art. 30 or 33 are not counted again.","evidenceIds":["e10"]}],"exceptions":[{"text":"A full-time worker or voluntary part-time worker who becomes temporarily unemployed is admitted with exemption from the waiting period (art. 42bis).","evidenceIds":["e6","e7","e8"]},{"text":"An apprentice meant in art. 27, 2°, c, who is placed on temporary unemployment while in alternating or part-time training and no longer subject to compulsory education need not meet waiting-period conditions either.","evidenceIds":["e11"]}],"timing":[{"text":"Art. 30 in this wording and the amended art. 33 apply from 1 March 2026 (Act of 18 July 2025); art. 42bis in its current wording from 1 July 2022, as amended with effect from 1 March 2026.","evidenceIds":["e3","e12","e8","e9"]},{"text":"Transitional rules (Programme Act of 18 July 2025, arts. 207 to 216): the amending sections take effect on 1 March 2026. A worker admitted before 1 March 2026 under the earlier arts. 30, 32 or 33 and still admissible under the earlier art. 42 keeps the right to benefits for a limited period, at the latest until 30 June 2030 (art. 212 § 1, with durations of 6 to 24 months by situation and separate rules from age 55 or with a long career); those rules stop applying once he meets the new admission conditions on a later application as fully unemployed. Justel notes that the Constitutional Court (judgment no. 96/2026 of 10 September 2026) annulled art. 212 § 1, second paragraph, 4° to 6° in part; the scope is recorded in the next timing claim. These rules concern fully unemployed workers; the art. 42bis exemption for temporarily unemployed workers has no transitional limit in the passages read.","evidenceIds":["e13","e14","e15","e16"]},{"text":"Constitutional Court judgment no. 96/2026 of 10 September 2026: the Court annuls art. 212 § 1, second paragraph, 4° to 6° of the Programme Act of 18 July 2025 in so far as it gives the workers it covers (those in the third compensation period, for whom the Act set nine, eight or six months) a shorter duration of the right to unemployment benefits than the twelve months that as a rule follow from the new general scheme of art. 169 of the same Act. It rejects the actions for the rest, so the 312-day admission condition, the twelve-month general limit and the other transitional rules stand.","evidenceIds":["e17","e18","e19","e21","e20"]}],"quantities":[{"text":"312 working days in 36 months (full-time); weekly part-time regime of at least 12 hours.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-5f5a793b0325b657f423f7349f963c58 (p-1b00c3cf5b71c9cf9f27a4af, p-c734ecdb86d005566dd7348b); Research package rq-02c424b01aca8784044125388dc7007f (p-7dbdcf88602cf0cecf45196f).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026 follow-up: the transitional rules were read in the archived Programme Act of 18 July 2025 (source programme-act-2025-07-18, arts. 207 to 216) and are summarised in a timing claim; the durations per situation and the age-55 and long-career rules of art. 212 §§ 2 and 3 and art. 214 are not recorded in detail. For Flie, a temporarily unemployed construction worker does not need a qualifying period; Flie need not compute waiting periods.","9 December 2026, archived texts: Constitutional Court judgment no. 96/2026 is archived (source constitutional-court-2026-096, Dutch text) and its operative part and considerations B.53 to B.62 were read; the scope of the annulment is now a timing claim. The operative part does not maintain the effects of the annulled provision and sets no date; how the RVA applies the annulment to rights that already ended, and whether the legislature has since replaced the annulled durations, is not in the saved texts. The judgment concerns fully unemployed workers admitted before 1 March 2026; nothing in the parts read concerns the art. 42bis exemption for temporarily unemployed workers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2025-07-18, unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ten-year-liability-insurance-act-2017 p-dacbaa59b1ff199b163302fa (cited by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 2.Voor de toepassing van deze wet wordt verstaan onder:
1° aannemer: iedere natuurlijke of rechtspersoon, die zich er toe verbindt om voor rekening van een ander en tegen rechtstreekse of onrechtstreekse vergoeding, in volledige onafhankelijkheid maar zonder vertegenwoordigingsbevoegdheid, een bepaald onroerend werk op woningen die in België gelegen zijn te verrichten waarvoor de tussenkomst van een architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
2° architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect wanneer zijn tussenkomst wettelijk verplicht is krachtens artikel 4 van dezelfde wet en voor zover zijn of haar activiteit betrekking heeft op in België uitgevoerde werken en geleverde prestaties;
3° andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid maar zonder vertegenwoordigingsbevoegdheid, immateriële prestaties te verrichten die betrekking hebben op een bepaald onroerend werk op woningen die in België gelegen zijn. Het betreft onroerende werken waarvoor de tussenkomst van de architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
4° woning: gebouw bestemd voor bewoning;
Hieronder wordt verstaan een gebouw of het gedeelte van een gebouw, inzonderheid een eengezinswoning of een appartement, dat van bij de aanvang van de onroerende werken wegens zijn aard uitsluitend of hoofdzakelijk is bestemd voor bewoning door een gezin of door een alleenstaande, en waar de verschillende gezinsactiviteiten worden uitgeoefend.
Zijn geen woning in de zin van deze omschrijving: de kamers in gemeenschappelijke gebouwen, d.w.z. de gebouwen waarvan ten minste één woonplaats of een sanitair lokaal wordt gebruikt door meerdere personen die onderling geen familiale band met elkaar hebben.
De Koning kan specifieke vormen van bewoning uitsluiten van het begrip woning.
5° [1 verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6°, en 7°, van de wet van 4 april 2014 betreffende de verzekeringen;]1
[1 6° de FSMA: de Autoriteit voor Financiële Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financiële sector en de financiële diensten;
7° de minister: de minister bevoegd [2 voor Verzekeringen;]2]1
[2 8° gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.]2
----------
(1)<W 2018-07-30/47, art. 96, 002; Inwerkingtreding : 15-09-2018>
(2)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-ed06e887faccc786deb35a7d (cited by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 3.Voor de toepassing van deze wet wordt met verzekering van de tienjarige burgerlijke aansprakelijkheid bedoeld, de verzekering die de burgerlijke aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken, beperkt tot de soliditeit, stabiliteit en waterdichtheid van de gesloten ruwbouw, wanneer deze laatste de soliditeit of de stabiliteit van de woning in gevaar brengt, met uitsluiting van:
1° de schade ingevolge radioactiviteit;
2° de schade voortvloeiend uit lichamelijke letsels [1 ...]1;
3° de schade van esthetische aard;
4° de zuivere immateriële schade;
5° de zichtbare schade of schade die door de verzekerde is gekend op het moment van voorlopige oplevering of die rechtstreeks volgt uit fouten, gebreken of wanprestaties door hem gekend op het moment van voormelde oplevering;
6° de schade ingevolge niet-accidentele pollutie;
7° de meerkosten voortvloeiend uit de wijzigingen en/of verbeteringen aan de woning na schadegeval;
8° de materiële en immateriële schade lager dan 2 500 euro. Dit bedrag is verbonden met de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval;
[1 9° schade voor dewelke de regelgeving een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.]1
De uitsluitingen bepaald in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing.
----------
(1)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-39c70c9b6991eb3d2e283cd4 (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 4. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, evenals zijn aangestelden en onderaannemers.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefenen, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomité en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon in het kader van de uitoefening van het beroep van architect, van aannemer of van andere dienstverlener in de bouwsector.
Hoofdstuk 3. - Verplichting tot verzekering
```

### ten-year-liability-insurance-act-2017 p-1ae061e0838f27ad45322ee4 (cited by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 5. Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3.
```

### ten-year-liability-insurance-act-2017 p-bcb68c6c6370f5c37696ad56 (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 6. In de verzekeringsovereenkomst mag de dekking van de aansprakelijkheid bedoeld in artikel 3, per schadegeval, voor het totaal van de materiële en immateriële schade niet lager zijn dan :
1° 500 000 euro, ingeval de waarde van de wederopbouw van het gebouw bestemd voor bewoning 500 000 euro overstijgt;
2° de waarde van de wederopbouw van de woning, indien de waarde van de wederopbouw van het gebouw bestemd voor bewoning minder bedraagt dan 500 000 euro.
De bedragen bedoeld in het eerste lid zijn gekoppeld aan de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval.
```

### ten-year-liability-insurance-act-2017 p-51e5a2e95055e78541b07969 (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
Hoofdstuk 2. - Toepassingsgebied
```

### civil-code-book-7-act-2026 p-0a6c89a60d1c0ab1a60941b6 (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28)

```text
Art. 37. In artikel 2.4.2.2, § 3, van het Belgisch Scheepvaartwetboek, worden de woorden "Titel XIII van boek III van het Burgerlijk Wetboek" vervangen door "Titel 4 van boek 7 van het Burgerlijk Wetboek".
Afdeling 7. - Wijziging van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect
```

### civil-code-book-7-act-2026 p-a312a9d3346a8a92a60875d6 (cited by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28)

```text
Art. 38. In artikel 3, eerste lid, inleidende zin, van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect worden de woorden "de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken" vervangen door de woorden "artikel 7.4.57 van het Burgerlijk Wetboek dekt, voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk".
```

### civil-code-book-7-act-2026 p-ca60cab7189bb50d0496d2fe (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28)

```text
Art. 39. In artikel 7 van dezelfde wet worden de woorden "gedurende de periode van tien jaar volgend op de aanvaarding van de werken en" vervangen door de woorden "voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk".
Afdeling 8. - Wijziging van de wet van 9 mei 2019 betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28)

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
Dossiernummer : 2026072212
Naar boven
Naar boven
```

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28)

```text
Titel
2026005775
22 JULI 2026. - Wet tot invoeging van boek 7 "Bijzondere contracten" in het Burgerlijk Wetboek en tot wijziging van de boeken 1, 5, 8 en 9 van hetzelfde Wetboek en diverse andere wetten (Inwerkingtreding: 01-09-2027)
Bron: Justitie
Publicatie: 23 september 2026
Nummer: 2026005775
bladzijde: 51210
Dossiernummer: 2026-07-22/12
Inwerkingtreding : 1 september 2027
Deze tekst heeft de volgende teksten gewijzigd:
1971070904 2017030353 2019012168 2019013002 1804032154 1804032155 2019A12168 2022A32057 2022A32058 2025A05089 2019A12565 1804032150 2019A40586
```

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### e-invoicing-act-2024-02-06 p-e170a4554de73e6f41a2b130 (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 2. Artikel 1, § 13, van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 17 december 2012 en vervangen bij de wet van 16 oktober 2022 wordt aangevuld met de bepaling onder 3°, luidende:
"3° "gestructureerde elektronische factuur": een elektronische factuur die is opgesteld, verzonden en ontvangen in een gestructureerde elektronische vorm die automatische en elektronische verwerking ervan mogelijk maakt.".
```

### e-invoicing-act-2024-02-06 p-d87d3365b15a57a74670e78f (cited by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 3. In artikel 53 van hetzelfde Wetboek, vervangen bij de wet van 28 januari 2004 en laatstelijk gewijzigd bij de wet van 27 december 2021, worden de volgende wijzigingen aangebracht:
1° de inleidende zin van paragraaf 2, eerste lid, wordt vervangen als volgt:
" § 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG, reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:";
2° een paragraaf 2bis wordt ingevoegd, luidende:
" § 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1° of 3°, moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2 in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1° of 3°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.";
3° paragraaf 3 wordt vervangen als volgt:
" § 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.".
```

### e-invoicing-act-2024-02-06 p-1324021cb3b7c19d3b0b302b (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
HOOFDSTUK 3. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992
```

### vat-code-art-53 p-fe67593fad1c912f204d1f6e (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
§ 1ter. De administratie belast met de belasting over de toegevoegde waarde brengt aan de belastingplichtige die gehouden is tot het indienen van de in paragraaf 1, eerste lid, 2°, bedoelde aangifte een voorstel van vervangende aangifte ter kennis, na het verstrijken van een termijn van drie maanden volgend op het aangiftetijdvak, wanneer de in paragraaf 1, eerste lid, 2°, bedoelde aangifte niet binnen de vereiste termijn werd ingediend, behalve in de volgende gevallen:
1° wanneer de belastingplichtige niet als zodanig voor btw-doeleinden is geïdentificeerd overeenkomstig artikel 50;
2° wanneer de belastingplichtige de in de paragraaf 1, eerste lid, 2°, bedoelde aangifte heeft ingediend vóór de kennisgeving van deze vervangende aangifte;
3° wanneer de rechten van de Schatkist in gevaar zijn.
Het voorstel van vervangende aangifte bedoeld in het eerste lid herneemt het hoogste verschuldigde bedrag aan belasting opgenomen in de in paragraaf 1, eerste lid, 2°, bedoelde aangiften met betrekking tot de twaalf maanden voorafgaand aan het aangiftetijdvak van de niet binnen de vereiste termijn ingediende aangifte.
Bij gebrek aan een eerder ingediende aangifte in de loop van een aangiftetijdvak dat maximaal twaalf maanden aan het aangiftetijdvak van de niet-ingediende aangifte voorafgaat, of wanneer het in het tweede lid bedoelde bedrag lager is dan 2.100 euro, legt het in het eerste lid bedoelde voorstel van vervangende aangifte het verschuldigde bedrag aan belasting vast op 2.100 euro.
Het in het eerste lid bedoelde voorstel van vervangende aangifte wordt aan de in het eerste lid bedoelde belastingplichtige ter kennis gebracht bij gewone brief, en heeft uitwerking op de derde werkdag die volgt op die waarop de brief aan de aanbieder van de universele postdienst overhandigd werd, tenzij de geadresseerde het tegendeel bewijst. Het bevat de volgende vermeldingen:
1° de vermelding "voorstel van vervangende aangifte";
2° het aangiftetijdvak waarvoor de belastingplichtige geen aangifte heeft ingediend;
3° het verschuldigde bedrag aan belasting die, al naargelang het geval, overeenstemt met:
a) het hoogste verschuldigde bedrag aan belasting opgenomen in de in het tweede lid bedoelde aangiften, wanneer dat bedrag hoger is of gelijk aan 2.100 euro;
b) 2.100 euro, bij gebrek aan in het tweede lid bedoelde aangiften of wanneer het hoogste verschuldigde bedrag aan belasting opgenomen in de in het tweede lid bedoelde aangiften lager is dan 2.100 euro;
4° de wettelijke grondslag waarop de administratie zich steunt om het bedrag van de verschuldigde belasting vast te stellen.
De in het eerste lid bedoelde belastingplichtige kan de in paragraaf 1, eerste lid, 2°, bedoelde niet ingediende aangifte indienen binnen een termijn van een maand vanaf de datum van uitwerking van de in het eerste lid bedoelde kennisgeving van het voorstel van vervangende aangifte om het voorstel van vervangende aangifte te betwisten. De indiening van die aangifte maakt een einde aan de procedure van voorstel van vervangende aangifte.
Wanneer de in het eerste lid bedoelde belastingplichtige de in het vijfde lid bedoelde aangifte niet heeft ingediend binnen de erin vermelde termijn, wordt de vervangende aangifte definitief en worden die aangifte en het verschuldigde bedrag aan belasting zoals vastgesteld in het in het eerste lid bedoelde voorstel van vervangende aangifte, aan de in het eerste lid bedoelde belastingplichtige ter kennis gebracht bij gewone brief die de in het vierde lid bedoelde vermeldingen omvat. Die kennisgeving heeft uitwerking op de derde werkdag die volgt op die waarop de brief aan de aanbieder van de universele postdienst overhandigd werd, tenzij de geadresseerde het tegendeel bewijst.
De belastingplichtige kan bezwaar indienen tegen de in het zesde lid bedoelde definitieve vervangende aangifte op het elektronische adres, binnen de termijn en volgens de modaliteiten, zoals bepaald door de Koning.
De kennisgeving van de definitieve vervangende aangifte doet geen afbreuk aan het recht van de administratie belast met de belasting over de toegevoegde waarde om de correcte toepassing na te gaan van de verschuldigde belasting ten aanzien van het aangiftetijdvak dat betrekking heeft op de vervangende aangifte en om desgevallend het bedrag ervan te corrigeren.
De in het eerste lid bedoelde belastingplichtige, voldoet zonder uitstel het in het zesde lid bedoelde verschuldigde bedrag aan belasting alsook de overeenkomstig artikel 91, § 1, eerste lid, 1° verschuldigde nalatigheidsinteresten.
```

### vat-code-art-53 p-052e48d15b0e5f08c85e3cfc (cited by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en andere dan die welke bedoeld zijn in artikel 135, lid 1, punten a) tot g) van Richtlijn 2006/112/EG, reikt een factuur uit aan zijn medecontractant of zorgt ervoor dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt:
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een levering van goederen heeft verricht bedoeld in artikel 15, §§ 1, 2 of 2bis, voor elke niet-belastingplichtige natuurlijke persoon, behalve wanneer hij gebruikmaakt van de bijzondere regeling bedoeld in titel XII, hoofdstuk 6, afdeling 3, van de richtlijn 2006/112/EG;
3° wanneer hij een levering van goederen, zoals bedoeld in artikel 39bis, eerste lid, 2°, heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en § 4 en 22bis, § 1, derde lid, § 2, tweede lid en § 4, vooraleer een levering van een goed of een dienst bedoeld in 1° en 2°, wordt verricht.
De uitreiking van facturen door de medecontractant, in naam en voor rekening van de leverancier of de dienstverrichter, wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur.
Het gebruik van een elektronische factuur is toegestaan mits aanvaarding door de afnemer.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
```

### vat-code-art-53 p-72f5aef3b5b710f5b8d1cbdc (cited by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3, lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
§ 2bis. In afwijking van paragraaf 2, eerste en vierde lid, reikt de in België gevestigde belastingplichtige, met uitsluiting van de belastingplichtigen op wie de in artikel 56 bedoelde regeling van toepassing is en van de gefailleerde belastingplichtigen ten aanzien van de activiteit waarvoor ze failliet zijn verklaard, aan zijn medecontractant een gestructureerde elektronische factuur uit of laat hij in zijn naam en voor zijn rekening, door zijn medecontractant of door een derde, een dergelijke factuur uitreiken:
1° wanneer hij, onder zijn krachtens artikel 50, § 1, eerste lid, 1°, toegekende btw-identificatienummer of, in geval van een btw-eenheid in de zin van artikel 4, § 2, onder het krachtens artikel 50, § 1, eerste lid, 6°, aan één van zijn leden toegekende sub-btw-identificatienummer, andere leveringen van goederen of diensten verricht dan die die krachtens artikel 44 zijn vrijgesteld, voor:
a) ofwel, een belastingplichtige die voor die handeling zijn btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 1°,moet meedelen overeenkomstig artikel 53quater, § 1, eerste lid;
b) ofwel, een btw-eenheid in de zin van artikel 4, § 2, wanneer één van haar leden voor die handeling zijn sub-btw-identificatienummer bedoeld in artikel 50, § 1, eerste lid, 6°, moet meedelen overeenkomstig artikel 53quater, § 4, eerste lid;
2° wanneer de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handelingen bedoeld in de bepaling onder 1° krachtens de artikelen 17, § 1, derde lid, en § 4, en artikel 22bis, § 1, derde lid, en § 4.".
De in het eerste lid bedoelde facturen beantwoorden aan de door de Koning vastgelegde normen inzake semantiek, syntaxis en wijze van overdracht. De in het eerste lid bedoelde belastingplichtige die gehouden is tot het uitreiken van een gestructureerde elektronische factuur mag van die normen afwijken mits akkoord tussen de betrokken partijen en op voorwaarde dat hij de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU in acht neemt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke in het eerste en het tweede lid bedoelde factuur geldt als gestructureerde elektronische factuur en wordt uitgereikt in hetzelfde formaat als de oorspronkelijke factuur.
De uitreiking, overeenkomstig het eerste lid, van een gestructureerde elektronische factuur door de medecontractant, in naam en voor rekening van de leverancier of dienstverrichter, wordt enkel toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de levering van het goed of de dienst verricht.
De bestemmeling van een overeenkomstig deze paragraaf uitgereikte gestructureerde elektronische factuur, die overeenkomstig artikel 50, § 1, eerste lid, 1°, voor btw-doeleinden is geïdentificeerd:
1° is in staat, zelf of via een derde in zijn naam en voor zijn rekening, die factuur te ontvangen in het formaat waarin ze werd uitgereikt;
2° kan geen beroep doen op het bepaalde in paragraaf 2, vierde lid.
De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.
```

### vat-act-2026-02-10 p-949ff5293894432b66514bd2 (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 3. Artikel 1bis van het Wetboek van de belasting over de toegevoegde waarde, ingevoegd bij de wet van 16 oktober 2022 en laatstelijk gewijzigd bij de wet van 23 november 2023, wordt aangevuld met de bepaling onder 12°, luidende:
"12° Richtlijn 2014/55/EU: de Richtlijn 2014/55/EU van het Europees Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten.".
```

### vat-act-2026-02-10 p-d9d5b6332b4e8f674b6b1eaa (cited by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 4. In artikel 53, § 2bis, van hetzelfde Wetboek, ingevoegd bij de wet van 6 februari 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, a), worden de woorden "of 3° " opgeheven;
2° in het tweede lid, worden de woorden "de Europese semantische en syntactische normen EN 16931-1 en CEN/TS 16931-2" vervangen door de woorden "de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU";
3° in het vijfde lid, worden de woorden "of 3° " opgeheven;
4° de paragraaf wordt aangevuld met een lid, luidende:
"De in het eerste lid bedoelde belastingplichtige is er niet toe gehouden een gestructureerde elektronische factuur uit te reiken of te laten uitreiken wanneer de bestemmeling van die in deze paragraaf bedoelde gestructureerde elektronische factuur om technische redenen niet in staat is om die factuur zelf of via een derde in zijn naam en voor zijn rekening te ontvangen. De in het eerste lid bedoelde belastingplichtige blijft in dat geval echter onderworpen aan de verplichting om een factuur uit te reiken overeenkomstig paragraaf 2.".
```

### vat-act-2026-02-10 p-ba4eeb05295827d8b3a1607b (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 5. In artikel 53quater, § 1, tweede lid, ingevoegd bij de wet van 7 maart 2002 en vervangen bij de wet van 23 november 2023, wordt de bepaling onder 3° vervangen als volgt:
"3° de leveringen van goederen en de diensten die plaatsvinden in België maar die uitsluitend worden verricht voor een buiten België gevestigde inrichting van de in het eerste lid bedoelde belastingplichtigen, tenzij die belastingplichtigen in België zijn gevestigd;".
```

### vat-code-art-53 p-ebd5ebb2410ca74994b04280 (cited by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3, lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
§ 3. In het kader van een btw-eenheid in de zin van artikel 4, § 2, is het lid dat goederen of diensten verschaft aan een ander lid ertoe gehouden een bijzonder stuk uit te reiken aan dat lid en een kopie daarvan op te stellen of ervoor te zorgen dat in zijn naam en voor zijn rekening, door het lid in zijn hoedanigheid van medecontractant of door een derde dergelijke stukken worden uitgereikt of opgesteld, als de in paragraaf 2 of 2bis bedoelde factuur niet werd uitgereikt.
De in paragraaf 2, tweede lid, bedoelde voorwaarden zijn van toepassing wanneer het in het eerste lid bedoelde stuk wordt uitgereikt door de medecontractant in naam en voor rekening van het lid dat de goederen levert of de diensten verricht.
De in paragraaf 2bis, tweede tot en met vierde lid, bedoelde voorwaarden zijn van toepassing op de in het eerste lid bedoelde facturen en bijzondere stukken wanneer een gestructureerde elektronische factuur had moeten worden uitgereikt overeenkomstig paragraaf 2bis, eerste lid, als de bestemmeling van de factuur geen lid was geweest van dezelfde btw-eenheid in de zin van artikel 4, § 2.
De Koning kan andere verplichtingen bepalen om de juiste heffing van de belasting te waarborgen en om de fraude te vermijden.
[Top]
Historiek van de wijzigingen
```

### e-invoicing-act-2024-02-06 p-2dd6b3b1019db7057dcf42f5 (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 5. In artikel 194octies van hetzelfde Wetboek, ingevoegd bij de wet van 26 maart 2018 en laatstelijk gewijzigd bij de wet van 5 juli 2022, worden de volgende wijzigingen aangebracht:
1° de woorden "en 64ter" worden vervangen door de woorden "en 64ter, eerste lid, 2° en 3°, tweede en derde lid,";
2° het artikel wordt aangevuld met een lid, luidende:
"Artikel 64ter, eerste lid, 1°, is slechts van toepassing ten name van vennootschappen die als kleine vennootschap worden aangemerkt.";
3° in het eerste lid worden de woorden "en 64ter, eerste lid, 2° en 3°, tweede en derde lid" vervangen door de woorden "en 64ter";
4° het tweede lid wordt opgeheven.
HOOFDSTUK 4. - Inwerkingtreding
```

### e-invoicing-act-2024-02-06 p-c19f7a0b73d1a65801fa0749 (cited by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 6.Deze wet treedt in werking op 1 januari 2026.
[1 ...]1
In afwijking van het eerste lid, treden de artikelen 4, 1°, en 5, 1° en 2°, in werking op 1 januari 2024 en zijn van toepassing vanaf aanslagjaar 2025 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2024.
In afwijking van het eerste lid, treden de artikelen 4, 2°, en 5, 3° en 4°, in werking op 1 januari 2028 en zijn van toepassing vanaf aanslagjaar 2029 verbonden aan een belastbaar tijdperk dat ten vroegste aanvangt op 1 januari 2028.
----------
(1)<W 2026-02-10/04, art. 6, 002; Inwerkingtreding : 02-03-2026>
```

### e-invoicing-act-2024-02-06 p-d9fc305190d6bf5f734416c2 (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : K55-3743 Integraal verslag: 1 februari 2024.
```

### vat-act-2026-02-10 p-73004f4e18877244839cbedf (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 21. In de Nederlandse tekst van rubriek XXXVII, § 7, derde lid, van tabel A van de bijlage bij het koninklijk besluit nr. 20 van 20 juli 1970 tot vaststelling van de tarieven van de belasting over de toegevoegde waarde en tot indeling van de goederen en de diensten bij die tarieven, ingevoegd bij de wet van 27 december 2006 en vervangen bij de wet van 18 juli 2025, worden de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met aan het aantal wooneenheden van het project" vervangen door de woorden "wordt ten aanzien van elke individuele wooneenheid van het project slechts in aanmerking genomen in evenredigheid met het aantal wooneenheden van het project".
HOOFDSTUK 8. - Inwerkingtreding
```

### vat-act-2026-02-10 p-8bd2777ad890a4792ee54968 (cited by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Art. 22. De artikelen 3, 4, hoofdstukken 3 en 4, en artikel 16, 1°, treden in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
```

### vat-act-2026-02-10 p-1bec9bfa82f88c052b0a04fe (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers ( www.dekamer.be ) Stukken : K56-1205 Integraal verslag: 5 februari 2026.
```

### vat-act-2026-02-10 p-d249ef38fefd9ee28450a294 (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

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
Dossiernummer : 2026021004
Naar boven
Naar boven
```

### vat-act-2026-02-10 p-4b897e01956cfb4b2be81cb2 (cited by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Titel
2026001291
10 FEBRUARI 2026. - Wet houdende diverse bepalingen inzake belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 20 februari 2026
Nummer: 2026001291
bladzijde: 8927
Dossiernummer: 2026-02-10/04
Inwerkingtreding : 2 maart 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969121005 2024001635 1970072012 1969070305
```

### vat-act-2026-02-10 p-90b4e65f5c88de141a3c65d9 (context by lk-158ed73a-4cc8-47e1-bca3-c2b81139c3e3)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
```

### fire-safety-royal-decree-1994 p-0c0fb7880965a83132f48876 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
(1)<KB 2022-05-20/16, art. 24, 010; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 28, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 29, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 30, 010; Inwerkingtreding : 01-07-2022>
Art. N6. BIJLAGE 6. - Industriegebouwen
<Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009>
1. ALGEMEENHEDEN
1.1 Doelstelling
Deze bijlage bepaalt de eisen waaraan het ontwerp, de bouw en de inrichting van industriegebouwen moeten voldoen om :
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
1.2 [1 Toepassingsgebied
1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :
1. de industriegebouwen;
2. uitbreidingen die na realisatie een industriegebouw zijn;
3. de lokalen of delen van industriegebouwen waarin niet-industriële activiteiten plaatsvinden en waarvan de totale oppervlakte per compartiment kleiner is dan of gelijk aan 500 m, onder volgende voorwaarden :
- in het compartiment hoofdzakelijk industriële activiteiten plaats vinden; de totale oppervlakte van de lokalen voor industriële activiteit is groter dan de overblijvende oppervlakte van het compartiment;
- de niet-industriële activiteiten in deze lokalen de industriële activiteiten in hetzelfde gebouw ondersteunen;
```

### fire-safety-royal-decree-1994 p-fcc659e703cd72986f0939b7 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
- deze lokalen zich niet onder het evacuatieniveau bevinden;
- het compartiment waarin niet-industriële activiteiten plaats vinden, is niet bestemd voor nachtbezetting;
- het gebouw uitgerust is met een automatische branddetectie-installatie van het type [3 totale]3 bewaking en een alarminstallatie;
- de lokalen waarin niet-industriële activiteiten plaatsvinden, voldoen aan dezelfde voorschriften als diegene die voortvloeien uit de industriële activiteiten in hetzelfde compartiment, met uitzondering van in voorkomend geval de rook- en warmteafvoerinstallatie.
- de evacuatie van die lokalen met niet-industriële activiteiten gebeurt overeenkomstig punt 7.2.2.
1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :
1. de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;
2. de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;
3. de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;
4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1.]1
2. INDELING VAN DE INDUSTRIEGEBOUWEN
De industriegebouwen of delen daarvan kunnen in functie van de maatgevende brandbelasting qfi,d, ingedeeld worden in de volgende klassen :
Klasse Aqfi,d = 350 MJ/m2
Klasse B 350 MJ/m2 < qfi,d = 900 MJ/m2
Klasse C 900 MJ/m2 < qfi,d
Een industriegebouw of delen daarvan, opgericht voor een bepaalde maatgevende brandbelasting of klasse, mag enkel gebruikt worden voor activiteiten met dezelfde of een lagere maatgevende brandbelasting of voor activiteiten die leiden tot de indeling in dezelfde klasse of een klasse met een lagere maatgevende brandbelasting.
Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment.
De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld.
Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort.
3. STRUCTURELE ELEMENTEN EN GROOTTE VAN HET COMPARTIMENT
```

### fire-safety-royal-decree-1994 p-41c512336d42681b83131b97 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
3.1 Stabiliteit bij brand van de structurele elementen
Bij de bepaling van de stabiliteit bij brand van de structurele elementen houdt men rekening met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op elkaar. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen ten gevolge van de blootstelling aan de brand.
De minimale brandweerstand van de structurele elementen type I is :
1° voor een gebouw of deel ervan van klasse A : R 60;
2° voor een gebouw of deel ervan van klasse B of C : R 120.
De structurele elementen type II mogen bij een blootstelling aan de standaard temperatuur-tijdkromme, bepaald in NBN EN 1363-1, niet bezwijken binnen een tijdspanne gelijk aan de equivalente tijdsduur te,d, bepaald op basis van de norm NBN EN 1991-1-2:2003, waarbij deltaq1 bepaald is op basis van een aanvaardbare faalkans van instorting gelijk aan 10-3 per jaar.
De brandweerstand van tussenvloeren en hun draagstructuur is ten minste gelijk aan R 30.
3.2 Grootte van de compartimenten
De oppervlakte van een industriegebouw of van een compartiment daarvan wordt beperkt zodat de totale brandbelasting per compartiment kleiner is dan of gelijk aan 5700 GJ. Indien dit gebouw gesprinklerd is bedraagt deze 34 200 GJ.
De maximaal toelaatbare oppervlakte wordt bepaald door deling van bovenvermelde energiewaarden door de maatgevende brandbelasting.
Indien in het compartiment meerdere tussenvloeren zijn, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1a.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49391)
Tabel 1a - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment in functie van het aantal tussenvloeren in het compartiment
Indien het gebouw of bouwdeel uit meerdere boven elkaar gelegen compartimenten bestaat, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1b.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 1b - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment
3.3 Typeoplossingen
Een industriegebouw met slechts één bouwlaag, of de compartimenten van dat gebouw, wordt (worden) verondersteld aan de voorschriften vermeld onder de punten 3.1 en 3.2 te voldoen als de oppervlakte ervan kleiner is dan of gelijk aan de maximaal toelaatbare oppervlakte zoals bepaald in tabel 2. Deze oppervlakte is functie van de klasse, de brandweerstand van de structurele elementen en het al dan niet aanwezig zijn van een sprinklerinstallatie.
De brandweerstand van de structurele elementen is deze van het structureel element met de laagste brandweerstand.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
```

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
8.2 Daken van bijgebouwen.
Indien de beglaasde gevels van een gebouw uitsteken boven bouwwerken, al dan niet met inbegrip van uitspringende daken, luifels, uitkragende delen of andere dergelijke toevoegingen, dan vertonen de eindlaagmaterialen van de dakbedekking van deze bouwwerken de reactie bij brand die bepaald is in punt 8.1 over een afstand, te tellen vanaf de voet van de gevels :
- voor de HG van ten minste 8 m;
- voor de MG en de LG van ten minste 6 m.
8.3 Balkons, galerijen, terrassen
De bekleding van de balkons, galerijen en terrassen vertoont de reactie bij brand die bepaald is in punt 8.1.
[4 Een houten terras op een plat dak wordt verondersteld aan de voorschriften vermeld onder de punt 8.1 te voldoen, met andere woorden aan de klasse BROOF (t1), op voorwaarde dat er aan de volgende voorwaarden voldaan wordt:
- houten terrasplanken: minimale densiteit van 750 kg/m3, dikte van 21 tot 40 mm, minimale breedte van 120 mm, mechanische bevestiging op een houten draagstructuur, evenwijdig met of loodrecht op de dakhelling
- breedte van de voegen tussen de planken: 4 tot 6 mm
- houten draagstructuur: houten onderliggers (minimale densiteit van 750 kg/m3, sectie van 60 x 40 mm), rechtstreeks op het dak geplaatst of met tussenplaatsing van polypropyleen terrasdragers (max. 6 per m2)
- daken onder het houten terras: alle platte daken (helling van 0 tot 20° ) die tot de klasse BROOF (t1) behoren.]4
8.4 [5 ...]5
9. De onderstaande tabel V geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem, die aanvaard kunnen worden voor alle bouwproducten met uitzondering van de vloerbekledingen, ten opzichte van de vereisten van de tabellen I, II, III en IV van de bijlage bij dit besluit. De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL V
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58557)
10. De onderstaande tabel VI geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem die aanvaard kunnen worden voor de vloerbekledingen, ten opzichte van de voorschriften van de tabellen I, II, III en IV van de bijlage bij dit besluit.
De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL VI
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58558)
----------
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-35038b3a021f7d4a09a86547 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c)

```text
4.1 Een industriegebouw dat opgedeeld is in verschillende delen met het oog op verschillende industriële activiteiten, is zo ontworpen en uitgevoerd dat de verschillende delen afzonderlijke compartimenten vormen.
Deze delen mogen samen een compartiment vormen, op voorwaarde dat :
- de gezamenlijke oppervlakte van het compartiment kleiner is dan of gelijk aan 2 000 m2;
- en de wanden tussen de verschillende delen doorlopen tot het dak en een brandweerstand EI 60 hebben.
4.2 Als de compartimentering tussen voormelde delen van het industriegebouw over verschillende bouwlagen loopt, maken de verticale compartimentwanden deel uit van hetzelfde verticale vlak.
5 ACTIEVE BRANDBEVEILIGING
5.1 Algemeenheden
Het ontwerp, de uitvoering, het gebruik en het nazicht van de actieve brandbeveiligingsinstallaties voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De actieve brandbeveiligingsinstallaties zijn daarbij zo uitgevoerd dat de verschillende componenten onderling compatibel zijn. Zij werken in synergie zodat de werking of het defect van een component, de werking van de andere installaties en componenten niet in het gedrang brengt.
De actieve brandbeveiligingsinstallaties worden op regelmatige tijdstippen nagekeken en onderhouden door een ter zake bevoegd organisme of persoon.
5.2 Branddetectie, waarschuwing, melding
Industriegebouwen zijn uitgerust met een passende automatische branddetectie-installatie van het type [5 totale]5 bewaking. Voor de industriegebouwen van de klasse A met een oppervlakte kleiner dan of gelijk aan 2 000 m2 volstaat een branddetectie-installatie met handbediende brandmelders.
5.2.1 Uitvoering van de branddetectie-installatie
De automatische [6 branddetectie-installatie]6 is ontworpen en uitgevoerd volgens de regels van goed vakmanschap. De keuze van de detectoren is aangepast aan de aanwezige risico's en in functie van een snelle ontdekking van de brand.
De [6 branddetectie-installatie]6 geeft automatisch een aanduiding van de brandmelding en de plaats ervan.
Deze installatie wordt bij de indienststelling en om de drie jaar gecontroleerd. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [6 erkenningsprocedure]6 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte.
5.3 Rook- en warmteafvoerinstallatie
Om de ontwikkeling en de verspreiding van brand en rook in het getroffen compartiment te beperken, is het industriegebouw uitgerust met een rook- en warmteafvoerinstallatie (RWA-installatie).
Dit voorschrift geldt niet voor :
1. een industriegebouw of compartiment dat in klasse A is ingedeeld en waarvan de totale vloeroppervlakte kleiner is dan of gelijk is aan 10 000 m2;
```

### fire-safety-royal-decree-1994 p-ba7d4ae9cd7edc03748bf8ee (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
2. een industriegebouw of compartiment dat in klasse B is ingedeeld en waarvan de totale vloeroppervlakte kleiner is dan of gelijk is aan 500 m2;
3. compartimenten voorzien van een [7 automatische watermist-, schuim- of gasblusinstallatie]7 of een ESFR-sprinklerinstallatie.
5.3.1 Uitvoering van de RWA-installatie
De RWA-installatie voldoet aan de voorwaarden vastgelegd in de norm NBN S 21-208-1, behoudens punten 18 en 19 van deze norm.
Voor compartimenten waarvan de [8 totale]8 vloeroppervlakte kleiner is dan of gelijk is aan 2 000 m2 wordt evenwel de [8 geometrische]8 oppervlakte van de RWA-verluchters en de luchttoevoer berekend à rato van ten minste [8 3 %]8 van de [8 totale vloeroppervlakte]8, dit op voorwaarde dat de hoogte van de gestapelde goederen en de hoogte van de bovenkant van de luchttoevoeropeningen maximaal 70 % van de hoogte tot de RWA-verluchters bedragen.
5.3.2 Bediening van de RWA-installatie
De RWA-installatie wordt bediend door de automatische branddetectie-installatie, met uitzondering van die gevallen waarin het compartiment uitgerust is met een automatische blusinstallatie van het type sprinkler of ruimtebeveiliging. Ze moet eveneens handmatig kunnen worden bediend.
Indien een compartiment uitgerust is met een sprinklerinstallatie, wordt de RWA-installatie, in afwijking van NBN S 21-208-1, automatisch bediend door de alarmklep van de sprinklerinstallatie.
5.4 Automatische blusinstallatie
Wanneer een industriegebouw of een compartiment uitgerust is met een algemene automatische blusinstallatie, beantwoordt deze aan de volgende voorwaarden.
1° De automatische blusinstallatie voldoet aan de regels van goed vakmanschap.
2° De installatie wordt gecontroleerd bij de indienststelling en vervolgens jaarlijks. Voor sprinklerinstallaties gebeurt de controle zesmaandelijks. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [9 erkenningsprocedure]9 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte.
5.5 Doormelding van de brand
Elk begin van brand wordt aan de territoriaal bevoegde brandweer gemeld. Daartoe staan de signalen van de branddetectiecentrale en van automatische blusinstallaties doorlopend onder toezicht van een of meerdere bekwame personen en dit lokaal, op afstand of een combinatie van beide.
Bij de aankomst op de interventieplaats moet de brandweer in contact kunnen treden met een verantwoordelijke van het industriegebouw.
5.6 Centrale controle- en bedieningspost
Het toezicht op de werking en de bediening van de verschillende actieve brandbeveiligingsinstallaties van het gebouw gebeuren vanuit een centrale controle- en bedieningspost. De wanden die dit lokaal scheiden van de rest van het gebouw hebben minstens EI 60.
De ligging van het lokaal wordt bepaald in overleg met de territoriaal bevoegde brandweer, zodat de maximale loopafstand van buiten tot het lokaal 15 m bedraagt. Het lokaal is van buiten toegankelijk ofwel rechtstreeks ofwel via een gang met wanden die minstens EI 60 hebben en deuren die minstens EI1 30 hebben.
Het lokaal is uitgerust met veiligheidsverlichting.
6. AFSTAND TUSSEN GEBOUWEN
```

### fire-safety-royal-decree-1994 p-319a66ef291578190b0e6c61 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000b, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c, lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
6.1 Algemeenheden
Om te vermijden dat een brand tussen twee tegenoverstaande gebouwen kan overslaan, mag de straling van een brand op de tegenoverstaande gebouwen niet meer dan 15 kW/m2 bedragen.
Een industriegebouw wordt verondersteld hieraan te voldoen als de afstand ten opzichte van tegenoverstaande gebouwen - in functie van de brandweerstand van de gevel en van de openingen in de gevel - groter is dan of gelijk aan de afstand zoals bepaald in tabel 4.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49395)
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, wordt de afstand bepaald in functie van de gevel met de hoogste brandwerendheid.
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, volstaat voor beide gevels E60 als de tussenafstand tussen beide gevels groter is dan of gelijk is aan de hoogte van de hoogste gevel.
6.2 Spiegelsymmetrie ten opzichte van de perceelsgrens
Bij de bepaling van de tussenafstand ten opzichte van gebouwen op naburige percelen dient de afstand tot aan de perceelsgrens groter of gelijk te zijn aan de helft van de minimale tussenafstand.
6.3 Brandbare gestapelde goederen
Opslag van brandbare goederen is enkel toegelaten indien deze goederen op een afstand van tegenoverstaande gebouwen liggen die minstens gelijk is aan de afstand zoals respectievelijk bepaald in punt 6.1 resp. punt 6.2.
6.4 Gebouwen uitgerust met een automatische blusinstallatie
De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd.
Indien gebouwen bovendien op hetzelfde perceel gelegen zijn en beide gebouwen uitgerust zijn met een automatische blusinstallatie, is er geen minimale tussenafstand vereist.
6.5 Gemeenschappelijke wanden
De gemeenschappelijke wanden van belendende gebouwen moeten voldoen aan de voorschriften van compartimentwanden, zoals bepaald in 3.4.
6.6 Brandgedrag van daken
De dakbedekking van het industriegebouw behoort tot klasse BROOF (t1).
[10 Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7.]10
7. EVACUATIE
7.1 Aantal uitgangen
```

### fire-safety-royal-decree-1994 p-acb932ad25165e09fe3d178f (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000c)

```text
Tabel 2 - toelaatbare oppervlakte in m2 voor industriegebouwen met slechts één bouwlaag of voor de compartimenten daarvan.
De in tabel 2 met een asterisk aangeduide oppervlakten, mogen met 60 % vermeerderd worden als de compartimenten beschikken over een verbeterde bereikbaarheid overeenkomstig de bepalingen van punt 8.1.2.
3.4 Compartimentwand
3.4.1 De compartimentwanden, zowel horizontale als verticale, hebben een brandweerstand die ten minste gelijk is aan de brandweerstand vermeld in tabel 3 :
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 3 - Minimale brandweerstand van de compartimentwanden
Bij de bepaling van de brandweerstand van de compartimentwanden wordt rekening gehouden met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op de wand. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen en de wand ten gevolge van de blootstelling aan de brand.
3.4.2 De openingen in de compartimentwanden die noodzakelijk zijn voor de doorgang van gebruikers en voertuigen zijn afgesloten met zelfsluitende of bij brand zelfsluitende deuren met een brandweerstand EI1 60.
Doorvoeringen doorheen wanden van leidingen voor fluïda of voor elektriciteit en de uitzetvoegen mogen de vereiste weerstand tegen brand van de bouwelementen niet nadelig beïnvloeden.
3.4.3 De aansluiting van de compartimentwand met het dak of gevel is zo ontworpen en uitgevoerd dat in geval van brand het risico van verspreiding van brand en rook naar het aanpalend compartiment beperkt wordt.
Voor het dak kan men dit op twee mogelijke manieren realiseren :
- ofwel de compartimentwand ten minste 1 m boven het dakoppervlak uitsteken;
- ofwel de compartimentwand aansluiten met het dak dat [4 ...]4 [4 plaatselijke]4 over een [4 ...]4 afstand van ten minste [4 4 m (horizontale afstand gemeten loodrecht op de compartimentwand)]4 een brandweerstand E 60 of E 120 heeft (afhankelijk van de vereiste brandweerstand van de wand). Dit gedeelte van het dak, met uitzondering van de dakafdichting, is opgebouwd uit materialen [4 A1 en/of A2-s1, d0]4.
Voor de gevel kan men dit op twee mogelijke manieren realiseren :
- ofwel de compartimentwand ten minste 0.5 m uit het gevelvlak steken;
- ofwel de compartimentwand aansluiten met de gevel die [4 ...]4 [4 plaatselijke]4 over een [4 ...]4 afstand van ten minste [4 2 m (horizontale afstand gemeten loodrecht op de compartimentwand)]4 een brandweerstand E 60 of E 120 heeft (afhankelijk van de vereiste brandweerstand van de wand). Dit gedeelte van de gevel is opgebouwd uit [4 A1 en/of A2-s1, d0]4 materialen.
De plaats van de compartimentwanden wordt op de gevels aangeduid.
3.5 Stabiliteit bij brand van buiten- en compartimentswanden
De buiten- en compartimentswanden zijn zo ontworpen en uitgevoerd dat in geval van brand het risico dat de wanden van het geteisterde compartiment naar buiten toe bezwijken beperkt is.
4. INDUSTRIEGEBOUW MET VERSCHILLENDE DELEN
```

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000d, lk-3a9b329e-89d8-4778-afec-8e8347b726ce)

```text
7.1.1 Algemene regel
De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn.
De uitgangen zijn gelegen in tegenovergestelde zones.
7.1.2 Slechts één uitgang
Eén uitgang is slechts noodzakelijk :
- voor de lokalen, compartimenten of bouwlagen waar tijdens de normale bedrijfsactiviteiten sporadisch een beperkt aantal personen aanwezig zijn voor onderhoud en controle van de installaties;
- wanneer voor lokalen, compartimenten of bouwlagen met minder dan 50 gebruikers, de af te leggen weg om een veilige plaats te bereiken kleiner is dan deze die gemeenschappelijk mag zijn zoals bepaald in punt 7.2.
7.1.3 Meer dan twee uitgangen
Als de ruimte van het lokaal, compartiment of bouwlaag voorzien is op een mogelijke aanwezigheid van meer dan 500 personen, dan zijn er meer dan twee uitgangen noodzakelijk. Het aantal uitgangen wordt bepaald zoals aangegeven in Tabel 5.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
7.2 Af te leggen weg tot een uitgang
[2 7.2.1]2 De af te leggen weg tot een uitgang wordt beperkt tot de afstand vermeld in Tabel 6.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
De wegen naar die uitgangen worden vrij gehouden. Ze zijn zodanig ingeplant dat de aanwezige personen ongehinderd een veilige plaats kunnen bereiken.
Elke uitgang of ontruimingsweg kan in geval van brand onmiddellijk gebruikt worden om het gebouw te verlaten of een veilige plaats te bereiken.
[2 7.2.2 In de lokalen en delen van gebouwen bedoeld in punt 3 van het punt 1.2.1 is de afstand die in geval van evacuatie dient afgelegd te worden niet hoger dan :
- 30 m tot aan een uitgang naar een veilige plaats;
- 45 m tot aan een uitgang naar een veilige plaats wanneer de toegang naar die uitgang via een evacuatieweg of een trappenhuis geschiedt en op voorwaarde dat er niet meer dan 30 m hoeft afgelegd te worden tot aan die evacuatieweg of dat trappenhuis.
Bovendien hebben de wanden van die evacuatieweg en van het trappenhuis een brandweerstand EI 60 en zijn ze uitgerust met brandwerende deuren EI1 30.]2
7.3 Breedte van de uitgangen en ontruimingswegen
```

### e-invoicing-royal-decree-2025-07-08 p-3493bfdcd7320d734aac9e7c (context by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad)

```text
Artikel 3
```

### e-invoicing-royal-decree-2025-07-08 p-30c96474815fe956e63b1e7c (cited by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad)

```text
Artikel 3 voegt in hoofdstuk I van het koninklijk besluit nr. 1 een nieuwe afdeling 6 met betrekking tot gestructureerde elektronische facturen in, die twee onderscheiden artikelen omvat (de artikelen 13ter en 13quater).
Zoals aangegeven in de algemene toelichting van de wet van 6 februari 2024 is één van de belangrijkste struikelstenen voor de doorbraak van gestructureerde elektronische facturen het huidige gebrek aan semantische (inhoud van de factuur), syntactische (gebruikte formaat of taal) en technische (wijze van transmissie) interoperabiliteit, wat essentieel is om tussen bedrijfssystemen, ongeacht hun technologie, toepassing of platform, op consistente wijze informatie aan te bieden en te verwerken.
Semantische interoperabiliteit houdt in dat de elektronische factuur een bepaalde hoeveelheid vereiste informatie bevat, en dat de precieze betekenis van de uitgewisselde informatie behouden blijft en op ondubbelzinnige wijze wordt begrepen, onafhankelijk van de wijze waarop zij fysiek wordt weergegeven of doorgegeven. Syntactische interoperabiliteit houdt in dat de verschillende gegevensonderdelen van een elektronische factuur worden voorgesteld in een elektronisch formaat dat rechtstreekse uitwisseling tussen de zender en ontvanger en automatische verwerking ervan mogelijk maakt.
De wet van 6 februari 2024 neemt als uitgangspunt dat dit probleem moet worden opgelost door te kiezen voor gemeenschappelijke regels inzake semantiek, syntax en wijze van transmissie, die overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek in dit besluit meer in detail worden vastgelegd.
Er wordt in herinnering gebracht dat overeenkomstig artikel 53, § 3, tweede lid, van het Wetboek de leden van een btw-eenheid de facturen of bijzondere stukken voor hun handelingen ten aanzien van andere leden van die btw-eenheid overeenkomstig de in dit besluit opgenomen normen moeten uitreiken, als zij er overeenkomstig artikel 53, § 2bis, van het Wetboek gehouden waren geweest om voor die handeling een gestructureerde elektronische factuur uit te reiken wanneer de bestemmeling geen lid was geweest van dezelfde btw-eenheid.
```

### e-invoicing-royal-decree-2025-07-08 p-a9427ac4fee4c078a29760f0 (context by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 13ter, nieuw, van het koninklijk besluit nr. 1 legt de normen vast waaraan gestructureerde elektronische facturen moeten voldoen op het vlak van semantiek en syntax en op het vlak van transmissie.
Het eerste lid van dit artikel legt op dat belastingplichtigen die er overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek toe gehouden zijn een gestructureerde elektronische factuur uit te reiken, in principe gestructureerde elektronische facturen moeten uitreiken in overeenstemming met de Europese semantische en syntactische normen inzake elektronische facturering (zie hierna), zoals geconcretiseerd in het formaat Peppol BIS (Pan-european public procurement online - Business Interoperability Specification) in de UBL-versie en via het Peppol-transmissienetwerk. Peppol BIS omvat als formaat alle documenten in de aankoopketting, maar wordt hier uiteraard, overeenkomstig de wettelijke verplichting waarop het formaat betrekking heeft, uitsluitend als referentie gehanteerd voor facturen en documenten die aan die facturen wijzigingen aanbrengen, zoals in het bijzonder creditnota's.
Het tweede lid van dit artikel vult die basisregel aan met een voorwaardelijke en geleide flexibiliteit: mits akkoord tussen de betrokken partijen, mag een belastingplichtige een gestructureerde elektronische factuur uitreiken in een ander formaat dan Peppol BIS in de UBL-versie en die desgevallend versturen op enigerlei andere digitale wijze dan over het Peppol-transmissienetwerk, op voorwaarde dat dat formaat voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU van het Europese Parlement en de Raad van 16 april 2014 inzake elektronische facturering bij overheidsopdrachten (hierna: "Richtlijn 2014/55/EU"). Dit betreft concreet een dynamische verwijzing naar de Europese semantische en syntactische normen EN 16931 (meest recente versie momenteel EN 16931-1:2017+A1:2019/AC:2020).
Met betrekking tot punten 11 en 11.1. van het voormelde advies 77.769/3 van de Raad van State over de bekendmaking van deze normen, wordt verwezen naar het aan de Raad van State gegeven antwoord in het kader van dit advies.
In aanvulling op de basisregels inzake het formaat zoals opgenomen in artikel 13ter, nieuw, van het koninklijk besluit nr. 1 bepaalt artikel 13quater, nieuw, van het koninklijk besluit nr. 1 uitdrukkelijk dat een belastingplichtige die overeenkomstig artikel 53, § 2bis, van het Wetboek en artikel 13ter, tweede lid, van het koninklijk besluit nr. 1 gestructureerde elektronische facturen uitreikt in een ander formaat dan Peppol BIS dat weliswaar voldoet aan de voormelde Europese norm, moet beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen in het formaat Peppol BIS.
Inzake semantiek en syntax van gestructureerde elektronische facturen zijn globaal genomen de Europese semantische en syntactische normen maatgevend en moeten die altijd worden gerespecteerd, waarbij er binnen de formaten die daaraan voldoen principieel de voorkeur moet uitgaan naar Peppol BIS in de UBL-versie (basisnorm), tenzij de betrokken partijen in onderlinge overeenstemming voor een alternatief formaat opteren dat ook voldoet aan de Europese norm (subsidiaire norm). Dit impliceert dat een belastingplichtige andere formaten kan hanteren dan degene die voldoen aan de Europese norm, maar enkel voor zover die worden omgezet in één van de formaten die voldoen aan de Europese norm vooraleer hij tot uitreiking overgaat in uitvoering van zijn wettelijke verplichting om een gestructureerde elektronische factuur uit te reiken, aangezien de bestemmeling altijd het recht heeft om een gestructureerde elektronische factuur te ontvangen in een formaat dat voldoet aan de Europese norm (dat vormt trouwens ook onderdeel van de basisfilosofie die zal gelden vanaf 1 juli 2030 krachtens de wijzigingen die worden aangebracht in Richtlijn 2006/12/EG door de ViDA-richtlijn met ingang van die datum).
Het is belastingplichtigen derhalve niet toegelaten zich volledig af te sluiten van de basisnorm inzake semantiek en syntax wat gestructureerde elektronische facturen betreft om zich exclusief te richten op de subsidiaire norm: belastingplichtigen mogen facturen uitreiken in een ander formaat (als dat voldoet aan de voormelde Europese norm en mits akkoord tussen de betrokken partijen), maar ze moeten wel technisch in staat zijn om gestructureerde elektronische facturen in het formaat Peppol BIS uit te reiken en te ontvangen.
Die benadering is een logisch gevolg van het feit dat een belastingplichtige, noch als uitreiker van een factuur, noch als ontvanger van een factuur, in principe nooit eenzijdig zal kunnen beslissen om de basisregel opzij te schuiven. A contrario moet hij dus in staat zijn om facturen overeenkomstig de basisregel uit te reiken of te ontvangen, met name telkens zijn medecontractant (al naar gelang het geval de bestemmeling van de factuur of de belastingplichtige die hem de factuur uitreikt) vasthoudt aan een gestructureerde elektronische factuur overeenkomstig de basisregel.
Wanneer belastingplichtigen op rechtmatige wijze, overeenkomstig het tweede spoor, onderling afspreken om tussen hen een van de basisregel afwijkend formaat te hanteren, wordt aldus gegarandeerd dat belastingplichtigen hun medecontractanten niet eenzijdig kunnen verplichten om dat afwijkende formaat over te nemen. Mocht dat laatste wel mogelijk zijn, zouden voor die laatsten immers bijkomende kosten ontstaan omdat tegelijkertijd facturen zouden moeten worden uitgereikt of ontvangen die aan uiteenlopende normen inzake semantiek en syntax voldoen. In dat verband is het immers aangewezen te vermijden dat bepaalde belastingplichtigen hun medecontracten zonder meer zouden kunnen dwingen om mee te stappen in het tweede spoor en zo het nuttige effect van de basisregel feitelijk uit te hollen.
Inzake transmissie moet in principe beroep
[... 4783 more characters]
```

### vat-code-art-53 p-c9b411e2e9d0e3a98e4a8e2c (cited by lk-59fd0bbe-4f0e-4af3-b69a-ae72711092ad, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 53, met ingang van 20.02.2026 (Art.4 en Art.11 ,W. 10.02.2026, B.S. 20.02.2026, Numac: 2026001291)
```

### procurement-execution-rules-2013 p-5e6464ec498059f16dc1e739 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 83.§ 1. Een dagboek van de werken, opgemaakt in de door de [2 aanbesteder]2 aanvaarde vorm en door de aannemer geleverd, wordt op elke bouwplaats door de [2 aanbesteder]2 en uitsluitend door haar bijgehouden. Zij tekent er dagelijks onder meer de onderstaande inlichtingen in op :
1° de aanduiding van de weersomstandigheden, de werkonderbrekingen wegens ongunstige weersomstandigheden, de werkuren, het aantal en de hoedanigheid van de op de bouwplaats tewerkgestelde arbeiders, de aangevoerde materialen, het gebruikte materieel, het materieel buiten dienst, de ter plaatse gedane proeven, de verstuurde monsters, de onvoorziene omstandigheden, alsmede de louter toevallige en minder belangrijke bevelen aan de aannemer;
2° de gedetailleerde notities van alle op de bouwplaats controleerbare elementen, die nuttig zijn voor het berekenen van de aan de aannemer te verrichten betalingen, zoals uitgevoerde werken, uitgevoerde hoeveelheden, aangevoerde producten die in rekening mogen worden gebracht. Deze gedetailleerde notities maken integraal deel uit van het dagboek van de werken, maar kunnen in voorkomend geval in bijlagen van het dagboek worden opgetekend;
3° in voorkomend geval, de gegevens en opmerkingen die overeenstemmen met de inhoud van het coördinatiedagboek als bedoeld in de regelgeving betreffende de tijdelijke of mobiele bouwplaatsen.
§ 2. Onverminderd de eventuele verplichtingen inzake het bijhouden van het coördinatiedagboek, staat het de [2 aanbesteder]2 vrij geen dagboek van de werken of een gedeelte ervan bij te houden. In dat geval vermeldt zij dat in de opdrachtdocumenten.
Evenwel dienen de gedetailleerde notities steeds te worden bijgehouden ingeval van opdrachten tegen andere dan globale prijzen.
§ 3. De inlichtingen vermeld in het dagboek van de werken en in de gedetailleerde notities zijn afkomstig van de [2 aanbesteder]2, de aannemer en, in voorkomend geval, van de coördinator inzake veiligheid en gezondheid. Op verzoek van de aanbestedende overheid verstrekt de aannemer alle nuttige inlichtingen voor het regelmatig bijhouden van het dagboek van de werken.
De vermeldingen in het dagboek van de werken en in de gedetailleerde notities worden ondertekend door de [2 aanbesteder]2 en medeondertekend door de aannemer of zijn vertegenwoordiger, alsook, in voorkomend geval, door de coördinator inzake veiligheid en gezondheid.
§ 4. Indien hierover onenigheid is, maakt de aannemer bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, verzonden binnen de vijftien dagen na de betwiste vermelding of gedetailleerde notities, zijn opmerkingen aan de [2 aanbesteder]2 bekend. Hij formuleert zijn opmerkingen op duidelijke en omstandige wijze.
Indien hij zijn opmerkingen niet mededeelt op de wijze en binnen de termijn zoals hierboven beschreven, wordt de aannemer geacht akkoord te gaan met de vermeldingen in het dagboek van de werken en in de gedetailleerde notities.
Wanneer deze opmerkingen niet als gegrond worden beschouwd, wordt de aannemer hierover per [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 ingelicht.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Aansprakelijkheid van de aannemer
```

### procurement-execution-rules-2013 p-53eb6b234052217936e49e2a (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 84. § 1. De aannemer is aansprakelijk voor alle werken die door hem of door zijn onderaannemers zijn uitgevoerd tot de definitieve oplevering van het geheel van de werken.
Gedurende de waarborgtermijn moet de aannemer, naargelang de vereisten, aan het bouwwerk al de nodige werken en herstellingen uitvoeren om het in goede staat of in goede werking te houden.
Na de voorlopige oplevering is de aannemer evenwel niet aansprakelijk voor de schade waarvan de schuld niet bij hem ligt.
§ 2. Vanaf de voorlopige oplevering en onverminderd de bepalingen van paragraaf 1 betreffende zijn verplichtingen gedurende de waarborgtermijn, is de aannemer aansprakelijk voor de stevigheid van het bouwwerk en voor de goede uitvoering van de werken, overeenkomstig de artikelen 1792 en 2270 van het Burgerlijk Wetboek.
Middelen van optreden
Vermoeden van bedrog of slecht werk
```

### procurement-execution-rules-2013 p-34e0145a00c17725cb55a2f9 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 85.Wordt bedrog of slecht werk vermoed, dan kan de aannemer verplicht worden het uitgevoerde werk geheel of gedeeltelijk te slopen en te herbouwen. De kosten van sloping en herbouw komen, naargelang het vermoeden bewaarheid wordt of niet voor rekening van de aannemer of voor de [1 aanbesteder]1.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-ff7b03ef762392d0bfadf8bd (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 86. § 1. De vertragingsboetes worden berekend op grond van de formule :
R = 0,45 x ((M x n2) / N2)
waarin :
R = het bedrag van de toe te passen boete;
M = het oorspronkelijke opdrachtbedrag;
N = het aantal werkdagen vastgesteld voor de uitvoering bij de aanvang van de opdracht;
n = het aantal dagen vertraging.
Indien de factor M evenwel niet meer bedraagt dan vijfenzeventig duizend euro terwijl N niet groter is dan honderd en vijftig dagen, wordt de noemer N2 door 150 x N vervangen.
§ 2. Indien de uitvoeringstermijn een gunningscriterium van de opdracht vormt, wordt de berekeningswijze van de vertragingsboetes vastgesteld in de opdrachtdocumenten. Zo niet is de formule van paragraaf 1 van toepassing.
§ 3. Wanneer de uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt het getal N in de formule conventioneel verkregen door het aantal dagen van de uitvoeringstermijn te vermenigvuldigen met 0,7. In het verkregen product wordt naar beneden afgerond.
§ 4. Wanneer de opdracht uit verschillende delen of fasen bestaat, ieder met een eigen uitvoeringstermijn N en een eigen bedrag M, wordt voor de toepassing van de boeten elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld.
§ 5. Indien de opdracht niet uit delen of fasen in de zin van paragraaf 4 bestaat, doch de opdrachtdocumenten gedeeltelijke uitvoeringstermijnen bepalen zonder dat deze daarom ook bindend zijn, moeten deze termijnen als louter indicatief worden beschouwd voor de uitvoering van de opdracht en wordt voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen. Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in die documenten daartoe voorziene boetes of indien geen dergelijke bepaling voorkomt, door boetes die volgens de in de paragrafen 1 en 2 bedoelde formule zijn berekend en waarin de factoren M en N op de gehele opdracht betrekking hebben. De hoogste boete voor elke gedeeltelijke uitvoeringstermijn van P werkdagen bedraagt evenwel :
(M / 20) x (P / N)
Indien een gedeeltelijke uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt paragraaf 3 toegepast.
§ 6. Het totaalbedrag van de vertragingsboetes dat op een opdracht wordt toegepast, mag niet hoger zijn dan vijf procent van het bedrag M, zoals bepaald in paragraaf 1. Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, kunnen de opdrachtdocumenten het bovengenoemde percentage verhogen tot maximum tien procent. Dit percentage wordt vastgesteld in verhouding tot de relatieve belangrijkheid van het gunningscriterium betreffende de uitvoeringstermijn.
De boetes waarvan het totaal geen vijfenzeventig euro per opdracht bereikt, worden niet aangerekend.
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-bf355b96ce2626d94c21c835 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 87.§ 1. Wanneer wordt vastgesteld dat de aannemer in gebreke is gebleven vóór het aanvangsbevel van de werken is afgeleverd, staat het uitblijven van dit bevel de toepassing van ambtshalve maatregelen niet in de weg.
Ingeval de werken reeds aangevat zijn, legt de in gebreke gebleven aannemer zijn werken stil vanaf de dag die hem wordt aangeduid. Alle werken die daarna wordt uitgevoerd, blijven kosteloos verworven door de aanbestedende overheid.
Nadat de aannemer hiervoor wordt opgeroepen, wordt de staat van de werken, het materieel en de materialen die op de bouwplaats zijn aangevoerd, opgemaakt.
De [2 aanbesteder]2 kan overgaan tot elke bouw of sloping of tot het nemen van elke andere maatregel die zij voor het behoud en de goede uitvoering van de werken nodig acht.
Behalve bij verbreking van de opdracht, is de [2 aanbesteder]2 gerechtigd, tegen vergoeding, van het materieel en de materialen van de aannemer waarvan zij hem de lijst bezorgt, gebruik te maken om de opdracht voort te zetten of te doen voortzetten.
De aannemer is verplicht binnen de kortst mogelijke tijd zijn materieel en materialen welke de [2 aanbesteder]2 niet wenst te behouden, van de bouwplaats te verwijderen.
De aannemer mag de voor zijn rekening verrichte werken volgen, evenwel zonder de uitvoering van de bevelen van de [2 aanbesteder]2 te hinderen.
De berichten betreffende de plaats en datum voor de oplevering van het voor zijn rekening uitgevoerde bouwwerk, worden aan de in gebreke gebleven aannemer betekend, hetzij bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, hetzij via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt.
§ 2. Ingeval de maatregelen bedoeld in artikel 47, § 2, eerste lid, 2° en 3°, worden toegepast, worden de vertragingsboetes voor hun maximum bedrag opgelegd, overeenkomstig artikel 86, § 6.
Buiten het bedrag van de straffen, de boetes wegens laattijdige uitvoering en de slopingskosten, vallen de extra kosten ingevolge de nieuwe wijze van uitvoering ten laste van de in gebreke gebleven aannemer.
De voornoemde extra kosten maken het positief verschil uit tussen, enerzijds, het bedrag van de van ambtswege uitgevoerde werken desgevallend verhoogd met de belasting op de toegevoegde waarde en, anderzijds, het bedrag desgevallend verhoogd met de belasting op de toegevoegde waarde dat door de in gebreke gebleven aannemer voor die werken zou zijn aangerekend. Indien dat verschil negatief uitvalt, blijft het verworven door de [2 aanbesteder]2.
Komen niet in aanmerking voor de berekening van de extra kosten voor de werken voor rekening van de in gebreke gebleven aannemer :
1° binnen de perken van artikel 80, § 1, de werken in meer of in min die van ambtswege door de [2 aanbesteder]2 werden bevolen na kennisgeving van de beslissing tot het nemen van maatregelen van ambtswege;
2° [4 de prijsherzieningen bedoeld in artikel 38/7, § 1;]4
3° de nieuwe eenheidsprijzen overeengekomen met de aannemer belast met de uitvoering van de opdracht voor rekening, bij toepassing van artikel 80, § 2, en 81.
Vallen eveneens voor rekening van de in gebreke gebleven aannemer, de kosten van het voor rekening aangaan van de nieuwe opdracht of opdrachten. Ongeacht de voor de opdracht of opdrachten gebruikte gunningswijze, worden deze kosten op één percent van de oorspronkelijke aannemingssom van deze opdracht of opdrachten aangerekend, zonder vijftien duizend euro te overschrijden.
§ 3. Wanneer de aannemer gedurende de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 1, niet nakomt, kan de [2 aanbesteder]2, na ingebrekestelling bij proces-verbaal overeenkomstig artikel 44, § 2, de herstellings- en verbouwingswerken voor rekening van de in gebreke gestelde aannemer uitvoeren of doen uitvoeren.
Hetzelfde geldt wanneer de aannemer bij het verstrijken van de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 2, niet nakomt.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
```

### procurement-execution-rules-2013 p-8d82c9f6a3a69ce72bbd158e (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 41, 004; Inwerkingtreding : 30-06-2017>
Inhoudingen voor niet betaalde lonen, sociale lasten en belastingen die zijn verschuldigd
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 9.§ 1. [3 Voor zover ze toepasselijk zijn, overeenkomstig de artikelen 5, 6, §§ 1 tot 3, en artikel 7, mag niet worden afgeweken van de bepalingen van :
1° hoofdstuk 1;
2° de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;
3° de artikelen 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/18.
Het eerste lid, 3°, is evenwel niet van toepassing is op de in paragraaf 4, derde lid, bedoelde opdrachten.]3
§ 2. [5 Tenzij wat de in paragraaf 3/1 bedoelde afwijkingsmogelijkheden betreft, mag in de opdrachtdocumenten niet worden afgeweken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde termijn. Elke andersluidende bepaling wordt voor niet geschreven gehouden. Onverminderd de paragrafen 1 en 4 is het onderhavige lid echter niet toepasselijk mits voldaan is aan elk van de volgende voorwaarden:
1° de opdrachtdocumenten voorzien uitdrukkelijk in een langere behandelingstermijn;
2° deze afwijking is objectief gerechtvaardigd op grond van de bijzondere aard of eigenschappen van de opdracht;
3° de behandelingstermijn is in geen geval langer dan zestig dagen;
4° deze verlenging behelst jegens de opdrachtnemer geen kennelijke onbillijkheid als bedoeld in paragraaf 3.]5
§ 3. [5 Een contractuele bepaling of een praktijk die jegens de opdrachtnemer een kennelijke onbillijkheid behelst, zal met betrekking tot de behandelingsdatum of -termijn, de intrestvoet voor betalingsachterstand of de vergoeding van invorderingskosten voor niet geschreven worden gehouden.
Bij de beoordeling van de vraag of een contractuele bepaling of een praktijk jegens de opdrachtnemer een kennelijke onbillijkheid behelst, worden alle omstandigheden in aanmerking genomen, inzonderheid:
1° elke aanmerkelijke afwijking van de goede handelspraktijken die in strijd is met de goede trouw en de eerlijke behandeling;
2° de aard van de werken, leveringen of diensten;
3° de vraag of de aanbesteder objectieve redenen heeft om af te wijken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde behandelingstermijn.
Voor de toepassing van deze paragraaf:
1° worden als kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die de betaling van intrest voor betalingsachterstand uitsluiten;
2° worden als vermoedelijk kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die een vergoeding van invorderingskosten uitsluiten.]5
[5 § 3/1. Voor overheidsopdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor opdrachten in verband met die specifieke activiteit, mag de aanbesteder, via een bepaling in die zin in de opdrachtdocumenten, afwijken van de in de artikelen 95, §§ 3 en 4, 127 of 160 bedoelde termijnen en voorzien dat gewerkt wordt met een afzonderlijke verificatietermijn van maximaal dertig dagen en een afzonderlijke betalingstermijn van zestig dagen, waarbij deze laatste termijn slechts ingaat vanaf de datum van beëindiging van de verificatie, voor zover de aanbesteder over de regelmatig opgemaakte factuur en de andere vereiste documenten beschikt. In dat geval wordt door de aanbesteder in de opdrachtdocumenten de looptijd van de verificatietermijn bepaald, die dertig niet mag overschrijden.
Er mag slechts gebruik gemaakt worden van de in het eerste lid bedoelde afwijkingsmogelijkheid, voor zover in de opdrachtdocumenten daadwerkelijk voorzien wordt in een procedure voor verificatie. De in het eerste lid bedoelde verificatietermijn mag daarenboven niet louter worden aangewend om tot een langere globale betalingstermijn te komen.
```

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor werken, gaat de verificatietermijn in vanaf de datum van ontvangst door de aanbesteder van de schuldvordering en de gedetailleerde staat van de gerealiseerde werken als bedoeld in artikel 95, § 1. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor leveringen, gaat de verificatietermijn in vanaf de levering die wordt vastgesteld overeenkomstig artikel 120. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor diensten, gaat de verificatietermijn in vanaf de datum van de volledige of gedeeltelijke beëindiging van de diensten die wordt vastgesteld overeenkomstig de bepalingen van de opdrachtdocumenten.
Indien toepassing wordt gemaakt van voornoemde afwijkingsmogelijkheid, wordt in geval van overschrijding van de toepasselijke verificatietermijn, de betalingstermijn verminderd naar rato van het aantal dagen overschrijding van de verificatietermijn. Omgekeerd wordt de betalingstermijn geschorst naar rato van het aantal dagen:
1° overschrijding van de termijn waarover de opdrachtnemer beschikt om zijn factuur in te dienen;
2° dat nodig is om het antwoord van de opdrachtnemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]5
§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken. Van de artikelen 38/7, 38/9, §§ 1 tot 3 en 38/10, §§ 1 tot 3 kan echter afgeweken worden in behoorlijk verantwoorde gevallen zonder dat het noodzakelijk karakter van de afwijking moet worden aangetoond.
De motiveringen van de afwijkingen moeten niet opgenomen worden in het bestek. De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden. Deze sanctionering geldt niet in onderstaande gevallen :
1° in geval van een door de partijen ondertekende overeenkomst;
2° [4 ...]4
Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband. Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid.
De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld.]3
----------
(1)<KB 2014-05-22/03, art. 5, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>
(5)<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Gemeenschappelijke bepalingen opdrachten voor werken, leveringen en diensten
Afdeling 1. - Algemeen kader
Gebruik elektronische middelen
```

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### civil-code-book-7-act-2026 p-e0aa97535dcff3ab9446455a (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
20° de artikelen 1719 tot 1728;
21° artikel 1728bis, ingevoegd bij de wet van 29 december 1983 en laatstelijk gewijzigd bij de wet van 13 april 1997;
22° artikel 1728ter, ingevoegd bij de wet van 29 december 1983;
23° artikel 1728quater, ingevoegd bij de wet van 29 december 1983;
24° artikel 1729;
25° artikel 1730, vervangen bij de wet van 29 december 1983 en gewijzigd bij de wet van 25 april 2007;
26° artikel 1731, vervangen bij de wet van 29 december 1983;
27° artikel 1732;
28° artikel 1733, vervangen bij de wet van 20 februari 1991;
29° artikel 1735;
30° artikel 1736, vervangen bij de wet van 20 februari 1991;
31° artikel 1737;
32° artikel 1738, vervangen bij de wet van 20 februari 1991;
33° artikel 1739;
34° artikel 1740, vervangen bij de wet van 20 februari 1991;
35° artikel 1741;
36° artikel 1742, gewijzigd bij de wet van 4 november 1969 en de wet van 20 februari 1991;
37° artikel 1743, gewijzigd bij de wet van 20 februari 1991;
38° artikel 1744;
39° artikel 1745, gewijzigd bij de wet van 20 februari 1991;
```

### civil-code-book-7-act-2026 p-d281bc665e87b0d940f4d2a4 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
40° artikel 1747;
41° artikel 1748, gewijzigd bij de wet van 7 maart 1929, de wet van 4 november 1969, en de wet van 20 februari 1991;
42° de artikelen 1749 tot 1752;
43° de artikel 1754 tot 1757;
44° artikel 1758, gewijzigd bij de wet van 20 februari 1991;
45° artikel 1760;
46° artikel 1762bis, ingevoegd bij de wet van 30 mei 1931;
47° de artikelen 1779 en 1780;
48° de artikelen 1787 tot 1797;
49° artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;
50° artikel 1799;
51° de artikelen 1874 tot 1891;
52° artikel 1894;
53° de artikelen 1914 tot 1922;
54° artikel 1923, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
55° artikel 1924, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
56° de artikelen 1925 tot 1938;
57° artikel 1939, gewijzigd bij de wet van 15 december 1949;
58° artikel 1940, vervangen bij de wet van 13 februari 2003;
59° artikel 1941, gewijzigd bij de wet van 13 februari 2003;
```

### civil-code-book-7-act-2026 p-2c26db7cc75caf9bf69ed9e2 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
60° de artikelen 1942 tot 1949;
61° artikel 1950, gewijzigd bij de wetten van 20 maart 1948 en 10 december 1990 en het koninklijk besluit van 20 juli 2000;
62° artikel 1951;
63° de artikelen 1952 tot 1954, vervangen bij de wet van 4 juli 1972;
64° de artikelen 1954bis tot 1954quater, ingevoegd bij de wet van 4 juli 1972;
65° de artikelen 1955 tot 1963;
66° artikel 1964, gewijzigd bij de wet van 8 mei 2019;
67° artikel 1965;
68° artikel 1966, gewijzigd bij de wet van 10 januari 2010;
69° de artikelen 1967 tot 1981;
70° de artikelen 1983 en 1984;
71° artikel 1984bis, ingevoegd bij de wet van 15 mei 2024;
72° de artikelen 1985 tot 1989;
73° artikel 1990, vervangen bij de wet van 14 juli 1976;
74° de artikelen 1991 tot 2002;
75° artikel 2003, gewijzigd bij de wet van 15 december 1949, de wet van 17 maart 2013, de wet van 25 april 2014 en de wet van 21 december 2018;
76° artikel 2004;
77° artikel 2005, gewijzigd bij de wet van 25 april 2014;
78° de artikelen 2006 tot 2010;
79° artikel 2044;
```

### civil-code-book-7-act-2026 p-1477e804e70ba716e80208d2 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
80° artikel 2045, laatstelijk gewijzigd bij de wet van 17 maart 2013;
81° de artikelen 2046 tot 2058;
82° artikel 2270;
83° artikel 2273.
Afdeling 2. - Opheffing van de wet van 25 augustus 1885 die de wetgeving betreffende de koopvernietigende gebreken herziet
```

### civil-code-book-7-act-2026 p-4e0b07968594dcc79e269c00 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 46. De wet van 25 augustus 1885 die de wetgeving betreffende de koopvernietigende gebreken herziet wordt opgeheven.
Afdeling 3. - Opheffing in het Gerechtelijk Wetboek
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-5d7861071eca0259415835fd (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 43. In artikel 16, § 1, 15° en 17°, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 1994 wordt het woord "2044" telkens vervangen door het woord "7.7.9".
Afdeling 11. - Verwijzingen
```

### civil-code-book-7-act-2026 p-70a9addc495eb6389eccae37 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 44. De Koning is bevoegd om elke wettelijke bepaling te wijzigen om de verwijzing naar een bepaling van het oud Burgerlijk Wetboek te vervangen door de overeenkomstige bepalingen van het Burgerlijk Wetboek.
HOOFDSTUK 4. - Opheffingsbepalingen
Afdeling 1. - Opheffingen in het oud Burgerlijk Wetboek
```

### civil-code-book-7-act-2026 p-231f8eb57d4d9d76bf27b425 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 45. In het oud Burgerlijk Wetboek worden de volgende artikelen opgeheven:
1° de artikelen 1582 tot 1594;
2° artikel 1596;
3° artikel 1597, gewijzigd bij de wetten van 5 juli 1963 en van 17 juni 2008;
4° de artikelen 1598 tot 1603;
5° artikel 1604, gewijzigd bij de wet van 1 september 2004;
6° de artikelen 1605 tot 1649;
7° de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;
8° artikel 1649nonies, ingevoegd bij de wet van 20 maart 2022;
9° de artikelen 1650 tot 1675;
10° artikel 1676, gewijzigd bij de wetten van 13 februari 2003, 9 mei 2007 en 17 maart 2013;
11° de artikelen 1677 tot 1687;
12° artikel 1688, gewijzigd bij de wetten van 15 december 1949 en van 5 mei 2014;
13° de artikelen 1701/1 tot 1701/19, ingevoegd bij de wet van 20 maart 2022;
14° de artikelen 1702 tot 1713;
15° artikel 1714, gewijzigd bij de wet van 20 februari 1991, de wet van 25 april 2007 en de wet van 21 december 2013;
16° artikel 1714bis, ingevoegd bij de wet van 25 april 2007;
17° artikel 1715, gewijzigd bij de wet van 20 februari 1991;
18° artikel 1716, hersteld bij de wet van 25 april 2007;
19° artikel 1717, eerste lid, gewijzigd bij de wet van 20 februari 1991 en de wet van 13 april 1997;
```

### e-invoicing-royal-decree-2025-07-08 p-086da93baca3684ce27ff62c (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Artikel 1. Dit koninklijk besluit voorziet in de gedeeltelijke omzetting van Richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde.
```

### e-invoicing-royal-decree-2025-07-08 p-83555dafe009e9aae7826c73 (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 2. Artikel 1, eerste lid, inleidende zin, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, vervangen bij koninklijk besluit van 19 december 2012 en gewijzigd bij koninklijk besluit van 18 december 2015, wordt vervangen als volgt:
"De belastingplichtige die hierna vermelde leveringen van goederen of diensten die niet zijn vrijgesteld krachtens artikel 44 van het Wetboek en die niet bedoeld zijn in artikel 135, lid 1, punten a) tot g), van Richtlijn 2006/112/EG, verricht voor natuurlijke personen die ze bestemmen voor hun privégebruik, reikt een factuur uit wanneer deze handelingen overeenkomstig de artikelen 14, 14bis, 15 en 21bis van het Wetboek in België plaatsvinden, of wanneer, vóór de handeling, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en 22bis, § 1, derde lid, van het Wetboek : ".
```

### e-invoicing-royal-decree-2025-07-08 p-41f6ccd18aa15f7864c2368c (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731, lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 3. In hoofdstuk I van hetzelfde besluit, laatstelijk gewijzigd bij het koninklijk besluit van 15 december 2024, wordt een afdeling 6 ingevoegd die de artikelen 13ter en 13quater bevat, luidende:
"Afdeling 6. - Gestructureerde elektronische facturen
```

### vat-royal-decree-1-1992 p-df4126039c4e159c195e1fea (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Tekst
Eerste hoofdstuk. - [1 Facturering]1
----------
(1)<KB 2012-12-19/03, art. 1, 033; Inwerkingtreding : 01-01-2013>
Afdeling 1. [1 - Uit te reiken facturen en op te stellen stukken]1
----------
(1)<Ingevoegd bij KB 2012-12-19/03, art. 2, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-a0031e0ab454b41e5ed8269e (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Artikel 1.[1 [4 De belastingplichtige die hierna vermelde leveringen van goederen of diensten die niet zijn vrijgesteld krachtens artikel 44 van het Wetboek en die niet bedoeld zijn in artikel 135, lid 1, punten a) tot g), van Richtlijn 2006/112/EG, verricht voor natuurlijke personen die ze bestemmen voor hun privégebruik, reikt een factuur uit wanneer deze handelingen overeenkomstig de artikelen 14, 14bis, 15 en 21bis van het Wetboek in België plaatsvinden, of wanneer, vóór de handeling, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, derde lid en 22bis, § 1, derde lid, van het Wetboek :]4
1° de leveringen :
a) van voor personen- of goederenvervoer bestemde nieuwe of tweedehandse landvoertuigen, voorzien van een motor met een cilinderinhoud van meer dan 48 kubieke centimeter of met een vermogen van meer dan 7,2 kilowatt, alsmede hun aanhangwagens, met inbegrip van de auto's voor dubbel gebruik en de kampeerwagens;
b) van jachten en plezierboten;
c) van vliegtuigen, watervliegtuigen, hefschroefvliegtuigen, zweefvliegtuigen, vrije of bestuurbare luchtballons en andere dergelijke luchtvaartuigen, ongeacht of ze zwaarder of lichter zijn dan de lucht, met of zonder motor;
2° de leveringen van goederen bedoeld in artikel 1, § 9, van het Wetboek alsook de vestigingen, overdrachten en wederoverdrachten van zakelijke rechten op zulke goederen die niet overeenkomstig artikel 44, § 3, 1°, van het Wetboek van de belasting zijn vrijgesteld;
3° de in artikel 20, § 2, vermelde handelingen;
4° de leveringen van goederen en de diensten bestemd voor de oprichting van een gebouw bedoeld in artikel 64, § 4, van het Wetboek;
5° de verkopen op afbetaling en de huurkopen;
6° de leveringen die betrekking hebben op goederen die, gelet op de aard ervan, de wijze waarop zij worden aangeboden, de verkochte hoeveelheden of de toegepaste prijzen, kennelijk bestemd zijn voor een economisch gebruik, alsook de leveringen van goederen van de soort waarin de verkrijger handel drijft of die hij normaal bestemt voor de uitoefening van zijn economische activiteit;
7° de leveringen verricht in inrichtingen of op plaatsen die normaal niet toegankelijk zijn voor particulieren;
8° de leveringen verricht door voortbrengers- of grossiersbedrijven;
9° de leveringen van onderdelen, toebehoren en uitrustingsstukken voor de onder 1° vermelde goederen, alsook de werken, het wassen uitgezonderd, verricht aan deze goederen, met inbegrip van de levering van de goederen die worden verbruikt voor de uitvoering van deze werken, wanneer de prijs, met inbegrip van de belasting over de toegevoegde waarde, meer bedraagt dan 125 euro;
10° de verrichtingen van verhuizing of meubelbewaring en de bij die handelingen behorende prestaties;
11° de in artikel 42, § 3, eerste lid, 1° tot 8°, van het Wetboek bedoelde leveringen van goederen en diensten;
12° leveringen van beleggingsgoud, gedefinieerd in artikel 1, § 8, van het Wetboek, waarvan het bedrag meer dan 2.500 euro bedraagt, waaronder beleggingsgoud dat belichaamd is in certificaten voor toegewezen of niet-toegewezen goud of dat verhandeld wordt op goudrekeningen, en waaronder, in het bijzonder, goudleningen en swaps, die een eigendoms- of vorderingsrecht op beleggingsgoud belichamen, evenals voor handelingen betreffende beleggingsgoud bestaande in future- en termijncontracten die leiden tot de overdracht van een eigendoms- of vorderingsrecht met betrekking tot beleggingsgoud.]1
[3 In afwijking van het eerste lid, is de belastingplichtige bedoeld in artikel 50, § 4, van het Wetboek ervan ontheven een factuur uit te reiken voor de diensten die hij verricht.]3
----------
(1)<KB 2012-12-19/03, art. 3, 033; Inwerkingtreding : 01-01-2013>
(2)<KB 2015-12-18/13, art. 1, 042; Inwerkingtreding : 01-01-2016>
```

### vat-royal-decree-1-1992 p-abdad900221c584351f5d345 (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
(3)<KB 2019-11-07/03, art. 1, 045; Inwerkingtreding : 05-12-2019>
(4)<KB 2025-07-08/02, art. 2, 054; Inwerkingtreding : 01-01-2026>
```

### vat-royal-decree-1-1992 p-2100b2b27bd83043d5e82ec8 (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 19.
<Opgeheven bij KB 2021-03-29/01, art. 1, 047; Inwerkingtreding : 10-04-2021>
```

### vat-royal-decree-1-1992 p-f8b1565de284a285ec7c2821 (cited by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 20.§ 1. [2 In afwijking van artikel 51, § 1, 1°, van het Wetboek, voldoet de medecontractant van de in België gevestigde belastingplichtige die één van de in paragraaf 2 bedoelde handelingen verricht, de over die handeling verschuldigde belasting, wanneer hij zelf een belastingplichtige is gehouden tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte. Hij voldoet de belasting op de in paragraaf 4 bedoelde manier.
De overeenkomstig artikel 50, § 1, eerste lid, 1°, van het Wetboek voor btw-doeleinden geïdentificeerde medecontractant die niet gehouden is tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte, brengt de dienstverrichter ervan op de hoogte dat hij de in het eerste lid bedoelde voorwaarden niet vervult wanneer hij aan laatstgenoemde zijn btw-identificatienummer meedeelt overeenkomstig artikel 53quater, § 1, eerste lid, 1°, van het Wetboek.]2
§ 2. Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek.
Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn :
1° iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw :
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
2° iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
3° ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van een onder 1°, 2° of 3°, hierboven bedoelde handelingen.
§ 3. [2 De door de in paragraaf 1 bedoelde dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, met betrekking tot de paragraaf 2 bedoelde handelingen, maken melding van het voorhanden zijn van de verschillende elementen die de toepassing van dit artikel rechtvaardigen en maken voor die handelingen geen melding van het tarief, noch van het bedrag van de verschuldigde belasting, maar bevatten de volgende vermelding wanneer de afnemer de in paragraaf 1, tweede lid bedoelde informatie niet heeft verstrekt:
"Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur, wordt de afnemer geacht te erkennen dat hij een belastingplichtige is gehouden tot de indiening van periodieke aangiften. Als die voorwaarde niet vervuld is, is de afnemer ten aanzien van die voorwaarde aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid bedoelde voorwaarde betreffende de hoedanigheid van de afnemer, wanneer de afnemer de factuur niet schriftelijk betwist.]2
§ 4. [3 De in paragraaf 1 bedoelde medecontractant neemt de over die handelingen verschuldigde belasting op in de aangifte met betrekking tot het tijdvak waarin de belasting opeisbaar wordt.]3
----------
(1)<KB 2012-12-19/03, art. 22, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-a7574ae21846d3b590af5bbc (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
(2)<KB 2022-10-26/04, art. 13, 049; Inwerkingtreding : 01-01-2023>
(3)<KB 2023-12-17/15, art. 2, 051; Inwerkingtreding : 01-01-2024>
```

### vat-royal-decree-1-1992 p-d6795ae1143340511547914e (context by lk-8a3cc658-5185-4cf5-8127-a0fc990bc731)

```text
Art. 2.[1 De belastingplichtige stelt een stuk en een kopie daarvan op voor de in artikel 39bis, eerste lid, 4°, van het Wetboek bedoelde leveringen van goederen.]1
----------
(1)<KB 2012-12-19/03, art. 4, 033; Inwerkingtreding : 01-01-2013>
```

### e-invoicing-royal-decree-2025-07-08 p-25b1c79d5bd067feb800188f (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
De in België gevestigde dienstverleners die toegang aanbieden tot het netwerk Peppol (de Access point providers) verkrijgen het statuut van erkende dienstverlener in het kader van een met de Federale Overheidsdienst Beleid & Ondersteuning gesloten dienstverleningsovereenkomst, waarin de rollen en verantwoordelijkheden met betrekking tot het beheer van het transmissienetwerk worden vastgelegd. Sinds maart 2016 treedt FOD BOSA immers op als Belgische Peppol-autoriteit. In die hoedanigheid houdt FOD BOSA bovendien het toezicht op de naleving van de voorwaarden van deze overeenkomsten en van de regels, normen en procedures die erop betrekking hebben, vergemakkelijkt ze de oplossing van eventuele uitwisselingsproblemen en handhaaft ze een klimaat van samenwerking tussen de operatoren die samen het netwerk exploiteren.
In dit kader wordt de erkenningsprocedure voor zover het in België gevestigde dienstverleners betreft, beschreven op de website van de FOD BOSA op de volgende link: https://bosa.belgium.be/ nl/themas/digitale-overheid/interoperabiliteit-en-integratie/ veralgemening-van-elektronische.
Deze erkenningsprocedure, in haar huidige vorm, omvat de volgende stappen:
- contact opnemen met de Belgische Peppol-autoriteit binnen de FOD BOSA;
- lid worden van de IVZW OpenPeppol;
- de Peppol-dienstverlenersovereenkomst ondertekenen met de Belgische Peppol-autoriteit (FOD BOSA);
- slagen voor de conformiteitstesten van de IT-toepassing na het bekomen van een certificaat voor deze testen van de Peppol Service Desk;
- in gebruik nemen na het verkrijgen van een certificaat van de Peppol Service Desk.
Aan het einde van deze procedure en bij het slagen voor de testen wordt de dienstverlener gecertificeerd door de Belgische Peppol-autoriteit (SPF BOSA) en opgenomen als Peppol dienstverlener op de website van FOD BOSA. Deze dienstverlener wordt bovendien opgenomen in de lijst van gecertificeerde dienstverleners die door OpenPeppol wordt opgesteld (deze lijst is beschikbaar op de volgende link: https://peppol.org/members/peppol-certified-service-providers/).
De niet in België gevestigde dienstverleners die toegang aanbieden tot het netwerk Peppol in België verkrijgen dat statuut van erkende dienstverlener in het kader van een gelijkwaardige dienstovereenkomst gesloten met de bevoegde administratie van de plaats van vestiging van die dienstverlener die aldaar optreedt als Peppol-autoriteit.
De erkende dienstverlener die optreedt als Peppol Access Point (met inbegrip van de belastingplichtige zelf die als dusdanig is erkend - cf. supra) valideert in die hoedanigheid de correcte toepassing van de vereiste semantische en syntactische normen vooraleer die factuur wordt verzonden. Door de toegang tot het netwerk te laten verlopen via dergelijke erkende dienstverleners, worden garanties ingebouwd dat facturen die over het netwerk worden verzonden wel degelijk voldoen aan de vereiste semantische en syntactische normen. Deze controle wordt niet op een gecentraliseerde wijze uitgeoefend door de overheid (bv. door een voorafgaandelijke validatie van de factuur middels gebruik van een overheidsplatform), maar wel op een gedecentraliseerde wijze door daartoe erkende gespecialiseerde dienstverleners.
Het Peppol-netwerk is tot slot op een zodanige manier beveiligd dat de onweerlegbaarheid, de authenticiteit van de herkomst, de vertrouwelijkheid en de integriteit van de inhoud van de gestructureerde elektronische facturen gewaarborgd zijn.
Door dergelijke beveiliging wordt aldus gegarandeerd aan de uitreiker van de gestructureerde elektronische factuur dat de factuur die hij heeft uitgereikt de bestemmeling bereikt en die niet kan ontkennen de betrokken factuur te hebben ontvangen. Daarnaast zal de verzending en de ontvangst van gestructureerde elektronische facturen kunnen gebeuren op een manier die de betrokken partijen garanties verschaft dat derden zich geen toegang kunnen verschaffen tot de betrokken gegevens en die gegevens tijdens de verzending ook niet kunnen manipuleren.
```

### e-invoicing-royal-decree-2025-07-08 p-b3ca8a9011ff5ff7bdc8e2a9 (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Artikel 4
Het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde (hierna: "het koninklijk besluit nr. 8") legt de afrondingsregels vast inzake btw.
Aldus bepaalt artikel 1 van het voormelde besluit dat wanneer het bedrag van de verschuldigde belasting een fractie van een euro met meer dan twee decimalen bevat, die fractie op de hogere of op de lagere cent wordt afgerond, naargelang de derde decimaal al dan niet 5 bereikt.
Overeenkomstig artikel 1, tweede lid, 1°, van dat besluit moet dergelijke afronding van de verschuldigde btw opgenomen op facturen "per stuk" worden verricht telkens wanneer het bedrag van de belasting moet worden vermeld op een factuur. Dit houdt in dat de afronding aldus enkel gebeurt op het totale bedrag van de verschuldigde btw opgenomen op de factuur, ook als er daarnaast nog andere bedragen aan verschuldigde btw zijn opgenomen, bv. per tarief of per productgroep.
Tot slot voorziet artikel 1, derde lid, van het koninklijk besluit nr. 8 in een afwijking op de principiële verplichting om enkel het totale bedrag aan verschuldigde btw op een factuur af te ronden: om redenen van boekhoudorganisatie mag het verschuldigde btw-bedrag met name worden afgerond per goed of per dienst, per tarief of anderszins, als die afronding maar gebeurt overeenkomstig de basisregel opgenomen in artikel 1, eerste lid, van het koninklijk besluit nr. 8.
Overeenkomstig de Europese semantische en syntactische normen inzake elektronische facturering (zie hoger) is er voor gestructureerde elektronische facturen die aan die normen voldoen evenwel alleen afronding mogelijk van het totaalbedrag van de belasting dat op die facturen is opgenomen, en niet per lijn (per handeling) van de gestructureerde elektronische factuur.
Om die reden past artikel 4 van dit besluit artikel 1, derde lid, van het koninklijk besluit nr. 8 in die zin aan dat de mogelijkheid om de verschuldigde btw af te ronden anders dan op het totaalbedrag niet geldt voor een gestructureerde elektronische factuur uitgereikt in een formaat dat voldoet aan de Europese semantische en syntactische normen inzake elektronische facturering (zie hoger).
```

### e-invoicing-royal-decree-2025-07-08 p-c8c45c93000381fff7711ee3 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 5
De invoering van de verplichtingen met betrekking tot het uitreiken en ontvangen van gestructureerde elektronische facturen heeft niet alleen een intrinsieke waarde op zich, maar zal op termijn ook een cruciale rol vervullen als grondslag van een systeem van elektronische rapportering. Het is derhalve belangrijk dat belastingplichtigen dergelijke cruciale verplichtingen correct vervullen. Daarom is het essentieel dat er een adequaat sanctioneringsmechanisme wordt ingesteld om belastingplichtigen effectief aan te moedigen die verplichtingen correct te vervullen en, zo nodig, te sanctioneren wanneer dat niet het geval is.
De sanctionering van de verplichtingen met betrekking tot het uitreiken en ontvangen van gestructureerde elektronische facturen zullen nagenoeg volledig gegrond zijn op de reeds bestaande bepalingen inzake de sanctionering van overtredingen met betrekking tot facturen. Gestructureerde elektronische facturen zijn immers een specifieke verschijningsvorm (subgroep) van facturen. Overtredingen met betrekking tot de verplichtingen inzake gestructureerde elektronische facturen zijn dus tegen die achtergrond, behoudens de specifieke uitzondering die hierna wordt toegelicht, onderworpen aan de fiscale geldboeten en de schalen voor vermindering of vaststelling van die geldboeten die al voorzien zijn voor facturen, zonder dat de bestaande bepalingen ter zake daarvoor specifiek moeten worden aangepast.
Voor de overtredingen bedoeld in artikel 70, § 2, van het Wetboek, is, wanneer die betrekking hebben op gestructureerde elektronische facturen, aldus de in dat artikel bedoelde proportionele fiscale geldboete van toepassing, rekening houdend met de schalen voor de vermindering ervan zoals voorzien in tabel C van de bijlage van het koninklijk besluit nr. 41 van 30 januari 1987 tot vaststelling van het bedrag van de proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde.
Voor de overtredingen bedoeld in artikel 70, § 4, van het Wetboek, is, wanneer die betrekking hebben op gestructureerde elektronische facturen, aldus de in dat artikel bedoelde niet-proportionele fiscale geldboete van toepassing, rekening houdend met de schalen voor de vaststelling ervan zoals voorzien in rubriek I (Factuur en als zodanig geldend stuk) van afdeling 2 (Facturen en andere stukken voorzien door of krachtens de regelgeving) van de bijlage bij het koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde hierna : " koninklijk besluit nr. 44 ") en rekening houdend met de hierna toegelichte wijziging van die rubriek voorzien bij dit besluit (toevoeging van een bepaling onder punt C).
De aangepaste rubriek I van afdeling 2 van de bijlage bij het koninklijk besluit nr. 44 omvat, ingevolge de toevoeging van het punt C zoals voorzien in dit besluit, voortaan drie categorieën van inbreuken waardoor qua structuur en basisfilosofie wordt aangesloten bij rubriek II (Kasticket en rekening of ontvangstbewijs) van afdeling 2 (Facturen en andere stukken voorzien door of krachtens de regelgeving) van de bijlage bij het koninklijk besluit nr. 44.
Vooreerst sanctioneert de nieuwe bepaling onder het eerste lid van punt C van rubriek I van afdeling 2 van de bijlage bij het koninklijk besluit nr. 44 de overtreding die erin bestaat dat een belastingplichtige in het geheel niet zou beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen. Deze overtreding verwijst naar het ontbreken van de technische middelen die noodzakelijk maar voldoende zijn om effectief uitvoering te geven aan de eigenlijke wettelijke verplichting om een gestructureerde elektronische factuur uit te reiken of te ontvangen: de afwezigheid van dergelijke middelen staat er immers structureel aan in de weg dat een belastingplichtige zich op transactionele basis kwijt van de wettelijk voorgeschreven verplichtingen inzake gestructureerde elektronische facturen.
De schaal voor vaststelling van de niet-proportionele fiscale geldboeten voor die overtreding is identiek aan die voorzien voor de overtreding opgenomen onder punt A van de voormelde rubriek II van afdeling 2 van de bijlage bij het koninklijk besluit nr. 44 ("Het niet houden van een kassasysteem dat voldoet aan het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen"). Deze fundamentele overtreding wordt gesanctioneerd met een fiscale geldboete die verhoogt in functie van de graad van de overtreding, overeenkomstig de principes vastgelegd in artikel 3 van het koninklijk besluit nr. 44, opgenomen in een nieuwe bepaling onder C van rubriek I (Factuur en als zodanig geldend stuk) van afdeling 2 (Facturen en andere stukken voorzien door of krachtens de regelgeving) van de bijlage bij het koninklijk besluit nr. 44.
Bij een eerste overtreding zal aldus een geldboete van 1.500 euro verschuldigd zijn, bij een tweede overtreding een geldboete van 3.000 euro en bij volgende overtredingen een geldboete van 5.000 euro.
Het is anderzijds ook van belang dat na een vaststelling en sanctionering van dergelijke fundamentele inbreuk de belastingplichtige een redelijke termijn wordt toegekend om hem in staat te stellen het nodige te doen om zich in regel te stellen en er zich dus concreet van te verzekeren dat hij kan beschikken over de noodzakelijke en voldoende technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen. Om die reden wordt in de voormelde nieuwe bepaling in het tweede lid onder punt C voorzien dat een inbreuk slechts als een tweede of volgende inbreuk kan worden beschouwd, wanneer deze inbreuk door de administratie is vastgesteld ten vroegste drie maanden nadat de vorige inbreuk die aanleiding gaf tot een a
[... 2808 more characters]
```

### e-invoicing-royal-decree-2025-07-08 p-3524c84a6cabb8144b60d526 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884, lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 13quater. De in artikel 13ter, tweede lid, bedoelde belastingplichtige beschikt over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen overeenkomstig artikel 13ter, eerste lid.".
```

### e-invoicing-royal-decree-2025-07-08 p-4867f58bde16a3b16bc21d9e (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 4.
<Opgeheven bij KB 2025-12-17/06, art. 11, 002; Inwerkingtreding : 01-01-2026>
```

### e-invoicing-royal-decree-2025-07-08 p-de072463f7d587d8321cb110 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 5. Rubriek I van afdeling 2 van de bijlage bij het koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde, wordt aangevuld met de bepaling onder C, luidende:
" C. Non-disposition des moyens techniques permettant d'émettre et de recevoir une facture électronique structurée - 1ère infraction : 1.500 EUR
- 2ème infraction : 3.000 EUR
- infractions suivantes : 5.000 EUR "C. Het niet beschikken over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen - 1ste overtreding: 1.500 EUR - 2de overtreding: 3.000 EUR
- volgende overtredingen: 5.000 EUR
Voor de toepassing van het eerste lid kan een inbreuk slechts als een tweede of volgende inbreuk worden beschouwd, wanneer deze inbreuk door de administratie is vastgesteld ten vroegste drie maanden nadat de vorige inbreuk die aanleiding gaf tot een administratieve geldboete, door de administratie is vastgesteld.".
```

### vat-royal-decree-2025-12-17 p-6ad713955179c29b278b6615 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 9. In artikel 3, § 1, van het koninklijk besluit nr. 3 van 10 december 1969 met betrekking tot de aftrekregeling voor de toepassing van de belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 18 december 2015, worden de volgende wijzigingen aangebracht:
a) in de bepaling onder 1°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2";
b) in de bepaling onder 7°, worden de woorden "of § 2bis" ingevoegd tussen de woorden "53, § 2" en de woorden "en 53decies, § 2".
```

### vat-royal-decree-2025-12-17 p-8327c79033a12f2ce2455064 (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 10. Artikel 1 van het koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, laatstelijk gewijzigd bij het koninklijk besluit van 20 februari 2004, wordt aangevuld met een lid, luidende:
"In afwijking van het eerste tot en met het derde lid, gelden voor krachtens artikel 53, § 2bis, van het Wetboek uitgereikte gestructureerde elektronische facturen, de afrondingsregels die onderdeel uitmaken van in de in artikel 13ter van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde bedoelde normen.".
```

### vat-royal-decree-2025-12-17 p-1818cdd815e78e481c157441 (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 11. Artikel 4 van het koninklijk besluit van 8 juli 2025 tot wijziging van de koninklijke besluiten nrs. 1, 8 en 44 met betrekking tot de belasting over de toegevoegde waarde wat gestructureerde elektronische facturen betreft wordt opgeheven.
HOOFDSTUK 5. - Aangiftesysteem voor de uitvoer van goederen
```

### vat-royal-decree-2025-12-17 p-30443adcd3e7263ffa111c65 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 32. Artikel 4 van het koninklijk besluit nr. 53 van 23 december 1994 met betrekking tot de bijzondere regeling van belastingheffing over de winstmarge voor gebruikte goederen, kunstvoorwerpen, voorwerpen voor verzamelingen en antiquiteiten wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### vat-royal-decree-2025-12-17 p-5d92e9d8e6bb36917069d1f6 (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 33. Hoofdstuk 4 van dit besluit treedt in werking op 1 januari 2026.
In afwijking van het eerste lid, treedt artikel 11 in werking op de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### vat-royal-decree-2025-12-17 p-48445c5e7dbca5a043e5a67a (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 34. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
```

### vat-royal-decree-2025-12-17 p-39a95f95d8c2e9065d30d211 (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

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
Dossiernummer : 2025121706
Naar boven
Naar boven
```

### vat-royal-decree-2025-12-17 p-764c6c3b3c9ace797186c718 (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Titel
2025009888
17 DECEMBER 2025. - Koninklijk besluit tot wijziging van de koninklijke besluiten nrs. 1, 2, 3, 4, 8, 10, 18, 19, 22, 27, 41, 44, 53 en 59 met betrekking tot de belasting over de toegevoegde waarde
Bron: Financiën
Publicatie: 31 december 2025
Nummer: 2025009888
bladzijde: 99208
Dossiernummer: 2025-12-17/06
Inwerkingtreding : 10 januari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1969122905 1970031203 1970091501 1973062603 1987003130 1992003823 1992003826 1992003830 1994003760 2012003213 2018015734 2020041182 2024011567 2025005169 1969121005
```

### vat-royal-decree-2025-12-17 p-1806d8d4486f191da8e1c44a (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### vat-royal-decree-2025-12-17 p-97d4ad30523fd3fb1f7690ea (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 12. Artikel 2 van het koninklijk besluit nr. 18 van 29 december 1992 met betrekking tot de vrijstellingen ten aanzien van de uitvoer van goederen en diensten naar een plaats buiten de Gemeenschap, op het stuk van de belasting over de toegevoegde waarde wordt vervangen als volgt:
"Art. 2. De verkoper die zich beroept op de in artikel 39, § 1, 1°, van het Wetboek bedoelde vrijstelling, neemt in de overeenkomstig de douanereglementering inzake uitvoer ingediende aangifte ten uitvoer een referentie op naar de verkoopfactuur of, bij ontstentenis van een verkoopfactuur, naar een verzendingsstuk met betrekking tot de uitgevoerde goederen dat alle gegevens van een verkoopfactuur bevat.
De in het eerste lid bedoelde verkoper legt op ieder verzoek van de ambtenaren van de administratie belast met douane en accijnzen, de factuur of het verzendingsstuk, bedoeld in het eerste lid, voor.".
```

### e-invoicing-royal-decree-2025-07-08 p-71399a57e858cec7c46288aa (cited by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 6. Dit besluit treedt in werking op 1 januari 2026.
```

### e-invoicing-royal-decree-2025-07-08 p-537b3b9f6fbbc93c22c2d25d (context by lk-ad49bad6-2270-4b3b-b268-50cc670ed884)

```text
Art. 7. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
Nota's
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 3 juli 1969, Belgisch Staatsblad van 17 juli 1969;
Programmawet van 22 juni 2012, Belgisch Staatsblad van 28 juni 2012;
Wet van 17 december 2012, Belgisch Staatsblad van 21 december 2012, ed. 2;
Wet van 15 december 2013, Belgisch Staatsblad van 31 december 2013, ed. 1;
Wet van 30 juli 2018, Belgisch Staatsblad van 10 augustus 2018;
Wet van 6 februari 2024, Belgisch Staatsblad van 20 februari 2024;
Koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, Belgisch Staatsblad van 31 december 1992, ed. 4;
Koninklijk besluit nr. 8 van 12 maart 1970 tot vaststelling van de wijze van afronding van de verschuldigde, de aftrekbare of de voor teruggaaf vatbare belasting over de toegevoegde waarde, Belgisch Staatsblad van 18 maart 1970;
Koninklijk besluit nr. 44 van 9 juli 2012 tot vaststelling van het bedrag van de niet-proportionele fiscale geldboeten op het stuk van de belasting over de toegevoegde waarde, Belgisch Staatsblad van 17 juli 2012;
Koninklijk besluit van 20 juli 2000, Belgisch Staatsblad van 30 augustus 2000, ed. 1;
Koninklijk besluit van 19 december 2012, Belgisch Staatsblad van 31 december 2012, ed. 1;
Koninklijk besluit van 18 december 2015, Belgisch Staatsblad van 28 december 2015, ed. 2;
Koninklijk besluit van 15 december 2024, Belgisch Staatsblad van 24 december 2024;
Gecoördineerde wetten op de Raad van State, koninklijk besluit van 12 januari 1973, Belgisch Staatsblad van 21 maart 1973.
```

### construction-liability-insurance-act-2019 p-1ab08ef04c7d6548a44cd2fe (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 23. In artikel 2 worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 7° worden de woorden "voor Verzekeringen." vervangen door de woorden "voor Verzekeringen;";
2° het artikel wordt aangevuld met een bepaling onder 8°, luidende:
"8° gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.".
In artikel 3, eerste lid, van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 2° worden de woorden "ingevolge de blootstelling aan wettelijk verboden producten" opgeheven;
2° het lid wordt aangevuld met een bepaling onder 9°, luidende:
"9° schade voor dewelke de regelgeving een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.".
```

### construction-liability-insurance-act-2019 p-298eb01129cc73b233636f84 (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 24. Artikel 9 van dezelfde wet wordt vervangen als volgt:
"Art. 9. In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet.".
```

### construction-liability-insurance-act-2019 p-7df450e3d77f812b244fc45a (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 25. In artikel 11 van dezelfde wet worden de volgende wijzigingen aangebracht:
1° in paragraaf 3 worden de woorden "de naam van de verzekeringsonderneming van de architect, diens polisnummer evenals" opgeheven;
2° artikel 11 wordt aangevuld met een paragraaf 4, luidende:
" § 4. Wanneer het beroep van architect uitgeoefend wordt door een rechtspersoon conform deze wet, zijn alle zaakvoerders, werkende vennoten, bestuurders en leden van het directiecomité hoofdelijk aansprakelijk voor de betaling van de verzekeringspremies.".
```

### ten-year-liability-insurance-act-2017 p-5be9be1bc982d0615d1d9626 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de aannemers, architecten en andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
In het geval dat er een globale verzekering wordt onderschreven voor een project, zullen alle betrokkenen, die door deze globale verzekering worden gedekt, vrijgesteld zijn van een individuele verzekering voor dat project.
```

### ten-year-liability-insurance-act-2017 p-d87a78c3d14a5479465333df (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 9.[1 In afwijking van artikel 5, moet de aannemer, de architect of de andere dienstverlener in de bouwsector, wanneer hij zijn activiteit uitoefent als ambtenaar bij de overheid of een daarvan afhankelijk orgaan, niet gedekt zijn door een verzekering tienjarige burgerlijke aansprakelijkheid op voorwaarde dat deze wordt gedekt door de overheid of het daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering is de overheid of het daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden onder dezelfde voorwaarden als de verzekeringsonderneming overeenkomstig de grenzen van de waarborg zoals bepaald bij de wet van 4 april 2014 betreffende de verzekeringen; op hen worden de nadere regels en voorwaarden inzake verzekering toegepast die de Koning heeft bepaald in uitvoering van deze wet.]1
----------
(1)<W 2019-05-09/16, art. 24, 003; Inwerkingtreding : 01-07-2018>
Hoofdstuk 4. - Tariferingsbureau
```

### ten-year-liability-insurance-act-2017 p-59a3a09c342fa6efc29dc8be (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 10.§ 1. Met het oog op het verzekeren van de dekking voor de risico's bedoeld in deze wet, kan de Koning een Tariferingsbureau oprichten dat tot taak heeft het vaststellen van de premie en van de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de reguliere markt.
Het Tariferingsbureau wordt niet beschouwd als een verzekeringstussenpersoon in de zin van artikel 5, 20°, van de wet van 4 april 2014 betreffende de verzekeringen.
§ 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. [1 Het kan voorwaarden opleggen ter beperking van het risico dat de verzekeringnemer vertoont. In het geval dat het Bureau weigert een premie vast te stellen, motiveert het zijn beslissing.]1
[1 De Koning legt de voorwaarden vast voor de werking van het Bureau, hierin begrepen de wijze van risicobeheer en de verplichtingen van de verzekeringsondernemingen.]1
§ 3. Het Tariferingsbureau bestaat uit vijf leden die de verzekeringsondernemingen vertegenwoordigen, twee leden die de architecten vertegenwoordigen, twee leden die de aannemers vertegenwoordigen en één lid dat de consumenten vertegenwoordigt. De leden worden door de Koning benoemd voor een termijn van zes jaar.
Zij worden gekozen [3 uit vier lijsten, één voorgesteld door de beroepsverenigingen van de verzekeringsondernemingen, één door de verenigingen die de architecten vertegenwoordigen, één door de verenigingen die de aannemers vertegenwoordigen en één door de verenigingen die de belangen vertegenwoordigen van de consumenten]3.
De Koning benoemt, voor een termijn van zes jaar, een voorzitter die geen deel uitmaakt van voorgaande categorieën.
De Koning legt de vergoedingen vast waarop de voorzitter en de leden van het Tariferingsbureau recht hebben.
De Koning duidt eveneens voor elk lid een plaatsvervanger aan. De plaatsvervangende leden worden op dezelfde manier gekozen als de effectieve leden.
Het Tariferingsbureau kan zich laten bijstaan door deskundigen, die geen stemrecht hebben.
De minister bevoegd voor Verzekeringen kan een waarnemer in het Tariferingsbureau afvaardigen.
[2 De voorzitter en de leden van het Tariferingsbureau, alsook de personen die voor het Tariferingsbureau taken uitoefenen zijn niet aansprakelijk voor hun beslissingen, handelingen of gedragingen in de uitoefening van hun wettelijke opdrachten behalve in geval van bedrog of zware fout.]2
§ 4. Het Tariferingsbureau rapporteert jaarlijks over haar werking. Dit rapport bevat eveneens een analyse van de tariefvoorwaarden toegepast door de verzekeraars. Dit wordt onverwijld overgemaakt aan de Kamer van volksvertegenwoordigers.
[1 § 5. Tenzij de Koning er anders over beslist, oefent het Bureau zijn activiteiten uit bij het Belgisch Gemeenschappelijk Waarborgfonds, bedoeld in artikel 19bis-2 van de wet van 21 november 1989 betreffende de verplichte aansprakelijkheidsverzekering inzake motorrijtuigen.".
§ 6. Het Bureau stelt zijn huishoudelijk reglement op en onderwerpt het aan de goedkeuring van de minister.
§ 7. Het Tariferingsbureau vertrouwt het beheer van de door hem getarifeerde risico's toe aan een of meer verzekeringsondernemingen die lid zijn van de Compensatiekas bedoeld in artikel 10/1.]1
----------
(1)<W 2018-07-30/47, art. 97, 002; Inwerkingtreding : 15-09-2018>
```

### ten-year-liability-insurance-act-2017 p-fad626b986c95ac0bc2691fa (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 20/1. [1 Deze wet wordt ook "Wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid in de bouwsector" genoemd.]1
----------
(1)<Ingevoegd bij W 2019-05-09/16, art. 29, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-9f11a10424ff3fdb970c429d (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 21.De bepalingen van deze wet en van haar uitvoeringsbesluiten zijn van toepassing op de verzekeringsovereenkomsten onderschreven vanaf de inwerkingtreding van deze wet en van haar uitvoeringsbesluiten.
De verzekeringsondernemingen gaan over tot de formele aanpassing van de verzekeringsovereenkomsten en andere verzekeringsdocumenten aan de bepalingen van deze wet en van haar uitvoeringsbesluiten ten laatste op de datum van wijziging, hernieuwing, verlenging of omvorming van de lopende overeenkomsten.
Zij geldt voor werken in onroerende staat waarvan de definitieve stedenbouwkundige vergunning werd afgeleverd na inwerkingtreding van deze wet.
[1 Gedurende een jaar te rekenen vanaf de inwerkingtreding van deze wet, is indien het gaat om een overeenkomst als bedoeld bij artikel 1 van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen, de wet van toepassing op onroerende werken voor dewelke de aanvraag tot stedenbouwkundige vergunning later valt dan de inwerkingtreding van deze wet.]1
----------
(1)<W 2019-05-09/16, art. 30, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-cfb8434f6b28a7693cba052f (cited by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Art. 22. Met uitzondering van artikel 10 dat in werking treedt op 1 december 2017, treedt deze wet in werking op 1 juli 2018.
```

### ten-year-liability-insurance-act-2017 p-64f0c51dda17d33bd532aaa8 (context by lk-b66a8ac3-6eb5-4e49-8ff3-0ee6a49aa2df)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers : (www.dekamer.be) Stukken : 54-2412 (2016/2017) Integraal Verslag : 11 mei 2017.
```

### e-invoicing-royal-decree-2025-07-08 p-cb2e19b764a62a143df717d4 (cited by lk-c3344835-16b1-417e-99c4-cffb595d03d0, lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 13ter. De belastingplichtige die er overeenkomstig artikel 53, § 2bis, eerste lid, van het Wetboek toe gehouden is een gestructureerde elektronische factuur uit te reiken, reikt die factuur uit:
1° in overeenstemming met de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU zoals geconcretiseerd in het formaat Peppol BIS in de UBL-versie;
2° via het Peppol-transmissienetwerk.
In afwijking van het eerste lid en overeenkomstig artikel 53, § 2bis, tweede lid, van het Wetboek, mag de in het eerste lid bedoelde belastingplichtige, mits akkoord tussen de betrokken partijen, een gestructureerde elektronische factuur uitreiken in een ander formaat dan Peppol BIS in de UBL-versie en desgevallend op enigerlei andere digitale wijze dan via een in het eerste lid, 2°, bedoeld transmissienetwerk, op voorwaarde dat dat formaat voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU.
```

### vat-code-art-53 p-e4fca6f1cff90b5854bc330c (context by lk-e8584279-e839-4d2d-b5ef-da4f96c2ca59)

```text
Art. 53, met ingang van 01.01.2026 [§ 2, eerste lid, inleidende zin wordt vervangen; § 2bis wordt ingevoegd en § 3 wordt vervangen (Art. 3, W 06.02.2024, B.S. 20.02.2024, pg. 24025, Numac: 2024001635) met ingang van 01.01.2026 (Art. 6, eerste lid, W 06.02.2024).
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

