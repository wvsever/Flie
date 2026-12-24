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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.6,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 }
]
```

## lk-412d894f-cb25-4ef8-962b-2ed92f30262d

- inputSha256: `5db1ea68a51e920bbe92495f8a13e432719d68fc7c267a5b3e8e46b41559fc51`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-a00565a6330a6f753b1e3658 (context), flemish-energy-ministerial-decision/p-e5522f5806fd40bcf597620a (cited), flemish-energy-ministerial-decision/p-f769ea18e0e9b6bf410e5858 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-412d894f-cb25-4ef8-962b-2ed92f30262d","kind":"exception","title":"Flemish ministerial decree of 28 December 2018, art. 53 (version from 1 January 2019): rooms for keeping animals and rooms for energy-intensive storage or energy-intensive production of plant products are exempt from the ventilation requirements of annex X of the Energy Order of 19 November 2010","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-e5522f5806fd40bcf597620a","quote":"Artikel 53. ( 01/01/2019 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-e5522f5806fd40bcf597620a","quote":"De volgende ruimtes worden vrijgesteld van de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010:\n1° verblijfsruimtes voor dieren;\n2° ruimtes voor energie-intensieve bewaring van plantaardige producten;\n3° ruimtes voor energie-intensieve productie van plantaardige producten."}],"actor":{"text":"Builders and designers of works subject to EPB ventilation requirements.","evidenceIds":["e2"]},"action":{"text":"Do not have to apply the annex X ventilation requirements in the three listed kinds of rooms.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Rooms for animals; rooms for energy-intensive storage of plant products; rooms for energy-intensive production of plant products.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 1 January 2019.","evidenceIds":["e1"]}],"limitations":["Package rq-5b6733f0ca5da640500377b16f408b09 (passage p-e5522f58…). Source: Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation, Codex Vlaanderen consolidation (archived HTML, SHA-256 c6b1c52a…; linked annex files not acquired). The article version date shown in the Codex header is quoted; whether a later version exists after the archive date was not verified.","Annex X of the Energy Order (the ventilation requirements themselves) was not read, nor whether other EPB requirements still apply to such rooms. What counts as 'energy-intensive' is not defined in this article.","Relevant to agricultural and horticultural building projects; Flie does not calculate EPB compliance and could at most show this as a note for the EPB reporter.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-4164935e-71d2-41ff-a5f6-f3d8518bcb1f

- inputSha256: `0fcd5df99062ced5cf4cb327849a1f4682099409e47bfe56b727c14de0dd657b`
- dependencyDigests: `{"lk-e23a9b7c-6acb-4efa-9fc8-eb5bcc39dbca": "3832ff9b8e4fc3a0657dad274b10efa0a050a1690664f768f47c136f757a13af"}`
- passages: flemish-energy-decree-2010/p-284b53d295704c5ef91b0464 (cited), flemish-energy-decree-2010/p-052ed4e978a23e481a05aeee (cited), flemish-energy-decree-2010/p-4e773deb8157133b692a88ab (context), flemish-energy-decree-2010/p-92e8ac2213e0959c6c71c97d (context), flemish-energy-decree-2010/p-420367dbc8bcbb7c3f64894a (context), flemish-energy-decree-2010/p-526ebff5237d81539f6cb1ae (cited), flemish-energy-decree-2010/p-715b52d951325de4ee08a2e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4164935e-71d2-41ff-a5f6-f3d8518bcb1f","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 6.7.4, § 2, tenth paragraph (version from 8 January 2026): the executor of a renewable energy project in which holders participate for the solar-panel obligation sends VEKA a list of participants, agreement numbers and offtake points","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-052ed4e978a23e481a05aeee","versionId":"1536385","versionStart":"2026-01-08","quote":"De projectuitvoerder stelt per project een lijst op die al de volgende elementen bevat en bezorgt die lijst aan het VEKA:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-284b53d295704c5ef91b0464","versionId":"1536385","versionStart":"2026-01-08","quote":"In geval van participatie als vermeld in het eerste lid, legt de eigenaar, erfpachter of opstalhouder een participatieovereenkomst tussen participant en projectuitvoerder voor aan het VEKA. De participatieovereenkomst bevat minstens al de volgende gegevens:"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-284b53d295704c5ef91b0464","versionId":"1536385","versionStart":"2026-01-08","quote":"Het volledige participatiebedrag wordt door de participant uitbetaald aan de projectuitvoerder uiterlijk op de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.3, §1."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-284b53d295704c5ef91b0464","versionId":"1536385","versionStart":"2026-01-08","quote":"§2. Als alternatief voor of in aanvulling van artikel 6.7.3 kan een eigenaar, erfpachter of opstalhouder van gebouwen als vermeld in artikel 6.7.2, ook voldoen aan de verplichting in deze afdeling door zelf of via een met hem verbonden vennootschap of rechtspersoon als vermeld in artikel 1:20 van het Wetboek van vennootschappen en verenigingen te participeren in een project voor het plaatsen van:"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-052ed4e978a23e481a05aeee","versionId":"1536385","versionStart":"2026-01-08","quote":"1° de participanten;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-052ed4e978a23e481a05aeee","versionId":"1536385","versionStart":"2026-01-08","quote":"2° de unieke nummers van de participatieovereenkomsten als vermeld in het negende lid, 1°;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-052ed4e978a23e481a05aeee","versionId":"1536385","versionStart":"2026-01-08","quote":"3° het afnamepunt van het project vermeld in het negende lid, 4°."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-526ebff5237d81539f6cb1ae","versionId":"1536382","versionStart":"2026-01-08","quote":"De volgende gegevens worden aan het VEKA bezorgd via een elektronisch formulier dat door het VEKA ter beschikking is gesteld:"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-526ebff5237d81539f6cb1ae","versionId":"1536382","versionStart":"2026-01-08","quote":"g) lijst van participanten en participatienummers."}],"actor":{"text":"The project executor (projectuitvoerder): the party that concludes participation agreements with participants and receives their contributions. A construction or solar company is concerned only if it has that role, not when it merely installs for a project.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Draws up a list per project and sends it to VEKA.","evidenceIds":["e1"]},"conditions":[{"text":"Holders under the solar-panel obligation participate in the project under § 2.","evidenceIds":["e4"]},{"text":"The list contains the participants, the unique numbers of the participation agreements and the offtake point of the project.","evidenceIds":["e5","e6","e7"]},{"text":"The list is sent with the electronic form that VEKA provides.","evidenceIds":["e8","e9"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","The term \"projectuitvoerder\" is not defined in the article or in the definitions of art. 1.1.1 that were searched. The description of the actor is drawn from the tasks the paragraph gives it.","The text gives no date or frequency for the list and no sanction of its own. Whether the daily penalty of art. 13.4.15, § 2 of the Energy Decree for missing notifications covers this list was not established.","The list names participants, who may be natural persons; data protection rules were not read for this record.","The section for public organisations has its own provision on participation, which was not described here."],"relationships":[{"type":"DEPENDS_ON","target":"lk-e23a9b7c-6acb-4efa-9fc8-eb5bcc39dbca","evidenceIds":["e6","e7"],"note":"The list uses the agreement numbers and the offtake point of the project from the participation agreement."}]}
```

## lk-425dea07-2cdc-4e37-bb59-b524f500fe57

