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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.0,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-48d73861-73f9-4685-834d-f7e6d4c94a41

- inputSha256: `0ae5102a0bf1f45439a834471ac80caf16a2b9c75b78eff70d239aa0eb984556`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9fb54e94cb792bff29921f22 (context), flemish-energy-decree-2009/p-b2ed84fcd3c122ab99417df9 (cited), flemish-energy-decree-2009/p-5316a914f85d802719b99a05 (context), flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (context), flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (cited), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (context), flemish-energy-decree-2010/p-5c337a17ec2744acc2a870ba (context), flemish-energy-decree-2010/p-9c0a48dea3c8b4e60ca5f684 (cited), flemish-energy-decree-2010/p-590cd4b6ab19db68d5fd00f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48d73861-73f9-4685-834d-f7e6d4c94a41","kind":"deadline","title":"Energy Decree art. 11.1.8, § 1, first to third paragraphs (version from 1 March 2026): for a new building subject to EPB requirements under art. 11.1.1, § 1, the EPB reporter files the EPB declaration with VEKA on behalf of the declarant within twelve months from occupation or from completion of the permit- or notification-required works, and in any case at the latest six years after the planning or environmental permit was granted or the notification was filed; for an expressly phased permit for several EPB units the six years are counted per phase","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"§ 1.Voor nieuwbouw gebouwen waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van twaalf maanden die ingaat van zodra een van de volgende voorwaarden is vervuld:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"1° de ingebruikname van het gebouw, waarbij bij een nieuwbouw dit moment ten laatste steeds de eerste domiciliering van natuurlijke personen in een gebouw of de vestiging van een maatschappelijke zetel van een rechtspersoon in een gebouw is;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"2° het beëindigen van de vergunnings- of meldingsplichtige werken of handelingen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"De EPB-aangifte wordt in elk geval ten laatste zes jaar na het verlenen van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding ingediend."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-b2ed84fcd3c122ab99417df9","versionId":"1540858","versionStart":"2026-03-01","quote":"In afwijking van het tweede lid dient in het geval bij de nieuwbouw van meerdere EPB-eenheden de stedenbouwkundige vergunning voor onbepaalde duur conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 of de omgevingsvergunning voor stedenbouwkundige handelingen conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, de termijn van zes jaar, vermeld in het tweede lid, voor elke EPB-eenheid van die vergunning te worden gerekend per fase waaronder zij valt en waaronder de werken aan die EPB-eenheid het eerst werden gestart."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-e4ac82810b81b45132459c17","versionId":"1312297","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-9c0a48dea3c8b4e60ca5f684","versionId":"1546001","versionStart":"2026-07-20","quote":"De minister kan in het kader van de vaststelling van de algemene afwijkingen en vrijstellingen, vermeld in artikel 9.1.29, daarbij ook afwijken van de indieningstermijn van de EPB-aangifte, vermeld in artikel 11.1.8, § 1 van het Energiedecreet van 8 mei 2009."}],"actor":{"text":"The EPB reporter (verslaggever), on behalf of the declarant (aangifteplichtige), for a new building (nieuwbouw) for which EPB requirements apply under art. 11.1.1, § 1.","evidenceIds":["e1"]},"action":{"text":"File the EPB declaration with VEKA within twelve months that start as soon as one of two conditions is met: (1) the building is taken into use, which for a new building is at the latest the first domiciliation of natural persons in the building or the establishment of a legal person's registered office in it; or (2) the works or acts that require a permit or notification are completed.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Expressly phased permit: where, for the new construction of several EPB units, the planning permit of indefinite duration under art. 4.2.21 of the Flemish Spatial Planning Code (VCRO) of 15 May 2009 or the environmental permit for urban-planning acts under art. 80 of the decree of 25 April 2014 expressly mentions the different phases of the building project, the six-year period is counted, for each EPB unit of that permit, per phase to which the unit belongs and under which the works on that unit were first started. The text does not say from which moment within a phase the six years run.","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 11.1.5, second paragraph, lets the Flemish Government allow buildings with innovative building concepts or technologies to use an alternative calculation method and, in that context, allow derogations from the filing period of art. 11.1.8, § 1. Energiebesluit art. 9.1.30, § 4 (version from 20 July 2026) lets the minister, when setting the general derogations and exemptions of art. 9.1.29 (innovative building concepts or technologies), also derogate from that filing period. Whether the minister has set such a derogation was not checked; ministerial decrees were not searched for it.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Twelve months from the first of the two conditions; outer limit in any case six years after the grant of the planning permit or of the environmental permit for urban-planning acts, or after the notification was filed. The outer limit runs from the grant of the permit, not from the permit application.","evidenceIds":["e1","e4"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7, which three initial reviews (Opus claude-w25-rev-a and claude-w25-rev-b, package lp-ade25fb89094ce3583c34134; GPT-6.2 chatgpt-p1-011-20261214-review, package lp-65da40f019b03f4cffed1424) found joined three deadline rules of art. 11.1.8 and lacked the phasing conditions and the derogation powers. Quotations re-checked against the archived text. This record states art. 11.1.8, § 1, first to third paragraphs; § 1/1 (other buildings) is lk-2b598193-1e4f-402e-8e75-3547e942dff1 and the fourth paragraph (permits applied for in 2006) is lk-ef961a23-febd-4beb-85a0-25a771461ead. The phasing conditions and the derogation powers of art. 11.1.5 and Energiebesluit art. 9.1.30, § 4 were added from the archived texts.","Text: Energy Decree (Energiedecreet) of 8 May 2009, art. 11.1.8, Codex Vlaanderen version 1540858, in force from 1 March 2026, the only version of the article in the archive; no future version is archived. The wording in force before 1 March 2026 and any transitional rule of the amending decree are not archived, so which wording governs a permit granted or a notification filed before 1 March 2026 is UNKNOWN.","Art. 11.1.8, §§ 2 and 3 (keeping copies of the declaration for five and ten years, technical EPB file) are not stated here. Energiebesluit art. 9.1.29/1 and 9.1.30, § 2 (district heating built out in phases, lk-bf4b429b-bb83-4ffc-9356-8603ed1cb562) refer to the triggers of this paragraph but are not stated here.","Check whether the building is a new building subject to EPB requirements (art. 11.1.1, § 1: buildings for which an application for an environmental permit for urban-planning acts under VCRO art. 4.2.1, 1°, 6° and 7° is filed); not every construction project falls within EPB scope.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-801c2377-6d63-4efb-9f8c-f2e54f28f2f7","evidenceIds":["e1"],"note":"Atomic successor: art. 11.1.8, § 1, first to third paragraphs (new buildings)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-20","evidenceIds":["e7","e1","e4"],"note":"Latest start among the parts this record states: the minister's power to derogate in Art. 9.1.30, § 4, of the Energiebesluit. The filing periods themselves stand in Art. 11.1.8 of the Energy Decree in its version from 1 March 2026 and applied before this date. Any transitional rule for permits granted before 1 March 2026 is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-49c28c76-fae4-4862-aa8d-89324d7898d5

