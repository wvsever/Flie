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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 6f175e5a6762000c57ff8d34142bfc7a906dbfd2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 6f175e5a6762000c57ff8d34142bfc7a906dbfd2"
 }
]
```

## lk-e2622962-72e8-4da8-9921-2a4aee713a81

- inputSha256: `b08c31a3d1b761dcd68b398dabecb31c067a2733463841e62798d162c955e55d`
- dependencyDigests: `{"lk-f4973d45-4205-449f-89b7-24f68ba81717": "67cf5e2f5dead58b05efaef536a6541cb64934d2354b1a7e4267d8ef5ffd46ba"}`
- passages: flemish-energy-decree-2010/p-057c0ef4ec012298d977a8dd (context), flemish-energy-decree-2010/p-83c75f079f03716c34475963 (cited), flemish-energy-decree-2010/p-ad17608588f98200dec12b48 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (context), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (cited), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (context), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-39f04f5959d1a34b7f4fc1a8 (context), flemish-energy-decree-2010/p-b0014eddea167bfc41992b10 (cited), flemish-energy-decree-2010/p-09aa98f04c9dd97d8aa7831d (cited), flemish-energy-decree-2010/p-67426db2aef2b4c8e205bb1f (context), flemish-energy-decree-2010/p-d9c53cbccebb173cf83853ed (context), flemish-energy-decree-2010/p-72a1354add05092178bcec16 (cited), flemish-energy-decree-2010/p-949a305fc1c54802bfc0753e (context), flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (cited), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-decree-2010/p-b6cd7c0ea2d36f673e89d5a2 (context), flemish-energy-decree-2010/p-ff24193cf788fabd82865975 (cited), flemish-energy-decree-2010/p-08476a34aa176a35857a5ab4 (context), flemish-energy-decree-2010/p-577bf33b0b25028b2d020d23 (context), flemish-energy-decree-2010/p-5a74dbea2a485eff94d32ab1 (cited), flemish-energy-decree-2010/p-12aec8aba4894187a72b6cd8 (context), flemish-energy-decree-2010/p-23c7b2d77e1ac0110ea41e08 (context), flemish-energy-decree-2010/p-cf2765246bd3fb9c534af65d (cited), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (context), flemish-energy-decree-2010/p-a608cd1935b58eeecdf85ab5 (context), flemish-energy-decree-2010/p-4d2b8480199f8060be72c62f (cited), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2622962-72e8-4da8-9921-2a4aee713a81","kind":"threshold","title":"Energiebesluit art. 9.1.17, § 5/1 (version from 20 July 2026): in EPW and EPN units undergoing a major energy renovation in a file from 1 January 2025, on-site generators for central heating with water as heat-transfer fluid reach an installation efficiency ηinst,heat of at least 130%, determined under Annexes V and VI","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-83c75f079f03716c34475963","versionId":"1545995","versionStart":"2026-07-20","quote":"§5/1. Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in EPW- en EPN-eenheden die ingrijpend energetisch worden gerenoveerd en waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-13a618f326bae84e2b8c23e0","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-83c75f079f03716c34475963","versionId":"1545995","versionStart":"2026-07-20","quote":"Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-b0014eddea167bfc41992b10","versionId":"1546013","versionStart":"2026-07-20","quote":"Het installatierendement voor de opwekking van ruimteverwarming is een maat voor het globale opwekkingsrendement van een groep van opwekkers die samen een energiesector bedienen. Het installatierendement wordt alleen bepaald voor energiesectoren bediend door opwekkers op de eigen site voor centrale ruimteverwarming met water als warmtetransporterend fluïdum."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-09aa98f04c9dd97d8aa7831d","versionId":"1546013","versionStart":"2026-07-20","quote":"Als de EPB-eenheid meerdere energiesectoren bevat en het installatierendement voor ruimteverwarming verschilt per energiesector, wordt het volumegemiddelde installatierendement van de energiesectoren waarvoor een installatierendement is bepaald, gebruikt om na te gaan of er voldaan is aan de eis."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-72a1354add05092178bcec16","versionId":"1508463","versionStart":"2024-07-05","quote":"Het installatierendement voor de opwekking van ruimteverwarming is een maat voor het globale opwekkingsrendement van een groep van opwekkers die samen een energiesector bedienen. Het installatierendement wordt alleen bepaald voor energiesectoren die bediend worden door opwekkers op de eigen site voor centrale ruimteverwarming met water als warmtetransporterend fluïdum."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-72a1354add05092178bcec16","versionId":"1508463","versionStart":"2024-07-05","quote":"Als de EPB-eenheid meerdere energiesectoren bevat en het installatierendement voor ruimteverwarming verschilt per energiesector, wordt het volumegemiddelde installatierendement van de energiesectoren waarvoor een installatierendement is bepaald, gebruikt om na te gaan of er voldaan is aan de eis.”."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1fd55609c7df725d968b04","versionId":"1545996","versionStart":"2026-07-20","quote":"Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing."},{"id":"e14","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-50f1d13f5c564a434a8186e8","quote":"Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven."},{"id":"e15","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf."},{"id":"e19","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-5a74dbea2a485eff94d32ab1","versionId":"1308750","versionStart":"2017-03-01","quote":"§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-cf2765246bd3fb9c534af65d","versionId":"1162354","versionStart":"2011-01-01","quote":"Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-4d2b8480199f8060be72c62f","versionId":"1546001","versionStart":"2026-07-20","quote":"§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat."},{"id":"e27","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden."}],"actor":{"text":"The provision is impersonal: its object is the installation efficiency of on-site generators for water-based central heating in the renovated units. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification (exceptions in § 2 for a promotor-bouwheer, not restated). A contractor or installer carries out the works, but neither provision names it as addressee unless it is itself the permit holder or notifier.","evidenceIds":["e1","e2"]},"action":{"text":"Provide on-site generators for water-based central heating with an installation efficiency ηinst,heat of at least 130%.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first paragraph): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification.","evidenceIds":["e3","e4"]},{"text":"A major energy renovation (ingrijpende energetische renovatie, art. 1.1.1, § 2, 50°): a change of use with a protected volume over 800 m3, or a renovation in which at least the generators for a specific indoor climate are fully replaced and at least 75% of the existing and new separating structures that enclose the protected volume and border the outside are insulated, unless it is dismantling, partial rebuilding or rebuilding.","evidenceIds":["e5"]},{"text":"An EPW unit (residential, one dwelling unit) or EPN unit (non-residential, not an industrial building).","evidenceIds":["e1","e6","e7"]},{"text":"The installation efficiency ηinst,heat is a calculated value, determined under Annexes V and VI: a measure of the overall generation efficiency of a group of generators that together serve one energy sector, determined only for sectors served by on-site generators for water-based central space heating (Annex V, point 10.6; Annex VI, point 7.7). If the EPB unit has several energy sectors with different values, their volume-weighted average is used to check the requirement.","evidenceIds":["e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"The EPB requirements of the chapter do not apply where, for a building with a protected volume under 3,000 m3, the involvement of an architect is not required at the permit application (art. 9.1.20, archived version from 20 July 2026). The repeal of its second paragraph by art. 36 of the Flemish government decree of 29 May 2026 applies only to files notified or applied for from 1 January 2027 (art. 68 of that decree); for earlier files the second paragraph still applies and its wording is not archived and is unknown.","evidenceIds":["e13","e14","e15"]},{"text":"They do not apply to buildings with a fixed-term environmental permit under art. 68, second paragraph, of the decree of 25 April 2014 whose total duration does not exceed two years (art. 9.1.21).","evidenceIds":["e16"]},{"text":"They do not apply to stand-alone buildings with a total useful floor area under 50 m2, nor to EPN units under 50 m² in an industrial building in which no energy is used to reach a specific indoor temperature or in a non-residential farm building (art. 9.1.22, archived version from 20 July 2026); for files before 1 January 2027 the first sentence still carries the proviso ', tenzij het gebouw een zorgwoning bevat' (unless the building contains a care dwelling), which art. 37 of the decree of 29 May 2026 removed only for later files.","evidenceIds":["e17","e18","e19","e15"]},{"text":"On application, not automatically: exemption from one or more EPB requirements that cannot be met for technical, functional or economic reasons (art. 9.1.27, § 1; not from E-level requirements in new buildings or major energy renovations), a derogation for certain building parts (art. 9.1.28, § 1) and an exemption for buildings for worship (art. 9.1.26). The EPB declarant applies to VEKA before the works start and no later than nine months after the permit is granted or the notification is filed (art. 9.1.30, § 2).","evidenceIds":["e20","e21","e22","e23","e24"]}],"timing":[{"text":"Files notified or applied for from 1 January 2025. The trigger is the date of the notification or of the permit application, not the date of the permit decision or of the works.","evidenceIds":["e1"]},{"text":"Permit modification (art. 9.1.1, second and third paragraphs): if a modification of an existing permit, requested before or during the works, extends the building with one or more EPB units, those units follow the EPB requirements in force at the modifying application; if a completely new permit is granted for the whole building, those in force at that last application apply; if the modification adds no EPB unit, those in force at the original application apply.","evidenceIds":["e25","e26"]},{"text":"Regularisation (art. 9.1.1, fourth paragraph): where the application regularises a building offence, the requirements that applied when the works concerned started apply.","evidenceIds":["e27"]}],"quantities":[{"text":"Installation efficiency ηinst,heat: minimum 130%.","evidenceIds":["e1"]}],"limitations":["The equations for ηinst,heat in Annex V, point 10.6 are images whose files are not archived; the archived legend names the generation efficiency and the primary energy conversion factor of each generator and the shares of preferred and other generators. The full Annexes V and VI are not archived (link to the Gazette and later amendments only). Which types of generator reach 130% is therefore not established here.","The paragraph names no consequence; the 10% E-level tightening of § 5 refers to the obligations of § 5, first paragraph, not to § 5/1. An ordinary renovation that is not a major energy renovation follows art. 9.1.15, not this paragraph.","Art. 9.1.17 is archived only in its version from 20 July 2026. The decree of 29 May 2026 changes only § 6 of this article (its art. 35), so the wording quoted here does not come from that decree; earlier wordings were not read. The VEKA administrator-general may, on a reasoned request, also make art. 9.1.17 applicable to certain renovations that do not meet the definition (art. 9.1.15, stated in lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461).","The parallel rule for new units is art. 9.1.12/4, third paragraph.","Version dates are publisher metadata, not verified legal applicability. The authentic Belgian Official Gazette text and any amendment after the archive date were not read. The chapter exclusions are read as reaching this requirement because it is an EPB requirement of the same chapter; the articles do not list it expressly.","Sanctions, the EPB declaration procedure, general ministerial exemptions or derogations under art. 9.1.30, § 4 and the derogation for innovative concepts (art. 9.1.29) were not checked against this requirement and are not restated.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e2"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."}]}
```