- inputSha256: `8e8467c2e896d4b29f942515e8942b70b25e8ef3990cb2cbbaca029b4a035f67`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-8ae631de0c04b79e0bda4e77 (context), flemish-energy-ministerial-decision/p-1ef7dd0038f80793a0e3108f (cited), flemish-energy-ministerial-decision/p-eefd681904ae816f391b5ef3 (context), flemish-energy-decree-2010/p-981f9de02d8dd171f9b4b6a6 (context), flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (cited), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (cited), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (cited), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (context), flemish-energy-decree-2010/p-ee957b3fdd557d6fbe00279c (context), flemish-energy-decree-2010/p-5eb3bef47bdb76d4e93dd815 (cited), flemish-energy-decree-2010/p-2163353dacfe20a89d31ad49 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-425dea07-2cdc-4e37-bb59-b524f500fe57","kind":"exception","title":"Ministerial decree of 28 December 2018 on energy performance, art. 93/1 (version from 18 November 2024): temporary movable constructions not permanently anchored to the ground are exempt from the renovation obligation for non-residential and residential buildings of arts. 9.3.1 and 9.3.4 of the Energy Order (Energiebesluit) of 19 November 2010","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1ef7dd0038f80793a0e3108f","quote":"Artikel 93/1. ( 18/11/2024 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1ef7dd0038f80793a0e3108f","quote":"Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-3d78a705446151c2c4ea14da","versionId":"1546006","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;"}],"actor":{"text":"Owner of a temporary movable construction, such as a construction company owning site cabins or containers.","evidenceIds":["e2"]},"action":{"text":"The renovation obligation of the Energy Decree does not apply to the construction.","evidenceIds":["e2"]},"conditions":[{"text":"The construction is temporary, movable and not permanently anchored to the ground.","evidenceIds":["e2"]},{"text":"Art. 93/1 applies where the renovation duty under art. 9.3.1 or 9.3.4 would otherwise apply. Non-residential and residential duties have distinct scope and energy-performance requirements; the residential label schedule begins with deeds from 1 January 2023. The cited exemption does not itself establish a qualifying transfer or a particular energy label.","evidenceIds":["e3","e4","e5","e6","e7"]}],"timing":[{"text":"Article version from 18 November 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the ministerial decree of 28 December 2018 on energy performance (SHA-256 c6b1c52a…); linked annex files were not acquired. Article start dates are those shown in the archive; whether the version is still in force on 9 December 2026 was not verified.","The text cites the 'Energiebesluit van 19 november 2019'; the archived Energy Order of 19 November 2010 (flemish-energy-decree-2010) holds the renovation obligation in arts. 9.3.1 and 9.3.4 and, in arts. 9.3.2 and 9.3.5, the minister's power to exempt exactly these constructions, so '2019' is read as a slip for 2010. Only the versions of arts. 9.3.1 to 9.3.5 from 1 September 2026 are archived; the earlier wording was not read.","Applying the exemption to site cabins or containers is a reading, not a confirmed classification.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Keep the 2019 reference in the quoted text; the archived matching enabling provisions are in the 19 November 2010 Order. No inference that all site cabins satisfy the classification."]}
```

## lk-553b0ce3-5ec0-4172-9992-f0d113488c79

- inputSha256: `235c536ead97331ce0845f3dcd41b81802b7029110a31a84fd566d15f5ca5370`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-b28d5435feab53c7135a586f (context), flemish-energy-ministerial-decision/p-6a080ea8daa2cd7883ff72ac (cited), flemish-energy-ministerial-decision/p-e580de52bb43d6603ed4e92b (context), flemish-energy-ministerial-decision/p-c5ada0b4e6a08d5a7ebf0ca9 (cited), flemish-energy-ministerial-decision/p-a4d1fdd4892b6b8aa632da3f (cited), flemish-energy-ministerial-decision/p-61be4bfadad17f9efc2c2ba0 (context), flemish-energy-ministerial-decision/p-a497dee3e2f4db84997af8d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-553b0ce3-5ec0-4172-9992-f0d113488c79","kind":"obligation","title":"Flemish ministerial decree of 28 December 2018, arts. 11 and 15 (versions from 1 January 2026) and art. 14: an EPB reporter (verslaggever) follows permanent training from a recognised offer, from 2019 a total of 6 hours a year; for 2026 at least 6 hours with freely chosen content (2024: 3 hours mandatory content on heat pumps, contemporary techniques in the EPB software and common EPB-declaration errors plus 3 hours free content); the training must relate to the reporter's core tasks; surplus free-content hours carry over once to the next calendar year","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"Artikel 11. ( 01/01/2026 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"De verslaggever volgt permanente vorming uit een erkend aanbod:"},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"2° vanaf 2019 volgt de verslaggever jaarlijks een totaalpakket van 6 uur permanente vorming."},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"4° het volgen van een webinar of een vorming op afstand via e-learning, georganiseerd door een erkende vormingsinstelling, waarbij aantoonbaar is dat de opleiding volledig is gevolgd en de deelnemers uniek identificeerbaar zijn via hun Rijksregisternummer."},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"De gevolgde basisopleiding tot verslaggever, zoals beschreven in bijlage 1, telt mee als permanente vorming voor het kalenderjaar waarin de verslaggever het getuigschrift tot het slagen van het examen heeft behaald."},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"In het geval de verslaggever meer uren permanente vorming met vrije inhoud volgde dan vereist in artikel 15, wordt het overschot aan uren overgedragen naar het volgende kalenderjaar. Het overschot wordt eenmalig opgeteld bij de uren vrije inhoud die gevolgd zijn in het eerstvolgende kalenderjaar."},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-a4d1fdd4892b6b8aa632da3f","quote":"Artikel 15. ( 01/01/2026 - ... )"},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-a4d1fdd4892b6b8aa632da3f","quote":"4° tijdens het kalenderjaar 2024 minstens 3 uur vorming met verplichte inhoud over de warmtepomp, de invoer van eigentijdse technieken in de EPB-software en veelgemaakte fouten uit EPB-aangiften en 3 uur vorming met vrije inhoud;\n5° tijdens het kalenderjaar 2025 minstens 6 uur permanente vorming met vrij te kiezen inhoud;\n6° tijdens het kalenderjaar 2026 minstens 6 uur permanente vorming met vrij te kiezen inhoud."},{"id":"e9","sourceId":"flemish-energy-ministerial-decision","passageId":"p-c5ada0b4e6a08d5a7ebf0ca9","quote":"De activiteit van permanente vorming moet betrekking hebben op de kerntaken van de verslaggever zoals beschreven in artikel 11.1.11 en artikel 11.1.6/1, § 2 van het Energiedecreet van 8 mei 2009."}],"actor":{"text":"An EPB reporter (verslaggever).","evidenceIds":["e2"]},"action":{"text":"Follows permanent training from a recognised offer every calendar year.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The activity must relate to the reporter's core tasks under arts. 11.1.11 and 11.1.6/1, § 2 of the Energy Decree.","evidenceIds":["e9"]},{"text":"Distance learning counts only if organised by a recognised training institution, complete attendance is demonstrable and participants are uniquely identified by their national register number.","evidenceIds":["e4"]}],"exceptions":[{"text":"The basic reporter training counts as permanent training for the calendar year in which the exam certificate was obtained.","evidenceIds":["e5"]}],"timing":[{"text":"Article versions from 1 January 2026 (arts. 11 and 15).","evidenceIds":["e1","e7"]},{"text":"Surplus free-content hours are carried over once to the next calendar year.","evidenceIds":["e6"]}],"quantities":[{"text":"6 hours a year from 2019; 2024: 3 hours mandatory content plus 3 hours free content; 2025 and 2026: at least 6 hours free content.","evidenceIds":["e3","e8"]}],"limitations":["Package rq-5d3d61d5bd17828ea303c5f760c7fb3d (passages p-6a080ea8…, p-a4d1fdd4…, p-c5ada0b4…). Source: Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation, Codex Vlaanderen consolidation (archived HTML, SHA-256 c6b1c52a…; linked annex files not acquired). The article version date shown in the Codex header is quoted; whether a later version exists after the archive date was not verified.","The consequences of missing the training (for example suspension of the recognition) are in the Energy Decree or Energy Order and were not read; the hours for 2027 and later are not set in the archived text.","Relevant only to a company that employs or is itself a recognised EPB reporter; Flie could hold the hours as the person's own training record with a year-end reminder, not as proof to the VEKA. The national register number requirement concerns the training institution's attendance proof; Flie should not collect it for this purpose.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f

- inputSha256: `4354c6ae363285c9b5725d623526a8f02f131b067f9a799e54f99959681ba41c`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-26f26026c7d22257dbd15979 (context), flemish-energy-ministerial-decision/p-43fbc8b3e5e09fe4e6911dd3 (cited), flemish-energy-ministerial-decision/p-c40607af5463f5b64e9cedba (context), flemish-energy-ministerial-decision/p-0f8695e5cedf1d316d766af8 (cited), flemish-energy-ministerial-decision/p-95dc99b46995205b12f443dd (cited), flemish-energy-ministerial-decision/p-397e078a91d393f898d43184 (cited), flemish-energy-ministerial-decision/p-2d6f527c3205d18e8011f534 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f","kind":"obligation","title":"Flemish ministerial decree of 28 December 2018, arts. 29 (version from 1 January 2025), 30 (version from 1 January 2026) and 31 § 1 (version from 1 January 2026): an energy expert type A follows at least 6 hours of permanent training per calendar year, part mandatory content set by the minister and part free content; for 2026 at least 6 hours free content; the expert is exempt in the calendar year in which the training certificate was obtained; recognised courses, VEKA information sessions, working groups of at most 20 experts and identified distance learning count","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-43fbc8b3e5e09fe4e6911dd3","quote":"Artikel 29. ( 01/01/2025 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-43fbc8b3e5e09fe4e6911dd3","quote":"De energiedeskundige type A volgt per kalenderjaar een totaalpakket van minstens 6 uur permanente vorming."},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-43fbc8b3e5e09fe4e6911dd3","quote":"De energiedeskundige type A is vrijgesteld van het volgen van permanente vorming in het kalenderjaar waarin hij het getuigschrift van de opleiding heeft behaald."},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"Artikel 30. ( 01/01/2026 - ... )"},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"3° het deelnemen aan een werkgroep, georganiseerd door een erkende vormingsinstelling, waarbij kennisuitwisseling over inhoud zoals beschreven in artikel 29, derde lid, centraal staat."},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"Een werkgroep is hierbij een interactieve onderwijsvorm waaraan per sessie maximaal 20 energiedeskundigen actief deelnemen;"},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-397e078a91d393f898d43184","quote":"3° tijdens het kalenderjaar 2025 minstens 2,5 uur vorming met verplichte inhoud over de wijzigingen in het inspectieprotocol, de definities gebouweenheden en gebouw en de veelgemaakte fouten en 3,5 uur vorming met vrije inhoud;\n4° tijdens het kalenderjaar 2026 minstens 6 uur vorming met vrije inhoud."},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-43fbc8b3e5e09fe4e6911dd3","quote":"Het totaalpakket omvat een aantal uren vorming met verplichte inhoud, zoals vermeld in het tweede lid, en een aantal uren vrij in te vullen permanente vorming, zoals vermeld in het derde lid. De minister bepaalt per kalenderjaar het aantal uren vorming met verplichte inhoud en het aantal uren vrij in te vullen permanente vorming."},{"id":"e9","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"1° het volgen van een vorming, studiedag of seminarie bij een erkende vormingsinstelling, vermeld in artikel 29, derde lid;\n2° het volgen van informatiesessies voor energiedeskundigen, georganiseerd door of namens het VEKA;"},{"id":"e10","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"4° het volgen van een vorming op afstand via webinar of e-learning, georganiseerd door een erkende vormingsinstelling, waarbij aantoonbaar is dat de opleiding volledig is gevolgd en de deelnemers uniek identificeerbaar zijn via hun Rijksregisternummer."},{"id":"e11","sourceId":"flemish-energy-ministerial-decision","passageId":"p-95dc99b46995205b12f443dd","quote":"Artikel 31. ( 01/01/2026 - ... )"}],"actor":{"text":"An energy expert type A (EPC certifier for residential and small non-residential buildings).","evidenceIds":["e2"]},"action":{"text":"Follows at least 6 hours of permanent training per calendar year.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"The yearly package consists of hours with mandatory content and hours of free content; the minister sets the split per calendar year.","evidenceIds":["e8"]},{"text":"Working groups count only if organised by a recognised training institution and centred on knowledge exchange on the art. 29 content, with at most 20 experts actively taking part per session.","evidenceIds":["e5","e6"]},{"text":"Also counting: a course, study day or seminar at a recognised training institution, information sessions organised by or for the VEKA, and distance learning (webinar or e-learning) organised by a recognised training institution if complete attendance is demonstrable and participants are uniquely identifiable by national register number.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"No permanent training is required in the calendar year in which the expert obtained the training certificate.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 29 version from 1 January 2025; arts. 30 and 31 versions from 1 January 2026.","evidenceIds":["e1","e4","e11"]}],"quantities":[{"text":"2025: at least 2.5 hours mandatory content and 3.5 hours free content; 2026: at least 6 hours free content.","evidenceIds":["e7"]}],"limitations":["Package rq-5b6733f0ca5da640500377b16f408b09 (passages p-43fbc8b3…, p-0f8695e5…, p-397e078a…); context passage p-95dc99b4… (art. 31 header). Source: Flemish ministerial decree of 28 December 2018 on energy performance, certificates, contractor and installer certification and renovation, Codex Vlaanderen consolidation (archived HTML, SHA-256 c6b1c52a…; linked annex files not acquired). The article version date shown in the Codex header is quoted; whether a later version exists after the archive date was not verified.","The header of art. 31 (version from 1 January 2026) is in the adjacent passage p-95dc99b4…, cited as context. Art. 31 § 1 also sets the 2021 and 2024 hours, not repeated here. Art. 31 § 2 (the VEKA explains inspection-protocol changes to the training institutions), art. 32 (activities that count for experts who teach) and art. 33 (a surplus of free-content hours may be carried over once to the next calendar year) were read but are not part of this proposition; sanctions for missing training were not read.","The parenthetical in the actor ('EPC certifier for residential and small non-residential buildings') rests on the training content named in art. 20 § 1 (p-a71b17b6…), not on a definition read in the Energy Decree.","Relevant only where a renovation company employs a recognised energy expert type A; Flie could keep the person's own training hours as an internal record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13

- inputSha256: `e61ed290a915412cd5faac52df0584fdc380cf904bad1928bfd50eafe7d804ff`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-cd8986e39e69cf8f96d9bad2 (context), mvp-technical-ministerial-decree-2026/p-ea710ca3a7ed2eac07b4f4c3 (cited), mvp-technical-ministerial-decree-2026/p-c513345c6251cedab046f276 (context), flemish-energy-decree-2010/p-a7789b74068464c27b073368 (context), flemish-energy-decree-2010/p-4392e24cce9dc9abb9732827 (cited), flemish-energy-decree-2010/p-557acfb0c41390f261f225fb (cited), flemish-energy-decree-2010/p-dd3bb0c56b72dfd753577538 (cited), flemish-energy-decree-2010/p-5f0b638e9bafb0b6ca4932b1 (context), flemish-epb-ministerial-decree-2024-10-29-gazette/p-69d096a16b7f2b6783bf1268 (context), flemish-epb-ministerial-decree-2024-10-29-gazette/p-4c38358fa4a3118c20ab83a6 (cited), flemish-epb-ministerial-decree-2024-10-29-gazette/p-539e54c965100e1ee9e818a8 (context), flemish-epb-ministerial-decree-2024-10-29-gazette/p-609c5fecdcdda20b1f09fc52 (context), flemish-epb-ministerial-decree-2024-10-29-gazette/p-83dcc83e0af96a036511cedf (cited), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-f3d9a55f22243775d9f06ad2 (context), flemish-energy-decree-2010/p-c7dbdbb58b2a29136d983994 (cited), flemish-energy-decree-2010/p-886b53ddda773f4987b49279 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13","kind":"obligation","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 4 (from 1 March 2026): the ventilation provisions referred to in art. 6.4.1/1/4, § 2, sixth paragraph of the Energiebesluit, which give the higher amounts of the EPC-label renovation premium ('met ventilatievoorzieningen'), must meet the minimum ventilation provisions of part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018, as shown by the residential energy performance certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ea710ca3a7ed2eac07b4f4c3","versionId":"1539778","versionStart":"2026-03-01","quote":"De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, §2, zesde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ea710ca3a7ed2eac07b4f4c3","versionId":"1539778","versionStart":"2026-03-01","quote":"en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-557acfb0c41390f261f225fb","versionId":"1536094","versionStart":"2026-01-01","quote":"EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-dd3bb0c56b72dfd753577538","versionId":"1536094","versionStart":"2026-01-01","quote":"De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid,"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-dd3bb0c56b72dfd753577538","versionId":"1536094","versionStart":"2026-01-01","quote":"In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing."},{"id":"e7","sourceId":"flemish-epb-ministerial-decree-2024-10-29-gazette","passageId":"p-4c38358fa4a3118c20ab83a6","quote":"wordt vervangen door bijlage 1 die bij dit ministerieel besluit is gevoegd."},{"id":"e8","sourceId":"flemish-epb-ministerial-decree-2024-10-29-gazette","passageId":"p-83dcc83e0af96a036511cedf","quote":"3° artikel 9 dat in werking treedt op 1 juli 2025."},{"sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.","id":"e9"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025,","id":"e10"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"en niet later dan 30 juni 2030.","id":"e11"}],"actor":{"text":"The applicant for the EPC-label renovation premium of art. 6.4.1/1/4 of the Energiebesluit who claims the amounts with ventilation provisions.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Has ventilation provisions meeting part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018, as shown by the residential EPC.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 6.4.1/1/4, § 2 of the Energiebesluit (version from 1 January 2026) sets two amounts per label reached after renovation, without and with ventilation provisions, and empowers the minister to set the technical requirements for those ventilation provisions (sixth paragraph). Annex 18/4 in the version valid from 1 July 2025 was put in place by art. 9 of the ministerial decree of 29 October 2024 (in force 1 July 2025 under its art. 14, 3°).","evidenceIds":["e4","e5","e7","e8"]},{"text":"This is a technical cross-reference for an otherwise eligible application, not an entitlement to submit a new application. Art. 6.4.1/1/4 §5 and art. 12.3.39 distinguish the ordinary 2025 procedure and pre-2025 activation.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"For major energy renovations the amounts of the column without ventilation provisions always apply.","evidenceIds":["e6"]}],"timing":[{"text":"The procedure in force on 1 January 2025 permits applications only through 30 June 2026. Pre-2025 activated label premiums under the grandfathered procedure have a separate relative deadline and outer cutoff 30 June 2030; do not infer that this 2026 technical provision governs those historical cases.","evidenceIds":["e9","e10","e11"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Follow-up 10 December 2026: art. 6.4.1/1/4 of the Energiebesluit (flemish-energy-decree-2010) was read; the ventilation condition belongs to the EPC-label renovation premium, not to the window premium, so it does not replace art. 5 of the ministerial decree of 28 June 2022 (proof of ventilation for windows under art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021, lk-35558040). Annex 18/4 is archived as flemish-epb-annex-18-4-ventilation-gazette, but its text layer is glyph codes, so the minimum ventilation provisions of part IX.2 could not be quoted or checked; its amendment from 1 July 2026 by the ministerial decree of 15 December 2025 is not archived.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","The claim is limited to the express statutory cross-reference and residential EPC proof, not the technical contents of Annex 18/4 IX.2. The unreadable annex and its amendment remain unresolved; no ventilation design or technical compliance decision."]}
```

## lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b

- inputSha256: `7c1bc7604a449640d411fa1bd9fd8a8831b7705b5c388599ea8f6104f084eb54`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-66a0edf05becc1915f8f41a8 (context), flemish-energy-decree-2009/p-3684105e16f48011aa3ed40a (cited), flemish-energy-decree-2009/p-119771e54b8b65bab1cd841a (context), flemish-energy-decree-2010/p-4e773deb8157133b692a88ab (context), flemish-energy-decree-2010/p-deda41d559a8b5b6a7f0934b (cited), flemish-energy-decree-2010/p-24b2e2bc79c2d47c91312df3 (cited), flemish-energy-decree-2010/p-9e19caa951e6b012c020bda2 (context), flemish-energy-decree-2010/p-829ed911f692bebcb705ef0f (cited), flemish-energy-decree-2010/p-94ef88f7259fac125f3fa6fb (cited), flemish-energy-decree-2010/p-ede52e90e3340a2fd650a4f0 (context), flemish-energy-decree-2010/p-853e4a6fec33740ad3118db2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b","kind":"exception","title":"Flemish rooftop PV statutory demolition and roof replacement deferral conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen, en kan daartoe de randvoorwaarden vastleggen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"Het uitstel kan nooit meer dan vijf jaar bedragen vanaf het ingaan van het uitstel."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"niet binnen drie jaar na het ingaan van het uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop kan voorleggen, voor zover een omgevingsvergunning voor sloop is vereist, of niet binnen twee jaar na het ingaan van het uitstel een door een aannemer getekende offerte voor de vervanging van het dak kan voorleggen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt ook als binnen vijf jaar na het ingaan van het uitstel dat aan de aanvrager is toegekend, het gebouw niet is gesloopt of het dak niet is vervangen."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-deda41d559a8b5b6a7f0934b","versionId":"1536387","versionStart":"2026-04-16","quote":"Het VEKA kan, na aanvraag van de eigenaar, opstalhouder of erfpachter, uitstel verlenen voor gebouwen die volledig of gedeeltelijk zullen worden gesloopt en heropgebouwd of waarvan het dak volledig of gedeeltelijk zal worden vervangen."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-deda41d559a8b5b6a7f0934b","versionId":"1536387","versionStart":"2026-04-16","quote":"Het uitstel wordt verleend voor het geheel of een gedeelte van de horizontale dakoppervlakte van de gebouwen die volledig of gedeeltelijk worden gesloopt of waarvan het dak volledig of gedeeltelijk wordt vervangen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-deda41d559a8b5b6a7f0934b","versionId":"1536387","versionStart":"2026-04-16","quote":"Het uitstel gaat in vanaf de betekening van de beslissing en bedraagt vijf jaar."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-deda41d559a8b5b6a7f0934b","versionId":"1536387","versionStart":"2026-04-16","quote":"De werken die het voorwerp uitmaken van de aanvraag tot uitstel, mogen pas worden aangevat na de betekening van de beslissing."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-deda41d559a8b5b6a7f0934b","versionId":"1536387","versionStart":"2026-04-16","quote":"Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het eerste lid, vijfde zin, het tweede lid en het derde lid, als een omgevingsvergunning voor sloop vereist is."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-829ed911f692bebcb705ef0f","versionId":"1536395","versionStart":"2026-04-16","quote":"Het VEKA kan, na aanvraag van de eigenaar, opstalhouder of erfpachter, uitstel verlenen voor gebouwen die volledig of gedeeltelijk zullen worden gesloopt en heropgebouwd of waarvan het dak volledig of gedeeltelijk zal worden vervangen."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-829ed911f692bebcb705ef0f","versionId":"1536395","versionStart":"2026-04-16","quote":"Het uitstel gaat in vanaf de betekening van de beslissing en bedraagt vijf jaar."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-829ed911f692bebcb705ef0f","versionId":"1536395","versionStart":"2026-04-16","quote":"De werken die het voorwerp uitmaken van de aanvraag tot uitstel, mogen pas worden aangevat na de betekening van de beslissing."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-829ed911f692bebcb705ef0f","versionId":"1536395","versionStart":"2026-04-16","quote":"Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het eerste lid, vijfde zin, het tweede lid en het derde lid, als een omgevingsvergunning voor sloop vereist is."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-24b2e2bc79c2d47c91312df3","versionId":"1536387","versionStart":"2026-04-16","quote":"Bij een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw zijn artikel 6.7.3 en 6.7.4 niet van toepassing op het gedeelte van het dakoppervlak dat niet wordt heropgebouwd."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-94ef88f7259fac125f3fa6fb","versionId":"1536395","versionStart":"2026-04-16","quote":"Bij een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw zijn artikel 6.7.8 en 6.7.9 niet van toepassing op het gedeelte van het dakoppervlak dat niet wordt heropgebouwd."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-deda41d559a8b5b6a7f0934b","versionId":"1536387","versionStart":"2026-04-16","quote":"In geval van volledige of gedeeltelijke sloop voor heropbouw legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk drie jaar na de betekening van de beslissing tot het verlenen van uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop voor aan het VEKA, voor zover een omgevingsvergunning voor sloop is vereist."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-deda41d559a8b5b6a7f0934b","versionId":"1536387","versionStart":"2026-04-16","quote":"In geval van volledige of gedeeltelijke vervanging van het dak legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk twee jaar na de betekening van de beslissing tot het verlenen van uitstel een getekende offerte voor dakvervanging voor aan het VEKA."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-deda41d559a8b5b6a7f0934b","versionId":"1536387","versionStart":"2026-04-16","quote":"In zijn aanvraag toont de eigenaar, opstalhouder of erfpachter aan dat een of meer van de gebouwen volledig of gedeeltelijk worden gesloopt en heropgebouwd of dat een of meer van de daken volledig of gedeeltelijk worden vervangen."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-deda41d559a8b5b6a7f0934b","versionId":"1536387","versionStart":"2026-04-16","quote":"Binnen zestig dagen na de dag waarop het VEKA de voormelde aanvraag heeft ontvangen, brengt het VEKA de eigenaar, erfpachter of opstalhouder van de gebouwen op de hoogte van de beslissing over de vraag tot uitstel."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-829ed911f692bebcb705ef0f","versionId":"1536395","versionStart":"2026-04-16","quote":"In geval van volledige of gedeeltelijke sloop voor heropbouw legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk drie jaar na de betekening van de beslissing tot het verlenen van uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop voor aan het VEKA, voor zover een omgevingsvergunning voor sloop is vereist."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-829ed911f692bebcb705ef0f","versionId":"1536395","versionStart":"2026-04-16","quote":"In geval van volledige of gedeeltelijke vervanging van het dak legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk twee jaar na de betekening van de beslissing tot het verlenen van uitstel een getekende offerte voor dakvervanging voor aan het VEKA."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-829ed911f692bebcb705ef0f","versionId":"1536395","versionStart":"2026-04-16","quote":"In zijn aanvraag toont de eigenaar, opstalhouder of erfpachter aan dat een of meer van de gebouwen volledig of gedeeltelijk worden gesloopt en heropgebouwd of dat een of meer van de daken volledig of gedeeltelijk worden vervangen."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-829ed911f692bebcb705ef0f","versionId":"1536395","versionStart":"2026-04-16","quote":"Binnen zestig dagen na de dag waarop het VEKA de voormelde aanvraag heeft ontvangen, brengt het VEKA de eigenaar, erfpachter of opstalhouder van de gebouwen op de hoogte van de beslissing over de vraag tot uitstel."}],"actor":{"text":"Owner, superficies holder or emphyteutic lessee applying to VEKA for the PV deferral; the contractor's signed offer is evidence, not proof that the contractor is the statutory applicant.","evidenceIds":["e5","e10","e3"]},"action":{"text":"For approved total or partial demolition with rebuilding or roof replacement, VEKA may grant a five-year deferral of the PV obligation for the affected roof area. It lapses under the statutory evidence and completion conditions.","evidenceIds":["e5","e6","e7","e10","e11","e1","e2","e3","e4"]},"conditions":[{"text":"Apply to VEKA and demonstrate the planned demolition with rebuilding or full/partial roof replacement. Deferral is restricted to the affected horizontal roof area. Works may not start until decision notification; VEKA notifies its decision within 60 days after receipt of the application, not deemed approval.","evidenceIds":["e5","e6","e8","e10","e12","e18","e19","e22","e23"]}],"exceptions":[{"text":"An appeal to an administrative court concerning the demolition permit, if required, suspends the periods expressly identified in §1 of the relevant implementing article. The exact effect on the statutory lapse condition must be checked before computing an extended completion date.","evidenceIds":["e9","e13"]},{"text":"Demolition without rebuilding is a separate exemption/notification route under §2, not this approved deferral.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Five years from notification of the deferral decision, subject to statutory lapse and the expressly stated suspension provisions.","evidenceIds":["e7","e11","e2","e9","e13"]},{"text":"Present to VEKA the required demolition permit within three years (if a permit is required), or contractor-signed roof-replacement offer within two years, from notification of the deferral decision. Complete demolition or replacement within five years from commencement of the deferral under the statutory lapse rule, subject to the express suspension provisions; merely obtaining the permit or signing the offer is not presentation.","evidenceIds":["e3","e4","e7","e11","e16","e17","e20","e21"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","No automatic right to deferral: VEKA grant and notification are necessary. Check the applicable public/general regime (Energiebesluit arts. 6.7.5 and 6.7.10) and the separate notification requirements for demolition without rebuilding, other deferral grounds, the exact application deadline, and appeal effects; do not treat guidance as binding law. Neither a filed application nor an offer by itself authorizes starting work. This record does not decide the disputed public-sector consumption exemption in art. 6.7.10/1.","Independent review required. No executable rule; empty collections do not imply absence.","Presentation to VEKA and decision notification period are explicit; the effect of administrative appeal on the statutory lapse condition is not automatically inferred."]}
```

## lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2

- inputSha256: `960742d9c6d1fda1e6db30a45d4bca56ee0dd18ce654db720fa7e9703669d04c`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-renovation-obligation/p-206f4c5b61a9c6a9f64ab63a (context), flemish-nonresidential-renovation-obligation/p-d0a5296982089445b01b5c63 (cited), flemish-nonresidential-renovation-obligation/p-a9214ca26b4ce482ab2913d6 (context), flemish-nonresidential-renovation-obligation/p-8631ffa049d7bd30de2feea5 (context), flemish-nonresidential-renovation-obligation/p-0b622a04a81e93b2c3818fe5 (cited), flemish-nonresidential-renovation-obligation/p-e8925d7d1da59dd9e835164c (context), flemish-energy-decree-2010/p-9ac43d1d3c75426d279a6a0b (cited), flemish-energy-decree-2010/p-4c699504935b8857f61e03d0 (cited), flemish-energy-decree-2010/p-981f9de02d8dd171f9b4b6a6 (cited), flemish-energy-decree-2010/p-ee957b3fdd557d6fbe00279c (context), flemish-energy-decree-2010/p-5eb3bef47bdb76d4e93dd815 (cited), flemish-energy-decree-2010/p-2163353dacfe20a89d31ad49 (cited), flemish-renovation-obligation-circular-omg-veka-2022-1/p-883972d4fd90e42815fdae35 (cited), flemish-renovation-obligation-circular-omg-veka-2022-1/p-e5d0a6be45e5193416b10c54 (context), flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2","kind":"threshold","title":"Energiebesluit art. 9.3.1 §§2–5 (version from 1 September 2026): 5% renewable share for qualifying whole-building large-unit transfers and date-dependent labels for partial/mixed small-unit transfers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-d0a5296982089445b01b5c63","quote":"Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-d0a5296982089445b01b5c63","quote":"De labelverplichting geldt enkel als de gebouweenheid deel uitmaakt van een niet-residentieel gebouw dat in totaliteit verkocht wordt."},{"id":"e3","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-0b622a04a81e93b2c3818fe5","quote":"Als een individuele eenheid die deel uitmaakt van een groter gebouw overgedragen wordt, moet die niet voldoen aan het minimale energielabel C (voor kleine niet-residentiële gebouwen) maar wel minimaal energielabel D behalen binnen de 6 jaar na overdracht. Voor het minimumaandeel hernieuwbare energie van 5% (voor grote niet-residentiële gebouwen) geldt een volledige vrijstelling."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-4c699504935b8857f61e03d0","versionId":"1546003","versionStart":"2026-09-01","quote":"bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een minimaal aandeel hernieuwbare energie van 5%."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-4c699504935b8857f61e03d0","versionId":"1546003","versionStart":"2026-09-01","quote":"§4. Naast de verplichtingen vermeld in paragraaf 1 behalen grote niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht,"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;"},{"id":"e10","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-883972d4fd90e42815fdae35","versionId":"1462933","versionStart":"2023-01-01","quote":"Grote niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen waarbij de akte wordt verleden vanaf 1 januari 2023, moeten bijkomend voldoen aan een minimaal aandeel hernieuwbare energie van 5%."},{"sourceId":"flemish-energy-decree-2010","passageId":"p-9ac43d1d3c75426d279a6a0b","versionId":"1546003","versionStart":"2026-09-01","quote":"kunnen kleine niet-residentiële eenheden als vermeld in paragraaf 2, er ook voor kiezen om vanaf 1 januari 2023 te voldoen aan de verplichting, vermeld in paragraaf 4, die wordt opgelegd aan grote niet-residentiële eenheden.","id":"e11"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-981f9de02d8dd171f9b4b6a6","versionId":"1546003","versionStart":"2026-09-01","quote":"op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt.","id":"e12"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-981f9de02d8dd171f9b4b6a6","versionId":"1546003","versionStart":"2026-09-01","quote":"alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.","id":"e13"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht"},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-2163353dacfe20a89d31ad49","versionId":"1546003","versionStart":"2026-09-01","quote":"b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht"}],"actor":{"text":"The owner (or building or long leaseholder) of a non-residential building or unit after a qualifying transfer.","evidenceIds":["e1","e5"]},"action":{"text":"Meet the applicable statutory energy performance level and document it with the legally permitted EPC, subject to §5 existing-certificate exception. Separate guidance equates 5% with label E but is not an alternative in the quoted §4.","evidenceIds":["e1","e4","e5","e6","e7","e12"]},"conditions":[{"text":"The 5% renewable share applies to large non-residential units that together form a building transferred as a whole (deeds from 1 January 2023 per art. 9.3.1 § 4).","evidenceIds":["e2","e4","e5"]},{"text":"For a small non-residential unit in a building not transferred as a whole, not all units subject to qualifying real-right transfer or creation, or not fully non-residential, use §2's partial/mixed category and the deed-date bands below. The guidance's single-unit statement does not extend to whole-building transfers.","evidenceIds":["e2","e3","e7","e8","e9"]}],"exceptions":[{"text":"From 1 January 2023 qualifying small units can opt for the §4 regime instead of §2 under §3.","evidenceIds":["e11"]},{"text":"No new EPC within six years if a valid EPC at the deed already demonstrates compliance with all applicable requirements stated in §5. Changes to recorded installations or structures must individually achieve at least the recorded performance.","evidenceIds":["e12","e13"]}],"timing":[{"text":"Within six years after the authentic deed.","evidenceIds":["e1","e4","e6"]}],"quantities":[{"text":"For qualifying large units forming a whole transferred building: 5% renewable share, deeds from 1 January 2023. For small units in the partial/mixed category: D for deeds 2023–2027; C for 2028–2039 (including the 2035 step); B for 2040–2044; A from 2045. Whole-building small-unit categories are separate. 'Or label E' is guidance, not the §4 wording.","evidenceIds":["e1","e4","e7","e8","e9","e10","e14","e15","e16","e17","e18"]}],"limitations":["flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.","Context from the Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen, LEGISLATION): art. 9.3.1 in its archived version from 1 September 2026 (§ 4 likewise) and art. 9.3.3 in its version from 1 January 2022; whether that version is in force unchanged on 9 December 2026 was not verified.","The earlier guidance-based alternative and incomplete date bands are replaced by the archived statutory text. The 5% calculation methodology, other §2 category, transfers involving changes of destination or splitting/merger, and statutory exceptions are separate context. Prior review remains in git history. No compliance determination; independent review required."]}
```

## lk-c8fc7cc6-3b58-4232-8088-fde52a529511

- inputSha256: `8aa5e706849cef820c503d95a2752554a52c279e1e23d8a7054a2dafb845a94e`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-energy-guidance/p-7a080dff007baf40de1a3cb0 (context), flemish-nonresidential-energy-guidance/p-0d44efd78f554f65197013ac (cited), flemish-nonresidential-energy-guidance/p-8371c6e7206c456ee5682a9b (context), flemish-nonresidential-renovation-obligation/p-d0a5296982089445b01b5c63 (context), flemish-nonresidential-renovation-obligation/p-a9214ca26b4ce482ab2913d6 (cited), flemish-nonresidential-renovation-obligation/p-449b15b4d242690870e003f8 (context), flemish-nonresidential-renovation-obligation/p-206f4c5b61a9c6a9f64ab63a (cited), flemish-energy-decree-2010/p-699d0fa4901312a54e95c50f (context), flemish-energy-decree-2010/p-5c69255d59a4c361b4c4bcc3 (cited), flemish-energy-decree-2010/p-b8eba2b4a4bbfa5b893cef2d (context), flemish-energy-decree-2010/p-0866e6ca03d8162001af2680 (context), flemish-energy-decree-2010/p-250ccb99a9311fb47c8e0214 (cited), flemish-energy-decree-2010/p-26c8c70646ccbcfd45e8f678 (cited), flemish-energy-decree-2010/p-d9c53cbccebb173cf83853ed (context), flemish-energy-decree-2010/p-981f9de02d8dd171f9b4b6a6 (context), flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (cited), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-e172165596d972044ecf078b (cited), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (cited), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (context), flemish-energy-decree-2010/p-8912245f8ce6335fba4996ca (context), flemish-energy-decree-2010/p-3c52a5fee879fb6b434a3fe6 (cited), flemish-energy-decree-2010/p-4c757b3f86943f6a9ba04474 (context), flemish-energy-decree-2010/p-89b731b7f5ceb674cb2e6088 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8fc7cc6-3b58-4232-8088-fde52a529511","kind":"exception","title":"Energiebesluit arts. 9.2.6/2, 9.2.6/3 and 9.2.7/3: demolition exemption from general EPC and minimum-label duties, distinct from transfer duties and six-year renovation exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-0d44efd78f554f65197013ac","quote":"Gebouwen waarvoor een sloopvergunning werd verleend, krijgen een vrijstelling van deze verplichtingen. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen vijf jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht. Bij alle notariële overdrachten blijft een EPC NR nodig."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-a9214ca26b4ce482ab2913d6","quote":"Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid."},{"id":"e3","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-0d44efd78f554f65197013ac","quote":"Zo moet elke niet-residentiële gebouweenheid binnen de 5 jaar na verkoop en andere overdrachten, en bij erfpacht en opstalrecht, verplicht aan een aantal energiebesparende maatregelen voldoen."},{"id":"e4","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-206f4c5b61a9c6a9f64ab63a","quote":"Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen,"},{"id":"e5","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-a9214ca26b4ce482ab2913d6","quote":"Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023)."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-250ccb99a9311fb47c8e0214","versionId":"1508362","versionStart":"2024-07-05","quote":"bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-26c8c70646ccbcfd45e8f678","versionId":"1508363","versionStart":"2024-07-05","quote":"bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de kleine niet-residentiële eenheid."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-250ccb99a9311fb47c8e0214","versionId":"1508362","versionStart":"2024-07-05","quote":"Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-5c69255d59a4c361b4c4bcc3","versionId":"1483079","versionStart":"2023-09-07","quote":"De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-250ccb99a9311fb47c8e0214","versionId":"1508362","versionStart":"2024-07-05","quote":"De melding, vermeld in het vierde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-26c8c70646ccbcfd45e8f678","versionId":"1508363","versionStart":"2024-07-05","quote":"De melding, vermeld in het vierde lid, 2°, bevat minstens een kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder."},{"sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"is niet van toepassing op authentieke akten met een declaratieve werking.","id":"e17"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting","id":"e18"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-3c52a5fee879fb6b434a3fe6","versionId":"1536418","versionStart":"2026-01-08","quote":"geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn.","id":"e19"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-e172165596d972044ecf078b","versionId":"1483087","versionStart":"2023-09-07","quote":"het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen","id":"e20"}],"actor":{"text":"Owner, holder of a real right, long leaseholder or building leaseholder of the qualifying non-residential unit with a granted demolition permit.","evidenceIds":["e1","e7","e14","e15","e16"]},"action":{"text":"Reports the demolition permit to VEKA before the duty starts or the EPC renewal date and later proves the end of the demolition works, to be exempt from the EPC NR duty of art. 9.2.6/2 and the minimum-label duties of arts. 9.2.6/3 (label E from 2030 for large units) and 9.2.7/3 (small units).","evidenceIds":["e1","e2","e6","e13"]},"conditions":[{"text":"The unit is demolished as a whole and an environmental permit covering demolition (VCRO art. 4.2.1, 1°, c)) has been granted.","evidenceIds":["e1","e2","e6","e11"]},{"text":"The notice contains at least a copy of the granted permit, the location and the details of the owner, real-right holder, long leaseholder or building leaseholder. Ministerial rules may further specify form/content.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"The demolition exemption concerns the general EPC/minimum-label duty and does not itself waive separately applicable transfer duties. Guidance says every notarial transfer needs an EPC NR, but arts. 9.2.8 §4 and 9.2.10/0 contain specific expropriation, declaratory-deed and corporate-restructuring exceptions; art. 9.2.10 permits the specified valid construction EPC alternative. Do not treat all notarial transfers identically.","evidenceIds":["e1","e5","e17","e18","e19","e20"]}],"timing":[{"text":"Report to VEKA at the latest one month before the duty takes effect or, where applicable, one month before the EPC must be renewed.","evidenceIds":["e1","e2","e7"]},{"text":"Proof of the end of the demolition works: within five years after the environmental permit was granted (arts. 9.2.6/2, 9.2.6/3 and 9.2.7/3), as the EPC guidance page says. The renovation-obligation page says six years for this EPC exemption; six years is the term of a different exemption, art. 9.3.2, under which non-residential buildings demolished within six years after a sale, exchange, gift, contribution or the creation or transfer of a long or building lease are exempt from the renovation obligation of art. 9.3.1. The two pages also differ on the renovation term itself (five against six years); the instrument says six for that term.","evidenceIds":["e1","e2","e3","e4","e8","e9","e10","e12"]}],"limitations":["flemish-nonresidential-energy-guidance and flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.","Settled against the archived Energiebesluit (flemish-energy-decree-2010, Codex Vlaanderen): art. 9.2.6/2 in its version from 7 September 2023, arts. 9.2.6/3 and 9.2.7/3 from 5 July 2024 and art. 9.3.2 from 1 September 2026. The five-year proof term of the EPC and label exemptions is the value of the instrument; the renovation-obligation page's six years for that exemption is the agency's wording and does not change it. Circular OMG/VEKA 2022/1 (2022 text) still speaks of five years for the renovation obligation; the instrument now says six (see lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4 and lk-4160b06e-7988-43dd-a4b5-86e905631c13).","The separate transfer-duty provisions are cited to bound the demolition exemption, not to provide a complete transfer workflow. Confirm precise exception conditions and current versions before advising on a deed. Previous review preserved in git history; no new PASS."]}
```

## lk-dada9d71-3d6f-44c4-b0d1-019f076c135e

- inputSha256: `c843a8ebbc44a17f5c3d941ba7b73a1dc2aa8b7f1262fba9351b248b81a0df8d`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-energy-guidance/p-7a080dff007baf40de1a3cb0 (context), flemish-nonresidential-energy-guidance/p-0d44efd78f554f65197013ac (cited), flemish-nonresidential-energy-guidance/p-8371c6e7206c456ee5682a9b (context), flemish-energy-decree-2009/p-44a619b4a2c3fb9d46eefa4b (context), flemish-energy-decree-2009/p-919799b66148ab8069308a60 (cited), flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (context), flemish-energy-decree-2010/p-a3e79ad7243c52a2bbc1ad26 (context), flemish-energy-decree-2010/p-cb4d0d876dfbd7e6d42cfe18 (cited), flemish-energy-decree-2010/p-1c703115fa52a9af372800f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dada9d71-3d6f-44c4-b0d1-019f076c135e","kind":"deadline","title":"Vlaanderen guidance (not law), with Energiedecreet art. 11.1/1.2 (version from 21 March 2026): non-residential buildings with a heating and/or air-conditioning system (also combined with ventilation) of more than 290 kW nominal output had to have a building automation and control system by 31 December 2025 at the latest; from 31 December 2029 the requirement applies above 70 kW","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-energy-guidance","passageId":"p-0d44efd78f554f65197013ac","quote":"Niet-residentiële gebouwen met een verwarmingssysteem en/of een airconditioningsysteem van meer dan 290 kW, moeten uiterlijk op 31 december 2025 over een gebouwautomatisering en -controlesysteem beschikken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"De eisen, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, zijn niet van toepassing op gebouwen die beschikken over maar één van de volgende drie installaties:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"1° ruimteverwarming;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"wordt bepaald als de som van nominale thermische vermogens van de opwekkers die hydraulisch of koeltechnisch verbonden zijn."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"De verplichtingen zoals vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009 worden opgelegd aan respectievelijk de eigenaar of de houder van het zakelijk recht van de verwarmingssystemen, gecombineerde ruimteverwarmings- en ventilatiesystemen, airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"Behoudens tegenbewijs wordt de eigenaar of de houder van het zakelijk recht van het gebouw, geacht de eigenaar van de systemen te zijn."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"De minister legt de berekeningswijze van het nominaal vermogen vast."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"2° ruimtekoeling;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-cb4d0d876dfbd7e6d42cfe18","versionId":"1546008","versionStart":"2026-07-10","quote":"3° ventilatie."},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"de binnenmilieukwaliteit monitoren."}],"actor":{"text":"Owner or holder of the real right over the covered heating or air-conditioning system; the building owner or building real-right holder is presumed to own the systems unless proved otherwise.","evidenceIds":["e8","e9"]},"action":{"text":"Have a building automation and control system capable at minimum of continuously monitoring, recording and analysing energy consumption and enabling adjustment; benchmarking building energy efficiency, detecting technical-system efficiency losses and informing the responsible manager; communicating with connected systems and being interoperable across technologies, devices and manufacturers; and monitoring indoor environmental quality.","evidenceIds":["e1","e2","e13","e14","e15","e16"]},"conditions":[{"text":"Non-residential building with a covered heating or cooling system (including combined ventilation) strictly exceeding the applicable nominal thermal power threshold; sum the nominal thermal powers of generators hydraulically or refrigerant-technically connected, with calculation method set by the minister.","evidenceIds":["e2","e3","e7","e10"]}],"exceptions":[{"text":"The Flemish Government has delegated power to set technical/economic feasibility exceptions; that power does not establish an automatic case-by-case exemption.","evidenceIds":["e4"]},{"text":"Article 9.4.1 of the Energiebesluit exempts buildings having only one of space heating, space cooling and ventilation.","evidenceIds":["e5","e6","e11","e12"]}],"timing":[{"text":"The archived decree version beginning 21 March 2026 states a deadline of 31 December 2025. Verify the contemporaneous law and exceptions before assessing historic non-compliance; do not retrospectively apply the July 2026 implementing wording.","evidenceIds":["e1","e2"]},{"text":"From 31 December 2029 the requirement applies to a nominal output of more than 70 kW.","evidenceIds":["e3"]}],"quantities":[{"text":"More than 290 kW nominal output; more than 70 kW from 31 December 2029.","evidenceIds":["e1","e2","e3"]}],"limitations":["flemish-nonresidential-energy-guidance is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.","Energiedecreet art. 11.1/1.2 (version from 21 March 2026) and Energiebesluit art. 9.4.1 (version from 10 July 2026) are the legal basis, not the guidance snapshot. Do not apply the July 2026 wording retrospectively without verifying the earlier version. Check ministerial calculation and technical requirements and any separate inspection exemption before making a technical compliance determination. Do not simply add unrelated heating and cooling capacities or infer the installer is liable; applicability to an HVAC contractor is conditional on its role.","Former formal review on the previous digest is preserved in git history; independent review of the revised digest is required. Empty arrays do not establish absence of other conditions or exceptions. Not legal advice and no executable rule.","The four statutory minimum capabilities are now explicit. Any delegated ministerial specifications, historical 2025 applicability, exemptions and current versions still require verification. A device described as automation is not sufficient by itself."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-ministerial-decision p-a00565a6330a6f753b1e3658 (context by lk-412d894f-cb25-4ef8-962b-2ed92f30262d)

```text
Artikel 52. ( 01/01/2022 - ... )
De nadere specificaties, zoals bedoeld in de bijlage V tot en met XIII van het Energiebesluit van 19 november 2010, worden vastgelegd in bijlage 4 tot en met 18/0 bij dit besluit.
Het hoofd van het VEKA kan technische richtsnoeren vastleggen met betrekking tot de praktische toepassing van deze nadere specificaties.
```

### flemish-energy-ministerial-decision p-e5522f5806fd40bcf597620a (cited by lk-412d894f-cb25-4ef8-962b-2ed92f30262d)

```text
Artikel 53. ( 01/01/2019 - ... )
De volgende ruimtes worden vrijgesteld van de ventilatie-eisen, zoals bepaald door bijlage X van het Energiebesluit van 19 november 2010:
1° verblijfsruimtes voor dieren;
2° ruimtes voor energie-intensieve bewaring van plantaardige producten;
3° ruimtes voor energie-intensieve productie van plantaardige producten.
```

### flemish-energy-ministerial-decision p-f769ea18e0e9b6bf410e5858 (context by lk-412d894f-cb25-4ef8-962b-2ed92f30262d)

```text
Artikel 54. ( 01/01/2019 - ... )
Landbouwgebouwen met lage energiebehoefte zijn vrijgesteld van de geldende EPB-eisen, vermeld in het Energiebesluit van 19 november 2010.
```

### flemish-energy-decree-2010 p-284b53d295704c5ef91b0464 (cited by lk-4164935e-71d2-41ff-a5f6-f3d8518bcb1f)

```text
§2. Als alternatief voor of in aanvulling van artikel 6.7.3 kan een eigenaar, erfpachter of opstalhouder van gebouwen als vermeld in artikel 6.7.2, ook voldoen aan de verplichting in deze afdeling door zelf of via een met hem verbonden vennootschap of rechtspersoon als vermeld in artikel 1:20 van het Wetboek van vennootschappen en verenigingen te participeren in een project voor het plaatsen van:
1° nieuwe fotovoltaïsche zonnepanelen op de gebouwen, op de gevels van de gebouwen, op de gronden, op de carports of op de fietsenstallingen;
2° nieuwe fotovoltaïsche drijvende zonnepanelen;
2°/1 nieuwe overkoepelende fotovoltaïsche zonnepanelen binnen een agrarisch gebied, waarbij in het kader van de vergunningsaanvraag de mogelijke effecten van de inplanting ten aanzien van efficiënt bodemgebruik, eventuele verstoring van de uitbatingsmogelijkheden en landschappelijke kwaliteiten zijn onderzocht;
3° nieuwe windturbines of repowering van een windturbine. In geval van een repowering van een windturbine wordt het extra nominaal vermogen na de repowering van de windturbine beschouwd;
4° een nieuwe warmte-krachtinstallatie op verbranding van biomassa of biogas als het geen biomethaan betreft.
5° een nieuwe warmtepomp. In geval van een warmtepomp wordt alleen rekening gehouden met het hernieuwbare energiegedeelte en het gedeelte geproduceerd uit restwarmte van de warmteproductie;
6° een nieuwe fotovoltaïsch-thermische installatie;
7° een nieuwe geconcentreerde zonnethermie-installatie.
De participatie, vermeld in het eerste lid, wordt uiterlijk aangegaan op de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen.
De participatie, vermeld in het eerste lid, gebeurt in een project in het Vlaamse Gewest.
Voor het verstrengingspad, vermeld in artikel 6.7.3, §2, eerste lid, 2° en 3°, wordt bij het participeren in projecten vermeld in het derde lid, rekening gehouden met paragraaf 3.
De participatie in nieuwe fotovoltaïsche zonnepanelen, vermeld in het eerste lid, is voor minstens het piekvermogen dat voldoet aan de voorwaarden, vermeld in artikel 6.7.3, §2.
De participatie vermeld in het eerste lid, 3° tot en met 7°, is voor minstens een nominaal vermogen in deze technologie dat een hoeveelheid elektriciteit opwekt, die equivalent is aan de elektriciteitsproductie die zou voortvloeien uit het voldoen aan de voorwaarden, vermeld in artikel 6.7.3, §2. Om de equivalente hoeveelheid elektriciteit te bepalen, wordt rekening gehouden met de bepalingen, vermeld in artikel 6.7.4, §1, derde lid.
De participant draagt bij aan het project voor een bedrag van minstens 800 euro per kilowattpiek piekvermogen aan te plaatsen zonnepanelen als vermeld in artikel 6.7.3, §2. In afwijking hiervan draagt de participant, voor participatieovereenkomsten, die zijn aangegaan vanaf 2 april 2026, bij aan het project voor een bedrag van minstens 750 euro per kilowattpiek piekvermogen aan te plaatsen zonnepanelen als vermeld in artikel 6.7.3, §2 en voor participatieovereenkomsten, die zijn aangegaan na 1 januari 2030, bij aan het project voor een bedrag van minstens 700 euro per kilowattpiek piekvermogen aan te plaatsen zonnepanelen als vermeld in artikel 6.7.3, §2. Het volledige participatiebedrag wordt door de participant uitbetaald aan de projectuitvoerder uiterlijk op de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.3, §1.
De nieuwe installatie, vermeld in het eerste lid, wordt in dienst genomen vanaf 1 januari 2023 en uiterlijk op de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen. Het piekvermogen of het nominaal vermogen van projectinstallaties die worden geplaatst ter uitvoering van een andere verplichting die voortvloeit uit dit besluit, komt niet in aanmerking om te voldoen aan de bepalingen, vermeld in deze paragraaf. Het VEKA kan nadere regels vastleggen om het piekvermogen of het nominale vermogen te berekenen van projectinstallaties die worden geplaatst ter uitvoering van een andere verplichting in dit besluit en die niet voldoen aan de bepalingen in deze paragraaf.
In geval van participatie als vermeld in het eerste lid, legt de eigenaar, erfpachter of opstalhouder een participatieovereenkomst tussen participant en projectuitvoerder voor aan het VEKA. De participatieovereenkomst bevat minstens al de volgende gegevens:
1° het unieke nummer van de participatieovereenkomst;
2° het project waarin wordt geparticipeerd;
3° het volledige participatiebedrag;
```

### flemish-energy-decree-2010 p-052ed4e978a23e481a05aeee (cited by lk-4164935e-71d2-41ff-a5f6-f3d8518bcb1f)

```text
4° het afnamepunt dat onder de verplichting, vermeld in artikel 6.7.3, §1, valt en het afnamepunt van het project waarin wordt geparticipeerd;
5° een verbod om de participatie gedurende de eerste vijftien jaar van uitbating na de indienstname van de projectinstallatie onder enige vorm te vervreemden;
6° het piekvermogen dat het voorwerp uitmaakt van de voormelde participatieovereenkomst. In geval van participatie in een project met als doel de repowering van een windturbine, vermeldt de participatieovereenkomst dat de participant participeert in het extra nominale vermogen dat door de repowering wordt gerealiseerd ten opzichte van het oorspronkelijk nominaal vermogen van de windturbine;
7° de uiterlijke datum van indienstname van de projectinstallatie waarin wordt geparticipeerd;
8° een verklaring op erewoord dat de projectinstallatie waarin geparticipeerd wordt in het kader van de PV-verplichting, niet is geplaatst ter uitvoering van andere verplichtingen die bij of krachtens dit besluit worden vastgesteld.
De projectuitvoerder stelt per project een lijst op die al de volgende elementen bevat en bezorgt die lijst aan het VEKA:
1° de participanten;
2° de unieke nummers van de participatieovereenkomsten als vermeld in het negende lid, 1°;
3° het afnamepunt van het project vermeld in het negende lid, 4°.
Het piekvermogen of het nominaal vermogen dat het voorwerp uitmaakt van de participatieovereenkomst, vermeld in het negende lid, kan maar één keer meegeteld worden om te voldoen aan de verplichtingen, vermeld in deze afdeling en afdeling III, en andere verplichtingen die voortvloeien uit dit besluit, met uitzondering van de toepassing van paragraaf 3, punt 1°, b) en punt 2°, b). In geval van participatie in een project met als doel de repowering van een windturbine, vermeld in het derde lid, 3°, vermeldt de voormelde participatieovereenkomst dat de participant participeert in het extra nominaal vermogen na de repowering van de windturbine.
Het VEKA kan nadere regels vastleggen voor de uitvoering en controle van de participatie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-4e773deb8157133b692a88ab (context by lk-4164935e-71d2-41ff-a5f6-f3d8518bcb1f, lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
§3. Bij de toepassing van het verstrengingspad, vermeld in artikel 6.7.3, §2, wordt rekening gehouden met:
1° voor de toepassing van het verstrengingspad vanaf 1 januari 2030 als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.3, §1, voor 1 januari 2030 ligt:
a) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen, voor het voldoen aan de verplichting in artikel 6.7.3, §1 en §2, eerste lid, 1°;
b) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen waaraan is bijgedragen via de participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid;
c) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 1, eerste lid, 1° tot en met 5°, om te voldoen aan de verplichting vermeld in paragraaf 1. De equivalentie wordt berekend conform paragraaf 1, derde lid;
d) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 2, eerste lid, 3° tot en met 7°, waaraan is bijgedragen via participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid en dat nog niet in rekening gebracht werd voor het voldoen aan de verplichting vermeld in artikel 6.7.3, §2, eerste lid, 1°. De equivalentie wordt berekend conform paragraaf 1, derde lid;
2° voor de toepassing van het verstrengingspad vanaf 1 januari 2035 als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.3, §1, voor 1 januari 2035 ligt:
a) het reëel in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen, voor het voldoen aan de verplichting in artikel 6.7.3, §1 en §2, eerste lid, 1° en 2°;
b) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen waaraan is bijgedragen via de participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid;
c) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 1, eerste lid, 1° tot en met 5°, om te voldoen aan de verplichting vermeld in paragraaf 1. De equivalentie wordt berekend conform paragraaf 1, derde lid.
d) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 2, eerste lid, 3° tot en met 7°, waaraan is bijgedragen via participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid en dat nog niet in rekening gebracht werd voor het voldoen aan de verplichtingen vermeld in artikel 6.7.3, §2, eerste lid, 1° en 2°. De equivalentie wordt berekend conform paragraaf 1, derde lid.
```

### flemish-energy-decree-2010 p-92e8ac2213e0959c6c71c97d (context by lk-4164935e-71d2-41ff-a5f6-f3d8518bcb1f)

```text
§1. Als alternatief voor of in aanvulling van artikel 6.7.3 kan door de eigenaar, erfpachter of opstalhouder van gebouwen als vermeld in artikel 6.7.2, ook worden voldaan aan de verplichting door de volgende hernieuwbare energietechnologieën in dienst te nemen achter het afnamepunt“, op een site van de eigenaar, erfpachter of opstalhouder van gebouwen als vermeld in artikel 6.7.2 van dit besluit in het Vlaamse Gewest of op een site van een met de eigenaar, erfpachter of opstalhouder van de gebouwen als vermeld in artikel 6.7.2 van dit besluit verbonden vennootschap of rechtspersoon, zoals bedoeld in artikel 1:20 van het Wetboek van Vennootschappen en Verenigingen, in het Vlaamse Gewest:
1° een nieuwe windturbine of een repowering van een windturbine. In geval van een repowering van een windturbine wordt het extra nominaal vermogen na de repowering van de windturbine beschouwd;
2° een nieuwe warmte-krachtinstallatie op de verbranding van biomassa of biogas als het geen biomethaan betreft;
3° een nieuwe warmtepomp. In geval van een warmtepomp wordt enkel het hernieuwbare energiegedeelte en het gedeelte geproduceerd uit restwarmte van de warmteproductie beschouwd.
4° een nieuwe fotovoltaïsch-thermische installatie;
5° een nieuwe geconcentreerde zonnethermie-installatie.
De hernieuwbare energietechnologie, vermeld in het eerste lid wordt uiterlijk in dienst genomen op de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen.
De hernieuwbare energietechnologie, vermeld in het eerste lid, heeft minstens een nominaal vermogen dat een hoeveelheid energie uit hernieuwbare energiebronnen opwekt, die equivalent is aan de productie uit hernieuwbare energiebronnen die zou voortvloeien uit het voldoen aan de voorwaarden, vermeld in artikel 6.7.3, §2. De equivalente hoeveelheid productie uit hernieuwbare energiebronnen wordt als volgt bepaald:
1° voor een windturbine, als vermeld in het eerste lid, 1°, wordt gerekend met het piekvermogen van de te plaatsen zonnepanelen en 900 vollasturen, en het nominaal vermogen van een windturbine en 2610 vollasturen;
2° voor een warmte-krachtinstallatie, als vermeld in het eerste lid, 2°, wordt gerekend met het piekvermogen van de te plaatsen zonnepanelen en 900 vollasturen, en het nominaal vermogen van een warmte-krachtinstallatie en 8150 vollasturen;
3° voor een warmtepomp voor ruimteverwarming, voor sanitair warm water of voor een warmtepomp die niet uitsluitend proceswarmte levert als vermeld in het eerste lid, 3°, een fotovoltaïsch-thermische installatie, als vermeld in het eerste lid, 4° of een geconcentreerde zonnethermie-installatie, als vermeld in het eerste lid, 5°, wordt gerekend met een equivalent nominaal vermogen dat gelijk is aan het piekvermogen van de te plaatsen zonnepanelen;
4° voor een warmtepomp die uitsluitend proceswarmte levert, als vermeld in het eerste lid, 3°, wordt gerekend met een equivalent nominaal vermogen dat gelijk is aan het piekvermogen van de te plaatsen zonnepanelen vermenigvuldigd met 0,167.
Voor het verstrengingspad, vermeld in artikel 6.7.3, §2, eerste lid, 2° en 3°, wordt rekening gehouden met paragraaf 3 voor het bepalen van het piekvermogen van de fotovoltaïsche zonnepanelen. De installatie, vermeld in het eerste lid, 1° tot en met 5°, wordt in dienst genomen na 1 januari 2023.
De Vlaamse Regering evalueert uiterlijk op 30 juni 2025 de hernieuwbare energietechnologieën, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-420367dbc8bcbb7c3f64894a (context by lk-4164935e-71d2-41ff-a5f6-f3d8518bcb1f)