- inputSha256: `8225489aaf3ad602d2313678e18666ae9f955710669c847ca05a4ce0cc50c481`
- dependencyDigests: `{"lk-17409cbc-bcd5-4593-9c52-12a12ea69016": "49c4af4ffa3e27b0166fe30fcb692dc3c3ca1b762ede4007d4a2ced8ccd95136"}`
- passages: flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (context), flemish-energy-decree-2009/p-98d31684e3ee09b60910b22c (cited), flemish-energy-decree-2009/p-11dcd52568b9b8585b8b35a9 (cited), flemish-energy-decree-2009/p-ae189a9619895107a530e8d3 (context), flemish-energy-decree-2009/p-919799b66148ab8069308a60 (context), flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (cited), flemish-energy-decree-2009/p-3de825b086e947dd67c7336a (context), be-2023047706-gazette-article/p-08a8ba7db2663d033679cf20 (context), be-2023047706-gazette-article/p-37b70d20dddb72a9159bfc6d (cited), be-2023047706-gazette-article/p-e6cdeee525c1007ae2745f78 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49c28c76-fae4-4862-aa8d-89324d7898d5","kind":"financial","title":"Energiedecreet art. 13.4.10, § 3/1/1 (version from 21 March 2026): VEKA imposes a fine of EUR 500 to 200,000 when the owner, real-right holder or user of a building that must reach a minimum energy-performance label under art. 11.2.1, § 1, fourth paragraph, has no valid EPC with the required label, sets a new term and may impose repeat fines until compliance; not cumulable with § 2 or art. 13.4.9/1 sanctions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-11dcd52568b9b8585b8b35a9","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing."},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-447b7af81a86b2a8b60d5abe","versionId":"1540860","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen."},{"id":"e14","sourceId":"be-2023047706-gazette-article","passageId":"p-37b70d20dddb72a9159bfc6d","quote":"Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1."}],"actor":{"text":"The owner, the holder of a real right or the user of a building that must reach a minimum energy-performance label under art. 11.2.1, § 1, fourth paragraph (the person fined); VEKA imposes the fine.","evidenceIds":["e6","e7"]},"action":{"text":"If such a person does not hold a valid energy performance certificate with the required energy label, VEKA imposes ('legt ... op') an administrative fine of not less than EUR 500 and not more than EUR 200,000, on condition that the owner or user has been heard or properly summoned, and also sets ('legt ... vast') a new term within which the owner or user must still hold such a certificate. If the natural or legal person is still in default when that term expires, VEKA may ('kan') impose a new fine as in the first paragraph and sets a new term; this is repeated until the obligation set under art. 11.2.1, § 1, fourth paragraph, is met.","evidenceIds":["e6","e7","e8","e9"]},"conditions":[{"text":"The minimum-label obligation exists only where the Flemish Government has set it under art. 11.2.1, § 1, fourth paragraph, which allows it to determine that buildings, building units or groups of them reach a minimum energy-performance label.","evidenceIds":["e6","e13"]},{"text":"The procedure of art. 13.4.8 applies accordingly (§ 4).","evidenceIds":["e12"]}],"exceptions":[{"text":"This fine cannot be cumulated with the sanctions of art. 13.4.10, § 2 (no valid EPC where one is required under art. 11.2.1, § 1, first paragraph) or of art. 13.4.9/1 (minimum renovation requirements or minimum label set under art. 11.2/2.1).","evidenceIds":["e10"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Source: Energiedecreet (flemish-energy-decree-2009), art. 13.4.10 (Codex Vlaanderen version 1540880 from 21 March 2026) and art. 11.2.1 (version 1540860 from 21 March 2026), the only archived versions of these articles; earlier wording and the Belgian Official Gazette text were not read.","The first sentence names the owner, the holder of a real right or the user; the hearing condition and the new term name only the owner or user, and the repeat fine names 'de natuurlijke persoon of de rechtspersoon'. Whether a real-right holder who is neither owner nor user must be heard before a fine, and how the new term applies to that person, is not settled by the text and stays UNKNOWN.","Which buildings must reach which minimum label is set by implementing rules that were not read for this record; it stays UNKNOWN here, and not every building or EPC is subject to such an obligation. The EUR 200,000 maximum applies only to this § 3/1/1 breach. It is not the fine for the renovation obligation after a transfer under art. 11.2/2.1, which art. 13.4.9/1 (version 1504705 from 13 June 2024) sets per non-compliant building unit at EUR 500 up to and including EUR 200,000 for a non-residential unit and EUR 500 up to and including EUR 5,000 for a residential unit (EUR 10,000 maximum on repetition).","The EPC transfer, availability, advertising and instrumenting-official sanctions of art. 13.4.10, §§ 3, 3/1 and 3/2 are held in lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a and the § 2 sanction in lk-93e64d05-e69e-4eab-bc84-10c85051a9be; their quotations (former e1-e5 and e11) were removed from this record because they do not support this claim.","LR5 improvement 2026-12-24: actor bound to the § 3/1/1 quotations, unrelated § 3, § 3/1 and § 3/2 quotations removed, the mandatory first fine and new term distinguished from the discretionary repeat fine, the hearing-condition wording preserved, the art. 11.2.1, § 1, fourth paragraph power and the § 4 procedure added, after GPT-6.2 initial reviews chatgpt-p1-011-20261212 (package lp-2a1eca15a3c4284dfb298763) and chatgpt-p1-011-20261214-review (package lp-8d57a4f8e615a97c7eaed0f2) and blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b88f2eb9394531726e861e5c). Amounts and non-cumulation re-checked and unchanged.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"DEPENDS_ON","target":"lk-17409cbc-bcd5-4593-9c52-12a12ea69016","evidenceIds":["e6","e13"],"note":"The minimum-label obligation whose breach is fined is set under the art. 11.2.1, § 1, fourth paragraph power stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e6","e7","e8","e9","e10","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen versions of Art. 13.4.10 and Art. 11.2.1 of the Energy Decree. The fine was inserted earlier by Art. 38 of the decree of 10 November 2023, so an earlier wording applied before. From when a given building must reach a minimum label depends on Government rules that the record does not quote."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-49c8dc19-9d19-48a2-a12a-3b651b46305e

- inputSha256: `ad409195958e3055414bdf51f93347f8f7d92a6a28e680ba36225def61c76b27`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-60fe4db55083fa2bcfd7bdaf (context), flemish-energy-decree-2009/p-98d31684e3ee09b60910b22c (cited), flemish-energy-decree-2009/p-11dcd52568b9b8585b8b35a9 (cited), flemish-energy-decree-2009/p-ae189a9619895107a530e8d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49c8dc19-9d19-48a2-a12a-3b651b46305e","kind":"financial","title":"Fine for missing or incorrect EPC data in the advertising of a building offered for sale or rent or for a real right: owner or user 500 to 5,000 euro at VEKA's discretion, or the agent 750 to 5,000 euro where one was used (Energy Decree art. 13.4.10 § 3/1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-98d31684e3ee09b60910b22c","versionId":"1540880","versionStart":"2026-03-21","quote":"Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-11dcd52568b9b8585b8b35a9","versionId":"1540880","versionStart":"2026-03-21","quote":"§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing."}],"actor":{"text":"The owner or user of the building; by derogation, the contractor, agent or proxy (opdrachthouder, lasthebber of gevolmachtigde) the owner or user used for offering the building for sale or rent. VEKA imposes the fine.","evidenceIds":["e1","e2"]},"action":{"text":"When a check shows that for a building offered for sale or rent, or on which a real right is established, for which an energy performance certificate must be available, the data of art. 11.2.1, § 3, first paragraph, are not mentioned in the advertising, or the label or energy score, the share of renewable energy or the label based on it, the address of the building or the unique code of the certificate stated does not match the inspection protocol, VEKA may impose on the owner or user an administrative fine of at least 500 euro and at most 5,000 euro. By derogation, where the owner or user used a contractor, agent or proxy for offering the building for sale or rent, VEKA imposes the fine on that person, at least 750 euro and at most 5,000 euro.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A check shows the advertising omits the data of art. 11.2.1, § 3, first paragraph, or states data that do not match the inspection protocol.","evidenceIds":["e1"]},{"text":"The procedure of art. 13.4.8 applies mutatis mutandis (§ 4).","evidenceIds":["e4"]}],"exceptions":[{"text":"By derogation from the first paragraph, VEKA imposes the fine on the contractor, agent or proxy where the owner or user used one for offering the building for sale or rent.","evidenceIds":["e2"]},{"text":"For the owner or user, this fine cannot be cumulated with the sanction of § 2 or § 3.","evidenceIds":["e3"]}],"quantities":[{"text":"Owner or user: at least 500 euro and at most 5,000 euro ('kan': VEKA may impose it).","evidenceIds":["e1"]},{"text":"Contractor, agent or proxy: at least 750 euro and at most 5,000 euro ('legt op': VEKA imposes it).","evidenceIds":["e2"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929 (original record lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a).","Archived Codex version 1540880 of art. 13.4.10 of the Energy Decree, in force from 21 March 2026 with no end date in the archive; the authentic Belgian Official Gazette text was not read.","Paragraph 3/1 states no hearing condition of its own. Art. 11.2.1, § 3, first paragraph, which lists the advertising data, was not quoted here. The § 2 and § 3 sanctions are in lk-93e64d05-e69e-4eab-bc84-10c85051a9be and lk-3f22f18c-d9f9-4686-980f-763ddb67a97e. § 4 applies the procedure of art. 13.4.8 (notification by registered mail, thirty days for counter-arguments, payment within sixty days after notification, recovery by writ of execution, five-year limitation) mutatis mutandis; that procedure is not restated here.","LR5 improvement 2026-12-24: split from the compound record lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-1e858cfaa01add3f935b7109) and a GPT-6.2 review (chatgpt-p1-011-20261214-review) found it joined three sanctions with different actors, predicates and ranges; quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 13.4.10 of the Energy Decree, whose § 3/1 holds the advertising fine for owner, user and agent. The list of data to be advertised, in Art. 11.2.1, § 3, also has its archived version from this day. Earlier wordings, possibly with fewer data to mention, are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924

- inputSha256: `c4b14e5ba4a0c49fd6b94b28780d09762b8b4af59dece1e1109494c87073727a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e193d2346025027068b11802 (context), flemish-energy-decree-2009/p-ee8bcc74ff7873c4df4fdd11 (cited), flemish-energy-decree-2009/p-fb6a1a2525d03ee23247fc14 (context), be-2023047706-gazette-article/p-1d6cf7a4a65c8aee45d57f6e (context), be-2023047706-gazette-article/p-fa7dc3bd9723640efdb3ae7e (cited), be-2023047706-gazette-article/p-6a4959bda4b85366eb4ab6b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924","kind":"prohibition","title":"Oil boiler replacement conditions in existing buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ee8bcc74ff7873c4df4fdd11","versionId":"1490032","versionStart":"2023-12-17","quote":"Met behoud van de toepassing van het eerste lid mag bij bestaande residentiële gebouwen en bij niet-residentiële gebouwen vanaf 1 januari 2022 alleen nog een stookolieketel of een ketellichaam worden vervangen door een andere stookolieketel of een ander ketellichaam, of een andere verwarmingstechnologie dan een stookolieketel worden vervangen door een stookolieketel, als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten."},{"id":"e2","sourceId":"be-2023047706-gazette-article","passageId":"p-fa7dc3bd9723640efdb3ae7e","quote":"worden de woorden \"als er geen aardgasnet in de straat beschikbaar is\" vervangen door de woorden \"als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten\""}],"actor":{"text":"Covered heating-system replacement in existing residential or non-residential buildings.","evidenceIds":["e1"]},"action":{"text":"Replacement with an oil boiler or boiler body is only allowed in the stated network-availability circumstances, without prejudice to the first paragraph.","evidenceIds":["e1"]},"conditions":[{"text":"Existing building; oil boiler/body replacement or switch from other heating technology to oil.","evidenceIds":["e1"]}],"exceptions":[{"text":"No natural gas network available in the street at the building, or no connection possible by boring to the gas line across the street.","evidenceIds":["e1"]}],"timing":[{"text":"From 1 January 2022.","evidenceIds":["e1"]}],"limitations":["Article 11.1/1.3 second paragraph; establish the actual network facts and current legal version.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2"],"note":"Start of the present exception. Art. 30 of the decree of 10 November 2023, published on 7 December 2023, replaced \"no natural gas network in the street\" by the wording on a network at the building or a connection by boring. That article has no start date of its own (Art. 46), and the Codex shows 17 December 2023. The replacement ban itself has applied since 1 January 2022 with the shorter exception."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4ec02145-37f6-4e98-b314-e0fbd685a999

- inputSha256: `ac01627b55eecac79b111dabc62e49968d60d68500d6687b315a8c42eb8656f7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d5a7db94426f6be2a769d04 (context), flemish-energy-decree-2009/p-038f77b021a70c7b45a68ea0 (cited), flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context), be-2023047706-gazette-article/p-3f518556dd1a1d8a00f16636 (context), be-2023047706-gazette-article/p-c58c5847237e06471b869985 (cited), be-2023047706-gazette-article/p-956818bc6db8c4f747c37df3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ec02145-37f6-4e98-b314-e0fbd685a999","kind":"reference","title":"Protected volume determination for missing or deficient EPB declaration","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"1.9 Bepaling van het beschermd volume als de EPB-aangifte niet voldoet aan de voorwaarden voor de vorm en de inhoud of als de EPB-aangifte niet of laattijdig wordt ingediend."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Het beschermd volume wordt overgenomen uit de ingediende startverklaring met voorafberekening. Bij het ontbreken van de startverklaring wordt het beschermd volume berekend op basis van de vergunningsplannen of wordt het totaal volume van het gebouw overgenomen uit het statistisch formulier bij de stedenbouwkundige vergunning of het aanvraagformulier bij de omgevingsvergunning voor stedenbouwkundige handelingen. Als het gebouw verschillende EPB-eenheden omvat waarvoor een EPB-aangifte moet worden ingediend, wordt het volume per EPB-eenheid bepaald door het totaal volume van het gebouw forfaitair te verminderen met 10 % (ingenomen volume gemeenschappelijke delen) en daarna te delen door het aantal EPB-eenheden."},{"id":"e3","sourceId":"be-2023047706-gazette-article","passageId":"p-c58c5847237e06471b869985","quote":"In de bijlage bij hetzelfde decreet, het laatst gewijzigd bij het decreet van 23 december 2022, worden de volgende wijzigingen aangebracht:"}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2"]},"action":{"text":"Use protected volume from submitted start declaration with preliminary calculation; if absent calculate from permit plans or take total building volume from specified statistical or environmental-permit application form; for multiple EPB units requiring declaration determine per-unit volume by reducing total building volume by 10% and dividing by number of units.","evidenceIds":["e1","e2"]},"conditions":[{"text":"EPB declaration deficient in form or content, not submitted or submitted late.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"10% flat reduction for common parts in multi-unit calculation.","evidenceIds":["e1","e2"]}],"limitations":["Annex part 1 section 1.9; verify source hierarchy and statutory sanction provisions.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of part 1 of the annex to the Energy Decree. The change known for that day (Art. 45 of the decree of 10 November 2023) concerns central heating generators and not point 1.9, so the volume rule is probably older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-51ab1ef0-d3d7-4e89-9009-8ed7661a753a

- inputSha256: `a6faf692a94113b9ab1cef7c10607469dabc6c270396fdee4d91a6775fa08e3d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6013fb08782c53bab94bd319 (context), flemish-energy-decree-2009/p-3438f2c8ae1829df234f740a (cited), flemish-energy-decree-2009/p-61e16781b0dd0f7eda93262e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51ab1ef0-d3d7-4e89-9009-8ed7661a753a","kind":"obligation","title":"Direct energy line or pipe across site boundaries needs authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3438f2c8ae1829df234f740a","versionId":"1507375","versionStart":"2025-01-01","quote":"De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt om elektriciteit of aardgas te leveren, is alleen toegestaan na een voorafgaande toelating van de Vlaamse Nutsregulator."}],"actor":{"text":"Developer or operator of a direct electricity line or gas pipe crossing own-site boundaries.","evidenceIds":["e1"]},"action":{"text":"Obtain prior authorisation from the Flemish Utilities Regulator before construction or operation.","evidenceIds":["e1"]},"conditions":[{"text":"Direct line or pipe crosses the boundaries of the own site to supply electricity or natural gas.","evidenceIds":["e1"]}],"timing":[{"text":"Prior to construction or operation.","evidenceIds":["e1"]}],"limitations":["Article 4.5.1 §2; verify direct line definition, site limits, other paragraphs and technical rules.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.5.1 of the Energy Decree, which names the Flemish Utilities Regulator (Vlaamse Nutsregulator) as the authority that gives the authorisation. An authorisation from another body may have been needed before this date; the earlier wording is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-54fa9a26-09c0-4db0-b8ef-ed797e845331

- inputSha256: `9e49226d5c2850b22e1c47ce596455e2fb9b618c3fcad0433449e89abe34a5f0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-44d9a3176b968a432c400784 (cited), flemish-energy-decree-2009/p-4c7d0d511f59456591a5afdf (cited), flemish-energy-decree-2009/p-293c5ad3ea4ae948ff32270f (context), flemish-energy-decree-2009/p-ad7652b616d794c381af4c29 (context), flemish-energy-decree-2009/p-8170d0b1b52659f492f9a480 (context), flemish-energy-decree-2009/p-151898f73f0baf29dd0fcc02 (cited), flemish-energy-decree-2009/p-33f5f7bab4c49d41e140256f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54fa9a26-09c0-4db0-b8ef-ed797e845331","kind":"obligation","title":"Energy Decree art. 13.1.2, § 3, first paragraph: a market party, an undertaking in which the network operators or the operating company participate, a heat or cold network owner or operator, a heat producer that is not a self-producer or a heat or cold supplier, asked by the Flemish Utilities Regulator for data under § 1 or for access for its staff under § 2, must give full cooperation within the term the regulator sets","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4c7d0d511f59456591a5afdf","versionId":"1540865","versionStart":"2026-03-21","quote":"§ 3. De marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken op grond van § 1, of toegang te verlenen aan de personeelsleden van de Vlaamse Nutsregulator op grond van § 2, is verplicht om binnen de door de Vlaamse Nutsregulator gestelde termijn alle medewerking te verlenen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-44d9a3176b968a432c400784","versionId":"1540865","versionStart":"2026-03-21","quote":"Bij het uitvoeren van hun toezichttaak kunnen de genoemde personeelsleden van de Vlaamse Nutsregulator bij iedere marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier ter plaatse inzage vorderen en een kosteloze kopie maken en meenemen van alle daarvoor noodzakelijke zakelijke documenten en andere zakelijke informatiedragers."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-44d9a3176b968a432c400784","versionId":"1540865","versionStart":"2026-03-21","quote":"Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen :"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-44d9a3176b968a432c400784","versionId":"1540865","versionStart":"2026-03-21","quote":"1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-44d9a3176b968a432c400784","versionId":"1540865","versionStart":"2026-03-21","quote":"2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-44d9a3176b968a432c400784","versionId":"1540865","versionStart":"2026-03-21","quote":"§ 2. De personeelsleden van de Vlaamse Nutsregulator zijn bevoegd om toezicht uit te oefenen op de naleving van titels IV, IV/1, V, VI en hoofdstuk II tot en met IV van titel VII van dit decreet en de uitvoeringsbepalingen ervan en de niet-naleving hiervan vast te stellen in een proces-verbaal."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-151898f73f0baf29dd0fcc02","versionId":"1547365","versionStart":"2026-08-13","quote":"81° marktpartij : producent, aardgasinvoerder, distributienetbeheerder, beheerder van het plaatselijk vervoernet van elektriciteit, transmissienetbeheerder, de beheerder van het vervoernet, werkmaatschappij, aanbieder van energiediensten, leverancier, tussenpersoon, intermediair bij de aankoop van energie, energiegemeenschap van burgers, hernieuwbare-energiegemeenschap, bevrachter, dienstverleners van flexibiliteit, aanvrager van flexibiliteit, aggregatoren of evenwichtsverantwoordelijke;"}],"actor":{"text":"A market party (art. 1.1.3, 81°), an undertaking in which the network operators or the operating company participate directly or indirectly, a heat or cold network owner, heat or cold network operator, heat producer that is not a self-producer, or heat or cold supplier, to whom such a request was addressed. Intermediaries in thermal-energy supply and agents, directors, managers and staff are not in this list. A construction company is an addressee only where it acts in one of these roles, for example as a producer or energy service provider (both in the art. 1.1.3, 81° definition of market party) or as a heat or cold network owner, operator, producer or supplier.","evidenceIds":["e1","e7"]},"action":{"text":"Give all cooperation within the term the Flemish Utilities Regulator sets.","evidenceIds":["e1"]},"conditions":[{"text":"A request was addressed to the entity to provide data and information under § 1, or to grant access to the regulator's staff under § 2. Under § 2 the staff supervise compliance with titles IV, IV/1, V, VI and chapters II to IV of title VII of the decree and their implementing provisions, and may, at those entities, demand on-site inspection of the necessary business documents and information carriers, take free copies, and have access to sites and buildings to make all necessary findings.","evidenceIds":["e1","e2","e3","e6"]}],"exceptions":[{"text":"The staff have access to inhabited buildings only with the prior written consent of the occupant or of a person authorised by the occupant, or with the prior written authorisation of the police judge.","evidenceIds":["e3","e4","e5"]}],"limitations":["Split in LR5 from lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d; passages: p-4c7d0d511f59456591a5afdf, p-44d9a3176b968a432c400784, p-151898f73f0baf29dd0fcc02; context: p-3084e3419ea2cb18623c37c2.","Text read in the archived Codex Vlaanderen consolidation of the Energy Decree (flemish-energy-decree-2009); no authentic Belgian Official Gazette publication was read. No later version of the quoted articles is archived. Art. 13.1.2 version 1540865 and art. 13.3.1 version 1540867 (both from 21 March 2026); art. 1.1.3 version 1547365 (from 13 August 2026).","The § 2 supervision scope (chapters II to IV of title VII) differs from the art. 13.3.1, § 1 sanction scope (chapters I to IV of title VII and art. 13.1.2); both are quoted as written. Non-compliance with art. 13.1.2 can lead to a written default notice under art. 13.3.1, § 1 and then, after a hearing or due summons, to an administrative fine (records lk-12f97244-74fa-4c0a-a608-2bd6d46ad15f and lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a).","Relevance to Flie: indirect; only for a construction company in one of the listed energy roles.","LR5 improvement 2026-12-24: split from the compound record lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d, which initial reviews (Opus claude-w25-rev-a and -b, package lp-2d6fc2a47f9f5e51d5002a83; GPT-6.2 chatgpt-p1-011-20261214-review) found joined rules with different addressee lists; this record states the § 3 cooperation duty with its own list and the § 2 access it covers. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d","evidenceIds":["e1"],"note":"Atomic successor: art. 13.1.2, § 3, first paragraph (duty to cooperate within the set term with § 1 requests and § 2 access)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-13","evidenceIds":["e7","e1","e2"],"note":"Start of the archived version of Art. 1.1.3 of the Energy Decree, whose definition of market party (81°) this record uses for the list of those bound. The duty to cooperate and the access rules stand in Art. 13.1.2, §§ 2 and 3, in the version from 21 March 2026, so they applied before this date, possibly with a different definition."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-556e2f24-443e-488f-91e4-96bdcea8c163

- inputSha256: `c66c64aa6bed5af79e0069cacb05df0cf6ae3545923c438289619f397e11712f`
- dependencyDigests: `{"lk-3453a663-643e-4742-badf-1a0853148f6f": "c499ab13413e6a583f018bcc6d8cbaa5fc4399b5e77105374e761a6e83a76f00"}`
- passages: flemish-energy-decree-2009/p-1a262cc0187d1d6909e27ed9 (cited), flemish-energy-decree-2009/p-4b635ddde11d70c6673968c4 (cited), flemish-energy-decree-2009/p-f50126bd0cf867a5c1ac8b6c (context), flemish-energy-decree-2009/p-2a3769da145e3e7ec711719e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-556e2f24-443e-488f-91e4-96bdcea8c163","kind":"threshold","title":"VEKA establishes an EPB reporter fine under art. 13.4.7 only when the total fine on the basis of that article is at least 250 euro","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1a262cc0187d1d6909e27ed9","versionId":"1540876","versionStart":"2026-03-21","quote":"§ 1. Als bij controle blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, legt het VEKA tot vijf jaar na het indienen van de EPB-aangifte de verslaggever een administratieve geldboete op van :"}],"actor":{"text":"VEKA.","evidenceIds":["e1"]},"action":{"text":"VEKA establishes the administrative fine only if the total administrative fine imposed on the basis of art. 13.4.7 is at least 250 euro.","evidenceIds":["e1"]},"conditions":[{"text":"The total of the fine imposed on the basis of art. 13.4.7 is at least 250 euro.","evidenceIds":["e1"]}],"quantities":[{"text":"Minimum total of 250 euro before the fine is established.","evidenceIds":["e1"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929 (original record lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6).","Archived Codex version 1540876 of art. 13.4.7 of the Energy Decree, in force from 21 March 2026 with no end date in the archive; the authentic Belgian Official Gazette text was not read.","The fine components are in lk-3453a663-643e-4742-badf-1a0853148f6f.","LR5 improvement 2026-12-24: split from the compound record lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6 after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-1e858cfaa01add3f935b7109) and a GPT-6.2 review (chatgpt-p1-011-20261214-review) found it bundled separate rules and omitted the trigger, the five-year limit and § 2; quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-3453a663-643e-4742-badf-1a0853148f6f","evidenceIds":["e1","e2"],"note":"Threshold for the fine imposed on the basis of art. 13.4.7."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 13.4.7 of the Energy Decree, which holds the 250 euro minimum total. The minimum may have stood in earlier versions; Art. 23 of the archived decree of 17 February 2017, which amended § 1, does not mention it."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-56143df6-ea03-4c15-8497-a063fcaeabde

- inputSha256: `219aa8331a39193a6828320bca54eff9ae077c774cb7aeaee57f805356884f58`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context), be-2023047706-gazette-article/p-6a1ccb37dfbab76cfa207270 (context), be-2023047706-gazette-article/p-ca8b55fbfd2830184ffe97fd (cited), be-2023047706-gazette-article/p-681218fdbf94581fc99996fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56143df6-ea03-4c15-8497-a063fcaeabde","kind":"financial","title":"Legacy non-solar certificate support extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid."},{"id":"e7","sourceId":"be-2023047706-gazette-article","passageId":"p-ca8b55fbfd2830184ffe97fd","quote":"In artikel 7.1.1, § 2, zesde lid, van hetzelfde decreet"}],"actor":{"text":"Owner or designated person and VEKA","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Apply for extension of legacy support period to receive certificates corresponding to reference full-load hours and initially installed nominal renewable capacity; provide required proof and additional information on request; VEKA assesses grounds.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Installed and operated according to rules of good practice; non-solar production; received certificates at least 5% below reference full-load-hour quantity.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"Applying for fourth-paragraph extension without first applying under third paragraph forfeits third-paragraph extension rights.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Apply no later than six months after original support period expires.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"quantities":[{"text":"Shortfall at least 5%.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.1.1 of the Energy Decree. The extension in § 1, third paragraph, is probably older, because Art. 22 of the decree of 10 November 2023 changed only § 2. The application must follow within six months after the first support period, so for many installations that period had ended before this date."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text. Only installations with a start date before 2013 qualify, and the period to apply closes six months after their support ends, so few or no new applications may be possible; no last day is stated."},"verifiedOn":"2026-12-25"}}
```

## lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b

- inputSha256: `152eace41845c8f1e13fbaf781eaaa5cbab41b0365f7782767d76fada501d3cd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1a7789a63506edeb9833e0b6 (context), flemish-energy-decree-2009/p-0004450c0e9527c825bd82c5 (cited), flemish-energy-decree-2009/p-b80aa551566400ce8ca12b07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b","kind":"financial","title":"Cogeneration certificate minimum support conditions and rates","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"§ 1. De netbeheerders kennen een minimumsteun toe voor de productie van elektriciteit die is opgewekt in kwalitatieve warmte-krachtinstallaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net, voor zover de producent zelf daarom verzoekt. Als bewijs van zijn productie van elektriciteit uit kwalitatieve warmte-krachtkoppeling draagt de producent het overeenstemmende aantal warmte-krachtcertificaten over aan de betrokken netbeheerder."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"Een warmte-krachtcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit kwalitatieve warmte-krachtkoppeling waarvoor het betreffende warmtekrachtcertificaat niet kan worden aanvaard in het kader van artikel 7.1.11. Er kan geen steun meer worden verleend als het warmte-krachtcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"De minimumsteun bedraagt 27 euro per overgedragen warmte-krachtcertificaat. Voor installaties in gebruik genomen vanaf 1 januari 2012 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun 31 euro per overgedragen warmte-krachtcertificaat. Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 31 euro per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0004450c0e9527c825bd82c5","versionId":"1507394","versionStart":"2025-01-01","quote":"De verplichting, vermeld in het eerste lid, geldt voor warmte-krachtinstallaties waarvoor de certificatenaanvraag werd ingediend na 30 juni 2006 en loopt over een periode van tien jaar vanaf de datum van indienstneming van de warmte-krachtinstallatie. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin warmte-krachtcertificaten worden toegekend."}],"actor":{"text":"Network operator and qualifying cogeneration producer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Grant minimum support on producer request against certificate transfer for eligible connected installation; apply statutory cohort rates and support duration.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Certificate application submitted after 30 June 2006; post-2012 start dates governed by certificate-award period.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Only one transfer; no support where certificate unacceptable under article 7.1.11 or valid for less than twelve months when offered.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Ordinarily ten years from commissioning; post-2012 start dates until end of certificate period.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Archived EUR 27 per certificate ordinarily; EUR 31 for stated 2012 cohort and qualifying post-2012 article 7.1.2 §2 certificates.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 7.1.7.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.1.7 of the Energy Decree, which holds the rates, the groups of installations and the support periods. The rates for installations from 2012 and 2013 are probably older. Art. 7.1.11, which decides which certificates are acceptable, is only referred to; its archived version starts on 21 March 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 7.1.7 shows no end date. Art. 7.1.11, to which it refers, has a new version from 1 November 2027. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-601a2da3-a732-4ab4-a241-11732c6c6eda