## lk-e5c56a92-deac-4cd8-b105-3338049e8dd4

- inputSha256: `36f094a962783a456a47e20d50e4f08aef693de3b4e671a5a5ec9716fa08e515`
- dependencyDigests: `{"lk-f4973d45-4205-449f-89b7-24f68ba81717": "67cf5e2f5dead58b05efaef536a6541cb64934d2354b1a7e4267d8ef5ffd46ba"}`
- passages: flemish-energy-decree-2010/p-08a8560d341315166bbe3d52 (context), flemish-energy-decree-2010/p-6dacdbcb13c083f40cd39c3c (cited), flemish-energy-decree-2010/p-22820a3f3b1e94d20399225b (cited), flemish-energy-decree-2010/p-55c8933a5bc2911c750ed602 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010/p-52b3e017a2290864ebecda93 (context), flemish-energy-decree-2010/p-3b24b70f7226aef219e3418f (cited), flemish-energy-decree-2010/p-632a6211d8bd1f3e00a9dd76 (context), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (context), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (cited), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (context), flemish-energy-decree-2010/p-ad17608588f98200dec12b48 (context), flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (cited), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-decree-2010/p-b6cd7c0ea2d36f673e89d5a2 (context), flemish-energy-decree-2010/p-ff24193cf788fabd82865975 (cited), flemish-energy-decree-2010/p-08476a34aa176a35857a5ab4 (context), flemish-energy-decree-2010/p-577bf33b0b25028b2d020d23 (context), flemish-energy-decree-2010/p-5a74dbea2a485eff94d32ab1 (cited), flemish-energy-decree-2010/p-12aec8aba4894187a72b6cd8 (context), flemish-energy-decree-2010/p-23c7b2d77e1ac0110ea41e08 (context), flemish-energy-decree-2010/p-cf2765246bd3fb9c534af65d (cited), flemish-energy-decree-2010/p-80ccc87e7e40d5bfe47131c8 (context), flemish-energy-decree-2010/p-a608cd1935b58eeecdf85ab5 (context), flemish-energy-decree-2010/p-4d2b8480199f8060be72c62f (cited), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5c56a92-deac-4cd8-b105-3338049e8dd4","kind":"obligation","title":"Energiebesluit art. 9.1.17, § 2/1, 2° (version from 20 July 2026): in a major energy renovation of an EPN (non-residential) unit in a file from 1 January 2017, the ventilation requirements for new EPN units of art. 9.1.7 (Annex X) are complied with","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-6dacdbcb13c083f40cd39c3c","versionId":"1545995","versionStart":"2026-07-20","quote":"§2/1. Bij de ingrijpende energetische renovatie van EPN-eenheden gelden in afwijking van artikel 9.1.15, de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-22820a3f3b1e94d20399225b","versionId":"1545995","versionStart":"2026-07-20","quote":"2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-3b24b70f7226aef219e3418f","versionId":"1230284","versionStart":"2015-01-01","quote":"Nieuw op te richten EPN-eenheden en industriële gebouwen beschikken over ventilatievoorzieningen als vermeld in bijlage X, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-13a618f326bae84e2b8c23e0","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1fd55609c7df725d968b04","versionId":"1545996","versionStart":"2026-07-20","quote":"Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing."},{"id":"e10","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-50f1d13f5c564a434a8186e8","quote":"Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven."},{"id":"e11","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf."},{"id":"e15","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-ff24193cf788fabd82865975","versionId":"1308746","versionStart":"2017-03-01","quote":"In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-5a74dbea2a485eff94d32ab1","versionId":"1308750","versionStart":"2017-03-01","quote":"§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-cf2765246bd3fb9c534af65d","versionId":"1162354","versionStart":"2011-01-01","quote":"Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-4d2b8480199f8060be72c62f","versionId":"1546001","versionStart":"2026-07-20","quote":"§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden."}],"actor":{"text":"The provision is impersonal: its object is compliance with the new-build ventilation requirements in the renovated EPN unit. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification (exceptions in § 2 for a promotor-bouwheer, not restated). A contractor or installer carries out the works, but neither provision names it as addressee unless it is itself the permit holder or notifier.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Comply with the ventilation requirements for new EPN units: ventilation provisions as laid down in Annex X.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first paragraph): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification.","evidenceIds":["e5","e6"]},{"text":"An EPN unit: a unit of adjoining rooms in one building, subject to works of the same nature, designed or adapted for separate use, with a non-residential use, excluding industrial buildings (art. 1.1.1, § 2, 40/1°).","evidenceIds":["e7"]},{"text":"A major energy renovation (ingrijpende energetische renovatie, art. 1.1.1, § 2, 50°): a change of use with a protected volume over 800 m3, or a renovation in which at least the generators for a specific indoor climate are fully replaced and at least 75% of the existing and new separating structures that enclose the protected volume and border the outside are insulated, unless it is dismantling, partial rebuilding or rebuilding.","evidenceIds":["e8"]},{"text":"Notified or applied for from 1 January 2017.","evidenceIds":["e1"]}],"exceptions":[{"text":"The EPB requirements of the chapter do not apply where, for a building with a protected volume under 3,000 m3, the involvement of an architect is not required at the permit application (art. 9.1.20, archived version from 20 July 2026). The repeal of its second paragraph by art. 36 of the Flemish government decree of 29 May 2026 applies only to files notified or applied for from 1 January 2027 (art. 68 of that decree); for earlier files the second paragraph still applies and its wording is not archived and is unknown.","evidenceIds":["e9","e10","e11"]},{"text":"They do not apply to buildings with a fixed-term environmental permit under art. 68, second paragraph, of the decree of 25 April 2014 whose total duration does not exceed two years (art. 9.1.21).","evidenceIds":["e12"]},{"text":"They do not apply to stand-alone buildings with a total useful floor area under 50 m2, nor to EPN units under 50 m² in an industrial building in which no energy is used to reach a specific indoor temperature or in a non-residential farm building (art. 9.1.22, archived version from 20 July 2026); for files before 1 January 2027 the first sentence still carries the proviso ', tenzij het gebouw een zorgwoning bevat' (unless the building contains a care dwelling), which art. 37 of the decree of 29 May 2026 removed only for later files.","evidenceIds":["e13","e14","e15","e11"]},{"text":"On application, not automatically: exemption from one or more EPB requirements that cannot be met for technical, functional or economic reasons (art. 9.1.27, § 1; not from E-level requirements in new buildings or major energy renovations), a derogation for certain building parts (art. 9.1.28, § 1) and an exemption for buildings for worship (art. 9.1.26). The EPB declarant applies to VEKA before the works start and no later than nine months after the permit is granted or the notification is filed (art. 9.1.30, § 2).","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"The trigger is the date of the notification or of the permit application, not the date of the permit decision or of the works.","evidenceIds":["e1"]},{"text":"Permit modification (art. 9.1.1, second and third paragraphs): if a modification of an existing permit, requested before or during the works, extends the building with one or more EPB units, those units follow the EPB requirements in force at the modifying application; if a completely new permit is granted for the whole building, those in force at that last application apply; if the modification adds no EPB unit, those in force at the original application apply.","evidenceIds":["e21","e22"]},{"text":"Regularisation (art. 9.1.1, fourth paragraph): where the application regularises a building offence, the requirements that applied when the works concerned started apply.","evidenceIds":["e23"]}],"limitations":["The archived Codex item for Annex X holds only a link to the Gazette and the text of later amendments; the ventilation method and requirements for non-residential buildings itself is not archived, was not read and is unknown here. No flow rate or design value is stated here. The table row that art. 54 of the decree of 29 May 2026 adds to Annex X (tennis, padel and petanque halls) applies only to files from 1 January 2027 (art. 68 of that decree).","Art. 9.1.17 is archived only in its version from 20 July 2026. The decree of 29 May 2026 changes only § 6 of this article (its art. 35), so the wording quoted here does not come from that decree; earlier wordings were not read. The VEKA administrator-general may, on a reasoned request, also make art. 9.1.17 applicable to certain renovations that do not meet the definition (art. 9.1.15, stated in lk-fd82c7a6-9b32-4e6a-a19c-df7258a0b461).","The ministerial exemptions from Annex X for certain agricultural rooms (ministerial decree of 28 December 2018, art. 53) are not restated.","Version dates are publisher metadata, not verified legal applicability. The authentic Belgian Official Gazette text and any amendment after the archive date were not read. The chapter exclusions are read as reaching this requirement because it is an EPB requirement of the same chapter; the articles do not list it expressly.","Sanctions, the EPB declaration procedure, general ministerial exemptions or derogations under art. 9.1.30, § 4 and the derogation for innovative concepts (art. 9.1.29) were not checked against this requirement and are not restated.","Research record only. No executable rule, compliance conclusion or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e3"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."}]}
```

## lk-f4973d45-4205-449f-89b7-24f68ba81717

- inputSha256: `67cf5e2f5dead58b05efaef536a6541cb64934d2354b1a7e4267d8ef5ffd46ba`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f4973d45-4205-449f-89b7-24f68ba81717","kind":"definition","title":"Default EPB declaration responsibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."}],"actor":{"text":"Holder of the environmental permit for urban planning acts or person subject to notification.","evidenceIds":["e1"]},"action":{"text":"Is the default EPB declarant.","evidenceIds":["e1"]},"conditions":[{"text":"EPB requirements apply under article 11.1.1 §1.","evidenceIds":["e1"]}],"limitations":["Article 11.1.9 §1; transfer conditions in same paragraph and promoter-builder exception in §2 must be evaluated separately.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-057c0ef4ec012298d977a8dd (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81)

```text
§4. Indien de karakteristieken van bestaande constructies of installaties, nodig voor het bepalen van het E-peil, niet gekend zijn of niet kunnen worden vastgesteld, dan wordt gerekend met een waarde bij ontstentenis bepaald volgens nadere specificaties van de minister.
De minister kan nadere specificaties vastleggen voor de wijze waarop de karakteristieken van bestaande constructiedelen worden gestaafd.
```

### flemish-energy-decree-2010 p-83c75f079f03716c34475963 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81)

```text
§5 Bij de ingrijpende energetische renovatie van EPW- en EPN-eenheden wordt door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, minimaal:
1° 10 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen gehaald, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;
2° hetzij de volledige bruto energiebehoefte voor ruimteverwarming van de EPB-eenheid gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte minstens voor 100% uit hernieuwbare energiebronnen wordt geproduceerd, hetzij minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPB-eenheid uit hernieuwbare energiebronnen gehaald wanneer het volledige energieverbruik hoger is, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018.
3° hetzij de volledige bruto energiebehoefte voor ruimteverwarming en warm tapwater voor baden en douches van de EPB-eenheid gedekt door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, eerste lid, 3° en 4° of een energie-efficiënte stadsverwarming als vermeld in artikel 1.1.1, § 2, 32° /1, a), b) of c), hetzij minimaal 20 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPB-eenheid uit hernieuwbare energiebronnen gehaald als het volledige energieverbruik hoger is, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023.
Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden, vermeld in artikel 9.1.12/2, eerste lid, 1°, b, 2°, b, 3°, a en 4°, a. Het energieverbruik uit hernieuwbare energiebronnen wordt in dit geval berekend overeenkomstig de bepalingen van bijlage V, die bij dit besluit is gevoegd. Het aandeel van de productie uit hernieuwbare bronnen of restwarmte voor een systeem van externe warmtelevering kan in detail bepaald worden volgens door de minister bepaalde regels en is bij ontstentenis gelijk aan 0%. Het energieverbruik uit hernieuwbare energiebronnen door middel van participatie, vermeld in het artikel 9.1.12/2, eerste lid, 6°, wordt berekend door het participatiebedrag te delen door de bruto vloeroppervlakte.
In afwijking van het eerste lid, 3° voldoet een participant, vermeld in artikel 9.1.12/2, eerste lid, 6°, aan de voorwaarden als hij door middel van een of meer van de systemen, vermeld in het eerste lid, minimaal 30 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPB-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023.
Als niet voldaan wordt aan de verplichtingen, vermeld in het eerste lid, wordt voor EPW- en EPN-eenheden die ingrijpend energetisch worden gerenoveerd en waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, het E-peil, vermeld in paragraaf 1 en 2/1, verstrengd met 10 percent. Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
§5/1. Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in EPW- en EPN-eenheden die ingrijpend energetisch worden gerenoveerd en waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%. Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
```

### flemish-energy-decree-2010 p-ad17608588f98200dec12b48 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§6. Bij de ingrijpende energetische renovatie wordt het peil van primair energieverbruik berekend overeenkomstig de bepalingen van artikel 9.1.8 en artikel 9.1.9.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4, lk-f4973d45-4205-449f-89b7-24f68ba81717)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4, lk-f4973d45-4205-449f-89b7-24f68ba81717)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4, lk-f4973d45-4205-449f-89b7-24f68ba81717)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2010 p-82fbaa70c051f493d2013bc0 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
3) nieuwe installaties met een maximaal AC-vermogen van de omvormer(s) groter dan 250 kW tot en met 750 kW;
is de maximaal toegelaten bandingfactor: 0,870;
b) voor installaties met betrekking tot windenergie op land, met een maximaal vermogen per turbine tot en met 4 MWe is de maximaal toegelaten bandingfactor: 0,857;
c) voor groenestroominstallaties, voor zover ze niet tot 1° en 2° of tot de vastgelegde representatieve projectcategorieën, vermeld in artikel 6.2/1.2, behoren en een minimaal vermogen hebben van meer dan 20 MWe is de maximaal toegelaten bandingfactor: 0,940.
```