```text
De exploitant beschikt uiterlijk op 1 april 2023 over een geldige energieaudit onderneming, indien de exploitant een onderneming is. Vestigingen van ondernemingen die pas na 1 april 2023 voldoen aan de criteria, vermeld in artikel 6.5.9, voldoen binnen zes maanden aan de bepalingen van deze afdeling.
Als de exploitant een niet-commerciële instelling of een publiekrechtelijke rechtspersoon is, beschikt de exploitant uiterlijk op 1 januari 2024 over een geldige energieaudit onderneming. Vestigingen van niet-commerciële instellingen en publiekrechtelijke rechtspersonen die pas na 1 januari 2024 voldoen aan de criteria, vermeld in artikel 6.5.9, voldoen binnen zes maanden aan de bepalingen van deze afdeling.
Gebouweenheden die, conform de verplichting vermeld in titel IX, hoofdstuk II, afdeling II, beschikken over een geldig energieprestatiecertificaat niet-residentiële gebouwen, moeten niet opgenomen worden in de energieaudit, vermeld in het eerste en tweede lid. Het energieprestatiecertificaat van die niet-residentiële gebouwen dient mee opgeladen te worden in de webapplicatie, vermeld in artikel 6.5.14, samen met de energieaudit van de betrokken vestiging. Als de betrokken vestiging alleen bestaat uit een of meer gebouweenheden die, conform de verplichting vermeld in titel IX, hoofdstuk II, afdeling II, beschikken over een geldig energieprestatiecertificaat niet-residentiële gebouwen, wordt die vestiging vrijgesteld van de verplichting om een energieaudit op te stellen, op voorwaarde dat elk van de betrokken energieprestatiecertificaten niet-residentiële gebouwen opgeladen wordt in de webapplicatie vermeld in artikel 6.5.14.
```