- inputSha256: `12ad8145552cc51e7335f382c5c74c9f49bc15ed6cf6d5b1055cbbe578111c8f`
- dependencyDigests: `{"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d": "5b7f6c8c846cece78d5952a7d09aacb65fafbb1b1d2b91c7674dc43aa3a92f03"}`
- passages: flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context), flemish-energy-climate-amending-decree-2026-05-29/p-783e506aad74562261f3dca9 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-601a2da3-a732-4ab4-a241-11732c6c6eda","kind":"exception","title":"Energiedecreet art. 11.2/2.1, § 1 (version from 1 September 2026): no obligation under the first paragraph arises for a sale, exchange, gift or contribution to a legal person in full ownership of part of the full ownership of a residential building, made in the context of divorce or the end of a legal or de facto cohabitation between natural persons who all already own the building, at least one of whom has and keeps the main residence there","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-d4008760a7613849a8f92e98","quote":"Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026."}],"actor":{"text":"Natural persons who all already own the residential building, in a transaction made in the context of a divorce or the end of a legal or de facto cohabitation (al dan niet wettelijke samenwoning).","evidenceIds":["e1"]},"action":{"text":"No obligation under § 1, first paragraph, arises from the sale, exchange, gift or contribution to a legal person in full ownership of part of the full ownership.","evidenceIds":["e1"]},"conditions":[{"text":"The transaction takes place in the context of a divorce or the end of a legal or de facto cohabitation.","evidenceIds":["e1"]},{"text":"It concerns part of the full ownership of a residential building and takes place between natural persons who all already own that building.","evidenceIds":["e1"]},{"text":"At least one of them has the main residence (hoofdverblijfplaats) in the building and keeps it.","evidenceIds":["e1"]}],"limitations":["Source: Energiedecreet (flemish-energy-decree-2009), art. 11.2/2.1, § 1, Codex Vlaanderen version 1540861 from 1 September 2026, the only archived version of the article; earlier wording and the Belgian Official Gazette text were not read.","Residential buildings only; the text does not extend this case to non-residential buildings or units, nor to the creation or transfer of a building right or long lease.","LR5 improvement 2026-12-24: split from the compound record lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8, which blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b88f2eb9394531726e861e5c) and the GPT-6.2 initial review chatgpt-p1-011-20261214-review (package lp-8d57a4f8e615a97c7eaed0f2) found joined separate rules of art. 11.2/2.1, § 1 with different actors, triggers and consequences; this record states the no-obligation case for divorce or end of cohabitation between existing co-owners (§ 1, sixth paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","evidenceIds":["e1"],"note":"Atomic successor: the no-obligation case for divorce or end of cohabitation between existing co-owners (§ 1, sixth paragraph)"},{"type":"EXCEPTION_TO","target":"lk-bd27c8b2-1b96-46c3-abb4-65bbd8950c1d","evidenceIds":["e1","e2"],"note":"States a case in which there is 'geen verplichting, vermeld in het eerste lid'."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2/2.1 of the Energy Decree. It fits Art. 65 of the Flemish Government decree of 29 May 2026, which starts Art. 36 of the decree of 27 February 2026 on that day; that last decree is not archived, so it is not certain that its Art. 36 changed this article. The case of divorce or the end of cohabitation between co-owners may have stood in an earlier version."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9

- inputSha256: `41be8b85d13ac929079768946a2e51e6206a97bb3e393b243f4d24b2f10f03be`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1d5a7db94426f6be2a769d04 (context), flemish-energy-decree-2009/p-038f77b021a70c7b45a68ea0 (cited), flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9","kind":"reference","title":"EPB declarant S-level deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"1.8. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het S-peil"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen met betrekking tot het S-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"(Saangifte-Seis)Abol,aangifte"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Seis de maximaal toegestane waarde van het S-peil voor de betreffende bestemming, in kWh/m²;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-038f77b021a70c7b45a68ea0","versionId":"1490045","versionStart":"2023-12-17","quote":"Abol,aangifte de in de EPB-aangifte vermelde equivalente boloppervlakte die hoort bij het betreffende S-peil, in m²."}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Determine S-level exceedance deviation in kWh as declared minus maximum S-level multiplied by declared equivalent sphere area.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"EPB declaration indicates one or more unmet S-level requirements.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Annex part 1 section 1.8; verify original mathematical notation and applicable fine multiplier.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of the annex, part 1, to the Energy Decree. Point 1.8 is older: art. 30, 2° of the decree of 17 February 2017 inserted it in the same words, in force on 30 March 2017. The version of 17 December 2023 follows from the decree of 10 November 2023, whose art. 45 only added points 1.7.11 and 2.7.11. Wordings between those dates were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a

- inputSha256: `80ab101be89c5f0c9f5472a7c03db03665000dbe4c02e421e99cd07f5b556c3f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a","kind":"financial","title":"Legacy renewable electricity certificate allocation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een groenestroomcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun."}],"actor":{"text":"Owner of production installation or designated person","evidenceIds":["e1","e2"]},"action":{"text":"Receive one green electricity certificate per 1,000 kWh renewable electricity produced for covered legacy installation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Start date before 1 January 2013; located in Flemish Region.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Longer minimum-support period under article 7.1.6 applies instead if eligible.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Ten years unless longer qualifying minimum-support period.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"One certificate per 1,000 kWh.","evidenceIds":["e1","e2"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 7.1.1 of the Energy Decree. The decree of 10 November 2023 (art. 22) only changed § 2, sixth paragraph, of that article, so the rule of § 1 for installations with a start date before 1 January 2013 applied before in a wording that is not archived. The date says nothing about whether the support period of one installation still runs."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-69869224-a6f5-4f2d-89ee-09a9752b7d39

- inputSha256: `128377da91c5fa6600cad5a8cfc59a25c7ba60478233c1d1306a2650f356f305`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e959b84101b275ac6d00454a (context), flemish-energy-decree-2009/p-4b0a5c7d507d2bd49d672551 (cited), flemish-energy-decree-2009/p-2d5b4aea00ddc653fe87a847 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69869224-a6f5-4f2d-89ee-09a9752b7d39","kind":"obligation","title":"Separate PV expansion production meter and inverter","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4b0a5c7d507d2bd49d672551","versionId":"1507393","versionStart":"2025-01-01","quote":"Als een installatie voor zonne-energie wordt uitgebreid in een periode die recht geeft op een andere minimumsteun dan de minimumsteun op de datum van indienstneming van de oorspronkelijke installatie of de vorige uitbreiding, moet een aparte productiemeter en omvormer worden geplaatst voor de meting van de productie van de bijgeplaatste zonnepanelen. De minimumsteun voor de groenestroomcertificaten toegekend voor de productie via deze bijgeplaatste zonnepanelen is de minimumsteun van de datum van indienstneming van de uitbreiding van de installatie."}],"actor":{"text":"Actor expanding solar installation","evidenceIds":["e1"]},"action":{"text":"Install separate production meter and inverter for added solar panels where expansion falls in different minimum-support period; apply expansion commissioning-date support to certificates attributable to added panels.","evidenceIds":["e1"]},"conditions":[{"text":"Expansion qualifies for different minimum support from original commissioning or previous expansion.","evidenceIds":["e1"]}],"limitations":["Article 7.1.6.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 7.1.6 of the Energy Decree, § 1, seventh paragraph. The date is the one the Codex shows; the act that made this version is not archived. The support periods in the same article go back to 2010 to 2013, so a similar duty for added panels very probably applied before; that text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6a6add14-4ec8-489f-b15b-e15a72669f26

- inputSha256: `0609e03fa8cf4c91411dd21b154c99b57b4422091aa2c9d835b304229203545d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ee8bcc74ff7873c4df4fdd11 (context), flemish-energy-decree-2009/p-fb6a1a2525d03ee23247fc14 (cited), flemish-energy-decree-2009/p-29b0d3c668ddc8c562597b08 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a6add14-4ec8-489f-b15b-e15a72669f26","kind":"deadline","title":"VEKA EPB noncompliance penalty period","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fb6a1a2525d03ee23247fc14","versionId":"1490038","versionStart":"2023-12-17","quote":"Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :"}],"actor":{"text":"VEKA","evidenceIds":["e1"]},"action":{"text":"Impose an administrative fine on the EPB declarant where the declaration demonstrates noncompliance with article 11.1.1 §1.","evidenceIds":["e1"]},"conditions":[{"text":"EPB declaration shows breach of the specified requirements.","evidenceIds":["e1"]}],"timing":[{"text":"Up to five years after submission of the EPB declaration.","evidenceIds":["e1"]}],"limitations":["Article 13.4.6 §1; rate schedule, other paragraphs and municipal sanctions need separate assessment.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 13.4.6 of the Energy Decree. The quoted opening words of § 1 are probably older: art. 36 of the decree of 10 November 2023 only added point 18° to the list of amounts, and art. 20 of the decree of 17 December 2021 only replaced points 6° to 15°. Since when the five-year period reads like this is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6bb25ab1-48fd-4ca9-bb87-20f046216f90

- inputSha256: `cfa29d2bd3933a782bc714a015609f20b7dea92ab10ebc076c67c80a9c467cc8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ab7b1c78f25d4610be07392a (context), flemish-energy-decree-2009/p-0f9964a88348a9a114559561 (cited), flemish-energy-decree-2009/p-da443c5837b97a3caffcd889 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6bb25ab1-48fd-4ca9-bb87-20f046216f90","kind":"obligation","title":"Quarterly reporting by fuel-oil boiler installers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0f9964a88348a9a114559561","versionId":"1437180","versionStart":"2022-01-01","quote":"Vanaf 1 april 2022 rapporteren de installateurs van stookolieketels per kwartaal aan het VEKA een lijst met adressen van de residentiële en niet-residentiële gebouwen waarin ze gedurende het vorige kwartaal een of meer stookolieketels of ketellichamen hebben geïnstalleerd of vervangen."}],"actor":{"text":"Fuel-oil boiler installers.","evidenceIds":["e1"]},"action":{"text":"Report to VEKA addresses of residential and non-residential buildings where they installed or replaced at least one oil boiler or boiler body in the preceding quarter.","evidenceIds":["e1"]},"timing":[{"text":"Quarterly, from 1 April 2022 in the archived wording.","evidenceIds":["e1"]}],"limitations":["Article 11.1/1.4; verify current reporting format, exact filing deadline and whether reporting remains in force.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e1"],"note":"Date in art. 11.1/1.4 of the Energy Decree itself: installers report each quarter \"vanaf 1 april 2022\". The article entered into force earlier, on 1 January 2022 according to the Codex. The text does not say whether the first report covers the first quarter of 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-9fb54e94cb792bff29921f22 (context by lk-48d73861-73f9-4685-834d-f7e6d4c94a41)

```text
§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;
2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;
3° de EAN-code en de gebouweenheids-ID van de woning;
4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;
5° de gegevens over het behoren tot een van de volgende doelgroepen:
a) beschermde klant;
b) budgetmeter;
c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd.
```

### flemish-energy-decree-2009 p-b2ed84fcd3c122ab99417df9 (cited by lk-48d73861-73f9-4685-834d-f7e6d4c94a41)

```text
§ 1.Voor nieuwbouw gebouwen waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van twaalf maanden die ingaat van zodra een van de volgende voorwaarden is vervuld:
1° de ingebruikname van het gebouw, waarbij bij een nieuwbouw dit moment ten laatste steeds de eerste domiciliering van natuurlijke personen in een gebouw of de vestiging van een maatschappelijke zetel van een rechtspersoon in een gebouw is;
2° het beëindigen van de vergunnings- of meldingsplichtige werken of handelingen.
De EPB-aangifte wordt in elk geval ten laatste zes jaar na het verlenen van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of na het neerleggen van de melding ingediend.
In afwijking van het tweede lid dient in het geval bij de nieuwbouw van meerdere EPB-eenheden de stedenbouwkundige vergunning voor onbepaalde duur conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 of de omgevingsvergunning voor stedenbouwkundige handelingen conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, de termijn van zes jaar, vermeld in het tweede lid, voor elke EPB-eenheid van die vergunning te worden gerekend per fase waaronder zij valt en waaronder de werken aan die EPB-eenheid het eerst werden gestart.
Voor de EPB-aangifte met betrekking tot gebouwen waarvan de stedenbouwkundige vergunning in 2006 werd aangevraagd, dient de verslaggever uiterlijk twaalf maanden na de ingebruikname van het gebouw en uiterlijk zes jaar na het verlenen van de stedenbouwkundige vergunning namens de aangifteplichtige een EPB-aangifte in bij het VEKA.
§ 1/1. Voor andere gebouwen dan de gebouwen, vermeld in paragraaf 1, waarvoor EPB-eisen gelden als vermeld in artikel 11.1.1, § 1, dient de verslaggever namens de aangifteplichtige een EPB-aangifte in bij het VEKA binnen een termijn van zes jaar na het verlenen van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of na het indienen van de melding.
Als de stedenbouwkundige vergunning voor onbepaalde duur, conform artikel 4.2.21 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, of de omgevingsvergunning voor stedenbouwkundige handelingen, conform artikel 80 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, wordt de termijn van zes jaar, vermeld in het eerste lid, in afwijking van het eerste lid, voor elke EPB-eenheid van die vergunning gerekend per fase waaronder ze valt en waaronder de werken aan die EPB-eenheid het eerst zijn gestart.
```

### flemish-energy-decree-2009 p-5316a914f85d802719b99a05 (context by lk-48d73861-73f9-4685-834d-f7e6d4c94a41)

```text
§ 2. De verslaggever houdt gedurende vijf jaar van elke door hem opgestelde EPB-aangifte een exemplaar, de bijbehorende plannen en bijlagen bij zich. Die documenten zijn ondertekend door de verslaggever en de aangifteplichtige. De verslaggever stelt op eenvoudig verzoek een exemplaar van de EPB-aangifte, de plannen en de bijlagen ter beschikking van het VEKA.
De aangifteplichtige houdt gedurende tien jaar een exemplaar van de EPB-aangifte, de bijhorende plannen en de bijlagen bij zich. Die documenten zijn ondertekend door de verslaggever en de aangifteplichtige. De aangifteplichtige stelt op eenvoudig verzoek een exemplaar van de EPB-aangifte, de plannen en de bijlagen ter beschikking aan het VEKA.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (context by lk-48d73861-73f9-4685-834d-f7e6d4c94a41)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (cited by lk-48d73861-73f9-4685-834d-f7e6d4c94a41)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (context by lk-48d73861-73f9-4685-834d-f7e6d4c94a41)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2010 p-5c337a17ec2744acc2a870ba (context by lk-48d73861-73f9-4685-834d-f7e6d4c94a41)