### flemish-energy-decree-2010 p-16488804c1df152158ee3dab (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend. Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding.
Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing.
In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat.
In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden.
Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd.
Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw.
```

### flemish-energy-decree-2010 p-c3c4d3cf7f8877ba29ba2831 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt.
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
```

### flemish-energy-decree-2010 p-00fe90f3698c193dcca0fcde (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
67° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
```

### flemish-energy-decree-2010 p-44bdbc86c199ac6dd5693ae1 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
27° energieaudit onderneming: een systematische procedure met de volgende doelstellingen:
a) toereikende informatie verzamelen over het huidige energiegebruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie, of van private of publieke diensten,
b) mogelijkheden voor kosteneffectieve energiebesparing signaleren en kwantificeren
c) verslag uitbrengen van de resultaten;
27° /1 energiebalans onderneming: een systematische procedure met als doel alle energiestromen in een bepaald jaar in een bepaald gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten te inventariseren, en een overzicht van het energiegebruiksprofiel te geven;
28° energieconsulentenproject : een samenhangend geheel van activiteiten voor een specifieke doelgroep die gericht zijn op de bevordering van rationeel energiegebruik en -beheer via het voeren van campagnes en acties of informatieverzameling en -verstrekking inzake rationeel energiegebruik of de organisatie van vorming over rationeel energiegebruik;
29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;
30°...;
31° ...;
32° energiedeskundige type D : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor niet-residentiële gebouwen opmaakt;
32° /1 energie-efficiënte stadsverwarming of -koeling: de leidingen van een stadsverwarmings- en stadskoelingssysteem die een van de volgende energiebronnen of technologieën gebruikt:
a) ten minste 50% warmte uit hernieuwbare energiebronnen als vermeld in artikel 7.4.1, § 7, vierde lid;
b) ten minste 50% restwarmte, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, tweede lid, 1°, a), 2°, a), en 3° ;
c) ten minste 50% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a) of b);
d) ten minste 75% warmte uit kwalitatieve warmte-krachtkoppeling, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, vijfde lid;
e) ten minste 75% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a), b) of d);
33° energiegebruik : het elektriciteitsgebruik en het energetische gebruik van energiedragers en niet het non-energetische gebruik van energiedragers in de vorm van als grondstof ingezette energiedragers;
33° /0 energiegemeenschap: een energiegemeenschap van burgers of een hernieuwbare-energiegemeenschap;
33/1 energiehuis: lokale entiteit, zoals vermeld in titel VIII van het Energiedecreet van 8 mei 2009, en instantie die op het niveau van één of meerdere gemeenten hetzij als kredietbemiddelaar, hetzij als kredietgever diensten gericht op energiebesparende investeringen en investeringen voor de woningkwaliteit aanbiedt aan de klant, en die in hoedanigheid van kredietgever en kredietbemiddelaar aan de volgende voorwaarden voldoet:
a) over rechtspersoonlijkheid beschikken;
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4; excerpt; retrieve the complete passage with source.passages)

```text
[... 2329 characters before]
ende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het ve
[... 165 characters after]
```

### flemish-energy-decree-2010 p-39f04f5959d1a34b7f4fc1a8 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81)

```text
Bijlage V. Bepalingsmethode EPW
* Bij BVR van 16 juni 2023 wordt in bijlage V, punt 10.2.3.3.1. als volgt vervangen:
“10.2.3.3.1 Principe
Elektrische warmtepompen kunnen hun warmte onttrekken aan verschillende warmtebronnen:
• Bodem via een warmtetransporterend fluïdum. De warmtepomp pompt een warmtetransporterend fluïdum (meestal een anti-vries oplossing, bv. een water-glycol mengsel) door een ingegraven verticale of een horizontale warmtewisselaar. De warmte die dit medium aan de bodem onttrekt, wordt afgestaan aan de verdamper;
• Bodem via directe verdamping. De verdamper in de bodem onttrekt door geleiding voelbare warmte (en eventueel latente warmte, nl. door bevriezing) rechtstreeks aan de bodem zonder tussenkomst van een intermediair transportfluïdum;
• Grondwater, oppervlaktewater of gelijkaardig. Water wordt opgepompt, staat zijn warmte af aan de verdamper en wordt terug gepompt;
• Buitenlucht. De buitenlucht wordt met behulp van een ventilator over de verdamper geleid en staat er zijn warmte aan af;
• Afvoerlucht. De afvoerlucht van het ventilatiesysteem wordt over de verdamper geleid en staat er zijn warmte aan af;
• Andere.
Elektrische warmtepompen kunnen hun warmte afgeven aan water of lucht of aan de structuur van het gebouw (waarbij condensoren in de structuur van het gebouw (meestal vloeren, ev. ook andere scheidingsconstructies, bv. muren of plafonds) ingebed worden en de warmte rechtstreeks aan de gebouwstructuur afgeven (zonder tussenkomst van een intermediair transportfluïdum, zoals lucht of water)).
Mono- en multisplit warmtepompen worden gevormd door een combinatie van een buiteneenheid en één of meerdere binneneenheden. De prestatie van de warmtepomp wordt beïnvloed door de geplaatste combinatie aan binnen- en buiteneenheden. Wanneer er geen testgegevens beschikbaar zijn voor de geplaatste combinatie aan eenheden, wordt de waarde bij ontstentenis voor het opwekkingsrendement gebruikt.
Het opwekkingsrendement
• van elektrische warmtepompen op de markt gebracht vanaf 26/09/2015, met een nominaal vermogen dat niet groter is dan 400 kW en met:
o bodem via een warmtetransporterend fluïdum als warmtebron en water als warmteafvoerend fluïdum, of
o water als warmtebron en water als warmteafvoerend fluïdum, of
o buitenlucht als warmtebron en water als warmteafvoerend fluïdum, of
• van elektrische warmtepompen op de markt gebracht vanaf 01/01/2013, met een nominaal vermogen dat niet groter is dan 12 kW en met buitenlucht als warmtebron en lucht als warmteafvoerend fluïdum, of
• van elektrische warmtepompen op de markt gebracht vanaf 01/01/2018, met een nominaal vermogen dat groter is dan 12 kW maar niet groter dan 1 MW en met buitenlucht als warmtebron en lucht als warmteafvoerend fluïdum,
wordt bepaald volgens § 10.2.3.3.2.
```

### flemish-energy-decree-2010 p-b0014eddea167bfc41992b10 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81)

```text
Het opwekkingsrendement van andere elektrische warmtepompen wordt bepaald volgens § 10.2.3.3.3.
De waarde bij ontstentenis voor ηgen,heat voor elektrische warmtepompen met lucht als warmtebron én als warmteafvoerend fluïdum bedraagt:
- 3,30 als de buiten- en binneneenheden na 01/01/2018 op de markt zijn gebracht, een nominaal vermogen hebben dat groter is dan 12 kW maar niet groter dan 1 MW en de fabrikant geen technische documentatie volgens de Europese Verordening (EU) n°2016/2281 voor de effectief toegepaste combinatie aanlevert maar wel voor een of meerdere andere combinaties van hetzelfde type buiteneenheid met hetzelfde type binneneenheid;
- als de buiten- en binneneenheden een nominaal vermogen hebben dat niet groter is dan 12 kW en de fabrikant geen technische documentatie volgens de Europese Verordening (EU) n°206/2012 voor de effectief toegepaste combinatie aanlevert maar wel voor een of meerdere andere combinaties van hetzelfde type buiteneenheid met hetzelfde type binneneenheid, dan geldt als waarde bij ontstentenis voor ηgen,heat :
o 3,00 als de buiten- en binneneenheden na 01/01/2013 op de markt zijn gebracht,
o 3,40 als de buiten- en binneneenheden na 01/01/2014 op de markt zijn gebracht;
- 1,25 in alle andere gevallen.
Voor alle andere types elektrische warmtepompen is de waarde bij ontstentenis voor ηgen,heat gelijk aan 2,00.”.
* Bij BVR van 3 mei 2024 worden in bijlage V de volgende wijzigingen aangebracht:
1° in punt 2 wordt tussen de definitie van “In/exfiltratiedebiet” en de definitie van “Interne warmteproductie” de volgende definitie ingevoegd:
“Installatierendement: globale prestatie van de opwekkers in een installatie.”;
2° in punt 10.1 wordt aan de eerste alinea de volgende zin toegevoegd:
“De globale prestatie van de installatie voor opwekking van ruimteverwarming wordt vereenvoudigd bepaald op basis van het installatierendement.”;
3° er wordt een punt 10.6 ingevoegd, dat luidt als volgt:
“10.6 Installatierendement voor de opwekking van ruimteverwarming
Het installatierendement voor de opwekking van ruimteverwarming is een maat voor het globale opwekkingsrendement van een groep van opwekkers die samen een energiesector bedienen. Het installatierendement wordt alleen bepaald voor energiesectoren bediend door opwekkers op de eigen site voor centrale ruimteverwarming met water als warmtetransporterend fluïdum.
Bepaal het installatierendement voor de opwekking van ruimteverwarming als volgt:
- Als de installatie maar één opwekker voor ruimteverwarming bevat, geldt :
- Als de installatie meerdere opwekkers voor ruimteverwarming bevat geldt:
waarin:
```

### flemish-energy-decree-2010 p-09aa98f04c9dd97d8aa7831d (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81)

```text
ηgen,heat,sec i het opwekkingsrendement van de warmteopwekker voor energiesector i, bepaald volgens § 10.2.3, (-);
fp de conventionele omrekenfactor naar primaire energie van de energiedrager van de warmteopwekker, zoals vastgelegd in de hoofdtekst bij dit besluit, (-);
finst,heat,pref De fractie van het aandeel van de preferente warmteopwekker(s) in de installatie voor ruimteverwarming, zoals hieronder bepaald, (-);
finst,heat,npref k De fractie van het aandeel van de niet-preferente warmteopwekker(s) k in de installatie voor ruimteverwarming, zoals hieronder bepaald, (-);
ηgen,heat,sec i, pref het opwekkingsrendement van de preferente warmteopwekker(s)voor energiesector i, bepaald volgens § 10.2.3, (-);
ηgen,heat,sec i, npref k het opwekkingsrendement van de niet-preferente warmteopwekker(s)k, voor energiesector i, bepaald volgens § 10.2.3, (-);
fp,pref de conventionele omrekenfactor naar primaire energie van de energiedrager van de preferente warmteopwekker(s), zoals vastgelegd in de hoofdtekst bij dit besluit, (-);
fp,npref k de conventionele omrekenfactor naar primaire energie van de energiedrager van de niet-preferente warmteopwekker(s) k, zoals vastgelegd in de hoofdtekst bij dit besluit, (-);
Er moet gesommeerd worden over alle niet-preferente opwekkers k in de installatie.
Als de EPB-eenheid meerdere energiesectoren bevat en het installatierendement voor ruimteverwarming verschilt per energiesector, wordt het volumegemiddelde installatierendement van de energiesectoren waarvoor een installatierendement is bepaald, gebruikt om na te gaan of er voldaan is aan de eis.
Bepaal de fractie van het aandeel van de preferente warmteopwekker(s) in de installatie voor ruimteverwarming, als volgt :
- Als er maar één warmteopwekker in de installatie voorzien is, geldt: finst,heat,pref = 1;
- Als er meer dan één warmteopwekker in de installatie voorzien is: bepaal finst,heat,pref op basis van tabel 52, voor tussenliggende waarden van het aandeel van de preferente opwekker in het totale geïnstalleerde vermogen wordt er lineair geïnterpoleerd
Tabel [52]: waarden van de fractie van het aandeel van de preferente warmteopwekker(s) in de installatie voor ruimteverwarming, finst,pref
aandeel van de preferente opwekker in het totaal geïnstalleerd vermogen finst,pref
0 0,00
0,1 0,30
0,2 0,55
0,3 0,75
0,4 0,85
```

### flemish-energy-decree-2010 p-67426db2aef2b4c8e205bb1f (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81)

```text
0,5 0,95
0,6 0,98
≥ 0,7 1,00
Als de installatie één of meer niet-preferente opwekkers bevat, wordt de fractie van het aandeel van de niet-preferente warmteopwekker(s) k in de installatie voor ruimteverwarming als volgt bepaald:
- Als er maar één niet-preferente opwekker is, geldt: finst,heat,npref k = 1 - finst,heat,pref;
) Als er meer dan één niet-preferente opwekker is, geldt
:Eq. 453 finst,heat,npref k=1-finst, heat,pref∙Pgen, heat, npref kkPgen, heat, npref k (-)
waarin:
finst,heat,pref de fractie van het aandeel van de preferente warmteopwekker(s) in de installatie voor ruimteverwarming(-);
Pgen,heat,npref k het totale nominale vermogen van de niet-preferente warmteopwekker(s) k, in kW.”.
* Bij artikel 83 van het besluit van de Vlaamse Regering worden met ingang van 1 januari 2026 volgende wijzigingen aangebracht:
1° in punt 10.6 wordt de zinsnede “bepaald volgens §10.2.3” telkens vervangen door de zinsnede “voor de bepaling van het installatierendement, zoals hieronder bepaald”;
2° aan punt 10.6 wordt na het lid “Er moet gesommeerd worden over alle niet-preferente opwekkers k in de installatie.” een lid toegevoegd, dat luidt als volgt:
“Het opwekkingsrendement van de warmteopwekker voor de bepaling van het installatierendement, ηgen,heat,sec i, ηgen,heat,sec i, pref en ηgen,heat,sec i, npref k, wordt als volgt bepaald:
- als de opwekker een WKK is, wordt het rendement gelijk gesteld aan εcogen,th + εcogen,elec;
- voor alle andere types opwekkers wordt het rendement bepaald volgens paragraaf 10.2.3,
waarin:
εcogen,th het thermische omzettingsrendement van de WKK-installatie op de site, zoals bepaald in §A.2 van bijlage VI bij dit besluit (-);
εcogen,elec het elektrisch omzettingsrendement van de WKK-installatie, zoals bepaald in §A.2 van bijlage VI bij dit besluit, (-).
* Bij artikel 53 van het besluit van de Vlaamse Regering van 29 mei 2026 worden de volgende wijzigingen aangebracht:
```

### flemish-energy-decree-2010 p-d9c53cbccebb173cf83853ed (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81)

```text
Ter uitvoering van artikel 4.1.8/1, tweede lid, van het Energiedecreet van 8 mei 2009 kunnen de elektriciteitsdistributienetbeheerders de organisatorische ondersteuning bij de uitvoering van de energiebesparende investeringen die uit het energiezorgsysteem voortkomen, vermeld in artikel 6.4.1/7, 3°, c) van dit besluit, in de lezing voorafgaand aan de opheffing ervan bij het besluit van de Vlaamse Regering van 3 mei 2024, nog voortzetten tot uiterlijk 31 december 2027 op voorwaarde dat die activiteiten voor dat lokale bestuur in kwestie uiterlijk op 31 december 2024 al werden opgestart.
```

### flemish-energy-decree-2010 p-72a1354add05092178bcec16 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81)

```text
Bijlage VI EPN methode
* Bij BVR van 16 juni 2023 worden in punt 7.5.1 van bijlage VI de volgende wijzigingen aangebracht:
1° de zin “Het opwekkingsrendement voor ruimteverwarming van multisplit-systemen wordt bepaald zoals hieronder beschreven.” wordt vervangen door de zin “Het opwekkingsrendement voor ruimteverwarming van multisplit-systemen met een variabel koelmiddeldebiet wordt bepaald zoals hieronder beschreven.”;
2° het vijfde lid, dat bestaat uit “Bepaal het maandelijks opwekkingsrendement ηgen,heat,m van andere multisplit-systemen (niet-VRF) als volgt:
als de buiten- en binneneenheden na 01/01/2018 op de markt zijn gebracht, een nominaal vermogen hebben dat groter is dan 12 kW maar niet groter dan 1 MW en de fabrikant geen technische documentatie volgens de Europese Verordening (EU) n°2016/2281 voor de effectief toegepaste combinatie aanlevert maar wel voor een of meerdere andere combinaties van hetzelfde type buitenunit met hetzelfde type binnenunit, dan geldt:
ηgen,heat,sec i,m = 3,30 (-)
in alle andere gevallen geldt:
Eq. 413 ηgen,heat,sec i,m = ηgen,heat (-)
met:
ηgen,heat het opwekkingsrendement van de elektrische warmtepomp, bepaald volgens § 10.2.3.3 van bijlage EPW, (-).” wordt opgeheven.
* Bij BVR van 3 mei 2024 worden in bijlage VI de volgende wijzigingen aangebracht:
1° in punt 7.1 wordt tussen de eerste en de tweede alinea een alinea ingevoegd, die luidt als volgt:
“De globale prestatie van de installatie voor opwekking van ruimteverwarming wordt vereenvoudigd bepaald op basis van het installatierendement.”;
2° er wordt een punt 7.7 ingevoegd, dat luidt als volgt:
“7.7 Installatierendement voor de opwekking van ruimteverwarming
Het installatierendement voor de opwekking van ruimteverwarming is een maat voor het globale opwekkingsrendement van een groep van opwekkers die samen een energiesector bedienen. Het installatierendement wordt alleen bepaald voor energiesectoren die bediend worden door opwekkers op de eigen site voor centrale ruimteverwarming met water als warmtetransporterend fluïdum.
Het installatierendement ηinst,heat,sec i wordt berekend conform punt 10.6 van bijlage V, die bij dit besluit is gevoegd. Het opwekkingsrendement wordt bepaald conform punt 7.5.1 van deze bijlage.
Als de EPB-eenheid meerdere energiesectoren bevat en het installatierendement voor ruimteverwarming verschilt per energiesector, wordt het volumegemiddelde installatierendement van de energiesectoren waarvoor een installatierendement is bepaald, gebruikt om na te gaan of er voldaan is aan de eis.”.
```

### flemish-energy-decree-2010 p-949a305fc1c54802bfc0753e (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81)

```text
Eisen voor technische installaties
*Bij besluit van de Vlaamse Regering van 10 december 2021, BS 23 december 2021, worden de volgende wijzigingen aangebracht:
1° in punt 5.2.2 wordt de zin "Voor elektrische bodem/water, water/water, lucht/water en lucht/lucht warmtepompen is het toestelrendement ηapp gelijk aan het opwekkingsrendement ηgen,heat bepaald volgens de methode beschreven in bijlage V en bijlage VI bij dit besluit." vervangen door de zin "Voor elektrische bodem/water, water/water, lucht/water en lucht/lucht warmtepompen is het toestelrendement ηapp voor residentiële eenheden gelijk aan het opwekkingsrendement ηgen,heat, dat wordt bepaald volgens de methode die beschreven is in bijlage V bij dit besluit, en voor niet-residentiële eenheden en industriële eenheden gelijk aan het opwekkingsrendement ηgen,heat, dat wordt bepaald volgens de methode die beschreven is in bijlage VI bij dit besluit.";
2° in punt 5.3.2 wordt tabel 3
"Tabel [3]: Correctiefactor voor de locatie van de warmteopwekker of de warmtewisselaar die de begrenzing vormt met het systeem van externe warmtelevering volgens vooraf door de minister bepaalde regels
floc (-)
Opgesteld binnen het beschermd volume 1,00
Opgesteld buiten het beschermd volume 0,98
vervangen door de volgende tabel:
"Tabel [3]: Correctiefactor voor de locatie van de warmteopwekker of de warmtewisselaar die de begrenzing vormt met het systeem van externe warmtelevering volgens vooraf door de minister bepaalde regels
floc (-)
Alle warmteopwekkers behalve warmtepomp:
• Opgesteld binnen het beschermd volume
• Opgesteld buiten het beschermd volume 1,00
0,98
Warmtepomp (n.v.t.) 1,00
3° in punt 8.1.1 wordt de zinsnede "het opgelegde minimale systeemrendement voor verwarmingssystemen die niet onder het toepassingsgebied van Europese Verordening (EU) n° 2016/2281 vallen, bepaald in functie van het type koelsysteem volgens Tabel [13], (-)" vervangen door de zinsnede "het opgelegde minimale systeemrendement voor koelsystemen die niet onder het toepassingsgebied van Europese Verordening (EU) n° 2016/2281 vallen, bepaald in functie van het type koelsysteem volgens Tabel [13], (-)";
4° in punt 8.2.2 wordt eq. 19 vervangen door wat volgt:
*Bij besluit van de Vlaamse Regering van 2 december 2022 wordt de volgende wijziging aangebracht:
"In punt 5.3.3 van bijlage XII van hetzelfde besluit wordt in tabel 7 tussen de woorden “elektrische warmtepompen” en de woorden “en systemen” de zinsnede “(met uitzondering van lucht-lucht warmtepompen)” ingevoegd"
```

### flemish-energy-decree-2010 p-2a1fd55609c7df725d968b04 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing.
```