### flemish-energy-decree-2010 p-526ebff5237d81539f6cb1ae (cited by lk-4164935e-71d2-41ff-a5f6-f3d8518bcb1f)

```text
De horizontale dakoppervlakte wordt berekend als de som over alle gebouwen die aangesloten zijn op hetzelfde afnamepunt van de deling van de horizontale dakoppervlakte van het gebouw door het aantal afnamepunten waarop het gebouw is aangesloten en waarvoor de verplichting, vermeld in artikel 6.7.3, §1, en 6.7.8, §1, geldt. De minister kan nadere regels vaststellen over de voorwaarden waaraan een gebouw voor de toepassing van dit hoofdstuk moet voldoen.
Installaties op basis van zonne-energie en hernieuwbare energietechnologieën die uit dienst zijn genomen of worden genomen, worden niet in aanmerking genomen om aan de verplichting, vermeld in afdeling II en afdeling III, te voldoen.
Voor de toepassing van dit hoofdstuk wordt als datum van indienstname van de installatie de datum bedoeld van de ontvankelijke en volledig verklaarde aanmelding van de operationele installatie aan de elektriciteitsnetbeheerder, aan de beheerder van het plaatselijk vervoersnet van elektriciteit, aan de elektriciteitstransmissienetbeheerder, aan de beheerder van gesloten distributienetten en aan de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet. Als de aanmelding zoals vermeld in dit lid, niet vereist is, geldt de datum van indienstname vermeld op de ontvankelijke melding aan de VREG als de datum van de indienstname van de installatie. Als ook een melding bij de VREG niet vereist is, kan de minister nadere regels bepalen met betrekking tot wat als de datum van indienstname van de installatie wordt beschouwd.
Als voor de toepassing van dit hoofdstuk gegevens aan het VEKA worden bezorgd door eigenaars, erfpachters of opstalhouders van gebouwen, afnemers van elektriciteit van die gebouwen, netbeheerders, de beheerder van het transmissienet, de beheerders van een gesloten distributienet, en de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, worden deze gegevens via elektronische weg bezorgd.
In afwijking van het vierde lid wordt voor de toepassing van dit hoofdstuk de datum van indienstname voor een warmtepomp gelijkgesteld met de datum van indienstname vermeld op het eerste volledige keuringsverslag opgesteld door een geaccrediteerde keuringsinstantie.
De volgende gegevens worden aan het VEKA bezorgd via een elektronisch formulier dat door het VEKA ter beschikking is gesteld:
a) aanvraagformulier voor uitstel conform artikel 6.7.5 of artikel 6.7.10;
b) getekende offerte voor dakvervanging;
c) de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop, in geval van sloop met heropbouw of sloop zonder heropbouw;
d) meldingsformulier voor sloop zonder heropbouw;
e) netstudie elektriciteit;
f) participatieovereenkomst;
g) lijst van participanten en participatienummers.
Het afnamepunt wordt in dit hoofdstuk geïdentificeerd door de EAN-code voor afname van de aansluiting op het elektriciteitsdistributienet, het transmissienet, een gesloten distributienet, het plaatselijk vervoersnet van elektriciteit en de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet.
```

### flemish-energy-decree-2010 p-715b52d951325de4ee08a2e6 (context by lk-4164935e-71d2-41ff-a5f6-f3d8518bcb1f; excerpt; retrieve the complete passage with source.passages)

```text
§1. Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022. Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 1 GWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 1 GWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen.
Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh, toeneemt door ingebruikname van nieuwe gebouwen die aangesloten zijn op dat afnamepunt, door bestaande gebouwen op dat afnamepunt aan te sluiten, of door uitbreiding van bestaande gebouwen aangesloten op dat afnamepunt worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op de aansluiting van de nieuwe of bestaande gebouwen of de uitbreiding van het bestaande gebouw, fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe horizontale dakoppervlakte bij de toepassing van artikel 6.7.1, eerste lid. Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh, wijzigt door het slopen en heropbouwen van gebouwen of door het vervangen van het dak van gebouwen die aangesloten zijn op dat afnamepunt, worden fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe of vernieuwde horizontale dakoppervlakte bij toepassing van artikel 6.7.1, eerste lid.
Aan de verplichting, vermeld in het eerste en tweede lid, kan worden voldaan door:
1° fotovoltaïsche zonnepanelen in dienst te nemen op daken van gebouwen;
2° fotovoltaïsche zonnepanelen in dienst te nemen op gevels van gebouwen;
3° fotovoltaïsche zonnepanelen in dienst te nemen op carports;
4° fotovoltaïsche zonnepanelen in dienst te nemen op fietsenstallingen;
5° fotovoltaïsche zonnepanelen in dienst te nemen op gronden;
6° drijvende fotovoltaïsche zonnepanelen in dienst te nemen;
7° overkoepelende fotovoltaïsche zonnepanelen in dienst te nemen binnen een agrarisch gebied, waarbij in het kader van de vergunningsaanvraag de mogelijke effecten van de inplanting ten aanzien van efficiënt bodemgebruik, eventuele verstoring van de uitbatingsmogelijkheden en landschappelijke kwaliteiten zijn onderzocht.
De fotovoltaïsche zonnepanelen, vermeld in het derde lid, worden in dienst genomen op een van de volgende locaties om in aanmerking te worden genomen om te voldoen aan de verplichting, vermeld in het eerste en tweede lid:
1° op gebouwen die zijn aangesloten op het afnamepunt, vermeld in het eerste en tweede lid, van de site waar de gebouwen, vermeld in het eerste en tweede lid, liggen;
2° op de eigen site waar de gebouwen, vermeld in het eerste en tweede lid, liggen;
3° op een andere site dan de site, vermeld in punt 1° of 2°, als de productie-installatie levert aan een directe lijn die is aangesloten op het afnamepunt, vermeld in het eerste en tweede lid;
4° op een andere eigen site dan de site, vermeld in punt 1° of 2°, van de eigenaar, erfpachter of opstalhouder, vermeld in het zevende lid, in het Vlaamse Gewest;
5° op een site, die in het Vlaamse Gewest ligt, van een met de eigenaar, erfpachter of opstalhouder, vermeld in het zevende lid, verbonden vennootschap of rechtspersoon, als vermeld in artikel 1:20 van het Wetboek van vennootschappen en verenigingen.
Als de fotovoltaïsche zonnepanelen worden geplaatst op een locatie vermeld in het vierde lid, 4° of 5°, worden enkel fotovoltaïsche zonnepanelen die in dienst genomen zijn na 1 januari 2023 in rekening genomen om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
De verplichting, vermeld in het eerste en tweede lid, is niet van toepassing als het gemiddelde elektriciteitsverbruik van de drie kalenderjaren voorafgaand aan het kalenderjaar waarin de drempel, vermeld in het eerste lid, voor het eerst werd overschreden, op het afnamepunt meer dan 10% lager is dan 1 GWh. In afwijking hiervan blijft de verplichting, vermeld in het eerste lid en tweede lid, van toepassing als er in minstens één van de voorgaande drie kalenderjaren op het afnamepunt geen elektriciteitsverbruik is.
De verplichting, vermeld in het eerste en tweede lid, wordt opgelegd aan respectievelijk de eigenaar, de erfpachter of de opstalhouder van de gebouwen. Als er verschillende eigenaars, erfpachters of opstalhouders van de gebouwen zijn, zijn ze in solidum ertoe gehouden om aan de verplichting te voldoen.
In afwijking van het zevende lid zijn de verschillende eigenaars, erfpachters of opstalhouders niet in solidum ertoe gehouden om aan de verplichting te voldoen als een van de eigenaars, erfpachters of opstalhouders zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of in een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V/I, van het Wetboek van economisch recht, en het uitstel, vermeld in artikel 6.7.5, §2/2, van toepassing is voor een of meer gebouwen die aangesloten zijn op hetzelfde afnamepunt. Voor de periode waarin het uitstel, vermeld in artikel 6.7.5, §2/2, van toepassing is, wordt de verplichting, vermeld in het eerste en tweede lid, opgelegd aan de eigenaars, erfpachters of opstalhouders van de gebouwen, met uitzondering van de eigenaar, erfpachter of opstalhouder die zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of in een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V/I, van het Wetboek van economisch recht. De eigenaars, erfpachters of opstalhouders van de gebouwen, met uitzondering van de eigenaar, erfpachter of opstalhouder die zich bevi
[... 324 more characters]
```

### flemish-energy-ministerial-decision p-8ae631de0c04b79e0bda4e77 (context by lk-425dea07-2cdc-4e37-bb59-b524f500fe57)

```text
Titel 7/1. Renovatieverplichting (18/11/2024 - ...)
```

### flemish-energy-ministerial-decision p-1ef7dd0038f80793a0e3108f (cited by lk-425dea07-2cdc-4e37-bb59-b524f500fe57)

```text
Artikel 93/1. ( 18/11/2024 - ... )
Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019.
```

### flemish-energy-ministerial-decision p-eefd681904ae816f391b5ef3 (context by lk-425dea07-2cdc-4e37-bb59-b524f500fe57)

```text
Titel 8. Opheffingsbepalingen (... - ...)
```