```text
§ 3. De administrateur-generaal van het VEKA kan de individuele vrijstellingen, vermeld in artikel 9.1.26 en 9.1.27, en de individuele afwijkingen, vermeld in artikel 9.1.23, tweede lid, en artikel 9.1.28, toestaan.
```

### flemish-energy-decree-2010 p-9c0a48dea3c8b4e60ca5f684 (cited by lk-48d73861-73f9-4685-834d-f7e6d4c94a41)

```text
§ 4. In afwijking van § 2 en § 3 kan de minister, na advies van het VEKA, algemene vrijstellingen en afwijkingen, vermeld in artikel 9.1.22/1, artikel 9.1.23, tweede lid, en artikel 9.1.26 tot en met 9.1.29/1, bepalen. De minister kan in het kader van de vaststelling van de algemene afwijkingen en vrijstellingen, vermeld in artikel 9.1.29, daarbij ook afwijken van de indieningstermijn van de EPB-aangifte, vermeld in artikel 11.1.8, § 1 van het Energiedecreet van 8 mei 2009.
```

### flemish-energy-decree-2010 p-590cd4b6ab19db68d5fd00f2 (context by lk-48d73861-73f9-4685-834d-f7e6d4c94a41)

```text
§ 1. In de gevallen waarin aan het gebouw of gebouweenheid eisen worden opgelegd betreffende het E-peil, verstrekt de verslaggever de aangifteplichtige gelijktijdig met de EPB-aangifte een energieprestatiecertificaat bouw dat, overeenkomstig artikel 11.2.1, § 1, tweede en derde lid, van het Energiedecreet van 8 mei 2009, de volgende onderdelen bevat :
1° de datum van ingebruikname van het gebouw of de gebouweenheid, de datum van beëindiging van de vergunnings- of meldingsplichtige werken of handelingen, de datum van verlening van de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen of neerlegging van de melding of de datum waarom de EPB-aangifte is ingediend, afhankelijk van welke voorwaarde, vermeld in paragraaf 4, het eerst vervuld is;
2° het resultaat van de berekening van de energieprestatie van het gebouw of de gebouweenheid, vermeld in de EPB-aangifte;
3° referentiewaarden met betrekking tot geldende minimumeisen en benchmarks, of een verwijzing ernaar;
4° eventuele aanbevelingen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of de gebouweenheid.
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (context by lk-49c28c76-fae4-4862-aa8d-89324d7898d5, lk-49c8dc19-9d19-48a2-a12a-3b651b46305e)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-98d31684e3ee09b60910b22c (cited by lk-49c28c76-fae4-4862-aa8d-89324d7898d5, lk-49c8dc19-9d19-48a2-a12a-3b651b46305e)

```text
§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2.
§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro.
In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro.
Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3.
§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een
minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen.
Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken.
Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan.
Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1.
§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro.
```

### flemish-energy-decree-2009 p-11dcd52568b9b8585b8b35a9 (cited by lk-49c28c76-fae4-4862-aa8d-89324d7898d5, lk-49c8dc19-9d19-48a2-a12a-3b651b46305e)

```text
§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-ae189a9619895107a530e8d3 (context by lk-49c28c76-fae4-4862-aa8d-89324d7898d5, lk-49c8dc19-9d19-48a2-a12a-3b651b46305e)

```text
§ 1. Het VEKA legt, na de betrokkenen te hebben gehoord of daartoe naar behoren te hebben opgeroepen, aan iedere natuurlijke persoon of rechtspersoon in de volgende gevallen per inbreuk een administratieve geldboete op die niet lager is dan 150 euro, en niet hoger dan 20.000 euro:
1° bij het zonder machtiging van de betrokken netbeheerder handelingen uitvoeren op het distributienet of op het plaatselijk vervoernet voor elektriciteit;
2° bij het zonder machtiging de aansluiting op het distributienet of op het plaatselijk vervoernet voor elektriciteit manipuleren;
3° bij het niet uitvoeren van de meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement;
4° bij het bezorgen van informatie die niet consistent of in overeenstemming met de werkelijkheid is in het kader van meldingsverplichtingen die voortvloeien uit de toepassing van dit decreet, de uitvoeringsbesluiten ervan, het aansluitingsreglement, het aansluitingscontract of het technisch reglement.
```