### flemish-energy-decree-2010 p-0a1ee4ad800e1e551cfa4c48 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2.
De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0b9a46dacf78450af1bf749a (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Art. 35. In artikel 9.1.17, § 6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 13 januari 2017, wordt de zinsnede ", met uitzondering van het laatste lid van paragraaf 12.1.1 van bijlage V" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-50f1d13f5c564a434a8186e8 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-2c69bcfac4e2ce5aec1af5dc (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede ", tenzij het gebouw een zorgwoning bevat" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-219aadcb147b3ad7a79603f3 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-decree-2010 p-e771738d0b44dd7e21f5c1ff (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
In afwijking van artikel 3/1.2.1, § 1, van dit besluit wordt in bestaande gebouwen waar uiterlijk op 31 december 2016 al individuele meters voor het warmte-, koelings- of warmwaterverbruik zijn geplaatst die, bij de plaatsing, voldeden aan de op dat moment geldende vereisten van het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten, alleen overgegaan tot vervanging als de verbruiksmeters niet meer voldoen aan de vereiste nauwkeurigheidsklasse, vermeld in respectievelijk het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten. In dat geval is artikel 3/1.2.1, § 1, van overeenkomstige toepassing op de vervanging van de verbruiksmeters.
```

### flemish-energy-decree-2010 p-d6b6c7e2cea067d78e571d59 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :
1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII.
2° in de bestaande ruimten waar vensters worden vervangen, gelden geen ventilatie-eisen.
In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-a724682977772969e0e18a10 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Art. 38. Aan artikel 9.1.23 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 mei 2011, 29 november 2013 en 16 mei 2014 en 13 januari 2017, wordt een derde lid toegevoegd, dat luidt als volgt:
"In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.".
```

### flemish-energy-decree-2010 p-b6cd7c0ea2d36f673e89d5a2 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
...
```

### flemish-energy-decree-2010 p-ff24193cf788fabd82865975 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§ 1. Bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
In afwijking van het eerste lid kunnen nieuw op te richten gebouwen en gebouwen die ingrijpend energetisch worden gerenoveerd, niet worden vrijgesteld van de E-peileisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-08476a34aa176a35857a5ab4 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§ 2. Industriële gebouwen waarin industriële processen plaatsvinden die zelf warmte produceren en waarvoor om die reden in koeling of in een geforceerde ventilatie moet worden voorzien om een aanvaardbaar binnenklimaat te creëren, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-577bf33b0b25028b2d020d23 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§ 3. Beschermde monumenten, die worden herbouwd naar origineel model met hergebruik van de bestaande materialen en die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-5a74dbea2a485eff94d32ab1 (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§ 1. Voor bestaande gebouwen en nieuwe gebouwen die om technische, functionele of economische redenen de EPB-eisen niet kunnen behalen, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw.
```

### flemish-energy-decree-2010 p-12aec8aba4894187a72b6cd8 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§ 2. Voor industriële gebouwen waarin industriële processen plaatsvinden die zelf warmte produceren en waarvoor om die reden in koeling of in een geforceerde ventilatie moet worden voorzien om een aanvaardbaar binnenklimaat te creëren, kan een afwijking aangevraagd worden voor bepaalde onderdelen van het gebouw.
```

### flemish-energy-decree-2010 p-23c7b2d77e1ac0110ea41e08 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
De minister legt de technologieën vast waarvoor een EPB-haalbaarheidsstudie moet worden opgesteld. Die heeft betrekking op de technische, milieutechnische en economische haalbaarheid van alternatieve systemen, zoals gedecentraliseerde systemen voor energievoorziening op basis van hernieuwbare energiebronnen, warmtekrachtkoppeling, stads/blokverwarming of -koeling indien beschikbaar, en warmtepompen onder bepaalde voorwaarden.
De EPB-haalbaarheidsstudie bepaalt voor elk van de alternatieve systemen :
1° het aangewezen te installeren vermogen van het alternatieve systeem;
2° de investeringskosten zonder overheidssteun;
3° de investeringskosten met overheidssteun;
4° de meerinvesteringen ten opzichte van een klassiek systeem, rekening houdend met de overheidssteun;
5° de besparingen of meeruitgaven qua energieverbruik en exploitatie ten gevolge van het alternatieve systeem ten opzichte van een klassiek systeem;
6° de eenvoudige terugverdientijd;
7° of de bouwheer van plan is, rekening houdend met de resultaten van de EPB-haalbaarheidsstudie, de technologie toe te passen.
De eenvoudige terugverdientijd, vermeld in 6°, wordt berekend als de meerinvesteringen, vermeld in 4°, gedeeld door de besparingen vermeld in 5°, als die positief zijn.
De minister bepaalt de nadere regels voor de indiening van de EPB-haalbaarheidsstudie.
```

### flemish-energy-decree-2010 p-cf2765246bd3fb9c534af65d (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Gebouwen die worden gebruikt voor erediensten en religieuze activiteiten en die niet vallen onder de toepassing van artikel 9.1.23, kunnen vrijgesteld worden van een of meer van de EPB-eisen, vermeld in artikel dit hoofdstuk.
```

### flemish-energy-decree-2010 p-80ccc87e7e40d5bfe47131c8 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Voor gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën waarop de berekeningswijzen, vermeld in de bijlagen bij dit hoofdstuk, niet kunnen worden toegepast, kan een afwijking aangevraagd worden om te worden beoordeeld door middel van een alternatieve berekeningswijze, voor zover aangetoond kan worden dat de prestatieniveaus van het gebouw minstens gelijkwaardig zijn aan de eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-a608cd1935b58eeecdf85ab5 (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§ 1. De vrijstellingen, vermeld in artikel 9.1.23, eerste lid en artikel 9.1.24, worden voor het aanvatten van de werken en de handelingen gemeld aan het VEKA.
```

### flemish-energy-decree-2010 p-4d2b8480199f8060be72c62f (cited by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§ 2. Individuele vrijstellingen als vermeld in artikel 9.1.26 en artikel 9.1.27, en individuele afwijkingen als vermeld in artikel 9.1.23, tweede lid en artikel 9.1.28, worden door de aangifteplichtige bij het VEKA aangevraagd voor de start van de werken en uiterlijk negen maanden nadat de omgevingsvergunning voor stedenbouwkundige handelingen is verleend of de melding is neergelegd.
De aanvraag van een afwijking, vermeld in artikel 9.1.29/1, tweede lid, wordt ingediend namens de aangifteplichtige en kan alleen worden aangevraagd zolang een van de volgende voorwaarden niet is vervuld:
1° de EPB-eenheid is in gebruik genomen, waarbij bij nieuwbouw dit moment steeds ten laatste de eerste domiciliering van een natuurlijke persoon is;
2° de termijn van zes jaar, vermeld in artikel 11.1.8, § 1, tweede lid van het Energiedecreet van 8 mei 2009, is verstreken zonder dat een EPB-aangifte is ingediend.
Het aanvraagdossier moet minstens de plannen, de ligging, de gegevens van de bouwheer en een bewijsstuk van de aanvraagdatum van de vergunning bevatten.
Het aanvraagdossier bevat een onderbouwing van de technische, functionele of economische onhaalbaarheid van de EPB-eisen waarvoor een vrijstelling of afwijking aangevraagd wordt. De minister kan nadere regels bepalen voor de situaties die worden beschouwd als technisch, functioneel of economisch niet haalbaar.
```

### flemish-energy-decree-2010 p-5c337a17ec2744acc2a870ba (context by lk-e2622962-72e8-4da8-9921-2a4aee713a81, lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§ 3. De administrateur-generaal van het VEKA kan de individuele vrijstellingen, vermeld in artikel 9.1.26 en 9.1.27, en de individuele afwijkingen, vermeld in artikel 9.1.23, tweede lid, en artikel 9.1.28, toestaan.
```

### flemish-energy-decree-2010 p-08a8560d341315166bbe3d52 (context by lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§1. Bij de ingrijpende energetische renovatie van een EPW-eenheid gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen:
1° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015:
a) het E-peil is niet hoger dan E90;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
2° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2020:
a) het E-peil is niet hoger dan E70;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII;
3° als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2022:
a) het E-peil is niet hoger dan E60;
b) de ventilatie-eisen voor nieuwe EPW-eenheden, vermeld in artikel 9.1.6, worden nageleefd;
c) de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-6dacdbcb13c083f40cd39c3c (cited by lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§2. Bij de ingrijpende energetische renovatie van kantoor- en schoolgebouwen gelden in afwijking van artikel 9.1.15 de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015 :
1° het E-peil is niet hoger dan E90;
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde, na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
§2/1. Bij de ingrijpende energetische renovatie van EPN-eenheden gelden in afwijking van artikel 9.1.15, de volgende EPB-eisen als de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
1° het E-peil van EPN-eenheden met slechts één functioneel deel is niet hoger dan de waarde die opgenomen is in de volgende tabel, afhankelijk van de functie, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 :
Eeis, fct 2017 2018 2021 2022
Logeerfunctie 130 110 85 80
Kantoor 90 90 90 70
Onderwijs 90 90 90 65
Gezondheidszorg met verblijf 130 105 75 70
Gezondheidszorg zonder verblijf 130 110 90 75
Gezondheidszorg operatiezalen 105 80 60 60
Bijeenkomst hoge bezetting 130 100 75 75
Bijeenkomst lage bezetting 130 100 75 65
Bijeenkomst cafetaria/refter 120 100 75 65
Keuken 120 95 70 70
Handel 120 100 75 60
Sport: sporthal, sportzaal 115 85 60 60
Sport: fitness, dans 115 85 60 60
```

### flemish-energy-decree-2010 p-22820a3f3b1e94d20399225b (cited by lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Sport: sauna, zwembad 115 95 75 60
Technische ruimten 90 70 50 45
Gemeenschappelijk 90 90 90 60
Andere 130 120 110 80
Onbekend 130 110 90 80
Voor EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 en die verschillende functionele delen bevatten, wordt de eis voor de EPN-eenheid bepaald als weging van de bruikbare vloeroppervlakte en de eis van elk functioneel deel ten opzichte van de volledige bruikbare vloeroppervlakte van de EPN-eenheid, conform de volgende formule, :
Eeis =
∑
Agross, fct f . Eeis, fcf f
f
Agross
waarin :
Eeis de E-peil eis voor de EPN-eenheid, (-);
Agross, fct f de bruikbare vloeroppervlakte van het functionele deel f, in m²;
Eeis, fcf f de E-peil eis voor het functionele deel f, zoals in onderstaande tabel weergegeven, (-);
Agross de totale bruikbare vloeroppervlakte van de EPN-eenheid, in m².
Er moet gesommeerd worden over alle functionele delen f van de EPN-eenheid.
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-55c8933a5bc2911c750ed602 (context by lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
§3. In afwijking van § 1 wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3, en dat in totaal slechts 1 wooneenheid bevat, het E-peil berekend voor de volledige wooneenheid. In dat geval dient het gezamenlijk E-peil te voldoen aan de eis die in § 1 wordt opgelegd.
```

### flemish-energy-decree-2010 p-52b3e017a2290864ebecda93 (context by lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Opslagruimten en bergruimten die zich in het gebouw bevinden maar die niet geklimatiseerd worden, vallen alleen buiten het toepassingsgebied van dit hoofdstuk op voorwaarde dat de constructieonderdelen die de scheiding vormen tussen het geklimatiseerde deel van en het niet-geklimatiseerde deel, voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-3b24b70f7226aef219e3418f (cited by lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Nieuw op te richten EPN-eenheden en industriële gebouwen beschikken over ventilatievoorzieningen als vermeld in bijlage X, die bij dit besluit is gevoegd.
```

### flemish-energy-decree-2010 p-632a6211d8bd1f3e00a9dd76 (context by lk-e5c56a92-deac-4cd8-b105-3338049e8dd4)

```text
Om als rechtspersoon te worden erkend als verslaggever, gelden de hierna vermelde bijzondere erkenningsvoorwaarden:
1° de zaakvoerder of een bestuurder van de rechtspersoon voldoet aan de voorwaarden vermeld in artikel 8.6.1, of;
2° minstens een natuurlijke persoon in dienst van de rechtspersoon voldoet aan de voorwaarden, vermeld in artikel 8.6.1.
```