### flemish-energy-decree-2010 p-981f9de02d8dd171f9b4b6a6 (cited by lk-425dea07-2cdc-4e37-bb59-b524f500fe57, lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2, lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
§5. In afwijking van paragraaf 1, paragraaf 2 en paragraaf 4, moet, voor een niet-residentieel gebouw of een niet-residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (cited by lk-425dea07-2cdc-4e37-bb59-b524f500fe57, lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2, lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (cited by lk-425dea07-2cdc-4e37-bb59-b524f500fe57, lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-3d78a705446151c2c4ea14da (cited by lk-425dea07-2cdc-4e37-bb59-b524f500fe57)

```text
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-energy-decree-2010 p-a3e79ad7243c52a2bbc1ad26 (context by lk-425dea07-2cdc-4e37-bb59-b524f500fe57, lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in afdeling I of afdeling II, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht van bestemming wijzigt, gelden in afwijking van artikel 9.3.1 en 9.3.4 de volgende minimale energieprestatieniveaus:
1° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen en collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
2° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een niet-residentieel gebouw of niet-residentiële gebouweenheid en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
3° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
4° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een klein niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
5° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
6° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
7° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een eengezinswoning of collectief woongebouw en ondergaat een bestemmingswijziging tot een appartement: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor appartementen van toepassing waren op datum van het verlijden van de authentieke akte;
8° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een appartement en ondergaat een bestemmingswijziging tot een eengezinswoning of collectief woongebouw: de minimale energieprestatieniveaus, vermeld in artikel 9.3.4 en artikel 9.3.5, die voor eengezinswoningen of collectieve woongebouwen van toepassing waren op datum van het verlijden van de authentieke akte;
9° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een klein niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een groot niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor grote niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
10° het gebouw of de gebouweenheid betrof op het moment van het verlijden van de akte een groot niet-residentieel gebouw of gebouweenheid en ondergaat een wijziging tot een kleine niet-residentieel gebouw of gebouweenheid: de minimale energieprestatieniveaus, vermeld in artikel 9.3.1 en artikel 9.3.2, die voor kleine niet-residentiële gebouwen of gebouweenheden van toepassing waren op datum van het verlijden van de authentieke akte;
11° het residentiële gebouw of de residentiële gebouweenheid, of het niet-residentiële gebouw of de niet-residentiële gebouweenheid ondergaat een bestemmingswijziging tot een industrieel gebouw of een gebouw van een landbouwgebouw dat niet voor bewoning bestemd is: geen minimaal energieprestatieniveau.
De gebouwen en gebouweenheden, vermeld in het eerste lid, 1° tot 10°, beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat dat betrekking heeft op de nieuwe bestemming van het gebouw of gebouweenheid, en dat slaat op het hele gebouw of gebouweenheid.
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context by lk-425dea07-2cdc-4e37-bb59-b524f500fe57, lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited by lk-425dea07-2cdc-4e37-bb59-b524f500fe57, lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (cited by lk-425dea07-2cdc-4e37-bb59-b524f500fe57, lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

### flemish-energy-ministerial-decision p-b28d5435feab53c7135a586f (context by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Afdeling 1. Inhoud en duur van de permanente vorming (... - ...)
```

### flemish-energy-ministerial-decision p-6a080ea8daa2cd7883ff72ac (cited by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Artikel 11. ( 01/01/2026 - ... )
De verslaggever volgt permanente vorming uit een erkend aanbod:
1° voor de jaren 2017 en 2018 volgt de verslaggever jaarlijks een totaalpakket van 10 uur permanente vorming,
2° vanaf 2019 volgt de verslaggever jaarlijks een totaalpakket van 6 uur permanente vorming.
Het totaalpakket omvat een jaarlijks pakket aan verplichte inhoud overeenkomstig artikel 15 en een jaarlijks pakket aan vrij te kiezen relevante bijscholing over vaktechnische en beroepsondersteunende materies, vermeld in artikel 14. De minister kan de verhouding van het aantal uren van het pakket aan vrij in te vullen inhoud en het pakket aan verplichte inhoud jaarlijks invullen. Als vrij in te vullen inhoud komen, voor de looptijd van een kalenderjaar, de volgende activiteiten in aanmerking:
1° het volgen van een vorming, studiedag of seminarie bij een erkende vormingsinstelling, over vaktechnische en beroepsondersteunende materies die direct en specifiek verband houden met de kerntaken van de verslaggever, vermeld in artikel 14;
2° het volgen van informatiesessies voor verslaggevers, georganiseerd door of namens het VEKA;
3° het deelnemen aan een werkgroep, georganiseerd door een erkende vormingsinstelling, waarbij kennisuitwisseling over inhoud zoals beschreven in artikel 14 centraal staat. Enkel de uren die gewijd worden aan de bespreking van de thema's die aansluiten bij de inhoud zoals beschreven in artikel 14 komen in aanmerking. Een werkgroep is hierbij een interactieve onderwijsvorm waaraan per sessie maximaal 20 verslaggevers actief deelnemen;
4° het volgen van een webinar of een vorming op afstand via e-learning, georganiseerd door een erkende vormingsinstelling, waarbij aantoonbaar is dat de opleiding volledig is gevolgd en de deelnemers uniek identificeerbaar zijn via hun Rijksregisternummer.
De activiteit telt mee als permanente vorming voor het aantal uren gevolgde les of kennisuitwisseling.
De gevolgde basisopleiding tot verslaggever, zoals beschreven in bijlage 1, telt mee als permanente vorming voor het kalenderjaar waarin de verslaggever het getuigschrift tot het slagen van het examen heeft behaald.
Om in aanmerking te komen als permanente vorming mag de verslaggever meerdere vormingen volgen over een zelfde thema, mits het gaat om verschillende, inhoudelijk unieke vormingen. De vorming mag ook in aanmerking komen voor de permanente vorming van de architect of andere.
In het geval de verslaggever meer uren permanente vorming met vrije inhoud volgde dan vereist in artikel 15, wordt het overschot aan uren overgedragen naar het volgende kalenderjaar. Het overschot wordt eenmalig opgeteld bij de uren vrije inhoud die gevolgd zijn in het eerstvolgende kalenderjaar.
```

### flemish-energy-ministerial-decision p-e580de52bb43d6603ed4e92b (context by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Artikel 12. ( 01/01/2019 - ... )
Het aantal uren verplichte inhoud is afgestemd op de belangrijkste wijzigingen in de EPB-regelgeving, de EPB-eisen, de berekeningsmethode en de EPB-software. De inhoud en duur van het pakket aan verplichte inhoud wordt vastgelegd door de minister in artikel 15.
```

### flemish-energy-ministerial-decision p-c5ada0b4e6a08d5a7ebf0ca9 (cited by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Artikel 14. ( 01/01/2019 - ... )
De activiteit van permanente vorming moet betrekking hebben op de kerntaken van de verslaggever zoals beschreven in artikel 11.1.11 en artikel 11.1.6/1, § 2 van het Energiedecreet van 8 mei 2009. De inhoud wordt ingevuld door vakgebieden opgesomd in bijlage 1 van dit besluit die bijdragen tot een versterking en groei van de kennis en inzichten van de verslaggever over de energieprestatie van gebouwen en het binnenklimaat in ruimere zin, zoals detailberekeningen van bouwknopen, dynamische simulaties van het energieverbruik van een gebouw en innovatieve energiebesparende technieken.
```

### flemish-energy-ministerial-decision p-a4d1fdd4892b6b8aa632da3f (cited by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Artikel 15. ( 01/01/2026 - ... )
Overeenkomstig artikel 11 volgt de verslaggever:
1° tijdens het kalenderjaar 2017 een totaalpakket van 10 uur permanente vorming die bestaat uit 4 uur vrij te kiezen inhoud en 6 uur vorming met verplichte inhoud;
2° tijdens het jaar 2018 een totaalpakket van 10 uur permanente vorming die bestaat uit 4 uur vrij te kiezen inhoud;
3° vanaf het kalenderjaar 2019 minstens 6 uur permanente vorming met vrij te kiezen inhoud;
4° tijdens het kalenderjaar 2024 minstens 3 uur vorming met verplichte inhoud over de warmtepomp, de invoer van eigentijdse technieken in de EPB-software en veelgemaakte fouten uit EPB-aangiften en 3 uur vorming met vrije inhoud;
5° tijdens het kalenderjaar 2025 minstens 6 uur permanente vorming met vrij te kiezen inhoud;
6° tijdens het kalenderjaar 2026 minstens 6 uur permanente vorming met vrij te kiezen inhoud.
```

### flemish-energy-ministerial-decision p-61be4bfadad17f9efc2c2ba0 (context by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Afdeling 2. Erkenning van de vormingsinstellingen (... - ...)
```

### flemish-energy-ministerial-decision p-a497dee3e2f4db84997af8d1 (context by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Artikel 13. ( 01/01/2022 - ... )
Voor verslaggevers die opleidingen of vorming geven bij een erkende opleidings- of vormingsinstelling, komen naast de punten opgesomd in artikel 11, ook volgende activiteiten in aanmerking voor permanente vorming:
1° het volgen of doceren van een train-de-trainer-sessie of werkgroep voor de lesgevers van verslaggevers, georganiseerd door of namens het VEKA, waarbij kennisuitwisseling over inhoud zoals beschreven in artikel 11, centraal staat;
2° het doceren van opleidingsonderdelen van de basisopleiding tot verslaggever, zoals beschreven in bijlage 1 van dit besluit, door de lesgever van een erkende opleidingsinstelling;
3° het doceren van een vorming voor artikel 11 derde lid, 1°, 2° en 4° door een lesgever van een erkende vormingsinstelling.
Het doceren en/of volgen van een train-de-trainer-sessie komt per unieke les éénmalig in aanmerking als permanente vorming. De gedoceerde uren tellen dubbel mee als bijscholing zoals beschreven in artikel 11.
```

### flemish-energy-ministerial-decision p-26f26026c7d22257dbd15979 (context by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
HOOFDSTUK 4. Permanente vorming voor energiedeskundige type A (... - ...)
```

### flemish-energy-ministerial-decision p-43fbc8b3e5e09fe4e6911dd3 (cited by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Artikel 29. ( 01/01/2025 - ... )
De energiedeskundige type A volgt per kalenderjaar een totaalpakket van minstens 6 uur permanente vorming. Het totaalpakket omvat een aantal uren vorming met verplichte inhoud, zoals vermeld in het tweede lid, en een aantal uren vrij in te vullen permanente vorming, zoals vermeld in het derde lid. De minister bepaalt per kalenderjaar het aantal uren vorming met verplichte inhoud en het aantal uren vrij in te vullen permanente vorming.
De vorming met verplichte inhoud is afgestemd op de belangrijkste wijzigingen in de energieprestatiecertificatenregelgeving, het inspectieprotocol residentieel en de certificatiesoftware residentieel. De inhoud wordt vastgelegd door de minister.
De inhoud van de vrij in te vullen permanente vorming wordt ingevuld door vaktechnische en beroepsondersteunende materies, die bijdragen tot een versterking en groei van de kennis en inzichten van de energiedeskundige type A over de energieprestatie van gebouwen en het binnenklimaat én die direct en specifiek verband houden met de taken van de energiedeskundige en de onderwerpen zoals opgesomd in bijlage 1/1 van dit besluit.
De energiedeskundige type A is vrijgesteld van het volgen van permanente vorming in het kalenderjaar waarin hij het getuigschrift van de opleiding heeft behaald.
```

### flemish-energy-ministerial-decision p-c40607af5463f5b64e9cedba (context by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Afdeling 1. Inhoud en duur van de permanente vorming (... - ...)
```

### flemish-energy-ministerial-decision p-0f8695e5cedf1d316d766af8 (cited by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Artikel 30. ( 01/01/2026 - ... )
Als permanente vorming komen, voor de looptijd van een kalenderjaar, de volgende activiteiten in aanmerking:
1° het volgen van een vorming, studiedag of seminarie bij een erkende vormingsinstelling, vermeld in artikel 29, derde lid;
2° het volgen van informatiesessies voor energiedeskundigen, georganiseerd door of namens het VEKA;
3° het deelnemen aan een werkgroep, georganiseerd door een erkende vormingsinstelling, waarbij kennisuitwisseling over inhoud zoals beschreven in artikel 29, derde lid, centraal staat. Enkel de uren die gewijd worden aan de bespreking van de thema's die aansluiten bij de inhoud zoals beschreven in artikel 29, komen in aanmerking. Een werkgroep is hierbij een interactieve onderwijsvorm waaraan per sessie maximaal 20 energiedeskundigen actief deelnemen;
4° het volgen van een vorming op afstand via webinar of e-learning, georganiseerd door een erkende vormingsinstelling, waarbij aantoonbaar is dat de opleiding volledig is gevolgd en de deelnemers uniek identificeerbaar zijn via hun Rijksregisternummer.
De activiteit telt mee als permanente vorming voor het aantal uren gevolgde les of kennisuitwisseling.
Om in aanmerking te komen als permanente vorming mag de energiedeskundige meerdere vormingen volgen over een zelfde thema, mits het gaat om verschillende, inhoudelijk unieke vormingen. De vorming mag ook in aanmerking komen voor de permanente vorming van architect of andere beroepen.
```

### flemish-energy-ministerial-decision p-95dc99b46995205b12f443dd (cited by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Artikel 31. ( 01/01/2026 - ... )
```

### flemish-energy-ministerial-decision p-397e078a91d393f898d43184 (cited by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
§ 1. Overeenkomstig artikel 29 volgt de energiedeskundige type A:
1° tijdens het kalenderjaar 2021 minstens 2 uur permanente vorming met verplichte inhoud over de veelgemaakte fouten en tips bij de opmaak van een EPC gemeenschappelijke delen en het toepassingsgebied en 4 uur permanente vorming met vrije inhoud;
2° tijdens het kalenderjaar 2024 minstens 3 uur vorming met verplichte inhoud over de wijzigingen in het inspectieprotocol en de veelgemaakte fouten en 3 uur vorming met vrije inhoud;
3° tijdens het kalenderjaar 2025 minstens 2,5 uur vorming met verplichte inhoud over de wijzigingen in het inspectieprotocol, de definities gebouweenheden en gebouw en de veelgemaakte fouten en 3,5 uur vorming met vrije inhoud;
4° tijdens het kalenderjaar 2026 minstens 6 uur vorming met vrije inhoud.
```

### flemish-energy-ministerial-decision p-2d6f527c3205d18e8011f534 (context by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
§ 2. De wijzigingen aan het inspectieprotocol worden vooraf door het VEKA toegelicht via een overleg waaraan erkende vormingsinstellingen verplicht deelnemen.
```

### mvp-technical-ministerial-decree-2026 p-cd8986e39e69cf8f96d9bad2 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, §1, vijfde en zesde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-ea710ca3a7ed2eac07b4f4c3 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, §2, zesde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen.
```

### mvp-technical-ministerial-decree-2026 p-c513345c6251cedab046f276 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1/1, artikel 6.4.1/1/4 en artikel 6.4.1/2, §2 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
```

### flemish-energy-decree-2010 p-a7789b74068464c27b073368 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
premieaanvragen die vanaf 1 juli 2025 zijn ingediend 1200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in dit artikel, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-dd3bb0c56b72dfd753577538 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
B 3000 euro 3500 euro
In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing.
Als de voormelde aanvrager een nieuwe houder van het zakelijk recht is, wordt altijd rekening gehouden met de inkomensgroep van de nieuwe eigenaar om de bijkomende premie te berekenen. In het voormelde geval is de bijkomende premie dan het verschil tussen de premie, die wordt gegeven voor het vorige bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht, en de premie die gekoppeld is aan het nieuw bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de installateurs van de voormelde de ventilatievoorzieningen moeten voldoen om in aanmerking te komen voor de bedragen, vermeld in deze paragraaf.
```

### flemish-energy-decree-2010 p-5f0b638e9bafb0b6ca4932b1 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§3. In afwijking van paragraaf 1 komen aanvragers die voor 1 januari 2021 al minstens één investering als vermeld in artikel 6.4.1/1/3, met eindfacturen tot en met 31 december 2020 hebben gedaan en daarvoor een premie hebben aangevraagd, niet in aanmerking voor de premie, vermeld in paragraaf 1, tenzij de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken, dan dateert het energieprestatiecertificaat, vermeld in paragraaf 1, derde lid, echter van na het verstrijken van de termijn, vermeld in artikel 6.4.1/1/3, eerste lid.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, niet is verstreken, blijft de woning, het collectieve woongebouw of de wooneenheid onderworpen aan de premievoorwaarden, vermeld in artikel 6.4.1/1/3.
In afwijking van het eerste tot en met het derde lid komen aanvragers die vanaf 1 januari 2021 de nieuwe houder van het zakelijk recht van de woning, het collectieve woongebouw of de wooneenheid zijn geworden, in aanmerking voor de premie, vermeld in dit artikel. In hoofde van de nieuwe houder van het zakelijk recht wordt het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, beëindigd. Het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, van de nieuwe houder van het zakelijk recht wordt beëindigd op de datum van de eigendomsoverdracht.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-69d096a16b7f2b6783bf1268 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
¸?[r>Z6 j´6
[a>=r>Z6 j6
¹>k>=r>Z6 j²6
º6
6
BELGISCH STAATSBLAD — 08.11.2024 — MONITEUR BELGE 125729
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-4c38358fa4a3118c20ab83a6 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Art. 9. Bijlage 18/4 van hetzelfde besluit, ingevoegd bij het besluit van 22 december 2021 en vervangen bij het
ministerieel besluit van 27 november 2023, wordt vervangen door bijlage 1 die bij dit ministerieel besluit is gevoegd.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-539e54c965100e1ee9e818a8 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Art. 10. Bijlage 18/6 van hetzelfde besluit, ingevoegd bij het besluit van 15 november 2022 en vervangen bij het
ministerieel besluit van 27 november 2023, wordt vervangen door bijlage 2 die bij dit ministerieel besluit is gevoegd.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-609c5fecdcdda20b1f09fc52 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Art. 13. Bijlage 24 van hetzelfde besluit, vervangen bij het besluit van 5 december 2019, 22 december 2021,
17 mei 2023 en 27 november 2023, wordt vervangen door bijlage 5 die bij dit ministerieel besluit is gevoegd.
```

### flemish-epb-ministerial-decree-2024-10-29-gazette p-83dcc83e0af96a036511cedf (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Art. 14. Dit ministerieel besluit treedt in werking 10 dagen na de bekendmaking in het Belgisch Staatsblad met
uitzondering van:
1° artikel 7 en 8 die voor het eerst van toepassing zijn op dossiers waarvan de melding gedaan wordt of de
aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2025;
2° artikel 10, 11, 12 en 13 die in werking treden op 1 januari 2025;
3° artikel 9 dat in werking treedt op 1 juli 2025.
Brussel, 29 oktober 2024.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
125730 BELGISCH STAATSBLAD — 08.11.2024 — MONITEUR BELGE

"#$$%&'("&%)**(*'*+
-28788667858673756 862881408286
0112342567892786878267833425678882
2 88825878
882
872347

000 2882 88587
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-f3d9a55f22243775d9f06ad2 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
§2. Met behoud van de toepassing van paragraaf 1 behouden de kortingsbonnen, vermeld in artikel 6.4.1/4, die vóór 1 januari 2026 zijn aangevraagd of uitgegeven, hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze zijn uitgegeven.
```

### flemish-energy-decree-2010 p-c7dbdbb58b2a29136d983994 (cited by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025, en waarop conform artikel 112 van het besluit van de Vlaamse Regering van 16 juni 2023 tot wijziging van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030.
```

### flemish-energy-decree-2010 p-886b53ddda773f4987b49279 (context by lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13)

```text
Het VEKA heeft als missie de motor te zijn van het Vlaams energie- en klimaatbeleid.
```

### flemish-energy-decree-2009 p-66a0edf05becc1915f8f41a8 (context by lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
§ 3. De garanties van oorsprong die de Vlaamse Nutsregulator toegekend heeft, worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per garantie van oorsprong in de centrale databank worden opgenomen.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
Voor de uitvoering van de taken die hen door of krachtens dit artikel zijn opgedragen hebben de volgende instanties lees- en schrijfrecht in de centrale databank:
1° wat betreft elektriciteit: de elektriciteitsdistributienetbeheerders, de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder;
2° wat betreft gas: de aardgasdistributienetbeheerder en de beheerder van het vervoersnet;
3° wat betreft warmte of koude: de warmte- en koudenetbeheerders.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal garanties van oorsprong dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend actief openbaar gemaakt. De voormelde openbaarmaking bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de ontvanger van de garanties van oorsprong en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijkbaar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de garanties van oorsprong terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie, vermeld in paragraaf 1, en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal garanties van oorsprong dat per jaar gedurende de vorige tien jaar is toegekend.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de import, de export, de vernietiging en de inlevering van garanties van oorsprong, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de markt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van garanties van oorsprong worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de garanties van oorsprong geldig zijn.
```

### flemish-energy-decree-2009 p-3684105e16f48011aa3ed40a (cited by lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
§1. De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren. De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt.
De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh.
In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh. Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh.
De Vlaamse Regering kan hierbij bepalen dat de verplichting, vermeld in het eerste lid, niet van toepassing is als het gemiddelde elektriciteitsverbruik van de drie voorafgaande kalenderjaren meer dan 10 procent lager is dan de verbruiken, vermeld in het tweede en derde lid. De Vlaamse Regering kan in afwijking hiervan bepalen dat de verplichting, vermeld in het eerste lid en tweede lid, van toepassing blijft als er in minstens een van de voorgaande drie kalenderjaren op het afnamepunt geen elektriciteitsverbruik is.
De Vlaamse Regering kan de voorwaarden bepalen waaronder fotovoltaïsche zonnepanelen niet in dienst genomen op de dakoppervlakte, andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject ook in aanmerking worden genomen voor het voldoen aan de verplichting, vermeld in het eerste lid.
De Vlaamse Regering kan uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen, en kan daartoe de randvoorwaarden vastleggen. Het uitstel kan nooit meer dan vijf jaar bedragen vanaf het ingaan van het uitstel. De Vlaamse Regering kan in ieder geval uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen die zullen worden gesloopt of waarvan het dak of een deel van het dak zal worden vervangen binnen een door de Vlaamse Regering te bepalen termijn. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw, niet binnen drie jaar na het ingaan van het uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop kan voorleggen, voor zover een omgevingsvergunning voor sloop is vereist, of niet binnen twee jaar na het ingaan van het uitstel een door een aannemer getekende offerte voor de vervanging van het dak kan voorleggen. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt ook als binnen vijf jaar na het ingaan van het uitstel dat aan de aanvrager is toegekend, het gebouw niet is gesloopt of het dak niet is vervangen.
```

### flemish-energy-decree-2009 p-119771e54b8b65bab1cd841a (context by lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
§2. De Vlaamse Regering kan aan de eigenaar, erfpachter of opstalhouder van een gebouw als vermeld in paragraaf 1 een meldingsplicht opleggen met betrekking tot de dakoppervlakte, de elektriciteitsafname, de geïnstalleerde en operationele fotovoltaïsche zonnepanelen en andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject als vermeld in paragraaf 1, vijfde lid.
```

### flemish-energy-decree-2010 p-deda41d559a8b5b6a7f0934b (cited by lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
§1. Het VEKA kan, na aanvraag van de eigenaar, opstalhouder of erfpachter, uitstel verlenen voor gebouwen die volledig of gedeeltelijk zullen worden gesloopt en heropgebouwd of waarvan het dak volledig of gedeeltelijk zal worden vervangen. Het uitstel wordt verleend voor het geheel of een gedeelte van de horizontale dakoppervlakte van de gebouwen die volledig of gedeeltelijk worden gesloopt of waarvan het dak volledig of gedeeltelijk wordt vervangen. In zijn aanvraag toont de eigenaar, opstalhouder of erfpachter aan dat een of meer van de gebouwen volledig of gedeeltelijk worden gesloopt en heropgebouwd of dat een of meer van de daken volledig of gedeeltelijk worden vervangen. Binnen zestig dagen na de dag waarop het VEKA de voormelde aanvraag heeft ontvangen, brengt het VEKA de eigenaar, erfpachter of opstalhouder van de gebouwen op de hoogte van de beslissing over de vraag tot uitstel. Het uitstel gaat in vanaf de betekening van de beslissing en bedraagt vijf jaar. De werken die het voorwerp uitmaken van de aanvraag tot uitstel, mogen pas worden aangevat na de betekening van de beslissing.
In geval van volledige of gedeeltelijke sloop voor heropbouw legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk drie jaar na de betekening van de beslissing tot het verlenen van uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop voor aan het VEKA, voor zover een omgevingsvergunning voor sloop is vereist.
In geval van volledige of gedeeltelijke vervanging van het dak legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk twee jaar na de betekening van de beslissing tot het verlenen van uitstel een getekende offerte voor dakvervanging voor aan het VEKA.
Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het eerste lid, vijfde zin, het tweede lid en het derde lid, als een omgevingsvergunning voor sloop vereist is.
```

### flemish-energy-decree-2010 p-24b2e2bc79c2d47c91312df3 (cited by lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
§2. Bij een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw zijn artikel 6.7.3 en 6.7.4 niet van toepassing op het gedeelte van het dakoppervlak dat niet wordt heropgebouwd. De eigenaar, erfpachter of opstalhouder van de gebouwen, als vermeld in artikel 6.7.2, maakt in dat geval melding van de sloop zonder heropbouw bij het VEKA.
In geval van een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw legt de eigenaar, erfpachter of opstalhouder aan het VEKA uiterlijk drie jaar nadat de geplande sloop is gemeld aan het VEKA, een omgevingsvergunning voor stedenbouwkundige handelingen voor de sloop voor, voor zover een omgevingsvergunning voor sloop is vereist. De uitzondering vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw dat volledig of gedeeltelijk gesloopt wordt zonder heropbouw, de omgevingsvergunning voor stedenbouwkundige handelingen voor de sloop niet binnen drie jaar na de melding aan het VEKA bezorgt, voor zover een omgevingsvergunning voor sloop is vereist. De uitzondering vervalt ook als binnen vijf jaar na het ingaan van de uitzondering het gebouw niet is gesloopt.
Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het tweede lid, als een omgevingsvergunning voor sloop vereist is.
§2/1. Voor een gebouw dat is aangesloten of de gebouwen die zijn aangesloten op een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.3, §1, eerste lid, valt, is uitstel van toepassing op de horizontale dakoppervlakte na het voorleggen van een authentieke akte of authentieke aktes bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht voor het gebouw.
Het uitstel, vermeld in het eerste lid, is alleen van toepassing als al de volgende voorwaarden zijn vervuld:
1° de authentieke akte bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht is verleden binnen een periode van twaalf maanden vóór een van de volgende data:
a) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.3, §2, eerste lid, 1°, moet worden voldaan;
b) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.3, §2, eerste lid, 2°, moet worden voldaan;
c) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.3, §2, eerste lid, 3°, moet worden voldaan;
2° op het moment van het verlijden van de authentieke akte is het gebouw aangesloten op een afnamepunt dat onder het toepassingsgebied valt van de verplichting, vermeld in artikel 6.7.3, §1, eerste lid;
3° de nieuwe eigenaar, erfpachter of opstalhouder van het gebouw is op het moment van het verlijden van de authentieke akte nog geen eigenaar, erfpachter of opstalhouder van een gebouw dat is aangesloten op hetzelfde afnamepunt;
4° de volledige melding wordt per afnamepunt uiterlijk zestig dagen na het verlijden van de authentieke akte door de nieuwe eigenaar, erfpachter of opstalhouder ingediend bij het VEKA, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel is niet van toepassing als de melding meer dan zestig dagen na het verlijden van de authentieke akte is ingediend. De melding bevat al de volgende elementen:
a) een kopie van de authentieke akte;
b) de datum van het verlijden van de authentieke akte;
c) het afnamepunt waarop het gebouw is aangesloten of de gebouwen zijn aangesloten waarvoor het uitstel wordt gemeld, geïdentificeerd is of zijn door de EAN-code voor afname;
d) de gegevens van de nieuwe eigenaar, erfpachter of opstalhouder van het gebouw dat aangesloten is of de gebouwen die aangesloten zijn op het afnamepunt, die de melding indient. De melding wordt ingediend namens de eigenaars, erfpachters of opstalhouders die conform artikel 6.7.3, §1, in solidum ertoe gehouden zijn om aan de verplichting te voldoen;
e) de totale horizontale dakoppervlakte van het gebouw of de gebouwen waarop de authentieke akte betrekking heeft en waarvoor de melding wordt gedaan.
In afwijking van het tweede lid, 4°, wordt de melding van het uitstel uiterlijk zestig dagen na de inwerkingtreding van dit artikel bij het VEKA ingediend als de authentieke akte is verleden vóór de datum van inwerkingtreding van dit artikel, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel, vermeld in het eerste lid, is niet van toepassing voor gebouwen waarbij de authentieke aktes verleden zijn vóór de datum van inwerkingtreding van dit artikel als de volledige melding na zestig dagen na de inwerkingtreding van dit artikel wordt ingediend.
De melding, vermeld in het tweede lid, 4°, kan betrekking hebben op verschillende gebouwen als de gebouwen waarvoor de melding wordt ingediend, zijn aangesloten op hetzelfde afnamepunt.
De melding, vermeld in het tweede lid, 4°, kan door de indiener enkel worden ingetrokken binnen de termijn tegen dewelke de melding uiterlijk moet zijn ingediend conform het tweede lid, 4° of het derde lid.
```

### flemish-energy-decree-2010 p-9e19caa951e6b012c020bda2 (context by lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
§3. Bij de toepassing van het verstrengingspad, vermeld in artikel 6.7.8, §2, wordt rekening gehouden met:
1° voor de toepassing van het verstrengingspad vanaf 1 januari 2030 als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.8, §1, voor 1 januari 2030 ligt:
a) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen, voor het voldoen aan de verplichting in artikel 6.7.8, §1 en §2, eerste lid, 1°;
b) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen waaraan is bijgedragen via de participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid;
c) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 1, eerste lid, 1° tot en met 5°, om te voldoen aan de verplichting vermeld in paragraaf 1. De equivalentie wordt berekend conform paragraaf 1, derde lid;
d) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 2, eerste lid, 3° tot en met 7°, waaraan is bijgedragen via participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid en dat nog niet in rekening gebracht werd voor het voldoen aan de verplichting vermeld in artikel 6.7.8, §2, eerste lid, 1°. De equivalentie wordt berekend conform paragraaf 1, derde lid;
2° voor de toepassing van het verstrengingspad vanaf 1 januari 2035 als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.8, §1, voor 1 januari 2035 ligt:
a) het reëel in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen, voor het voldoen aan de verplichting in artikel 6.7.8, §1 en §2, eerste lid, 1° en 2°;
b) het in dienst genomen piekvermogen van de fotovoltaïsche zonnepanelen waaraan is bijgedragen via de participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid;
c) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 1, eerste lid, 1° tot en met 5°, om te voldoen aan de verplichting vermeld in paragraaf 1. De equivalentie wordt berekend conform paragraaf 1, derde lid;
d) het in dienst genomen equivalente nominaal vermogen van de hernieuwbare energietechnologie, vermeld in paragraaf 2, eerste lid, 3° tot en met 7°, waaraan is bijgedragen via participatieovereenkomsten overeenkomstig paragraaf 2, zevende lid en dat nog niet in rekening gebracht werd voor het voldoen aan de verplichtingen vermeld in artikel 6.7.8, §2, eerste lid, 1° en 2°. De equivalentie wordt berekend conform paragraaf 1, derde lid.
```

### flemish-energy-decree-2010 p-829ed911f692bebcb705ef0f (cited by lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
§1. Het VEKA kan, na aanvraag van de eigenaar, opstalhouder of erfpachter, uitstel verlenen voor gebouwen die volledig of gedeeltelijk zullen worden gesloopt en heropgebouwd of waarvan het dak volledig of gedeeltelijk zal worden vervangen. Het uitstel wordt verleend voor het geheel of een gedeelte van de horizontale dakoppervlakte van de gebouwen die volledig of gedeeltelijk worden gesloopt of waarvan het dak volledig of gedeeltelijk wordt vervangen. In zijn aanvraag toont de eigenaar, opstalhouder of erfpachter aan dat een of meer van de gebouwen volledig of gedeeltelijk worden gesloopt en heropgebouwd of dat een of meer van de daken volledig of gedeeltelijk worden vervangen. Binnen zestig dagen na de dag waarop het VEKA de voormelde aanvraag heeft ontvangen, brengt het VEKA de eigenaar, erfpachter of opstalhouder van de gebouwen op de hoogte van de beslissing over de vraag tot uitstel. Het uitstel gaat in vanaf de betekening van de beslissing en bedraagt vijf jaar. De werken die het voorwerp uitmaken van de aanvraag tot uitstel, mogen pas worden aangevat na de betekening van de beslissing.
In geval van volledige of gedeeltelijke sloop voor heropbouw legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk drie jaar na de betekening van de beslissing tot het verlenen van uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop voor aan het VEKA, voor zover een omgevingsvergunning voor sloop is vereist.
In geval van volledige of gedeeltelijke vervanging van het dak legt de eigenaar, erfpachter of opstalhouder van de gebouwen uiterlijk twee jaar na de betekening van de beslissing tot het verlenen van uitstel een getekende offerte voor dakvervanging voor aan het VEKA.
Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het eerste lid, vijfde zin, het tweede lid en het derde lid, als een omgevingsvergunning voor sloop vereist is.
```