### flemish-energy-decree-2009 p-919799b66148ab8069308a60 (context by lk-49c28c76-fae4-4862-aa8d-89324d7898d5)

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

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (cited by lk-49c28c76-fae4-4862-aa8d-89324d7898d5)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-decree-2009 p-3de825b086e947dd67c7336a (context by lk-49c28c76-fae4-4862-aa8d-89324d7898d5)

```text
§ 2. In gebouwen met een bruikbare vloeroppervlakte groter dan 1 000 m2 en waarin overheidsdiensten en instellingen gevestigd zijn die aan een groot aantal personen overheidsdiensten verstrekken, en die derhalve vaak door het publiek bezocht worden, wordt een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
Vanaf 1 januari 2013 wordt de oppervlaktegrens, vermeld in het eerste lid, verlaagd tot 500 m2 en vanaf 1 januari 2015 tot 250 m2.
Met ingang van 1 januari 2013 wordt in niet-residentiële gebouwen met een totale bruikbare vloeroppervlakte van meer dan 500 m2, die frequent door het publiek worden bezocht, een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
De Vlaamse Regering bepaalt de nadere regels om de bruikbare vloeroppervlakte te bepalen.
De Vlaamse Regering kan bepalen welke delen van het energieprestatiecertificaat aangebracht worden op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
```

### be-2023047706-gazette-article p-08a8ba7db2663d033679cf20 (context by lk-49c28c76-fae4-4862-aa8d-89324d7898d5)

```text
Art. 37. In artikel 13.4.7 van hetzelfde decreet, het laatst gewijzigd bij het decreet van 17 december 2021, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1, eerste lid, wordt een punt 25° toegevoegd, dat luidt als volgt:
"25° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 2.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.";
2° aan paragraaf 5, eerste lid, tweede zin, worden de woorden "voor elke nieuwe EPB-aangifte die niet of te laat is ingediend" toegevoegd.
```

### be-2023047706-gazette-article p-37b70d20dddb72a9159bfc6d (cited by lk-49c28c76-fae4-4862-aa8d-89324d7898d5)

```text
Art. 38. In artikel 13.4.10 van hetzelfde decreet, het laatst gewijzigd bij het decreet van 23 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt het derde lid opgeheven;
2° er worden een paragraaf 1/0 en een paragraaf 1/0/1 ingevoegd, die luiden als volgt:
" § 1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met de werkelijkheid of met de gemaakte controlevaststellingen, verplicht het VEKA de energiedeskundige om binnen dertig kalenderdagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige.
§ 1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd.
Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per kalenderdag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden.";
3° er wordt een paragraaf 3/1/1 ingevoegd, die luidt als volgt:
" § 3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, § 1, vierde lid, een minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen.
Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken.
Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, § 1, vierde lid, vastgestelde verplichting is voldaan.
Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1.".
```

### be-2023047706-gazette-article p-e6cdeee525c1007ae2745f78 (context by lk-49c28c76-fae4-4862-aa8d-89324d7898d5)

```text
Art. 39. In titel XIII, hoofdstuk IV, van hetzelfde decreet, het laatst gewijzigd bij het decreet van 23 december 2022, worden in het opschrift van afdeling V de woorden "niet-naleving van verplichtingen in het kader van het netbeheer" vervangen door het woord "energiefraude".
```

### flemish-energy-decree-2009 p-e193d2346025027068b11802 (context by lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924)

```text
De Vlaamse Regering kan voor de toekenning van tegemoetkomingen als vermeld in deze titel of groenestroomcertificaten en warmte-krachtcertificaten als vermeld in titel VII, persoonsgegevens van natuurlijke personen opvragen die verband houden met de voorwaarden die de Vlaamse Regering krachtens dit decreet vaststelt en die noodzakelijk zijn om de tegemoetkoming of certificaten toe te kennen aan de aanvrager. Met behoud van de toepassing van artikel 12.6.1, §3, omvat dit minstens identiteitsgegevens van de aanvrager, adresgegevens, het rekeningnummer waarop de premie wordt uitbetaald en andere gegevens die noodzakelijk zijn om aan de inhoudelijke voorwaarden te voldoen.
De Vlaamse Regering kan de medewerking van de diensten van de Vlaamse overheid, van de distributienetbeheerder of zijn werkmaatschappij of van de energiehuizen opleggen voor taken krachtens dit decreet voor de verwerking van de persoonsgegevens, vermeld in het eerste lid.
De dienst die de Vlaamse Regering aanwijst, gebruikt het uniek loket, vermeld in artikel 12.6.1, tenzij het anders bepaald is door de Vlaamse Regering. De persoonsgegevens worden verwerkt conform artikel 12.4.1 en 12.6.1.
```

### flemish-energy-decree-2009 p-ee8bcc74ff7873c4df4fdd11 (cited by lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924, lk-6a6add14-4ec8-489f-b15b-e15a72669f26)

```text
Het is verboden om een stookolieketel te plaatsen in zowel residentiële als niet-residentiële gebouwen waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot nieuwbouw of de ingrijpende energetische renovatie wordt aangevraagd vanaf 1 januari 2022.
Met behoud van de toepassing van het eerste lid mag bij bestaande residentiële gebouwen en bij niet-residentiële gebouwen vanaf 1 januari 2022 alleen nog een stookolieketel of een ketellichaam worden vervangen door een andere stookolieketel of een ander ketellichaam, of een andere verwarmingstechnologie dan een stookolieketel worden vervangen door een stookolieketel, als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten.
```

### flemish-energy-decree-2009 p-fb6a1a2525d03ee23247fc14 (cited by lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924, lk-6a6add14-4ec8-489f-b15b-e15a72669f26)

```text
§1. Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in 1.1.1 en 1.1.2 van de bijlage bij dit decreet;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in 1.2 van de bijlage bij dit decreet;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in 1.3 van de bijlage bij dit decreet;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 1.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 1.5 van de bijlage, die bij dit decreet is gevoegd;
6° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 1.7.1 van de bijlage bij dit decreet;
7° 15 euro per afwijking van 1 m2 op het systeemrendement van elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 1.7.2 van de bijlage bij dit decreet;
8° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 1.7.3 van de bijlage bij dit decreet;
9° 75 cent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 1.7.4 van de bijlage bij dit decreet;
10° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 1.7.5 van de bijlage bij dit decreet;
11° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 1.7.6 van de bijlage bij dit decreet;
12° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 1°, van de bijlage bij dit decreet;
13° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 2°, van de bijlage bij dit decreet;
14° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 1.7.8 van de bijlage bij dit decreet;
15° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 1.7.9 van de bijlage bij dit decreet;
16° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en systemen met andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 1.7.10 van de bijlage bij dit decreet;
17° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 1.8 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 1.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### be-2023047706-gazette-article p-1d6cf7a4a65c8aee45d57f6e (context by lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924)

```text
Art. 29. In artikel 9.1.4 van hetzelfde decreet, vervangen bij het decreet van 23 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, 1°, a), worden tussen de woorden "het huidige adres" en de woorden "en de contactgegevens" de woorden "en de vorige adressen" ingevoegd;
2° er wordt een paragraaf 4 toegevoegd, die luidt als volgt:
" § 4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;
2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;
3° de EAN-code en de gebouweenheids-ID van de woning;
4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;
5° de gegevens over het behoren tot een van de volgende doelgroepen:
a) beschermde klant;
b) budgetmeter;
c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd.".
```

### be-2023047706-gazette-article p-fa7dc3bd9723640efdb3ae7e (cited by lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924)

```text
Art. 30. In artikel 11.1/1.3, tweede lid, van hetzelfde decreet, ingevoegd bij het decreet van 22 oktober 2021, worden de woorden "als er geen aardgasnet in de straat beschikbaar is" vervangen door de woorden "als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten".
```

### be-2023047706-gazette-article p-6a4959bda4b85366eb4ab6b1 (context by lk-4e675b1d-8572-4dd7-8fd3-af64a7d7a924)

```text
Art. 31. In artikel 11.2.3, § 3, eerste lid, van hetzelfde decreet, ingevoegd bij het decreet van 18 november 2011 en gewijzigd bij de decreten van 27 november 2015 en 30 oktober 2020, wordt tussen de zinsnede "diensten van de Vlaamse overheid," en de woorden "de betrokken gemeente" de zinsnede "het betrokken energiehuis," ingevoegd.
```

### flemish-energy-decree-2009 p-1d5a7db94426f6be2a769d04 (context by lk-4ec02145-37f6-4e98-b314-e0fbd685a999, lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9)

```text
1.7.8. Verlichting
Als in de EPB-aangifteaangifte gerapporteerd is dat er in een ruimte niet voldaan is aan de eis betreffende het maximaal equivalente specifiek geïnstalleerd vermogen voor verlichting, wordt de overeenkomstige afwijking op het vlak van het equivalente specifiek geïnstalleerd vermogen in die ruimte, uitgedrukt in W, op de volgende wijze bepaald:
(w equiv,rm r,aangifte - w equiv,rm r,max,eis) . Alight,net,aangift)
waarbij:
1° w equiv,rm r,aangifte : de waarde van het equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie die in de EPB-aangifte vermeld is, uitgedrukt in W;
2° w equiv,rm r,max,eis : het maximaal equivalente specifiek geïnstalleerd vermogen in de ruimte in kwestie, uitgedrukt in W;
3° Alight,net,aangifte: de netto vloeroppervlakte die in de EPB-aangifte vermeld is, uitgedrukt in m2, van de ruimte waarin het maximaal equivalente specifiek geïnstalleerd vermogen overschreden wordt.
1.7.9. Energieverbruiksmeters
Als in de EPB-aangifte opgegeven is dat niet voldaan is aan de eis betreffende de verplichte energieverbruiksmeters, is de overeenkomstige afwijking gelijk aan A inst,heat,net,aangifte, zoals bepaald in 1.7.1, in geval van warmteproductie en gelijk aan A inst,cool,net,aangifte zoals bepaald in 1.7.6 in geval van koeling.
1.7.10. Systemen van externe warmtelevering en andere opwekkers
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende de minimale systeemfactor, wordt de overeenkomstige afwijking op het vlak van de systeemfactor, uitgedrukt in m2, op de volgende wijze bepaald:
(fsys,eis - fsys,aangifte)". " Asys,heat,net,aangifte
waarbij:
1° fsys,eis : de minimaal vereiste waarde van de systeemfactor, (-);
2° fsys,aangifte : de waarde van de systeemfactor die in de EPB-aangifte vermeld is, (-);
3° Asys,heat,net,aangifte : de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, uitgedrukt in m2. Dit is de som van de vloeroppervlaktes in m2 van alle ruimtes waarin minstens één warmteafgifte-element of inblaasmond van warme lucht aangesloten is op de verwarmingsinstallatie in kwestie.
1.7.11. Opwekkers voor centrale verwarming
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale installatierendement, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,eis – ηinst,aangifte). Af,gross waarbij:
1° ηinst,eis: de minimaal vereiste waarde van het installatierendement, (-);
```

### flemish-energy-decree-2009 p-038f77b021a70c7b45a68ea0 (cited by lk-4ec02145-37f6-4e98-b314-e0fbd685a999, lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9)

```text
2° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.
1.8. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het S-peil
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen met betrekking tot het S-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het S-peil, uitgedrukt in kWh, als volgt bepaald:
(Saangifte-Seis)Abol,aangifte
waarin:
Saangifte de in de EPB-aangifte vermelde waarde van het S-peil, in kWh/m²;
Seis de maximaal toegestane waarde van het S-peil voor de betreffende bestemming, in kWh/m²;
Abol,aangifte de in de EPB-aangifte vermelde equivalente boloppervlakte die hoort bij het betreffende S-peil, in m².
1.9 Bepaling van het beschermd volume als de EPB-aangifte niet voldoet aan de voorwaarden voor de vorm en de inhoud of als de EPB-aangifte niet of laattijdig wordt ingediend.
Het beschermd volume wordt overgenomen uit de ingediende startverklaring met voorafberekening. Bij het ontbreken van de startverklaring wordt het beschermd volume berekend op basis van de vergunningsplannen of wordt het totaal volume van het gebouw overgenomen uit het statistisch formulier bij de stedenbouwkundige vergunning of het aanvraagformulier bij de omgevingsvergunning voor stedenbouwkundige handelingen. Als het gebouw verschillende EPB-eenheden omvat waarvoor een EPB-aangifte moet worden ingediend, wordt het volume per EPB-eenheid bepaald door het totaal volume van het gebouw forfaitair te verminderen met 10 % (ingenomen volume gemeenschappelijke delen) en daarna te delen door het aantal EPB-eenheden.
```

### flemish-energy-decree-2009 p-2b6fd0d3ae6c2299b1d87e95 (context by lk-4ec02145-37f6-4e98-b314-e0fbd685a999, lk-60e6d09b-9478-4269-a4fa-f5815f5f00a9)

```text
2 Administratieve geldboeten voor de verslaggever
2.1 Afwijking door niet correct te rapporteren op het vlak van thermische isolatie
2.1.1 Afwijking door niet correct te rapporteren op het vlak van de thermische isolatie van constructie-elementen
Als bij controle de vastgestelde waarde van de warmtedoorgangscoëfficiënt van een of meer constructie-elementen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(Uvaststelling - Uaangifte)Avaststelling
Waarin:
Uvaststelling de bij controle vastgestelde waarde van de warmtedoorgangscoëfficiënt, in W/m2K;
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Avaststelling de bij controle vastgestelde oppervlakte van het betreffende constructie-element, in m2.
Als bij controle de vastgestelde waarde van de warmteweerstand van een of meer constructie-elementen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt voor elk dergelijk constructie-element de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(1/Rvaststelling - 1/Raangifte)Aaangifte
Waarin:
Rvaststelling de bij controle vastgestelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
2.1.2 Afwijking door niet correct te rapporteren op het vlak van de globale thermische isolatie (K-peil)
Als bij controle de vastgestelde waarde van het K-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kvaststelling - Kaangifte)AT, vaststelling
Waarin:
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
```

### be-2023047706-gazette-article p-3f518556dd1a1d8a00f16636 (context by lk-4ec02145-37f6-4e98-b314-e0fbd685a999)

```text
Art. 44. In hetzelfde decreet, het laatst gewijzigd bij het decreet van 14 juli 2023, wordt een artikel 15.3.5/24 ingevoegd, dat luidt als volgt:
"Art. 15.3.5/24. Aan netgebruikers die uiterlijk voor 1 januari 2025 een aansluiting bij de aardgasdistributienetbeheerder aanvragen voor een aansluitbare of niet-aansluitbare woning of wooneenheid als bedoeld in artikel 4.1.13 is de begrenzing van de aansluitingsprijs tot 250 euro, vermeld in artikel 4.1.13, enkel van toepassing als de netgebruiker die aansluiting binnen zes maanden na plaatsing van de aansluiting daadwerkelijk in gebruik neemt.".
```

### be-2023047706-gazette-article p-c58c5847237e06471b869985 (cited by lk-4ec02145-37f6-4e98-b314-e0fbd685a999)

```text
Art. 45. In de bijlage bij hetzelfde decreet, het laatst gewijzigd bij het decreet van 23 december 2022, worden de volgende wijzigingen aangebracht:
1° aan punt 1.7 wordt een punt 1.7.11 toegevoegd, dat luidt als volgt:
"1.7.11. Opwekkers voor centrale verwarming
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale installatierendement, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,eis - ηinst,aangifte). Af,gross
waarbij:
1° ηinst,eis: de minimaal vereiste waarde van het installatierendement, (-);
2° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.";
2° aan punt 2.7 wordt een punt 2.7.11 toegevoegd, dat luidt als volgt:
"2.7.11. Opwekkers voor centrale verwarming
Als bij controle de vastgestelde waarde van het installatierendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het installatierendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηinst,aangifte - ηinst,vaststelling). Af,gross
waarbij:
1° ηinst,aangifte: de waarde van het installatierendement die in de EPB-aangifte vermeld is, (-);
2° ηinst,vaststelling: de waarde van het installatierendement die bij controle vastgesteld is, (-);
3° Af,gross: de in de EPB-aangifte vermelde brutovloeroppervlakte, in m2.".
```

### be-2023047706-gazette-article p-956818bc6db8c4f747c37df3 (context by lk-4ec02145-37f6-4e98-b314-e0fbd685a999)

```text
Art. 46. Artikel 9 tot en met 12 treden in werking op 1 januari 2025.
```

### flemish-energy-decree-2009 p-6013fb08782c53bab94bd319 (context by lk-51ab1ef0-d3d7-4e89-9009-8ed7661a753a)

```text
§ 1. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site niet overschrijdt om elektriciteit of aardgas te leveren, is altijd toegelaten.
De beheerder van de directe lijn of directe leiding, vermeld in het eerste lid, meldt elektronisch binnen de dertig dagen volgende op de ingebruikname dat die directe lijn of directe leiding in gebruik werd genomen en de ligging ervan:
1° aan de Vlaamse Nutsregulator wanneer het eilandwerking betreft. De Vlaamse Nutsregulator stelt daarvoor een meldingsformulier ter beschikking op zijn website;
2° aan de netbeheerder op wiens net de afnemer van die directe lijn is aangesloten. De netbeheerder stelt daarvoor een meldingsformulier ter beschikking op zijn website. De netbeheerder stelt de ontvangen gegevens op eerste vraag ter beschikking aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-3438f2c8ae1829df234f740a (cited by lk-51ab1ef0-d3d7-4e89-9009-8ed7661a753a)

```text
§ 2. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt om elektriciteit of aardgas te leveren, is alleen toegestaan na een voorafgaande toelating van de Vlaamse Nutsregulator. De Vlaamse Nutsregulator stelt daarvoor een aanvraagformulier ter beschikking op zijn website. De Vlaamse Regering kan voorwaarden vastleggen waaraan een directe lijn of directe leiding die de grenzen van de eigen site overschrijdt moet voldoen om te worden toegelaten.
De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen nadat hij een aanvraag heeft ontvangen. De Vlaamse Nutsregulator wint in het kader van een aanvraag tot het verkrijgen van de toelating het advies in van de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding gelegen is. Deze adviestermijn bedraagt vijftien dagen.
De Vlaamse Nutsregulator kan een aanvraag als vermeld in het eerste lid alleen weigeren in een van de hierna volgende gevallen:
1° de installaties die achter verschillende toegangspunten liggen worden met elkaar verbonden;
2° de rechten van afnemers worden niet gewaarborgd;
3° er is niet voldaan aan de voorwaarden, vermeld in het eerste lid, die de Vlaamse Regering vastgesteld heeft;
4° de veiligheid van het net van de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding is gelegen, komt aantoonbaar in het gedrang.
Onverminderd het derde lid houdt de Vlaamse Nutsregulator bij het beoordelen van een aanvraag als vermeld in het eerste lid met betrekking tot bestaande productie-installaties die voor 1 januari 2019 reeds zijn aangesloten op een net en die vanaf 1 januari 2019 hun aansluiting willen wijzigen om een directe lijn of directe leiding aan te leggen, bijkomend rekening met de risico's inzake inefficiëntie en de impact op de distributienettarieven.
De Vlaamse Nutsregulator brengt de aanvrager van de toelating en de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding gelegen is, op de hoogte van zijn beslissing.
De Vlaamse Nutsregulator publiceert op zijn website een actuele lijst van de directe lijnen en de directe leidingen, waarvoor conform deze paragraaf een toelating is verleend, alsook van de beheerders van die directe lijnen en directe leidingen.
De beslissing tot toelating van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt, vervalt, bij gebrek aan indienststelling, van rechtswege vijf jaar na datum van de beslissing tot toelating.
De Vlaamse Nutsregulator heft de beslissing op tot toelating van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt, in de volgende gevallen:
1° in een van de gevallen, vermeld in het derde lid;
2° als de directe lijn of directe leiding de grenzen van de eigen site niet meer overschrijdt;
3° bij buitendienststelling van de directe lijn of directe leiding.
In afwijking van het eerste lid is een directe lijn of directe leiding die voorheen is toegelaten, maar waarvan de beslissing tot toelating conform het achtste lid, 2°, is opgeheven, en die, zonder enige andere wijziging te hebben ondergaan, opnieuw de grenzen van de eigen site overschrijdt, van rechtswege toegelaten.
```

### flemish-energy-decree-2009 p-61e16781b0dd0f7eda93262e (context by lk-51ab1ef0-d3d7-4e89-9009-8ed7661a753a)

```text
§ 3. Als de aanleg van een directe lijn of een directe leiding de eigen site overschrijdt en als het openbaar domein of een gemeenteweg daarbij wordt doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De beheerder van de directe lijn of de directe leiding kan de procedure pas starten als hij de toelating van de Vlaamse Nutsregulator, vermeld in paragraaf 2, gekregen heeft.
```

### flemish-energy-decree-2009 p-44d9a3176b968a432c400784 (cited by lk-54fa9a26-09c0-4db0-b8ef-ed797e845331)

```text
§ 2. De personeelsleden van de Vlaamse Nutsregulator zijn bevoegd om toezicht uit te oefenen op de naleving van titels IV, IV/1, V, VI en hoofdstuk II tot en met IV van titel VII van dit decreet en de uitvoeringsbepalingen ervan en de niet-naleving hiervan vast te stellen in een proces-verbaal.
Bij het uitvoeren van hun toezichttaak kunnen de genoemde personeelsleden van de Vlaamse Nutsregulator bij iedere marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier ter plaatse inzage vorderen en een kosteloze kopie maken en meenemen van alle daarvoor noodzakelijke zakelijke documenten en andere zakelijke informatiedragers. Zij kunnen zich daarbij laten bijstaan door personen die zij daartoe hebben aangewezen op grond van hun deskundigheid. Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen :
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter.
```

### flemish-energy-decree-2009 p-4c7d0d511f59456591a5afdf (cited by lk-54fa9a26-09c0-4db0-b8ef-ed797e845331)

```text
§ 3. De marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken op grond van § 1, of toegang te verlenen aan de personeelsleden van de Vlaamse Nutsregulator op grond van § 2, is verplicht om binnen de door de Vlaamse Nutsregulator gestelde termijn alle medewerking te verlenen.
Gegevens of inlichtingen die in het kader van § 1 en § 2 worden verkregen, gebruikt de Vlaamse Nutsregulator alleen voor de uitoefening van haar taken en bevoegdheden, vermeld in de artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-293c5ad3ea4ae948ff32270f (context by lk-54fa9a26-09c0-4db0-b8ef-ed797e845331)

```text
Elke overtreding van het beroepsgeheim, zoals vermeld in de artikelen 4.1.11 en 4.6.7, wordt gestraft met de straffen die bepaald zijn in artikel 352 van het Strafwetboek.
```

### flemish-energy-decree-2009 p-ad7652b616d794c381af4c29 (context by lk-54fa9a26-09c0-4db0-b8ef-ed797e845331)

```text
§ 1. De Vlaamse Nutsregulator kan aan een marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier of tussenpersoon bij de levering van thermische energie, of aan hun aangestelden, bestuurders, managers en personeelsleden de gegevens en inlichtingen vragen die nodig zijn voor de uitvoering van zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator.
Een marktpartij, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, warmte- of koudeleverancier, tussenpersoon bij de levering van thermische energie, of hun aangestelden, bestuurders, managers en personeelsleden, tot wie de Vlaamse Nutsregulator een vraag heeft gericht om gegevens en inlichtingen te verstrekken die nodig zijn om zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator, uit te voeren, is verplicht om die gegevens en inlichtingen accuraat, volledig en consistent mee te delen aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-8170d0b1b52659f492f9a480 (context by lk-54fa9a26-09c0-4db0-b8ef-ed797e845331)

```text
72° internationale scheepvaartbunkers : de hoeveelheid energie die geleverd wordt aan schepen die op buitenlandse havens varen;
72/1° K-peilvolume : elke eenheid van aaneengesloten lokalen die in hetzelfde gebouw gelegen zijn, die het voorwerp zijn van werken van dezelfde aard en die moeten voldoen aan dezelfde K-peileis;
73° ...;
74° karakteristiek jaarlijks primair energieverbruik : het conventioneel bepaalde jaarlijkse energieverbruik van een gebouw, uitgedrukt in primaire energie-equivalenten;
74° /0 ketellichaam: het geheel van onderdelen van een stookolieketel die niet instaan voor de verbranding van de brandstof maar wel voor de overdracht van de verbrandingswarmte naar water;
74° /1 klantengroep: iedere groep van distributienetgebruikers die elektriciteit, aardgas of biogas injecteren en/of afnemen van het distributienet en die zich kenmerkt door het type netwerk waarop de netgebruiker is aangesloten, het type aansluiting waarover die netgebruiker beschikt, de automatische compensatie van afgenomen en geïnjecteerde elektriciteit, het jaarverbruik, het type meetinstallatie, het toegangsvermogen, het piekvermogen of door het feit of die netgebruiker al dan niet elektriciteit of biogas injecteert op het netwerk waarop die netgebruiker is aangesloten, door het feit of die netgebruiker aan energiedelen of de verkoop van energie binnen een appartementsgebouw of multifunctioneel gebouw als vermeld in artikel 7.2.1, §1, tweede lid, 1°, en 7.2.3, §2, eerste lid, doet, of door het feit of die netgebruiker een beschermde afnemer is, met dien verstande dat één netgebruiker volgens zijn toegangspunten tot verschillende klantengroepen kan behoren;
75° kleine onderneming : ondernemingen die cumulatief aan de volgende voorwaarden voldoen :
a) minder dan 50 werknemers tewerkstellen;
b) een jaaromzet hebben van maximaal 10 miljoen euro of een jaarlijks balanstotaal van maximaal 10 miljoen euro;
c) beantwoorden aan het zelfstandigheidscriterium;
75°/1 kolencentrale : elektriciteitsproductie-eenheid waar producten met de GN-codes 2701, 2702, 2703 of 2704, zoals bedoeld in de EG-verordening nr. 2031/2001 van de Europese Commissie van 6 augustus 2001 tot wijziging van bijlage I van EEG-Verordening nr. 2658/87 van de Raad met betrekking tot de tarief- en statistieknomenclatuur en het gemeenschappelijke douanetarief, als brandstof worden of werden gebruikt;
75/2° kostenoptimaal niveau: het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, waarbij:
a) de laagste kosten worden bepaald aan de hand van de energiegerelateerde investeringskosten, de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de betrokken gebouwencategorie, inkomsten van geproduceerde energie), waar van toepassing en verwijderingskosten, waar van toepassing;
b) de resterende geraamde economische levensduur van een gebouw, waarbij de energieprestatie-eisen voor het gebouw in zijn geheel worden vastgesteld, hetzij op de geraamde economische levensduur van een onderdeel van een gebouw, waarbij de energieprestatie-eisen voor afzonderlijke onderdelen van gebouwen worden vastgesteld;
en dat binnen het scala van prestatieniveaus ligt waar de berekende kosten-batenanalyse over de geraamde economische levensduur positief is;
75° /3 kredietgever: de natuurlijke persoon of rechtspersoon, vermeld in artikel I.9, 34°, van het Wetboek van Economisch Recht;
76° kwalitatieve warmte-krachtinstallatie: warmte-krachtinstallatie waarvan het productieproces voldoet aan de kwaliteitsvoorwaarden die opgelegd zijn overeenkomstig artikel 7.1.2, § 4;
77° kwalitatieve warmte-krachtkoppeling: warmte-krachtkoppeling die voldoet aan de kwaliteitsvereisten, opgelegd overeenkomstig artikel 7.1.2, § 4;
77° /1 laagspanning: een nominaal spanningsniveau van 1000 volt of lager;
77°/2 leersteuncentrum: een centrum als vermeld in artikel 5, 10°, van het decreet van 5 mei 2023 over leersteun;
```

### flemish-energy-decree-2009 p-151898f73f0baf29dd0fcc02 (cited by lk-54fa9a26-09c0-4db0-b8ef-ed797e845331)