### flemish-energy-decree-2010 p-94ef88f7259fac125f3fa6fb (cited by lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
§2. Bij een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw zijn artikel 6.7.8 en 6.7.9 niet van toepassing op het gedeelte van het dakoppervlak dat niet wordt heropgebouwd. De eigenaar, erfpachter of opstalhouder van de gebouwen, als vermeld in artikel 6.7.7, maakt in dat geval melding van de sloop zonder heropbouw bij het VEKA.
In geval van een volledige of gedeeltelijke sloop van een gebouw zonder heropbouw legt de publieke organisatie die eigenaar, erfpachter of opstalhouder is van het gebouw, aan het VEKA uiterlijk drie jaar nadat de geplande sloop is gemeld, een omgevingsvergunning voor stedenbouwkundige handelingen voor de sloop voor, voor zover een omgevingsvergunning voor sloop is vereist. De uitzondering vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw dat volledig of gedeeltelijk gesloopt wordt zonder heropbouw, de omgevingsvergunning voor stedenbouwkundige handelingen voor de sloop niet binnen drie jaar na de melding aan het VEKA bezorgt, voor zover een omgevingsvergunning voor sloop is vereist. De uitzondering vervalt ook als de sloop niet is uitgevoerd binnen vijf jaar na de melding van de geplande sloop.
Een beroep bij een administratief rechtscollege over de omgevingsvergunning voor sloop, vermeld in het tweede lid, schorst de termijnen, vermeld in het tweede lid, als een omgevingsvergunning voor sloop vereist is.
§2/1. Voor een gebouw dat is aangesloten of de gebouwen die zijn aangesloten op een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.8, §1, eerste lid, valt, is uitstel van toepassing op de horizontale dakoppervlakte na het voorleggen van een authentieke akte of authentieke aktes bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht voor het gebouw.
Het uitstel, vermeld in het eerste lid, is alleen van toepassing als al de volgende voorwaarden zijn vervuld:
1° de authentieke akte bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht is verleden binnen een periode van twaalf maanden vóór een van de volgende data:
a) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.8, §2, eerste lid, 1°, moet worden voldaan;
b) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.8, §2, eerste lid, 2°, moet worden voldaan;
c) de datum waarop voor het afnamepunt voor het eerst aan de verplichting, vermeld in artikel 6.7.8, §2, eerste lid, 3°, moet worden voldaan;
2° op het moment van het verlijden van de authentieke akte is het gebouw aangesloten op een afnamepunt dat onder het toepassingsgebied valt van de verplichting, vermeld in artikel 6.7.8, §1, eerste lid;
3° de nieuwe eigenaar, erfpachter of opstalhouder van het gebouw is op het moment van het verlijden van de authentieke akte nog geen eigenaar, erfpachter of opstalhouder van een gebouw dat is aangesloten op hetzelfde afnamepunt;
4° de volledige melding wordt per afnamepunt uiterlijk zestig dagen na het verlijden van de authentieke akte door de nieuwe eigenaar, erfpachter of opstalhouder ingediend bij het VEKA, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel is niet van toepassing als de melding meer dan zestig dagen na het verlijden van de authentieke akte is ingediend. De melding bevat al de volgende elementen:
a) een kopie van de authentieke akte;
b) de datum van het verlijden van de authentieke akte;
c) het afnamepunt waarop het gebouw is aangesloten of de gebouwen zijn aangesloten waarvoor het uitstel wordt gemeld, geïdentificeerd is of zijn door de EAN-code voor afname;
d) de gegevens van de nieuwe eigenaar, erfpachter of opstalhouder van het gebouw dat is of de gebouwen die zijn aangesloten op het afnamepunt, die de melding indient. De melding wordt ingediend namens de eigenaars, erfpachters of opstalhouders die conform artikel 6.7.8, §1, in solidum ertoe gehouden zijn om aan de verplichting te voldoen;
e) de totale horizontale dakoppervlakte van het gebouw of de gebouwen waarop de authentieke akte betrekking heeft en waarvoor de melding wordt gedaan.
In afwijking van het tweede lid, 4°, wordt de melding van het uitstel uiterlijk zestig dagen na de inwerkingtreding van dit artikel bij het VEKA ingediend als de authentieke akte is verleden vóórde datum van inwerkingtreding van dit artikel, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel, vermeld in het eerste lid, is niet van toepassing voor gebouwen waarbij de authentieke akten verleden zijn vóór de datum van inwerkingtreding van dit artikel als de volledige melding na zestig dagen na de inwerkingtreding van dit artikel wordt ingediend.
De melding, vermeld in het tweede lid, 4°, kan betrekking hebben op verschillende gebouwen als de gebouwen waarvoor de melding wordt ingediend, zijn aangesloten op hetzelfde afnamepunt.
De melding, vermeld in het tweede lid, 4°, kan door de indiener enkel worden ingetrokken binnen de termijn tegen dewelke de melding uiterlijk moet zijn ingediend conform het tweede lid, 4° of het derde lid.
```

### flemish-energy-decree-2010 p-ede52e90e3340a2fd650a4f0 (context by lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
Het uitstel, vermeld in het eerste lid, geldt voor de periode die begint vanaf de datum van het verlijden van de authentieke akte en loopt tot en met twee jaar na de datum waarop de authentieke akte is verleden.
Het uitstel geldt niet voor verplichtingen die ingevolge artikel 6.7.3 op het moment van het verlijden van de authentieke akte reeds op het gebouw gelden.
§2/2. Voor een gebouw dat is aangesloten of gebouwen die zijn aangesloten op een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.3, §1, eerste lid valt, is uitstel van toepassing op de horizontale dakoppervlakte van het gebouw of de gebouwen als de eigenaar, erfpachter of opstalhouder van dat gebouw, zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of in een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V, van het Wetboek van economisch recht.
Het uitstel, vermeld in het eerste lid, is alleen van toepassing als al de volgende voorwaarden zijn vervuld:
1° er is voor de eigenaar, erfpachter of opstalhouder een aangifte tot faillietverklaring als vermeld in artikel XX.100 van het Wetboek van economisch recht, of een verzoekschrift tot gerechtelijke reorganisatie als vermeld in artikel XX.41 van het Wetboek van economisch recht, ingediend;
2° de procedure van het faillissement of de gerechtelijke reorganisatie is door de rechtbank geopend;
3° de volledige melding wordt per afnamepunt uiterlijk zestig dagen na het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie door de eigenaar, erfpachter of opstalhouder, vermeld in 1°, ingediend bij het VEKA, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel is niet van toepassing als de melding na zestig dagen wordt ingediend. De melding bevat al de volgende elementen:
a) een kopie en de datum van het vonnis van de opening van het faillissement of het vonnis van de opening van de procedure van gerechtelijke reorganisatie;
b) het afnamepunt waarvoor het uitstel wordt gemeld, dat geïdentificeerd is door de EAN-code voor afname;
c) de gegevens van de eigenaar, erfpachter of opstalhouder van het gebouw dat is aangesloten of de gebouwen die zijn aangesloten op het afnamepunt, die de melding indient. De melding wordt ingediend namens de eigenaars, erfpachters of opstalhouders die conform artikel 6.7.3, §1, in solidum ertoe gehouden zijn om aan de verplichting te voldoen;
d) de totale horizontale dakoppervlakte van het gebouw of de gebouwen van de eigenaar, erfpachter of opstalhouder, vermeld in punt 1°, waarvoor de melding wordt ingediend;
4° voor het afnamepunt en de eigenaar, erfpachter of opstalhouder, vermeld in punt, 3°, c), werd nog geen melding tot uitstel bij het VEKA ingediend conform deze paragraaf.
In afwijking van het tweede lid, 3°, wordt de melding van het uitstel uiterlijk zestig dagen na de inwerkingtreding van dit artikel bij het VEKA ingediend als het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie is uitgesproken vóórde datum van inwerkingtreding van dit artikel, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel, vermeld in het eerste lid, is niet van toepassing als het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie is uitsproken vóór de datum van inwerkingtreding van dit artikel en de volledige melding na zestig dagen na de inwerkingtreding van dit artikel wordt ingediend.
De melding vermeld in het tweede lid, 3°, kan door de indiener enkel worden ingetrokken binnen de termijn tegen dewelke de melding uiterlijk moet zijn ingediend conform het tweede lid, 3° of het derde lid.
De melding, vermeld in het tweede lid, 3°, kan betrekking hebben op verschillende gebouwen als de gebouwen waarvoor de melding wordt ingediend, zijn aangesloten op hetzelfde afnamepunt.
Het uitstel, vermeld in het eerste lid, geldt voor vijf jaar vanaf de volgende datum:
1° in het kader van een procedure van faillissement, de datum van het vonnis van de opening van het faillissement, vermeld in het tweede lid, 2°;
2° in het kader van een procedure van gerechtelijke reorganisatie, de datum van het vonnis tot opening van een procedure van gerechtelijke reorganisatie, vermeld in het tweede lid, 2°.
Het uitstel, vermeld in het eerste lid, is van toepassing op de eigenaars, erfpachters en opstalhouders van gebouwen die zijn aangesloten op het afnamepunt waarvoor melding wordt gedaan, die in solidum ertoe gehouden zijn aan de verplichting, vermeld in artikel 6.7.3, §1, te voldoen.
§2/3. Voor een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.3, §1, eerste lid, valt, is uitstel van toepassing op de verplichting, vermeld in artikel 6.7.3, §1, eerste lid, nadat aan het VEKA een beroep is voorgelegd dat is ingesteld bij de Raad voor Vergunningsbetwistingen tegen een definitieve beslissing over de omgevingsvergunning of omgevingsvergunningen voor de plaatsing van een installatie of installaties om aan die verplichting te voldoen.
```

### flemish-energy-decree-2010 p-853e4a6fec33740ad3118db2 (context by lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b)