```text
78° leverancier : elke natuurlijke persoon of rechtspersoon die aan afnemers elektriciteit of aardgas verkoopt behoudens indien de verkoop plaatsvindt via een directe lijn, een directe leiding of privédistributienet;
78°/1 leveringscontract met een vaste looptijd en een vaste prijs: een contract voor de levering van elektriciteit of aardgas tussen een leverancier en een afnemer dat garandeert dat de contractuele voorwaarden, inclusief de prijs, voor de duur van het contract ongewijzigd blijven, maar dat voor een vaste prijs een piek- en dalprijsvariatie kan bevatten, en waarbij veranderingen in de uiteindelijke factuur uitsluitend het gevolg kunnen zijn van elementen die niet door de leveranciers worden bepaald, zoals belastingen, heffingen en openbaredienstverplichtingen;
79° lokale adviescommissie : commissie als vermeld in artikel 7 van het decreet van 20 december 1996 tot regeling van het recht op minimumlevering van elektriciteit, gas en water;
79° /0 lokale congestie: een situatie waarin een element van het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het koppelpunt met het plaatselijk vervoernet van elektriciteit of het transmissienet niet alle fysieke stromen kan opvangen zonder de operationele veiligheid in gevaar te brengen;
79° /1 lopende projecten : projecten met startdatum tot en met de eerstvolgende hieronder genoemde van toepassing zijnde datum :
a) 31 juli;
b) ...;
80° m3(n) : de hoeveelheid gas die, bij een temperatuur van nul graden Celsius en onder absolute druk van 1,01325 bar, een volume van één kubieke meter inneemt;
80° /1 marktdeelnemer: een natuurlijke persoon of rechtspersoon die elektriciteit aankoopt, verkoopt of produceert, flexibiliteits- of aggregatiediensten verleent of energieopslagdiensten exploiteert, met inbegrip van het plaatsen van handelsorders op een of meer elektriciteitsmarkten of op de markt voor lokale congestie, inclusief op balanceringsmarkten;
81° marktpartij : producent, aardgasinvoerder, distributienetbeheerder, beheerder van het plaatselijk vervoernet van elektriciteit, transmissienetbeheerder, de beheerder van het vervoernet, werkmaatschappij, aanbieder van energiediensten, leverancier, tussenpersoon, intermediair bij de aankoop van energie, energiegemeenschap van burgers, hernieuwbare-energiegemeenschap, bevrachter, dienstverleners van flexibiliteit, aanvrager van flexibiliteit, aggregatoren of evenwichtsverantwoordelijke;
82° marktintroductieproject : project voor het installeren en monitoren van het gebruik van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën die nog niet ruim verspreid zijn in het Vlaamse Gewest, door een particulier, een niet-commerciële instelling, een publiekrechtelijke persoon of een onderneming, die niet de ontwikkelaar, fabrikant of distributeur ervan is;
82° /1 meetgegevens: gegevens die verkregen worden door of gebaseerd zijn op een telling of meting door middel van een meetinrichting;
83° melding : de verplichte melding van de handelingen aan het college van burgemeester en schepenen, vermeld in artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
84° met een onderneming geassocieerde ondernemingen : de ondernemingen, met uitsluiting van de gemeenten en de netbeheerders, waarin de onderneming een deelneming bezit en waarin ze een invloed van betekenis uitoefent op de oriëntatie van het beleid; behoudens tegenbewijs wordt een invloed van betekenis vermoed als de stemrechten die aan deze deelneming verbonden zijn één vijfde of meer vertegenwoordigen van het totaal aantal stemrechten van de aandeel-houders of vennoten van deze ondernemingen;
85° met een onderneming verbonden ondernemingen : de ondernemingen, met uitsluiting van de gemeenten en de netbeheerders :
a) waarover de onderneming een controlebevoegdheid, vermeld in het Wetboek van vennootschappen, uitoefent;
b) die een controlebevoegdheid, vermeld in het Wetboek van vennootschappen, over de onderneming uitoefenen;
c) waarmee de onderneming een consortium, vermeld in het Wetboek van vennootschappen, vormt;
d) die, bij weten van haar bestuursorgaan, onder de controle staan van de ondernemingen, vermeld in a), b) en c) ;
86° middelgrote onderneming : ondernemingen die cumulatief aan de volgende voorwaarden voldoen :
```

### flemish-energy-decree-2009 p-33f5f7bab4c49d41e140256f (context by lk-54fa9a26-09c0-4db0-b8ef-ed797e845331)

```text
a) minder dan 250 werknemers tewerkstellen;
b) een jaaromzet hebben van maximaal 50 miljoen euro of een jaarlijks balanstotaal van maximaal 43 miljoen euro;
c) beantwoorden aan het zelfstandigheidscriterium;
86° /1 middenspanning: een nominaal spanningsniveau van meer dan 1000 volt en lager dan 30 kilovolt;
87° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
88°...
89° net : distributienet, plaatselijk vervoernet van elektriciteit, transmissienet, met inbegrip van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, vervoersnet, gesloten distributienet of privédistributienet;
90° netbeheerder : een elektriciteitsdistributienetbeheerder, een aardgasdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit;
91° neteigenaar : eigenaar van een net;
91°/1 netgebruiker : een natuurlijke persoon of rechtspersoon die elektriciteit of aardgas injecteert op of afneemt van een distributienet;
91° /2 netto-afname: de afname op een toegangspunt verminderd met de injectie van een productie-installatie aangesloten op hetzelfde toegangspunt;
92° niet-commerciële instellingen : scholen, universiteiten, verzorgingsinstellingen en andere gemeenschapsdiensten, verenigingen van mede-eigenaars, kerkfabrieken, verenigingen zonder winstoogmerk en feitelijke verenigingen die een filantropisch, wetenschappelijk, technisch of pedagogisch doel nastreven op het gebied van energie, milieubescherming of bestrijding van sociale uitsluiting;
92°/0 niet-energetisch verbruik: het gebruik van een brandstof als grondstof in een industrieel proces of als smeermiddel, vet, bitumen of oplosmiddel, maar niet voor het produceren van energie als primair doel;
92° /1 niet-frequentiegerelateerde ondersteunende dienst: een dienst die wordt gebruikt door een transmissie- of distributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit voor spanningsregeling in stationaire toestand, snelle blindstroominjecties, inertie voor plaatselijke netstabiliteit, kortsluitstroom of inzetbaarheid in eilandbedrijf;
92° /1/0 niet-gereserveerde technische flexibiliteit: onmiddellijke, als alle commerciële middelen, tenzij de aankoop ervan economisch niet efficiënt is, zijn uitgeput, flexibiliteit op verzoek van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, waarbij de deelname verplicht is in het kader van de exploitatie van het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit onder onvoorziene uitzonderlijke netuitbatingsomstandigheden, al dan niet met een gereguleerde compensatie als vermeld in artikel 4.1.17/5, § 2, eerste lid;
92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:
a) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
b) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;
c) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
d) industriële gebouwen;
```

### flemish-energy-decree-2009 p-1a262cc0187d1d6909e27ed9 (cited by lk-556e2f24-443e-488f-91e4-96bdcea8c163)

```text
§ 1. Als bij controle blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, legt het VEKA tot vijf jaar na het indienen van de EPB-aangifte de verslaggever een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in punt 2.1.1 en 2.1.2 van de bijlage die bij dit decreet is gevoegd;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in punt 2.2 van de bijlage die bij dit decreet is gevoegd;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in punt 2.3 van de bijlage die bij dit decreet is gevoegd;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 2.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 2.6 van de bijlage die bij dit decreet is gevoegd;
6° 10 euro per m2 niet-gerapporteerd schildeel, met een maximum van 500 euro per niet gerapporteerd schildeel;
7° 10 euro per m2 verschil tussen de in de EPB-aangifte opgegeven brutovloeroppervlakte en de bij de controle vastgestelde brutovloeroppervlakte, met een maximum van 500 euro, zoals bepaald in punt 2.5 van de bijlage die bij dit decreet is gevoegd;
8° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 2.7.1 van de bijlage bij dit decreet;
9° 15 euro per afwijking van 1 m2 op het systeemrendement elektrische bodem/ water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 2.7.2 van de bijlage bij dit decreet;
10° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 2.7.3 van de bijlage bij dit decreet;
11° 75 eurocent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 2.7.4 van de bijlage bij dit decreet;
12° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 2.7.5 van de bijlage bij dit decreet;
13° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 2.7.6 van de bijlage bij dit decreet;
14° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 2.7.7, 1°, van de bijlage bij dit decreet;
15° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 2.7.7, 2°, van de bijlage bij dit decreet;
16° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 2.7.8 van de bijlage bij dit decreet;
17° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 2.7.9 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en alle andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 2.7.10 van de bijlage bij dit decreet;
19° 10 euro per m2 verschil tussen de oppervlakte van de ruimten waarin de eisen voor technische installaties gelden, die in de EPB-aangifte opgegeven is, en de waarde van de oppervlakte die bij controle vastgesteld is, met een maximum van 500 euro per eis voor technische installaties waarvoor de oppervlakte niet waarheidsgetrouw gerapporteerd is, bepaald op de wijze, vermeld in punt 2.8 van de bijlage bij dit decreet;
```

### flemish-energy-decree-2009 p-4b635ddde11d70c6673968c4 (cited by lk-556e2f24-443e-488f-91e4-96bdcea8c163)

```text
20° 50 euro per afwijking van 1 m op de lengte van de circulatieleiding, met een maximum van 500 euro, bepaald op de wijze, vermeld in punt 2.9 van de bijlage bij dit decreet;
21° 10 euro per afwijking van 1 m2 voor elke eis voor technische installaties die niet gerapporteerd is, met een maximum van 1000 euro per eis voor technische installaties, bepaald op de wijze, vermeld in punt 2.10 van de bijlage bij dit decreet;
22° 50 euro per afwijking van 1 m voor een circulatieleiding of combilus die niet gerapporteerd is, met een maximum van 1000 euro, bepaald op de wijze, vermeld in punt 2.11 van de bijlage bij dit decreet;
23° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 2.12 van de bijlage bij dit decreet;
24° 150 euro per niet-gerapporteerde ruimte waarvoor ventilatie-eisen gelden;
25° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 2.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Een in de EPB-aangifte vergeten schildeel kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3°, 5° en 21°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de thermische isolatie van de constructie-elementen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, op grond van afwijkingen op het vlak van het K-peil, of krachtens het eerste lid, 2°, 3°, 5° en 21°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de ventilatievoorzieningen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3° en 5°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het K-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2°, 3° en 5°.
Een in de EPB-aangifte foutief opgegeven brutovloeroppervlakte kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 5°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de netto-energiebehoefte voor verwarming kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het E-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 3°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het S-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°.
De maximale boete bedraagt 10 euro per m® beschermd volume dat nieuw gebouwd wordt, gerenoveerd wordt of een functiewijziging ondergaat en bedraagt niet meer dan 20.000 euro.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### flemish-energy-decree-2009 p-f50126bd0cf867a5c1ac8b6c (context by lk-556e2f24-443e-488f-91e4-96bdcea8c163)

```text
§ 2. Voor EPB-aangiften met betrekking tot gebouwen waarvan de startverklaring in 2006 werd ingediend, bedraagt de administratieve geldboete slechts de helft van het bedrag dat op basis van § 1, eerste lid, is verschuldigd, met een minimum van 250 euro.
```

### flemish-energy-decree-2009 p-2a3769da145e3e7ec711719e (context by lk-556e2f24-443e-488f-91e4-96bdcea8c163)

```text
§ 6. Als het VEKA vaststelt dat een natuurlijke persoon of rechtspersoon in strijd met de voorwaarden, vermeld in artikel 1.1.3, 127°, toch optreedt als verslaggever, maant het VEKA die persoon aan om binnen een gestelde termijn die activiteiten te staken en om de dossiers waarin hij actief is over te dragen aan een verslaggever, als vermeld in artikel 1.1.3, 127°. Het VEKA ontzegt die persoon tevens alle toegang tot de energieprestatiedatabank.
Als deze persoon bij het verstrijken van de termijn, vermeld in het eerste lid in gebreke blijft, legt het VEKA hem een boete op van 500 euro per ingediende EPB-aangifte.
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-56143df6-ea03-4c15-8497-a063fcaeabde, lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (cited by lk-56143df6-ea03-4c15-8497-a063fcaeabde, lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a)

```text
§ 1. Wat betreft installaties met startdatum voor 1 januari 2013 en gelegen in het Vlaamse Gewest, wordt een groenestroomcertificaat toegekend aan de eigenaar van de productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, voor iedere 1 000 kWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen.
Een productie-installatie met startdatum voor 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun.
In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:
1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;
2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;
3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd.
In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :
a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]
b) 100.000 euro bedraagt; en
c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie.
Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid.
§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 euro.
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (context by lk-56143df6-ea03-4c15-8497-a063fcaeabde, lk-67e6ec08-178c-44ac-92be-b66c99ff6c5a)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### be-2023047706-gazette-article p-6a1ccb37dfbab76cfa207270 (context by lk-56143df6-ea03-4c15-8497-a063fcaeabde)

```text
Art. 21. In artikel 5.1.3, § 1, van hetzelfde decreet, ingevoegd bij het decreet van 24 februari 2017 en gewijzigd bij de decreten van 16 november 2018 en 30 oktober 2020, worden de woorden "beheerder van het transmissienet" telkens vervangen door het woord "transmissienetbeheerder".
```

### be-2023047706-gazette-article p-ca8b55fbfd2830184ffe97fd (cited by lk-56143df6-ea03-4c15-8497-a063fcaeabde)

```text
Art. 22. In artikel 7.1.1, § 2, zesde lid, van hetzelfde decreet, ingevoegd bij het decreet van 26 april 2019 en gewijzigd bij de decreten van 17 december 2021 en 18 maart 2022, wordt tussen de zinsnede "vanaf 1 september 2019" en de woorden "in dienst genomen" de zinsnede "tot en met 31 december 2022" ingevoegd.
```

### be-2023047706-gazette-article p-681218fdbf94581fc99996fa (context by lk-56143df6-ea03-4c15-8497-a063fcaeabde)

```text
Art. 23. In artikel 7.1.10 van hetzelfde decreet, het laatst gewijzigd bij het decreet van 23 december 2022, worden de volgende wijzigingen aangebracht:
1° de woorden "beheerder van het transmissienet" worden telkens vervangen door het woord "transmissienetbeheerder";
2° in paragraaf 2, tweede lid, worden punt 9° tot en met 12° vervangen door wat volgt:
"9° 0,11 in 2025;
10° 0,11 in 2026;
11° 0,11 in 2027;
12° 0,11 in 2028;";
3° aan paragraaf 2, tweede lid, worden een punt 13° tot en met 15° toegevoegd, die luiden als volgt:
"13° 0,10 in 2029;
14° 0,09 in 2030;
15° 0,08 in 2031 en daarna.".
```

### flemish-energy-decree-2009 p-1a7789a63506edeb9833e0b6 (context by lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b)

```text
§ 5. De netbeheerder kan de uitbetaling schorsen van de minimumsteun, bedoeld in § 1 en § 3, aan installaties, aangesloten op zijn net of op gesloten distributienetten, gekoppeld aan zijn net, indien deze niet voldoen aan de verplichtingen, opgelegd in of krachtens de technische reglementen, vermeld in artikel 4.2.1, tot alsnog aan deze verplichtingen wordt voldaan.
```

### flemish-energy-decree-2009 p-0004450c0e9527c825bd82c5 (cited by lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b)

```text
§ 1. De netbeheerders kennen een minimumsteun toe voor de productie van elektriciteit die is opgewekt in kwalitatieve warmte-krachtinstallaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net, voor zover de producent zelf daarom verzoekt. Als bewijs van zijn productie van elektriciteit uit kwalitatieve warmte-krachtkoppeling draagt de producent het overeenstemmende aantal warmte-krachtcertificaten over aan de betrokken netbeheerder.
Een warmte-krachtcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit kwalitatieve warmte-krachtkoppeling waarvoor het betreffende warmtekrachtcertificaat niet kan worden aanvaard in het kader van artikel 7.1.11. Er kan geen steun meer worden verleend als het warmte-krachtcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is.
De minimumsteun bedraagt 27 euro per overgedragen warmte-krachtcertificaat. Voor installaties in gebruik genomen vanaf 1 januari 2012 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun 31 euro per overgedragen warmte-krachtcertificaat. Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 31 euro per overgedragen warmte-krachtcertificaat dat werd toegekend met toepassing van artikel 7.1.2, § 2.
De verplichting, vermeld in het eerste lid, geldt voor warmte-krachtinstallaties waarvoor de certificatenaanvraag werd ingediend na 30 juni 2006 en loopt over een periode van tien jaar vanaf de datum van indienstneming van de warmte-krachtinstallatie. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin warmte-krachtcertificaten worden toegekend.
```

### flemish-energy-decree-2009 p-b80aa551566400ce8ca12b07 (context by lk-5fa4d5ba-eaeb-4bc7-a62b-204e5e2e2f9b)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar warmte-krachtcertificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die warmtekrachtcertificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen warmte-krachtcertificaten en van de warmte-krachtcertificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de meerkosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-601a2da3-a732-4ab4-a241-11732c6c6eda)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-601a2da3-a732-4ab4-a241-11732c6c6eda)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-601a2da3-a732-4ab4-a241-11732c6c6eda)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-783e506aad74562261f3dca9 (context by lk-601a2da3-a732-4ab4-a241-11732c6c6eda)

```text
Art. 64. In artikel 4 van het besluit van de Vlaamse Regering van 20 december 2024 over de monitoring en rapportage van de emissies van broeikasgassen van brandstoffen bij uitslag tot verbruik en tot wijziging van het besluit van de Vlaamse Regering van 6 september 2019 over verhandelbare emissierechten voor broeikasgassen voor vaste installaties voor de periode 2021-2030,, wordt een paragraaf 1/1 ingevoegd, die luidt als volgt:
" § 1/1. Voor biomassa die door een gereglementeerde entiteit wordt uitgeslagen tot verbruik en waarvoor een bewijs van duurzaamheid als vermeld in uitvoeringsverordening (EU) 2018/2066 en via verwijzing ervan in de Uitvoeringsverordening (EU) 2022/996 van de Commissie van 14 juni 2022 betreffende de voorschriften om de duurzaamheids- en broeikasgasreductiecriteria alsmede de criteria inzake laag risico op indirecte veranderingen in landgebruik te controleren, noodzakelijk is, moet een bewijs van duurzaamheid in de zin van een van de vrijwillige certificeringssystemen die door de Europese Commissie overeenkomstig artikel 30, §§ 4 en 5, van Richtlijn (EU) 2018/2001 van het Europees Parlement en de Raad van 11 december 2018 ter bevordering van het gebruik van energie uit hernieuwbare bronnen zijn erkend, worden voorgelegd.
Het voorgelegde bewijs wordt geverifieerd en opgenomen in het geverifieerd emissieverslag dat uiterlijk 14 april bij het VEKA wordt ingediend conform paragraaf 1.".
HOOFDSTUK 7. - Overgangs- en slotbepalingen
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (cited by lk-601a2da3-a732-4ab4-a241-11732c6c6eda)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (context by lk-601a2da3-a732-4ab4-a241-11732c6c6eda)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-decree-2009 p-e959b84101b275ac6d00454a (context by lk-69869224-a6f5-4f2d-89ee-09a9752b7d39)

```text
§ 1. De netbeheerders kennen voor zover de producent zelf daarom verzoekt een minimumsteun toe voor de productie van elektriciteit uit hernieuwbare energiebronnen die is opgewekt in installaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net. Als bewijs van zijn productie van elektriciteit uit hernieuwbare energiebronnen draagt de producent het overeenstemmende aantal groenestroomcertificaten over aan de betrokken netbeheerder.
Een groenestroomcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit hernieuwbare energiebronnen waarvoor het betreffende groenestroomcertificaat niet kan worden aanvaard in het kader van artikel 7.1.10. Er kan geen steun meer worden verleend als het groenestroomcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is.
De minimumsteun wordt vastgelegd afhankelijk van de gebruikte hernieuwbare energiebron en de gebruikte productietechnologie.
Voor installaties in gebruik genomen vóór 1 januari 2010 bedraagt de minimumsteun :
1° voor zonne-energie : 450 euro per overgedragen certificaat;
2° voor waterkracht, getijden- en golfslagenergie en aardwarmte : 95 euro per overgedragen certificaat;
3° voor windenergie op land en voor organisch-biologische stoffen waarbij al dan niet co-verbranding wordt toegepast, voor de vergisting van organisch-biologische stoffen in stortplaatsen, en voor het organisch-biologisch deel van restafval : 80 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering : 100 euro per overgedragen certificaat.
Voor installaties in gebruik genomen vanaf 1 januari 2010 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun :
1° voor waterkracht, voor getijden- en golfslagenergie, voor aardwarmte, voor windenergie op land, voor vaste of vloeibare biomassa, biomassa-afval en biogas, voor zover deze niet vermeld worden in punt 2° : 90 euro per overgedragen certificaat;
2° voor stortgas, voor biogas uit vergisting van afvalwater(zuiveringsslib) of rioolwaterzuivering(sslib) en voor verbranding van restafval : 60 euro per overgedragen certificaat;
3° voor andere technieken : 60 euro per overgedragen certificaat;
4° voor biogasinstallaties die niet vermeld zijn in punt 2° : 90 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering :
a) wanneer deze installaties in dienst zijn genomen voor 1 januari 2012 : 100 euro per overgedragen certificaat;
b) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en een ecologiepremie kregen toegekend : 100 euro per overgedragen certificaat;
c) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en geen ecologiepremie kregen toegekend : 110 euro per overgedragen certificaat;
5° voor zonne-energie bedraagt de minimumsteun per overgedragen certificaat :
a) voor installaties in gebruik genomen in het jaar 2010 : 350 euro;
b) voor installaties met een piekvermogen van maximaal 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 300 euro;
```

### flemish-energy-decree-2009 p-4b0a5c7d507d2bd49d672551 (cited by lk-69869224-a6f5-4f2d-89ee-09a9752b7d39)

```text
3) voor installaties in gebruik genomen vanaf 1 oktober 2011 tot en met 31 december 2011 : 270 euro;
4) voor installaties in gebruik genomen vanaf 1 januari 2012 tot en met 31 maart 2012 : 250 euro;
5) voor installaties in gebruik genomen vanaf 1 april 2012 tot en met 30 juni 2012 : 230 euro;
6) voor installaties in gebruik genomen vanaf 1 juli 2012 tot en met 31 juli 2012 : 210 euro;
7) voor installaties in gebruik genomen vanaf 1 augustus 2012 tot en met 31 december 2012 : 90 euro;
c) voor installaties met een piekvermogen van meer dan 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 240 euro;
3) voor installaties in gebruik genomen vanaf 1 oktober 2011 tot en met 31 december 2011 : 150 euro;
4) voor installaties in gebruik genomen vanaf 1 januari 2012 tot en met 31 december 2012 : 90 euro.
Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 93 euro per overgedragen groenestroomcertificaat dat werd toegekend met toepassing van artikel 7.1.1, § 2. Deze minimumsteun geldt ook voor installaties met startdatum voor 1 januari 2013 die groenestroomcertificaten ontvangen met toepassing van artikel 7.1.1, § 1, vierde en vijfde lid, en die reeds minimumsteun ontvingen voor installaties met startdatum voor 1 januari 2013.
Als een installatie voor zonne-energie wordt uitgebreid in een periode die recht geeft op een andere minimumsteun dan de minimumsteun op de datum van indienstneming van de oorspronkelijke installatie of de vorige uitbreiding, moet een aparte productiemeter en omvormer worden geplaatst voor de meting van de productie van de bijgeplaatste zonnepanelen. De minimumsteun voor de groenestroomcertificaten toegekend voor de productie via deze bijgeplaatste zonnepanelen is de minimumsteun van de datum van indienstneming van de uitbreiding van de installatie.
De verplichting, vermeld in het eerste lid, begint bij de inwerkingstelling van een nieuwe productie-installatie en loopt over een periode van tien jaar. Voor nieuwe en bestaande installaties voor gft-vergisting met nacompostering loopt deze verplichting over een periode van twintig jaar vanaf de inwerkingstelling. In het geval van zonne-energie loopt de verplichting voor installaties die in dienst zijn genomen vanaf 1 januari 2006 tot en met 31 juli 2012 over een periode van twintig jaar. Voor zonne-energie-installaties die in dienst worden genomen vanaf 1 augustus 2012 tot en met 31 december 2012 loopt de verplichting over een periode van tien jaar. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin groenestroomcertificaten worden toegekend.
In afwijking van het achtste lid loopt de verplichting, vermeld in het eerste lid, in de gevallen, vermeld in artikel 7.1.1, § 1, derde lid, tot het einde van de verlenging van de steunperiode.
In afwijking van het achtste lid, kunnen nieuwe productie-installaties die over een omgevingsvergunning moeten beschikken, in aanmerking komen voor de minimumsteun die geldt op het moment dat de omgevingsvergunning of als er voor de exploitatie van de ingedeelde inrichting of activiteit van het project enerzijds en het uitvoeren van de stedenbouwkundige handelingen anderzijds een afzonderlijke omgevingsvergunning werd verleend, de laatste van die vergunningen werd verkregen, op voorwaarde dat na het verlenen van die laatste vergunning de installatie in gebruik wordt genomen binnen de volgende termijn :
1° voor zonne-energie binnen 12 maanden;
2° voor alle andere technologieën binnen 36 maanden.
De Vlaamse Regering kan voor projectcategorieën waarvoor een specifieke onrendabele top wordt bepaald, beslissen om de termijnen, vermeld in het tiende lid, te verlengen.
De Vlaamse Regering kan verdere definities voor toepassing van deze paragraaf vastleggen.
```

### flemish-energy-decree-2009 p-2d5b4aea00ddc653fe87a847 (context by lk-69869224-a6f5-4f2d-89ee-09a9752b7d39)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar certificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die certificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen certificaten en van de certificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kost van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

### flemish-energy-decree-2009 p-29b0d3c668ddc8c562597b08 (context by lk-6a6add14-4ec8-489f-b15b-e15a72669f26)

```text
De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume en 10 euro per m3 beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat.
```

### flemish-energy-decree-2009 p-ab7b1c78f25d4610be07392a (context by lk-6bb25ab1-48fd-4ca9-bb87-20f046216f90)

```text
De Vlaamse Regering kan op voorstel van de Vlaamse minister, bevoegd voor de energie, schulden die ten aanzien van het Vlaamse Gewest in het kader van de toekenning van steun voor energetische renovatieprojecten van noodkoopwoningen werden gemaakt geheel of gedeeltelijk kwijtschelden. De Vlaamse Regering bepaalt de nadere regels met betrekking tot de modaliteiten en de voorwaarden waaronder deze kwijtschelding kan geschieden.
```

### flemish-energy-decree-2009 p-0f9964a88348a9a114559561 (cited by lk-6bb25ab1-48fd-4ca9-bb87-20f046216f90)

```text
Vanaf 1 april 2022 rapporteren de installateurs van stookolieketels per kwartaal aan het VEKA een lijst met adressen van de residentiële en niet-residentiële gebouwen waarin ze gedurende het vorige kwartaal een of meer stookolieketels of ketellichamen hebben geïnstalleerd of vervangen. Deze gegevens worden opgenomen in de databank, vermeld in artikel 12.5.1. De Vlaamse Regering kan nadere regels vaststellen voor de vorm en de inhoud van die meldingen.
```

### flemish-energy-decree-2009 p-da443c5837b97a3caffcd889 (context by lk-6bb25ab1-48fd-4ca9-bb87-20f046216f90)

```text
Als het VEKA vaststelt dat er in een residentieel of niet-residentieel gebouw in strijd met artikel 11.1/1.3 een stookolieketel of een ketellichaam is geplaatst of vervangen, legt het aan de betrokken aangifteplichtige een administratieve geldboete van 3000 euro op, vermeerderd met 2000 euro per gebouweenheid in het gebouw.
In afwijking van het eerste lid wordt de administratieve geldboete aan de eigenaar of de houder van een zakelijk recht op het gebouw opgelegd als de stookolieketel of het ketellichaam in strijd met artikel 11.1/1.3 werd geplaatst of vervangen los van werkzaamheden die vallen onder het toepassingsgebied van de energieprestatieregelgeving, vermeld in artikel 11.1.1.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