```text
Het uitstel, vermeld in het eerste lid, geldt voor de periode die begint vanaf de datum van het verlijden van de authentieke akte en loopt tot en met twee jaar na de datum waarop de authentieke akte is verleden.
Het uitstel geldt niet voor verplichtingen die ingevolge artikel 6.7.8 op het moment van het verlijden van de authentieke akte reeds op het gebouw gelden.
§2/2. Voor een gebouw dat is aangesloten of gebouwen die zijn aangesloten op een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.8, §1, eerste lid valt, is uitstel van toepassing op de horizontale dakoppervlakte van het gebouw of de gebouwen als de eigenaar, erfpachter of opstalhouder van dat gebouw, zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of in een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V, van het Wetboek van economisch recht.
Het uitstel, vermeld in het eerste lid, is alleen van toepassing als al de volgende voorwaarden zijn vervuld:
1° er is voor de eigenaar, erfpachter of opstalhouder een aangifte tot faillietverklaring, als vermeld in artikel XX.100 van het Wetboek van economisch recht of een verzoekschrift tot gerechtelijke reorganisatie als vermeld in artikel XX.41 van het Wetboek van economisch recht, ingediend;
2° de procedure van het faillissement of de gerechtelijke reorganisatie is door de rechtbank geopend;
3° de volledige melding wordt per afnamepunt uiterlijk zestig dagen na het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie door de eigenaar, erfpachter of opstalhouder, vermeld in 1°, ingediend bij het VEKA, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel is niet van toepassing als de melding na zestig dagen wordt ingediend. De melding bevat al de volgende elementen:
a) een kopie en de datum van het vonnis van de opening van het faillissement of het vonnis van de opening van de procedure van gerechtelijke reorganisatie;
b) het afnamepunt waarvoor het uitstel wordt gemeld, geïdentificeerd door de EAN-code voor afname;
c) de gegevens van de eigenaar, erfpachter of opstalhouder van het gebouw dat is aangesloten of de gebouwen die zijn aangesloten op het afnamepunt, die de melding indient. De melding wordt ingediend namens de eigenaars, erfpachters of opstalhouders die conform artikel 6.7.8, §1, in solidum ertoe gehouden zijn om aan de verplichting te voldoen;
d) de totale horizontale dakoppervlakte van het gebouw of de gebouwen van de eigenaar, erfpachter of opstalhouder, vermeld in punt 1°, waarvoor de melding wordt ingediend;
4° voor het afnamepunt en de eigenaar, erfpachter of opstalhouder, vermeld in punt 3°, c), werd nog geen melding tot uitstel bij het VEKA ingediend conform deze paragraaf.
In afwijking van het tweede lid, 3°, wordt de melding van het uitstel uiterlijk zestig dagen na de inwerkingtreding van dit artikel bij het VEKA ingediend als het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie is uitgesproken vóór de datum van inwerkingtreding van dit artikel, met een elektronisch formulier dat het VEKA ter beschikking stelt. Het uitstel, vermeld in het eerste lid, is niet van toepassing als het vonnis tot opening van het faillissement of de procedure van gerechtelijke reorganisatie is uitsproken vóór de datum van inwerkingtreding van dit artikel en de volledige melding na zestig dagen na de inwerkingtreding van dit artikel wordt ingediend.
De melding vermeld in het tweede lid, 3°, kan door de indiener enkel worden ingetrokken binnen de termijn tegen dewelke de melding uiterlijk moet zijn ingediend conform het tweede lid, 3° of het derde lid.
De melding, vermeld in het tweede lid, 3°, kan betrekking hebben op verschillende gebouwen als de gebouwen waarvoor de melding wordt ingediend, zijn aangesloten op hetzelfde afnamepunt.
Het uitstel, vermeld in het eerste lid, geldt voor vijf jaar vanaf de volgende datum:
1° in het kader van een procedure van faillissement, de datum van het vonnis van de opening van het faillissement, vermeld in het tweede lid, 2°;
2° in het kader van een procedure van gerechtelijke reorganisatie, de datum van het vonnis tot opening van een procedure van gerechtelijke reorganisatie, vermeld in het tweede lid, 2°.
Het uitstel, vermeld in het eerste lid, is van toepassing op de eigenaars, erfpachters en opstalhouders van gebouwen die zijn aangesloten op het afnamepunt waarvoor melding wordt gedaan, die in solidum ertoe gehouden zijn aan de verplichting, vermeld in artikel 6.7.8, §1, te voldoen.
§2/3. Voor een afnamepunt dat onder de verplichting, vermeld in artikel 6.7.8, §1, eerste lid, valt, is uitstel van toepassing op de verplichting, vermeld in artikel 6.7.8, §1, eerste lid, nadat aan het VEKA een beroep is voorgelegd dat is ingesteld bij de Raad voor Vergunningsbetwistingen tegen een definitieve beslissing over de omgevingsvergunning of omgevingsvergunningen voor de plaatsing van een installatie of installaties om aan die verplichting te voldoen.
```

### flemish-nonresidential-renovation-obligation p-206f4c5b61a9c6a9f64ab63a (cited by lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2, lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor niet-residentiële gebouwen
Renovatieverplichting voor niet-residentiële gebouwen
De renovatieverplichting die sinds 1 januari 2022 geldt, is een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 6 jaar na verkoop en andere overdrachten verplicht aan een aantal energiebesparende maatregelen voldoen, en een minimaal energielabel behalen. Deze termijn van 6 jaar is ook van toepassing op alle lopende overdrachten sinds 1 januari 2022.
Eigenaars van kleine niet-residentiële gebouweenheden (vb. bakker, restaurant, B&B,...) kunnen kiezen voor een aangepast traject, met de renovatieverplichting voor kleine niet-residentiële gebouwen, het energieprestatiecertificaat voor kleine niet-residentiële gebouweenheden (kNR) en het langetermijnpad dat daarbij hoort. Dat traject is afgestemd op de typische eigenschappen en noden van deze eenheden.
De renovatieplicht bestaat uit twee onderdelen, en aan beide moet worden voldaan binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht:
een minimaal maatregelenpakket
een minimaal te behalen energielabel.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Minimaal maatregelenpakket
Dakisolatie
Als voor dakisolatie de minimale R-waarde van 0,75 m²K/W niet gehaald wordt, moet dakisolatie met een maximale U-waarde van 0,24 W/m²K geplaatst worden.
De keuze voor dakisolatie is geïnspireerd op de dakisolatienorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen.
Beglazing
Als enkel glas aanwezig is, moet u dat vervangen door beglazing met een maximale U-waarde van 1 W/m²K.
De keuze voor isolerende beglazing is geïnspireerd op de dubbelglasnorm. Die norm geldt al langer voor woningen om een minimale woonkwaliteit te garanderen en de energievraag terug te dringen.
Verwarming
Alle centrale opwekkers voor ruimteverwarming die ouder zijn dan 15 jaar moeten vervangen worden, tenzij u kunt aantonen dat de installatie aan de minimale installatie-eisen voor renovatie voldoet.
Als er een aardgasnet aanwezig is in de straat, mag een stookolieketel niet vervangen worden door een nieuwe stookolieketel.
Met deze maatregelen verbeteren we de efficiëntie en verminderen we de CO2-uitstoot van de verwarmingsinstallatie.
Koeling
```

### flemish-nonresidential-renovation-obligation p-d0a5296982089445b01b5c63 (cited by lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2, lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
Alle koelinstallaties die ouder zijn dan 15 jaar en gebruik maken van koelmiddelen op basis van ozonafbrekende stoffen of koelmiddelen met een GWP-waarde van 2500 of hoger, moeten vervangen worden door koelinstallaties die geen gebruik maken van die schadelijke koelmiddelen.
Daarmee bouwen we verder op Europese regelgeving, namelijk het verbod op het gebruik van koelmiddelen op basis van ozonlaagafbrekende stoffen in nieuwe koelinstallaties sinds 2004. En het verbod op het vullen van koelinstallaties op basis van diezelfde stoffen sinds 2015.
Het minimale maatregelenpakket geldt enkel voor de individuele onderdelen van de gebouweenheid die overgedragen wordt. Onderdelen van gebouweenheden die niet overdragen worden of collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) moeten niet aangepakt worden.
Minimaal energielabel
Naast het minimale maatregelenpakket moet de gebouweenheid binnen de 6 jaar na verkoop (en andere overdrachten (open definitie) ), erfpacht en opstalrecht, een minimaal aandeel hernieuwbare energie van 5% (of label E) behalen. Het label moet worden aangetoond met een energieprestatiecertificaat voor niet-residentiële gebouwen.
Als eigenaar kunt u zelf beslissen welke extra maatregelen u neemt om het energielabel te behalen. Op die manier bepaalt u zelf welke maatregelen het meest kostenefficiënt zijn of het best passen bij de energetische renovatie van uw pand. Niet-residentiële gebouwen hebben immers uiteenlopende kenmerken en verschillen sterk in gebruik: niet alle isolatiemaatregelen of installatietechnieken zijn even efficiënt voor elk gebouw.
De labelverplichting geldt enkel als de gebouweenheid deel uitmaakt van een niet-residentieel gebouw dat in totaliteit verkocht wordt.
Tijdlijn van verplichtingen
De verplichting om over een EPC NR te beschikken, zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/12023
EPC NR verplicht bij verkoop, bij erfpacht, bij opstalrecht en verhuur
Tussen 1 januari 2023 tot 30 april 2023 moest een niet-residentiële gebouweenheid bij verkoop, bij erfpacht, bij opstalrecht of bij het afsluiten van een nieuw huurcontract verplicht over een EPC NR beschikken.
Stap 1/52023
EPC NR verplicht bij alle verkoop, ruil, schenking of inbreng in een rechtspersoon en verhuur
Op het moment dat de gebouweenheid wordt aangeboden voor bijvoorbeeld verkoop of verhuur, moet het EPC NR beschikbaar zijn.
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
uitzonderingen gelden voor:
tijdelijke constructies (minder dan 2 jaar in gebruik)
kleine alleenstaande gebouweenheden met bruikbare vloeroppervlakte kleiner dan 50 m².
```

### flemish-nonresidential-renovation-obligation p-a9214ca26b4ce482ab2913d6 (cited by lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2, lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle grote niet-residentiële gebouweenheden in publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het huidige EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Uitzondering voor kleine niet-residentiële publieke gebouwen: om aan de uithangplicht te voldoen, kan tot uiterlijk 1 januari 2025 een EPC Publiek gebruikt worden, op voorwaarde dat de metingen opgestart zijn voor 1 januari 2023 en dat het EPC uiterlijk op 1 februari 2024 werd ingediend. Nadien kan enkel nog een EPC kNR of een EPC NR gebruikt worden.
Stap 1/12025
EPC NR verplicht voor alle grote niet-residentiële gebouweenheid (met een vloeroppervlakte groter dan 1000 m²)
Vanaf 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouwen
Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal Label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-verplichting (bovenstaande puntjes 2024, 2025 en 2026, 2028 en 2030). Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023). Bij elke verkoop, ruil, schenking of inbreng in een rechtspersoon blijft een EPC NR nodig.
Voorbeelden:
u verkoopt in 2024 een niet-residentieel gebouw: u zal op het moment dat het gebouw te koop wordt aangeboden een EPC NR moeten hebben en op het moment van overdracht zal het EPC NR aan de koper overhandigd moeten worden.
```

### flemish-nonresidential-renovation-obligation p-8631ffa049d7bd30de2feea5 (context by lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2)

```text
verplichting
geldt niet
Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1 over het recht van opstal en erfpacht.
Inbreng of overdracht van
een bedrijfstak of algemeenheid
Renovatie-
verplichting
geldt wel
Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting.
Erfenis Renovatie-
verplichting
geldt niet
Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis.
Let wel, een erfenis zal er niet voor zorgen dat een lopende renovatieverplichting komt te vervallen. Vindt een erfenis plaats tijdens de 6-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
Fusie of opslorping Renovatie-
verplichting
geldt niet Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing.
(Partiële) splitsing Renovatie-
verplichting
```

### flemish-nonresidential-renovation-obligation p-0b622a04a81e93b2c3818fe5 (cited by lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2)

```text
geldt niet
Bij een splitsing is de renovatieverplichting niet van toepassing.
De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1.
‘Share Deal’ Renovatie-
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Bijzondere situaties
Wat als er slechts één niet-residentiële gebouweenheid in een gebouw verkocht wordt?
De renovatieverplichting blijft beperkt tot de onderdelen van de gebouweenheid (open definitie) die overgedragen worden.
Renovatiemaatregelen worden om praktische en bouwtechnische redenen echter eerder op gebouwniveau genomen dan op gebouweenheidsniveau. Bijvoorbeeld: het plaatsen van dakisolatie of het vervangen van een collectieve verwarmingsinstallatie.
Minimaal maatregelenpakket
Voor het minimale maatregelenpakket betekent dit dat de gebouweenheden die niet overgedragen worden en de collectieve delen (vb. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) niet aan de renovatieverplichting voor niet-residentiële gebouwen moeten voldoen.
Minimaal energielabel
Voor het minimale energielabel betekent dat:
Als een individuele eenheid die deel uitmaakt van een groter gebouw overgedragen wordt, moet die niet voldoen aan het minimale energielabel C (voor kleine niet-residentiële gebouwen) maar wel minimaal energielabel D behalen binnen de 6 jaar na overdracht. Voor het minimumaandeel hernieuwbare energie van 5% (voor grote niet-residentiële gebouwen) geldt een volledige vrijstelling.
Eenheden die samen een volledig niet-residentieel gebouw vormen én in totaliteit overgedragen worden, moeten aan het minimale energielabel of het minimale aandeel hernieuwbare energie voldoen.
Wat als er ook andere dan niet-residentiële gebouweenheden (vb. industrie) voorkomen?
```

### flemish-nonresidential-renovation-obligation p-e8925d7d1da59dd9e835164c (context by lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2)

```text
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten.
De gebouweenheid valt onder het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen, als de gebouweenheid een niet-residentiële hoofdbestemming heeft.
Wanneer is de hoofdbestemming ‘niet-residentieel’?
Wat de hoofdbestemming is van een gebouweenheid, hangt af van de oppervlakte die de verschillende functies innemen binnen de gebouweenheid.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming van de gebouweenheid gelijkgesteld wordt aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel in de bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming van de gebouweenheid niet-residentieel.
Voorbeelden
Voorbeeld van gebouweenheid met als verdeling van de bruikbare vloeroppervlakte: Moet deze gebouweenheid voldoen aan de renovatieverplichting?
25% heeft de bestemming ‘niet-residentieel’
75% heeft de bestemming ‘industrie’ Nee.
De hoofdbestemming van de gebouweenheid is ‘industrie’, want meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid heeft een industriële bestemming.
55% heeft de bestemming ‘niet-residentieel’
45% heeft de bestemming ‘wonen’ Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële bestemming beslaat de grootste oppervlakte.
35% heeft de bestemming ‘niet-residentieel’
65% heeft de bestemming ‘industrie’
Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte.
50% heeft de bestemming ‘niet-residentieel’
50% heeft de bestemming ‘wonen’ Ja.
```

### flemish-energy-decree-2010 p-9ac43d1d3c75426d279a6a0b (cited by lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2)

```text
§3. In afwijking van paragraaf 2 kunnen kleine niet-residentiële eenheden als vermeld in paragraaf 2, er ook voor kiezen om vanaf 1 januari 2023 te voldoen aan de verplichting, vermeld in paragraaf 4, die wordt opgelegd aan grote niet-residentiële eenheden.
```

### flemish-energy-decree-2010 p-4c699504935b8857f61e03d0 (cited by lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2)

```text
§4. Naast de verplichtingen vermeld in paragraaf 1 behalen grote niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop in totaliteit een recht van erfpacht of opstal wordt gevestigd of overgedragen en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een minimaal aandeel hernieuwbare energie van 5%.
§4/1. In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het samengevoegde gebouw of gebouweenheid, met behoud van de toepassing van de paragrafen 1, 2, 3, 4 en 5, artikel 9.3.2 en artikel 9.3.3, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle opgesplitste gebouwen of gebouweenheden, met behoud van de toepassing van paragrafen 1 tot en met 4 en paragraaf 5, de vooropgestelde eisen, vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-883972d4fd90e42815fdae35 (cited by lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2)

```text
1. Algemeen
Sinds 1 januari 2022 moeten alle niet-residentiële gebouwen en eenheden binnen de vijf jaar na het verlijden van de akte voor overdracht in volle eigendom, het vestigen of overdragen van een recht van opstal of van een erfpacht, voldoen aan vier energetische renovatiemaatregelen (i.e. dakisolatie, beglazing, centrale warmte-opwekkers voor ruimteverwarming en koelinstallaties). Bijkomend moet een minimale energieprestatie behaald worden binnen de vijf jaar na het verlijden van de authentieke akte. De invulling van deze verplichting verschilt voor kleine en grote niet-residentiële gebouw(eenheden). Kleine niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen met een akte verleden vanaf 1 januari 2022 moeten daarnaast ook een energieprestatielabel C halen. Kleine niet-residentiële eenheden in gebouwen die niet in totaliteit worden overgedragen vanaf 1 januari 2023, moeten binnen vijf jaar na overdracht minimaal energieprestatielabel D behalen. Grote niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen waarbij de akte wordt verleden vanaf 1 januari 2023, moeten bijkomend voldoen aan een minimaal aandeel hernieuwbare energie van 5%.
Bijkomend treedt vanaf 1 januari 2023 de renovatieverplichting voor residentiële gebouwen in werking. De residentiële gebouwen die notarieel worden overgedragen in volle eigendom of waarop een vestiging of overdracht gebeurt van een recht van opstal of van een erfpacht, moeten binnen de vijf jaar na het verlijden van de akte minimaal energieprestatielabel D behalen.
Deze omzendbrief geeft meer duiding bij de draagwijdte van het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen. De renovatieverplichting voor residentiële gebouwen treedt vanaf 1 januari 2023 in werking. Vanaf die datum wordt Omzendbrief OMG/VEKA 2021/1 van 17 december 2021 opgeheven.
2. Toepassingsgebied
Deze omzendbrief is van toepassing op alle gebouwen en gebouweenheden die tot het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen behoren.
Wat betreft de instanties behorende tot de Vlaamse overheid en instanties waarop de Vlaamse overheid controle uitoefent, kan het gaan om gebouwen of gebouweenheden van:
- De Vlaamse overheid
o Het Vlaams Parlement en autonome diensten onder toezicht van het Vlaams Parlement
o De Vlaamse Regering
o De Vlaamse administratie, zoals bepaald in artikel I.3, 2° van het Bestuursdecreet
o Provinciegouverneurs en arrondissementscommissarissen
o De Vlaamse openbare instellingen opgesomd in artikel I.3, 4° van het Bestuursdecreet
o De Vlaamse adviesorganen zoals bepaald in artikel I.3, 3° van het Bestuursdecreet
o De Vlaamse administratieve rechtscolleges
- De lokale overheden
o Gemeenten
o Districten
o Provincies
o Openbare centra voor maatschappelijk welzijn
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-e5d0a6be45e5193416b10c54 (context by lk-c7c0c39d-92e9-435c-916d-a82f4d9a4dc2)

```text
o Samenwerkingsvormen
o Intergemeentelijke onderwijsverenigingen
o Welzijnsverenigingen
o Autonome verzorgingsinstellingen
o Verzelfstandigde agentschappen opgericht door een provincie of gemeente
o Polders en wateringen
o Besturen van erkende kerk- of geloofsgemeenschappen van erkende erediensten
- Andere instellingen met een publieke taak die voldoen aan al de kenmerken vermeld in artikel I.3, 6° van het Bestuursdecreet.
3. Onderwerp
In artikel 9.3.1 en artikel 9.3.4 van het Energiebesluit wordt het toepassingsgebied van de renovatieverplichtingen voor residentiële gebouwen en niet-residentiële gebouwen omschreven als “het verlijden van de authentieke akte bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht”. Deze Omzendbrief handelt over de draagwijdte van de begrippen ‘recht van opstal’ en ‘erfpacht’ binnen het toepassingsgebied van de renovatieverplichting voor residentiële gebouwen en niet-residentiële gebouwen. Daarnaast wordt ook meer duiding gegeven hoe omgegaan moet worden met de renovatieverplichting voor niet-residentiële gebouwen in geval van een ‘partiële splitsing’. Voor de ‘fusie’, ‘overneming’ en ‘splitsing’ wordt in het Energiedecreet al omschreven dat deze buiten het toepassingsgebied van de renovatieverplichting vallen.
3.1 Recht van opstal en erfpacht
Bij het nieuw vestigen van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid tussen verschillende partijen, valt het residentieel of niet-residentieel gebouw of de gebouweenheid binnen het toepassingsgebied van de renovatieverplichting.
Bij de overdracht van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid aan een derde partij, valt het residentieel of niet-residentieel gebouw of de gebouweenheid eveneens binnen het toepassingsgebied van de renovatieverplichting.
Wanneer een reeds bestaand(e) recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid louter wordt verlengd tussen dezelfde partijen, valt dit gebouw niet binnen het toepassingsgebied van de renovatieverplichting. Artikel 9.3.1 en 9.3.4 van het Energiebesluit bepalen namelijk dat bij het “vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht” het gebouw binnen het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen valt. Een verlenging van een bestaand(e) recht van opstal of erfpacht kan hierbij niet beschouwd worden als het “vestigen” van een recht van opstal of erfpacht. Op deze wijze wordt ook vermeden dat gebouwen die geen overgang van de zakelijke rechten van de ene partij naar de andere partij doormaken, onderworpen worden aan een renovatieverplichting.
3.2 Partiële splitsing
Een splitsing wordt door het Energiedecreet uitgesloten van het toepassingsgebied van de renovatieverplichting. De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen gelijkgesteld aan een splitsing. Hieruit volgt dat ook de partiële splitsing niet tot het toepassingsgebied van de renovatieverplichting behoort.
4. Inwerkingtreding
Deze omzendbrief heeft uitwerking met ingang van 1 januari 2023.
```

### flemish-nonresidential-energy-guidance p-7a080dff007baf40de1a3cb0 (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511, lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Gedaan met laden. U bevindt zich op: Regelgeving voor niet-residentiële gebouwen Wat is het EPC NR?
Regelgeving voor niet-residentiële gebouwen
Voor niet-residentiële gebouwen streeft Vlaanderen naar koolstofneutraliteit tegen 2050. Om dat doel te bereiken zijn verplichtingen ingevoerd die grondige renovaties noodzakelijk maken. De verplichtingen en maatregelen voor niet-residentiële gebouwen gelden per gebouweenheid.
Verplichtingen
Er gelden meerdere verplichtingen voor niet-residentiële gebouwen.
EPC-plicht
De EPC-plicht houdt in dat er een EPC NR aanwezig moet zijn. De verplichting geldt voor eigenaars van gebouweenheden die als hoofdbestemming ‘niet-residentieel’ hebben.
De verplichting zal stap voor stap verscherpen tot elke grote niet-residentiële gebouweenheid in 2026 over een EPC beschikt, ook zonder dat het overgedragen of verhuurd wordt.
De overheid en publieke organisaties hebben een voorbeeldfunctie en zet daarom enkele stappen al vroeger.
Stap 1/52023
EPC NR verplicht bij notariële overdrachten en verhuur
De aanwezigheid van een EPC NR is verplicht bij verhuur en bij alle vormen van notariële overdracht in volle eigendom (open definitie) (bijv. verkoop)
Bij het te koop en te huur stellen, moeten een aantal elementen uit het EPC vermeld worden in advertenties of bekendmakingen waarin de gebouweenheid te koop of te huur wordt aangeboden. De verplichte vermelding van EPC-gegevens in advertenties geldt voor eigenaars, maar evenzeer voor makelaars, notarissen…
Op het moment van de overdracht (uiterlijk op de datum van het verlijden van de akte of het vestigen van het opstalrecht of de erfpacht), moet het EPC NR aan de nieuwe eigenaar of nieuwe huurder bezorgd zijn.
Let op: deze verplichting geldt enkel als een volledige gebouweenheid wordt verkocht, overgedragen of verhuurd. Als slechts een deel van een gebouweenheid verhuurd wordt (bv. een kleine kantoorruimte in een kantoorgebouw) moet geen EPC NR worden opgemaakt.
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle gebouweenheden van publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Stap 1/12025
```

### flemish-nonresidential-energy-guidance p-0d44efd78f554f65197013ac (cited by lk-c8fc7cc6-3b58-4232-8088-fde52a529511, lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
EPC NR verplicht voor alle niet-residentiële gebouweenheden groter dan 1000m²
Sinds 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouweenheden
Sinds 1 januari 2026 moet elke grote niet-residentiële gebouweenheid over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Minimale labelplicht
De minimale labelplicht houdt in dat gebouweenheden een minimaal energielabel moeten behalen en dat kunnen aantonen met een EPC NR.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Renovatieverplichting
De renovatieverplichting die sinds 1 januari 2022 geldt, was een eerste stap richting de langetermijndoelstelling (koolstofneutraliteit). Zo moet elke niet-residentiële gebouweenheid binnen de 5 jaar na verkoop en andere overdrachten, en bij erfpacht en opstalrecht, verplicht aan een aantal energiebesparende maatregelen voldoen. De verplichting bestaat uit twee onderdelen: een minimaal maatregelenpakket en een minimaal te behalen energielabel. Aan beiden moet worden voldaan.
Uit het EPC NR kunt u afleiden welke aanpassingen nodig zijn om te voldoen aan de renovatieverplichting.
Gebouwautomatisering- en controlesysteem
Niet-residentiële gebouwen met een verwarmingssysteem en/of een airconditioningsysteem van meer dan 290 kW, moeten uiterlijk op 31 december 2025 over een gebouwautomatisering en -controlesysteem beschikken.
Uitzonderingen
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-plicht (aanwezigheid EPC en minimaal label). Gebouwen waarvoor een sloopvergunning werd verleend, krijgen een vrijstelling van deze verplichtingen. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen vijf jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht. Bij alle notariële overdrachten blijft een EPC NR nodig.
```

### flemish-nonresidential-energy-guidance p-8371c6e7206c456ee5682a9b (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511, lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Er is geen uitzondering voorzien op de algemene EPC-plicht voor beschermde gebouwen. Dus ook voor gebouwen die beschermd zijn (monument, stads- dorpsgezicht,...) moet een EPC NR worden opgemaakt.
Nieuwbouweenheden
Nieuwe eenheden met een geldig EPC Bouw kunnen dat EPC Bouw gebruiken om te voldoen aan de EPC-verplichting.
Merk op: een eenheid die voldoet aan de nieuwbouweisen, voldoet niet automatisch aan het minimale label voor het EPC NR. Dat laatste kan immers alleen aangetoond worden op basis van gebruiksgegevens, welke voor een nieuw gebouw niet bekend zijn.
Geldigheid
Een EPC van een niet-residentiële gebouweenheid is maximaal 5 jaar geldig.
Het EPC NR vervalt:
als de gebouweenheid van bestemming verandert (bijvoorbeeld van niet-residentieel naar wonen of industrie)
als een nieuw EPC wordt ingediend.
Regelgeving
Energiebesluit - Titel IX, Hoofdstuk II, Afdeling IIopent in nieuw venster
Energiebesluit - Titel IX, Hoofdstuk II, Afdeling II Energiebesluit - Titel IX, Hoofdstuk II, Afdeling II
Blijf op de hoogte
Schrijf u in op de EPC-nieuwsbrief
EPC-nieuwsbrieven
Info per energiedeskundige
Energiedeskundige type A
Energiedeskundige type D
Snel naar
EPC-regelgeving
```

### flemish-nonresidential-renovation-obligation p-449b15b4d242690870e003f8 (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
u bezit een niet-residentieel gebouw van 1800 m²: voor 1 januari 2025 moet u een EPC NR laten opmaken (algemene verplichting tot het hebben van een EPC NR). Tenzij het gebouw wordt gesloopt en er een sloopvergunning werd verleend. In dat geval moet u geen EPC NR laten opmaken.
u verkoopt in 2026 een niet-residentieel gebouw van 600 m²: uw gebouw beschikt al over een EPC NR (algemene verplichting voor het hebben van een EPC NR).
Nieuwbouweenheden
Nieuwe eenheden met een geldig EPC Bouw kunnen dat EPC Bouw gebruiken om te voldoen aan de EPC-verplichting. Merk op: een eenheid die voldoet aan de nieuwbouweisen, voldoet niet automatisch aan het minimale label voor het EPC NR. Dat laatste kan immers alleen aangetoond worden op basis van gebruiksgegevens, welke voor een nieuw gebouw niet bekend zijn.
Financiële steun
Er zijn heel wat maatregelen om financieel te steunen bij de renovatie:
Subsidies aan ondernemingen voor energiebesparende maatregelen
Subsidies aan ondernemingen voor energiebesparende maatregelenSubsidies aan ondernemingen voor energiebesparende maatregelen
Overzicht van de financiële steun voor de energetische renovatie van een niet-residentieel gebouw
Situaties waarvoor de renovatieverplichting geldt
De renovatieverplichting geldt:
voor elke niet-residentiële gebouweenheid (open definitie) die vanaf 1 januari 2022 wordt overgedragen,
bij het verlijden van authentieke aktes van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom (zoals een aankoop, of andere overdracht (open definitie) ).
bij het vestigen van een opstalrecht of erfpacht op alle gebouweenheden met een niet-residentiële bestemming.
voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht. Heeft de eenheid op het moment van overdracht een niet-residentiële bestemming, dan geldt de renovatieverplichting voor niet-residentiële gebouwen. Hoe de gebouweenheid na verkoop zal worden gebruikt, of welke functie de eenheid daarna zal krijgen, speelt geen rol.
De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verlijdt op 1 februari 2026 dan moet vóór 1 februari 2032 aan de renovatieverplichting voldaan zijn.
Overdrachten waarvoor de renovatieverplichting WEL/NIET geldt
Type overdracht Renovatie-
verplichting? Toelichting
Notariële akten met declaratieve werking Renovatie-
```

### flemish-energy-decree-2010 p-699d0fa4901312a54e95c50f (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
De eigenaar, houder van een zakelijk recht of gebruiker van het gebouw of de niet-residentiële gebouweenheid houdt alle meetgegevens van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters bij die nodig zijn om het energieprestatiecertificaat niet-residentiële gebouwen op te maken en stelt die gegevens en alle gegevens die nodig zijn voor de bepaling van de energiescore, ter beschikking van de energiedeskundige type D.
De meterstanden van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters die nodig zijn om het hernieuwbare aandeel te bepalen, worden jaarlijks in een webapplicatie geregistreerd door de eigenaar, de houder van een zakelijk recht, de gebruiker of een energiedeskundige type D, aangesteld door de eigenaar, de houder van een zakelijk recht of gebruiker. De minister bepaalt op welke wijze de meterstanden opgenomen en geregistreerd moeten worden.
De minister kan nadere regels vaststellen over het gebruik van de meters in het kader van de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-5c69255d59a4c361b4c4bcc3 (cited by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:
1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de O.C.M.W.'s, autonome gemeentebedrijven, de extern verzelfstandigde agentschappen en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;
2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;
3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste lid en met behoud van toepassing van het derde en vierde lid kan de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige grote niet-residentiële gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan verplichting, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-b8eba2b4a4bbfa5b893cef2d (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
§ 1. Een eigenaar die een opstalrecht of een erfpachtrecht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.".
De eigenaar moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid draagt de eigenaar aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat niet-residentiële gebouwen over.
```

### flemish-energy-decree-2010 p-0866e6ca03d8162001af2680 (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
De installaties in de nieuwbouw van industriële gebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, voldoen aan de eisen voor technische installaties vermeld in bijlage XII, die bij dit besluit is gevoegd.
De ontwerpvertrektemperatuur θsupply, design van warmteafgiftesystemen met water als warmtetransporterend fluïdum in de nieuwbouw van EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, bedraagt maximaal 45°C. De ontwerpvertrektemperatuur van het warmteafgiftesysteem θsupply, design wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in nieuw op te richten EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%. Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
```

### flemish-energy-decree-2010 p-250ccb99a9311fb47c8e0214 (cited by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt.
In afwijking van het eerste lid voldoen grote niet-residentiële eenheden in publieke gebouwen en gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de OCMW's, de autonome gemeentebedrijven, extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones, de hulpverleningszones en de overheidsbedrijven; met uitzondering van gebouweenheden in gebouwen voor gemeenschapsonderwijs en gesubsidieerd onderwijs, al vanaf 1 januari 2028 aan deze verplichting.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en de niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste en tweede lid en met behoud van toepassing van het vierde en vijfde lid, is de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, tijdens de geldigheid van dit energieprestatiecertificaat vrijgesteld van de verplichtingen, vermeld in het eerste en tweede lid, op voorwaarde dat voldaan is aan de volgende eisen:
1° uit het energieprestatiecertificaat blijkt dat het gebouw of de gebouweenheid voldoet aan de E-peileis;
2° het energieprestatiecertificaat heeft betrekking op het volledige grote niet-residentiële gebouw of de gebouweenheid.
```

### flemish-energy-decree-2010 p-26c8c70646ccbcfd45e8f678 (cited by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
Elk klein niet-residentieel gebouw of elke kleine niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen waaruit blijkt dat, afhankelijk van het type bebouwing, het volgende minimale label behaald is:
2030 2035 2040
kleine niet-residentiële eenheid (kNR) in gebouw met meerdere eenheden of kNR in een gesloten bebouwing D C C
kNR in open of half open bebouwing E D C
In afwijking van het eerste lid kunnen kleine niet-residentiële eenheden er ook voor kiezen om vanaf 1 januari 2030 te voldoen aan de verplichting, vermeld in artikel 9.2.6/3, die wordt opgelegd aan grote niet-residentiële eenheden.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar of als er een erfpacht of opstalrecht op het kleine niet-residentiële gebouw of de kleine niet-residentiële gebouweenheid bestaat, door respectievelijk de erfpachter of de opstalhouder van de kleine niet-residentiële gebouwen en de kleine niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid dienen kleine niet-residentiële eenheden die in hun geheel afgebroken worden, niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de kleine niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de kleine niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de kleine niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de kleine niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens een kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
```

### flemish-energy-decree-2010 p-d9c53cbccebb173cf83853ed (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
Ter uitvoering van artikel 4.1.8/1, tweede lid, van het Energiedecreet van 8 mei 2009 kunnen de elektriciteitsdistributienetbeheerders de organisatorische ondersteuning bij de uitvoering van de energiebesparende investeringen die uit het energiezorgsysteem voortkomen, vermeld in artikel 6.4.1/7, 3°, c) van dit besluit, in de lezing voorafgaand aan de opheffing ervan bij het besluit van de Vlaamse Regering van 3 mei 2024, nog voortzetten tot uiterlijk 31 december 2027 op voorwaarde dat die activiteiten voor dat lokale bestuur in kwestie uiterlijk op 31 december 2024 al werden opgestart.
```

### flemish-energy-decree-2010 p-e172165596d972044ecf078b (cited by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (cited by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-8912245f8ce6335fba4996ca (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
§ 3. In alle authentieke akten voor de notariële overdracht in volle eigendom van niet-residentiële gebouwen neemt de instrumenterende ambtenaar in de verklaring van de eigenaar of de houder van een zakelijk recht en de tegenpartij of hun gemandateerden op of de tegenpartij voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldige energieprestatiecertificaat niet-residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het energieprestatiecertificaat niet-residentiële gebouwen aan de tegenpartij ter beschikking is gesteld en neemt de datum en de unieke code van het geldige energieprestatiecertificaat niet-residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de notariële overdracht in volle eigendom van niet-residentiële gebouwen heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste niet-residentiële gebouw of de bewuste niet-residentiële gebouweenheid geen geldig energieprestatiecertificaat niet-residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

### flemish-energy-decree-2010 p-3c52a5fee879fb6b434a3fe6 (cited by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
§ 4. In afwijking van paragraaf 1 tot en met 3, hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn.
```

### flemish-energy-decree-2010 p-4c757b3f86943f6a9ba04474 (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
§ 1. Elke beheerder van een aardgasdistributienet stelt jaarlijks voor 1 mei de sectoriële afnamegegevens tijdens het voorgaande kalenderjaar van alle eindafnemers die op zijn net zijn aangesloten, ter beschikking van het VEKA, alsook het aantal eindafnemers per 31 december van het voorgaande kalenderjaar.
```

### flemish-energy-decree-2010 p-89b731b7f5ceb674cb2e6088 (context by lk-c8fc7cc6-3b58-4232-8088-fde52a529511)

```text
Een eigenaar of de houder van een zakelijk recht die een niet-residentieel gebouw of een niet-residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de nieuwe huurovereenkomst.
De eigenaar of de houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-huurder hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij het aangaan van een nieuwe huurovereenkomst verstrekt de eigenaar of de houder van een zakelijk recht van het gebouw de huurder een kopie van een geldig energieprestatiecertificaat niet-residentiële gebouwen.
```

### flemish-energy-decree-2009 p-44a619b4a2c3fb9d46eefa4b (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
§ 3. De verslaggever stelt vanaf zijn aanstelling tot bij de indiening van de EPB-aangifte een technisch EPB-dossier samen. Het technisch EPB-dossier geeft een overzicht van de tijdens de werken genomen maatregelen met de bijhorende bewijsstukken. Op basis van het technisch EPB-dossier stelt de verslaggever de uiteindelijke EPB-aangifte op.
Het technisch EPB-dossier kan volledig in elektronisch formaat zijn. Het wordt vijf jaar bewaard door de verslaggever en kan opgevraagd worden door het VEKA.
```

### flemish-energy-decree-2009 p-919799b66148ab8069308a60 (cited by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW.
De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:
1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;
2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;
3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;
4° de binnenmilieukwaliteit monitoren.
De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien.
De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:
1° de toegankelijke delen van verwarmingssystemen of van gecombineerde ruimteverwarmings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW;
2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW.
De Vlaamse Regering kan bepalen hoe het nominaal vermogen berekend wordt en kan nadere vereisten bepalen voor een systeem voor gebouwautomatisering en -controle.
De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw of installatie opleggen dat het gebouw over een systeem voor gebouwautomatisering en -controle beschikt.
```

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-decree-2010 p-cb4d0d876dfbd7e6d42cfe18 (cited by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
De eisen, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, zijn niet van toepassing op gebouwen die beschikken over maar één van de volgende drie installaties:
1° ruimteverwarming;
2° ruimtekoeling;
3° ventilatie.
Het nominaal vermogen van een verwarmings- of koelinstallatie, vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009, wordt bepaald als de som van nominale thermische vermogens van de opwekkers die hydraulisch of koeltechnisch verbonden zijn. De minister legt de berekeningswijze van het nominaal vermogen vast.
De verplichtingen zoals vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009 worden opgelegd aan respectievelijk de eigenaar of de houder van het zakelijk recht van de verwarmingssystemen, gecombineerde ruimteverwarmings- en ventilatiesystemen, airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen. Behoudens tegenbewijs wordt de eigenaar of de houder van het zakelijk recht van het gebouw, geacht de eigenaar van de systemen te zijn.
De minister kan vereisten bepalen waaraan een systeem voor gebouwautomatisering en –controle moet voldoen.
```

### flemish-energy-decree-2010 p-1c703115fa52a9af372800f9 (context by lk-dada9d71-3d6f-44c4-b0d1-019f076c135e)

```text
§ 1. Als inbreuken op de regelgeving worden vastgesteld of als blijk wordt gegeven van kennelijke onbekwaamheid, kan het VEKA de erkenning als energiedeskundige type A of type D schorsen of intrekken. Het VEKA brengt de erkende energiedeskundige per aangetekende brief op de hoogte van zijn voornemen. De betrokken energiedeskundige kan vragen om gehoord te worden, waarna het VEKA zijn beslissing per aangetekende brief aan de energiedeskundige bezorgt.
Gedurende de periode dat de energiedeskundige door het VEKA geschorst is, wordt hem de toegang tot de energieprestatiecertificatendatabank, de certificatiesoftware residentieel of de certificatiesoftware niet-residentieel ontzegd en heeft de geschorste energiedeskundige enkel leesrecht in de energieprestatiecertificatendatabank wat betreft de door hem opgemaakte energieprestatiecertificaten. Als het VEKA beslist om een energiedeskundige te schorsen wegens kennelijke onbekwaamheid of inbreuken op de regelgeving betreffende de opmaak van het energieprestatiecertificaat, krijgt die energiedeskundige pas weer toegang tot de energieprestatiecertificatendatabank en de certificatiesoftware residentieel of de certificatiesoftware niet-residentieel na het uitzitten van de schorsing en als hij slaagt voor een door of namens het VEKA georganiseerd examen.
Als het VEKA beslist om de erkenning in te trekken wordt de energiedeskundige de toegang tot de energieprestatiecertificatendatabank, de certificatiesoftware residentieel of de certificatiesoftware niet-residentieel definitief ontzegd. Hij behoudt evenwel leesrecht in de energieprestatiecertificatendatabank wat betreft de door hem opgemaakte energieprestatiecertificaten.
Als de energiedeskundige een rechtspersoon is, kan het VEKA de sancties, vermeld in deze paragraaf, opleggen aan een of meer van de natuurlijke personen, vermeld in artikel 8.1.1/1.
§ 1/1. Onverminderd paragraaf 1 kan het VEKA energiedeskundigen die herhaaldelijk of ernstige fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het VEKA georganiseerd examen. Als een energiedeskundige die door het VEKA verplicht is om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het VEKA georganiseerd examen, binnen die voormelde termijn niet slaagt, wordt hij automatisch geschorst, wordt hem de toegang ontzegd tot de energieprestatiecertificatendatabank en heeft de geschorste energiedeskundige alleen leesrecht in de energieprestatiecertificatendatabank voor de energieprestatiecertificaten die hij zelf heeft opgemaakt. De geschorste energiedeskundige krijgt pas weer toegang tot de energieprestatiedatabank als hij slaagt voor een door of namens het VEKA georganiseerd examen.
Als de energiedeskundige een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste lid, opleggen aan een of meer van de natuurlijke personen, vermeld in artikel 8.1.1/1.
```

