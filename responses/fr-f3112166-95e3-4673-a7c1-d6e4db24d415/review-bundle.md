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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 }
]
```

## lk-3b057a62-00fa-4777-a522-1529e3062cdf

- inputSha256: `fd6b440e312a5c4c9ee301a0764c355f9d738c9f5a4c71d022c32fa5419512b1`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-e9c3a053333f978c381ad1ee (cited), brussels-brudalex-2016/p-9479798557988f5e681afbaa (cited), brussels-brudalex-2016/p-96bfe3910bfccad5f3425b61 (context), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (cited), brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b057a62-00fa-4777-a522-1529e3062cdf","kind":"prohibition","title":"Brudalex art. 4.8.7 § 1 (future law, inserted by art. 2 of the decree of 24 October 2024, in force from 13 August 2027; chapter 8, section 4, subsection 1): it is prohibited to mix a batch of recycled aggregates with waste or with materials of better quality in order to meet the conditions of points 1 to 5 of § 2; this applies within the chapter 8 scope of art. 4.8.1 § 1 (recycled aggregates applied durably, bound in another material with a binder or not mixing with the soil) and not to recycled aggregates applied under chapter 9 (art. 4.8.1 § 6)","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"Art. 4.8.7.TOEKOMSTIG_RECHT.\n[1 Kwaliteit\n§ 1. Het is verboden om een partij gerecycleerde granulaten te mengen met afvalstoffen of met materialen van een betere kwaliteit om aan de voorwaarden bepaald in punten 1 tot en met 5 van paragraaf 2 te voldoen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-e9c3a053333f978c381ad1ee","quote":"Onderafdeling 1.TOEKOMSTIG_RECHT.\n[1 - Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-88fa75306343117f24b960be","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever produces or handles a batch of recycled aggregates within the chapter 8 scope of art. 4.8.1 § 1; the paragraph names no addressee.","evidenceIds":["e1","e4"]},"action":{"text":"Does not mix a batch of recycled aggregates with waste or with materials of better quality to meet the conditions of § 2, points 1 to 5.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 4.8.7 is in chapter 8, section 4, subsection 1 ('Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten'). Chapter 8 applies to the production and use of recycled aggregates applied durably that are processed into another material with a binder or do not mix with the soil (art. 4.8.1 § 1). Recycled aggregates applied under chapter 9 of title IV (use in or on the soil) meet chapter 8 except subsection 1 of section 4 and arts. 4.8.16 and 4.8.17, and chapter 9 (art. 4.8.1 § 6), so this article does not apply to them.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), inserted by art. 2 of the decree of 24 October 2024, in force from 13 August 2027; the scope article 4.8.1 is in force from 1 August 2025.","evidenceIds":["e1","e2","e6"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-af2562de-94e3-4296-9389-7013a199709a (art. 4.8.7); this record holds the § 1 mixing prohibition. The § 2 quality conditions with the § 3 groundwater derogation are lk-3badba59-a773-4b64-94e0-c53dcd0a4c98. The chapter 8 scope (art. 4.8.1 § 1) and the chapter 9 exclusion (art. 4.8.1 § 6) are now stated. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Future law: applies from 13 August 2027, not before.","Art. 4.8.1 is in force from 1 August 2025 per its archived note; its §§ 1-3 are record lk-1f2d4473-79e6-4f20-8ea6-81ce00f6c51a. Art. 4.8.1 § 5 (record lk-ea1f6703-466f-4629-abd5-23a848b5a1a1) requires recycled aggregates in temporary worksite use to meet sections 4 and 5 of chapter 8. Recycled aggregates used in or on the soil follow art. 4.9.5 § 2 instead.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af2562de-94e3-4296-9389-7013a199709a","evidenceIds":["e1"],"note":"Atomic successor: art. 4.8.7 § 1 (prohibition to mix a batch to meet the quality conditions)."}]}
```

## lk-3badba59-a773-4b64-94e0-c53dcd0a4c98

- inputSha256: `1f4a1a901f6aca5ec33fb66b14e1ef1c195cba9b77ed955d868e4fe7539970a1`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-e9c3a053333f978c381ad1ee (cited), brussels-brudalex-2016/p-9479798557988f5e681afbaa (cited), brussels-brudalex-2016/p-96bfe3910bfccad5f3425b61 (context), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (cited), brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3badba59-a773-4b64-94e0-c53dcd0a4c98","kind":"threshold","title":"Brudalex art. 4.8.7 §§ 2-3 (future law, inserted by art. 2 of the decree of 24 October 2024, in force from 13 August 2027; chapter 8, section 4, subsection 1): within the chapter 8 scope of art. 4.8.1 § 1 and not for recycled aggregates applied under chapter 9 (art. 4.8.1 § 6), each batch of recycled aggregates meets the leaching limits for heavy metals of annex 22 (no leaching test needed if the total concentration meets the annex limit) and the other annex 22 limits, specific PAH limits for asphalt granulate, recycled bituminous granulate and asphalt screening sand (which need not meet the mineral-oil total limit), the residential-zone intervention values of the soil ordinance for suspected or known contaminants not in annex 22, and at most 5.0 cm³/kg dry matter floating, 1.0% non-floating and 2.0% glass physical contaminants; aggregates used in direct contact with groundwater meet the soil ordinance's remediation standards instead of points 1 to 4","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 2. Elke partij gerecycleerde granulaten voldoet aan de volgende cumulatieve voorwaarden:\n1. de concentraties van de zware metalen voldoen aan de uitloognormen zoals opgenomen in de tabel van bijlage 22. Echter, wanneer de totaalconcentratie de norm uit deze bijlage respecteert, is de uitloogproef niet vereist;\n2. de concentraties van de overige verontreinigingen zijn lager dan de normen van bijlage 22;\n3. de totaalconcentraties van de polycyclische aromatische koolwaterstoffen (PAK) voor de stromen asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt wijken af van het hierboven vermeld punt 2. De specifieke normen voor de PAK's zijn van toepassing. Daarenboven dienen deze drie stromen niet te voldoen aan de norm betreffende de totaalconcentratie van minerale oliën zoals opgenomen in bijlage 22;\n4. de verontreinigingen waarvan de uitbater de aanwezigheid vermoedt of waarvan hij, op basis; vervangen door, van eerdere onderzoeken, zelfcontrole of inventarissen, kennis heeft, én die niet opgenomen zijn in de tabel van bijlage 22, dienen te voldoen aan de interventienormen voor woonzone van de ordonnantie bodem;\n5. bevat maximaal de volgende gehalten aan fysische verontreinigingen:\na. vlottende verontreinigingen: 5,0 cm3/kg droge stof;\nb. niet-vlottende verontreinigingen: 1,0 % (massa/massa);\nc. glas: 2,0 % (massa/massa)."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 3. In afwijking op de voorwaarden van § 2 punten 1 tot en met 4, respecteren de gerecycleerde granulaten die gebruikt worden in direct contact met het grondwater de saneringsnormen van de ordonnantie bodem."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 4. De minister kan de tabel van bijlage 22 aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in Europese of regionale regelgevingen via een ministerieel besluit.]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-e9c3a053333f978c381ad1ee","quote":"Onderafdeling 1.TOEKOMSTIG_RECHT.\n[1 - Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten]1"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-88fa75306343117f24b960be","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Producer (crusher operator) of a batch of recycled aggregates within the chapter 8 scope of art. 4.8.1 § 1.","evidenceIds":["e1","e6"]},"action":{"text":"Ensures that each batch meets the cumulative quality conditions of § 2 (or, in direct contact with groundwater, the remediation standards of § 3).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: art. 4.8.7 is in chapter 8, section 4, subsection 1 ('Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten'). Chapter 8 applies to the production and use of recycled aggregates applied durably that are processed into another material with a binder or do not mix with the soil (art. 4.8.1 § 1). Recycled aggregates applied under chapter 9 of title IV (use in or on the soil) meet chapter 8 except subsection 1 of section 4 and arts. 4.8.16 and 4.8.17, and chapter 9 (art. 4.8.1 § 6), so this article does not apply to them.","evidenceIds":["e5","e6","e7"]},{"text":"Heavy metals meet the leaching limits of annex 22 (no leaching test if the total concentration meets the annex limit); other contaminants are below annex 22 limits; PAH-specific limits for asphalt granulate, recycled bituminous granulate and asphalt screening sand, which need not meet the mineral-oil total limit; suspected or known contaminants not in annex 22 meet the residential-zone intervention values of the soil ordinance. The minister may adapt the annex 22 table by ministerial decree (§ 4).","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Aggregates used in direct contact with groundwater meet the soil ordinance's remediation standards instead of § 2, points 1-4.","evidenceIds":["e2"]}],"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), in force from 13 August 2027; the scope article 4.8.1 is in force from 1 August 2025.","evidenceIds":["e1","e4","e8"]}],"quantities":[{"text":"Physical contaminants at most: floating 5.0 cm³/kg dry matter; non-floating 1.0% (mass/mass); glass 2.0% (mass/mass).","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-af2562de-94e3-4296-9389-7013a199709a (art. 4.8.7); this record holds the § 2 quality conditions and the § 3 groundwater derogation. The § 1 mixing prohibition is lk-3b057a62-00fa-4777-a522-1529e3062cdf. The chapter 8 scope (art. 4.8.1 § 1) and the chapter 9 exclusion (art. 4.8.1 § 6) are now stated, and the art. 4.9.7 cross-reference is noted. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Future law: applies from 13 August 2027, not before. Annex 22 (limit values) was not read.","Art. 4.8.1 is in force from 1 August 2025 per its archived note; its §§ 1-3 are record lk-1f2d4473-79e6-4f20-8ea6-81ce00f6c51a. Art. 4.8.1 § 5 (record lk-ea1f6703-466f-4629-abd5-23a848b5a1a1) requires recycled aggregates in temporary worksite use to meet sections 4 and 5 of chapter 8. Recycled aggregates used in or on the soil follow art. 4.9.5 § 2 instead.","Art. 4.9.7 (in force from 1 August 2025, record lk-cd03147d-da9a-4044-b917-e2375c56dcfd) allows soil processed into another material to be used under the conditions of art. 4.8.7, by derogation from art. 4.9.4, although art. 4.8.7 itself enters into force on 13 August 2027; how that reference applies before 13 August 2027 is not resolved here.","Point 4 contains an editing artefact in the archived text ('op basis; vervangen door, van eerdere onderzoeken'); the reading here follows the evident sense.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af2562de-94e3-4296-9389-7013a199709a","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 4.8.7 §§ 2-3 (quality conditions and groundwater derogation)."}]}
```

## lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5

- inputSha256: `6f9c5f813830dc882a96e570b837aa7db5ec0194ef2850f6f27c96e3592428bb`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (context), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (cited), ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 3, c 4)-5): the holder of the number plate or the applicant reports every change concerning the vehicle to the City of Ghent in writing (preferably by e-mail) within 30 calendar days after the information concerned lapses or changes; if it is found that the permit conditions are no longer met, the LEZ permit is withdrawn without refund; a granted permit qualifies for a refund only in the cases set in the LEZ retribution regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"5) Elke mogelijke wijziging met betrekking tot het voertuig moet door de titularis van de\nnummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen of wijzigen van\nde desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via e-mail) worden\ngemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is,\nwordt de LEZ-toelating ingetrokken zonder terugbetaling."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"4) De verleende LEZ-toelating komt enkel in aanmerking voor terugbetaling in de gevallen\nbepaald in het ‘Retributiereglement voor een lage-emissiezone in Gent’."}],"actor":{"text":"The holder of the number plate or the applicant of a LEZ permit.","evidenceIds":["e1"]},"action":{"text":"Reports every change concerning the vehicle to the City of Ghent in writing (preferably by e-mail).","evidenceIds":["e1"]},"exceptions":[{"text":"Withdrawal without refund when it is found that the permit conditions are no longer met; otherwise a refund only in the cases set by the LEZ retribution regulation.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Changes reported within 30 calendar days after the information concerned lapses or changes.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-a9e81582-7d38-498e-83f4-49d23330be89 (art. 4, § 3, c); this record holds the change-reporting duty and withdrawal without refund (c 5)), with the refund rule of c 4) as context. Definitive approval and validity are lk-57422733-5b05-41f9-b3ab-6fbe1c113c32; transferability is lk-636f7c24-ed0a-4219-bf08-3df708b81f4a. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Refund cases are set in the LEZ retribution regulation (`ghent-lez-price-regulation-2025-12-17`), not read here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9e81582-7d38-498e-83f4-49d23330be89","evidenceIds":["e1"],"note":"Atomic successor: 30-day change report and withdrawal without refund (art. 4, § 3, c 4)-5))."}]}
```

## lk-57422733-5b05-41f9-b3ab-6fbe1c113c32

- inputSha256: `66d88f4994b1f47050783297809be6fe39d23f325f96ac860cb9f051db8f30b3`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57422733-5b05-41f9-b3ab-6fbe1c113c32","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 3, c 1)-2): a LEZ permit is definitive only from the City of Ghent's express written approval, which states its start and end date; its validity can never be longer than the period in which the vehicle qualifies for a LEZ permit under art. 4, § 3; depending on the vehicle category it is issued with a validity of a week, a month, four months or a year","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"1) De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring (schriftelijk) ervan\ndoor de Stad Gent. De ingangs- en einddatum van de LEZ-toelating worden vermeld in die\ndefinitieve goedkeuring. De geldigheidsduur van de LEZ-toelating kan echter nooit langer\nzijn dan de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-\ntoelating zoals vermeld in artikel 4, §3 van dit reglement."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"2) Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een\ngeldigheidsduur van een week, een maand, vier maanden of een jaar."}],"actor":{"text":"The City of Ghent, when approving a LEZ permit; applicants and permit holders rely on the approval.","evidenceIds":["e1"]},"action":{"text":"Approves the LEZ permit expressly in writing, stating its start and end date, for a validity of a week, a month, four months or a year depending on the vehicle category.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The permit is definitive only from the city's express written approval; its validity can never exceed the period in which the vehicle qualifies for a LEZ permit under art. 4, § 3.","evidenceIds":["e1"]}],"quantities":[{"text":"Validity of one week, one month, four months or one year depending on the vehicle category.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-a9e81582-7d38-498e-83f4-49d23330be89 (art. 4, § 3, c); this record holds when a permit becomes definitive and its validity (c 1)-2)). Transferability (c 3), with art. 7) is lk-636f7c24-ed0a-4219-bf08-3df708b81f4a; the change-reporting duty, withdrawal without refund and refund cases (c 4)-5)) are lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Which validity applies to which vehicle category is not stated in the quoted paragraphs.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9e81582-7d38-498e-83f4-49d23330be89","evidenceIds":["e1","e2"],"note":"Atomic successor: definitive approval and validity of the LEZ permit (art. 4, § 3, c 1)-2))."}]}
```

## lk-636f7c24-ed0a-4219-bf08-3df708b81f4a

- inputSha256: `859324e88c06880ef4fb9d16dfe35bc5aafb35c35aa1f6fbe56d58201fae648c`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (cited), ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context), ghent-lez-regulation-2026/p-fd080e9fa467cbcbbe8da822 (context), ghent-lez-regulation-2026/p-af5d8bf570f91c4e82604648 (cited), ghent-lez-regulation-2026/p-61d6c64369202edd54fc51d4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-636f7c24-ed0a-4219-bf08-3df708b81f4a","kind":"exception","title":"Ghent LEZ regulation art. 4, § 3, c 3) and art. 7: a granted LEZ permit is transferable only (a) after theft or compulsory replacement of the number plate, to the new plate of the same vehicle with the same registration holder, on request to the issuer of the permit with proof of the compulsory replacement or the police certificate of the theft report, or (b) on the death of the registration holder, to a person living at the same domicile address as the deceased, for the same vehicle, with the necessary supporting documents; under art. 7 these transfer rules also apply to files submitted before they entered into force","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"3) De verleende LEZ-toelating is enkel in de volgende gevallen overdraagbaar:\n(a) Bij diefstal van de nummerplaat of verplichte vervanging van de nummerplaat is voor\nhetzelfde voertuig bij dezelfde kentekenhouder een overdracht van de betaalde\ntoelating mogelijk naar de nieuwe nummerplaat mits de vraag wordt gesteld aan de"},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"verlener van de toelating, mits staving van de verplichte vervanging van de\nnummerplaat of het attest van aangifte bij de politie van de diefstal.\n(b) Bij overlijden van de kentekenhouder is een overdracht van de betaalde toelating naar\neen persoon woonachtig op hetzelfde domicilieadres van de overleden kentekenhouder\nmogelijk, dit voor hetzelfde voertuig mits het voorleggen van de nodige\nstavingsstukken."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-af5d8bf570f91c4e82604648","quote":"De bepalingen omtrent de overdraagbaarheid van de LEZ-toelatingen voorzien in artikel 4, §3, c3\nvan dit reglement zijn reeds van toepassing op dossiers die werden ingediend voor de\ninwerkingtreding van deze bepaling."}],"actor":{"text":"The registration holder of a vehicle with a granted LEZ permit or, after the holder's death, a person living at the same domicile address.","evidenceIds":["e1","e2"]},"action":{"text":"May have the paid permit transferred only in the two listed cases, with the required proof.","evidenceIds":["e1","e2"]},"conditions":[{"text":"(a) Theft or compulsory replacement of the number plate: transfer to the new plate, for the same vehicle and the same registration holder, on request to the issuer of the permit and with proof of the compulsory replacement or the police certificate of the theft report.","evidenceIds":["e1","e2"]},{"text":"(b) Death of the registration holder: transfer to a person living at the same domicile address as the deceased holder, for the same vehicle, with the necessary supporting documents.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 7 (transitional provisions): the transfer rules of art. 4, § 3, c3 already apply to files submitted before that provision entered into force.","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-a9e81582-7d38-498e-83f4-49d23330be89 (art. 4, § 3, c); this record holds the transferability of a granted permit (c 3)) with the art. 7 transitional rule, now quoted. Definitive approval and validity are lk-57422733-5b05-41f9-b3ab-6fbe1c113c32; the change-reporting duty and refunds are lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","The date on which the transfer rules of c 3) took effect is not stated in the quoted text.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9e81582-7d38-498e-83f4-49d23330be89","evidenceIds":["e1","e2"],"note":"Atomic successor: transferability of a granted LEZ permit (art. 4, § 3, c 3) and art. 7)."}]}
```

## lk-7b5ff43e-f091-440e-bd14-183269f11029

- inputSha256: `7b733935c3485c6e1905b3bf888b898118f4d4657eaf50f8dfc55268c60a53fb`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (context), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (cited), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b5ff43e-f091-440e-bd14-183269f11029","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 3, b 3)-4): the City of Ghent processes a LEZ permit application only from the moment the fee is received and, after receiving the payment, tells the applicant within 14 calendar days whether the permit was approved or refused; incomplete and wrong applications are refused and the fee already paid is refunded to the person who paid it within 30 calendar days after receipt of the relevant bank details","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"3) De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het"},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"moment dat de voormelde vergoeding ontvangen werd. Na ontvangst van de betaling zal\nde Stad Gent binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de\nLEZ-toelating goedgekeurd dan wel afgekeurd werd."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"4) Onvolledige en foutieve aanvragen worden afgewezen. De reeds betaalde vergoeding\nwordt binnen de 30 kalenderdagen na ontvangst van de relevante rekeninggegevens\nterugbetaald aan de persoon die de betaling verricht heeft."}],"actor":{"text":"The City of Ghent, when processing LEZ permit applications.","evidenceIds":["e2"]},"action":{"text":"Takes the application into processing once the fee is received and tells the applicant whether the permit was approved or refused; refuses incomplete and wrong applications and refunds the fee already paid to the person who paid it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Processing starts only from the moment the fee has been received.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Decision communicated within 14 calendar days after receipt of the payment; refund within 30 calendar days after receipt of the relevant bank details.","evidenceIds":["e2","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b (art. 4, § 3, b); this record holds the City of Ghent's processing, decision term and refusal with refund (b 3)-4)). The applicant's application window and requirements are lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Fee amounts are in the LEZ retribution regulation (`ghent-lez-price-regulation-2025-12-17`), not read here. The consequence of a missed 14-day term is not stated in the quoted text.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b","evidenceIds":["e2","e3"],"note":"Atomic successor: the City of Ghent's processing, decision and refund (art. 4, § 3, b 3)-4))."}]}
```

## lk-a9e81582-7d38-498e-83f4-49d23330be89

- inputSha256: `311bc6fb7cc9bf54370542e8e56e879a6263e374227859e474ba546ec0f3e273`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (cited), ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9e81582-7d38-498e-83f4-49d23330be89","kind":"obligation","title":"Ghent LEZ regulation art. 4, § 3, c: a LEZ permit is definitive only on the city's express written approval, which states its start and end dates, never beyond the vehicle's eligibility; it is issued for a week, a month, four months or a year depending on the vehicle category; it is transferable only to a new plate of the same vehicle after plate theft or compulsory replacement, or to a co-resident on the holder's death; vehicle changes are reported in writing within 30 calendar days and the permit is withdrawn without refund if the conditions are no longer met","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"1) De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring (schriftelijk) ervan\ndoor de Stad Gent. De ingangs- en einddatum van de LEZ-toelating worden vermeld in die\ndefinitieve goedkeuring. De geldigheidsduur van de LEZ-toelating kan echter nooit langer\nzijn dan de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-\ntoelating zoals vermeld in artikel 4, §3 van dit reglement."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"2) Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een\ngeldigheidsduur van een week, een maand, vier maanden of een jaar."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"3) De verleende LEZ-toelating is enkel in de volgende gevallen overdraagbaar:\n(a) Bij diefstal van de nummerplaat of verplichte vervanging van de nummerplaat is voor\nhetzelfde voertuig bij dezelfde kentekenhouder een overdracht van de betaalde\ntoelating mogelijk naar de nieuwe nummerplaat mits de vraag wordt gesteld aan de"},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"verlener van de toelating, mits staving van de verplichte vervanging van de\nnummerplaat of het attest van aangifte bij de politie van de diefstal.\n(b) Bij overlijden van de kentekenhouder is een overdracht van de betaalde toelating naar\neen persoon woonachtig op hetzelfde domicilieadres van de overleden kentekenhouder\nmogelijk, dit voor hetzelfde voertuig mits het voorleggen van de nodige\nstavingsstukken."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"5) Elke mogelijke wijziging met betrekking tot het voertuig moet door de titularis van de\nnummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen of wijzigen van\nde desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via e-mail) worden\ngemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is,\nwordt de LEZ-toelating ingetrokken zonder terugbetaling."},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"4) De verleende LEZ-toelating komt enkel in aanmerking voor terugbetaling in de gevallen\nbepaald in het ‘Retributiereglement voor een lage-emissiezone in Gent’."}],"actor":{"text":"The holder of the number plate or the applicant of a LEZ permit.","evidenceIds":["e5"]},"action":{"text":"Reports every change concerning the vehicle to the City of Ghent in writing (preferably by e-mail).","evidenceIds":["e5"]},"conditions":[{"text":"The permit is definitive only from the city's express written approval, which states the start and end date; its validity can never exceed the period in which the vehicle is eligible.","evidenceIds":["e1"]}],"exceptions":[{"text":"Transfer only (a) to the new plate of the same vehicle and same registration holder after theft or compulsory replacement of the plate, on request with proof, or (b) on the registration holder's death, to a person living at the same domicile, for the same vehicle, with supporting documents.","evidenceIds":["e3","e4"]},{"text":"Refunds only in the cases set by the LEZ retribution regulation; withdrawal without refund when the conditions are no longer met.","evidenceIds":["e6","e5"]}],"timing":[{"text":"Changes reported within 30 calendar days after the information lapses or changes.","evidenceIds":["e5"]}],"quantities":[{"text":"Validity of one week, one month, four months or one year depending on the vehicle category.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree of 27 November 2015 and the Flemish government decree of 26 February 2016 (arts. 2 and 4 of that decree define the admitted categories and the registration duty); those provisions were not read for this proposition.","Refund cases are set in the LEZ retribution regulation, not read here. Art. 7 makes the transfer rules apply also to files submitted before they took effect.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice.","LR5 improvement 2026-12-25: split into lk-57422733-5b05-41f9-b3ab-6fbe1c113c32 (approval and validity), lk-636f7c24-ed0a-4219-bf08-3df708b81f4a (transferability) and lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5 (change report and refunds); this record is kept unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record: art. 4, § 3, c holds rules with different actors and triggers: definitive approval and validity of the permit by the city (c 1)-2)), transferability on request in two cases (c 3), with art. 7), and the holder's 30-day change report with withdrawal without refund (c 4)-5)). Original meaning and history are kept.","successorIds":["lk-57422733-5b05-41f9-b3ab-6fbe1c113c32","lk-636f7c24-ed0a-4219-bf08-3df708b81f4a","lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5"]}}
```

## lk-af2562de-94e3-4296-9389-7013a199709a

- inputSha256: `4dc84b8c97a13b4856353ed978a8dba2e6e01731e47dd32135261e54e4b017c9`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-e9c3a053333f978c381ad1ee (context), brussels-brudalex-2016/p-9479798557988f5e681afbaa (cited), brussels-brudalex-2016/p-96bfe3910bfccad5f3425b61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af2562de-94e3-4296-9389-7013a199709a","kind":"threshold","title":"Brudalex art. 4.8.7 (future law from 13 August 2027, quality of recycled aggregates): mixing a batch of recycled aggregates with waste or better-quality materials to meet the quality conditions is prohibited; each batch meets the leaching limits for heavy metals (no leaching test needed if the total concentration meets the annex 22 limit) and the other annex 22 limits, specific PAH limits for asphalt granulate, recycled bituminous granulate and asphalt screening sand (exempt from the mineral-oil total limit), residential-zone intervention values of the soil ordinance for suspected contaminants not in annex 22, and at most 5.0 cm³/kg dry matter floating, 1.0% non-floating and 2.0% glass physical contaminants; aggregates in direct contact with groundwater meet the soil ordinance's remediation standards instead","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"Art. 4.8.7.TOEKOMSTIG_RECHT.\n[1 Kwaliteit\n§ 1. Het is verboden om een partij gerecycleerde granulaten te mengen met afvalstoffen of met materialen van een betere kwaliteit om aan de voorwaarden bepaald in punten 1 tot en met 5 van paragraaf 2 te voldoen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 2. Elke partij gerecycleerde granulaten voldoet aan de volgende cumulatieve voorwaarden:\n1. de concentraties van de zware metalen voldoen aan de uitloognormen zoals opgenomen in de tabel van bijlage 22. Echter, wanneer de totaalconcentratie de norm uit deze bijlage respecteert, is de uitloogproef niet vereist;\n2. de concentraties van de overige verontreinigingen zijn lager dan de normen van bijlage 22;\n3. de totaalconcentraties van de polycyclische aromatische koolwaterstoffen (PAK) voor de stromen asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt wijken af van het hierboven vermeld punt 2. De specifieke normen voor de PAK's zijn van toepassing. Daarenboven dienen deze drie stromen niet te voldoen aan de norm betreffende de totaalconcentratie van minerale oliën zoals opgenomen in bijlage 22;\n4. de verontreinigingen waarvan de uitbater de aanwezigheid vermoedt of waarvan hij, op basis; vervangen door, van eerdere onderzoeken, zelfcontrole of inventarissen, kennis heeft, én die niet opgenomen zijn in de tabel van bijlage 22, dienen te voldoen aan de interventienormen voor woonzone van de ordonnantie bodem;\n5. bevat maximaal de volgende gehalten aan fysische verontreinigingen:\na. vlottende verontreinigingen: 5,0 cm3/kg droge stof;\nb. niet-vlottende verontreinigingen: 1,0 % (massa/massa);\nc. glas: 2,0 % (massa/massa)."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 3. In afwijking op de voorwaarden van § 2 punten 1 tot en met 4, respecteren de gerecycleerde granulaten die gebruikt worden in direct contact met het grondwater de saneringsnormen van de ordonnantie bodem."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"Producer (crusher operator) of a batch of recycled aggregates for use in the Brussels-Capital Region.","evidenceIds":["e2"]},"action":{"text":"Ensures that each batch meets the cumulative quality conditions without mixing it with waste or better-quality materials to reach them.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Heavy metals meet the leaching limits of annex 22 (no leaching test if the total concentration meets the annex limit); other contaminants are below annex 22 limits; PAH-specific limits for asphalt granulate, recycled bituminous granulate and asphalt screening sand, which need not meet the mineral-oil total limit; suspected or known contaminants not in annex 22 meet the residential-zone intervention values of the soil ordinance.","evidenceIds":["e2"]}],"exceptions":[{"text":"Aggregates used in direct contact with groundwater meet the soil ordinance's remediation standards instead of § 2, points 1-4.","evidenceIds":["e3"]}],"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), in force from 13 August 2027.","evidenceIds":["e1","e4"]}],"quantities":[{"text":"Physical contaminants at most: floating 5.0 cm³/kg dry matter; non-floating 1.0% (mass/mass); glass 2.0% (mass/mass).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Future law: applies from 13 August 2027, not on 9 December 2026. Annex 22 (limit values) was not read; the minister may adapt it by ministerial decree (§ 4).","Point 4 contains an editing artefact in the archived text ('op basis; vervangen door, van eerdere onderzoeken'); the reading here follows the evident sense.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","LR5 improvement 2026-12-25: split into lk-3b057a62-00fa-4777-a522-1529e3062cdf (§ 1 mixing prohibition) and lk-3badba59-a773-4b64-94e0-c53dcd0a4c98 (§§ 2-3 quality conditions); both successors state the chapter 8 scope of art. 4.8.1 § 1 and the chapter 9 exclusion of art. 4.8.1 § 6. This record is kept unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record: art. 4.8.7 § 1 is a prohibition (no mixing to meet the quality conditions), while §§ 2-3 set the cumulative quality conditions and the groundwater derogation. Original meaning and history are kept.","successorIds":["lk-3b057a62-00fa-4777-a522-1529e3062cdf","lk-3badba59-a773-4b64-94e0-c53dcd0a4c98"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-brudalex-2016 p-e9c3a053333f978c381ad1ee (cited by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98, lk-af2562de-94e3-4296-9389-7013a199709a)

```text
Art. 4.8.6.TOEKOMSTIG_RECHT.
[1 Algemene voorwaarden
§ 1. De breker voldoet aan artikel 3.5.2.
§ 2. De uitbater van de breker is steeds aangesloten bij een geregistreerde beheerorganisatie.
§ 3. De uitbater van de breker beschikt over voldoende en gekwalificeerd personeel om:
1. asbest en andere gevaarlijke stoffen te herkennen;
2. doeltreffend in te staan voor het toezicht op en de controle van de productie van gerecycleerde granulaten.
§ 4. De uitbater van de breker beschikt over het certificaat, zoals vermeld in artikel 4.8.28, voor de productie van gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Afdeling 4.TOEKOMSTIG_RECHT.
[1 - Voorwaarden voor gebruik van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Onderafdeling 1.TOEKOMSTIG_RECHT.
[1 - Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-9479798557988f5e681afbaa (cited by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98, lk-af2562de-94e3-4296-9389-7013a199709a)

```text
Art. 4.8.7.TOEKOMSTIG_RECHT.
[1 Kwaliteit
§ 1. Het is verboden om een partij gerecycleerde granulaten te mengen met afvalstoffen of met materialen van een betere kwaliteit om aan de voorwaarden bepaald in punten 1 tot en met 5 van paragraaf 2 te voldoen.
§ 2. Elke partij gerecycleerde granulaten voldoet aan de volgende cumulatieve voorwaarden:
1. de concentraties van de zware metalen voldoen aan de uitloognormen zoals opgenomen in de tabel van bijlage 22. Echter, wanneer de totaalconcentratie de norm uit deze bijlage respecteert, is de uitloogproef niet vereist;
2. de concentraties van de overige verontreinigingen zijn lager dan de normen van bijlage 22;
3. de totaalconcentraties van de polycyclische aromatische koolwaterstoffen (PAK) voor de stromen asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt wijken af van het hierboven vermeld punt 2. De specifieke normen voor de PAK's zijn van toepassing. Daarenboven dienen deze drie stromen niet te voldoen aan de norm betreffende de totaalconcentratie van minerale oliën zoals opgenomen in bijlage 22;
4. de verontreinigingen waarvan de uitbater de aanwezigheid vermoedt of waarvan hij, op basis; vervangen door, van eerdere onderzoeken, zelfcontrole of inventarissen, kennis heeft, én die niet opgenomen zijn in de tabel van bijlage 22, dienen te voldoen aan de interventienormen voor woonzone van de ordonnantie bodem;
5. bevat maximaal de volgende gehalten aan fysische verontreinigingen:
a. vlottende verontreinigingen: 5,0 cm3/kg droge stof;
b. niet-vlottende verontreinigingen: 1,0 % (massa/massa);
c. glas: 2,0 % (massa/massa).
§ 3. In afwijking op de voorwaarden van § 2 punten 1 tot en met 4, respecteren de gerecycleerde granulaten die gebruikt worden in direct contact met het grondwater de saneringsnormen van de ordonnantie bodem.
§ 4. De minister kan de tabel van bijlage 22 aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in Europese of regionale regelgevingen via een ministerieel besluit.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-96bfe3910bfccad5f3425b61 (context by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98, lk-af2562de-94e3-4296-9389-7013a199709a)

```text
Art. 4.8.8.TOEKOMSTIG_RECHT.
[1 Gebruik
§ 1. Het gebruik van gerecycleerde granulaten in een "Bijzondere zone", zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen, is verboden.
§ 2. De dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Onderafdeling 2.TOEKOMSTIG_RECHT.
[1 - Controle van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-b3e09bfb412663a20dd55ada (context by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.8.5.TOEKOMSTIG_RECHT.
[1 Kwaliteitbeheersysteem
§ 1. De uitbater van de breker beschikt over een kwaliteitbeheersysteem zoals bepaald in artikel 3.5.4 en dit bevat bijkomend volgende elementen:
1. acceptatiecriteria en -procedure;
2. strategie voor staalname en analyses;
3. procedure bij aanlevering van afvalstoffen die niet voldoen aan de acceptatiecriteria.
§ 2. De acceptatiecriteria zijn op elk moment beschikbaar voor de afvalstoffenhouder en worden aan iedere offerte toegevoegd.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-ffa04b194e33f2685d9064d1 (context by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.7.14. [1 Inrichting voor de verwerking door desinfectie
§ 1. De inrichting voor verwerking door desinfectie voldoet minimum aan de volgende vereisten:
1. de reductie van het aantal micro-organismen, gemeten door telling van de levensvatbare aerobe bacterieflora, is gelijk aan of hoger dan 5 log10;
2. het monster omvat geen specifieke bacteriële indicatoren zoals enterobacteriën, Staphylococcus aureus, Pseudomonas aeruginosa, en andere indicator micro-organismes als daartoe aanleiding is;
3. indien de wijziging van het uitzicht van de afvalstoffen wordt veroorzaakt door vermaling, heeft minstens 80 % van het verwerkte afval een granulometrie kleiner dan 30 mm.
§ 2. De inrichting voor de verwerking door desinfectie is uitgerust met middelen voor continue controle van het goede procesverloop. Een alarmsysteem meldt alle onregelmatigheden. In het geval van een onregelmatigheid en/of wanneer het resultaat van de verwerking door desinfectie niet gegarandeerd kan worden, wordt de afvalstoffen verwerkt als risicohoudende afvalstoffen van de zorg.
§ 3. In de inrichting voor de verwerking door desinfectie mogen enkel risicohoudende afvalstoffen van de zorg worden gehanteerd die verpakt zijn conform bijlage 18.
§ 4. De verwerking door desinfectie van risicohoudende afvalstoffen van de zorg vindt plaats binnen een termijn die toelaat dat alle gevaar en hinder voor het leefmilieu en de volksgezondheid vermeden wordt.
§ 5. Er wordt een register van verwerking van risicohoudende afvalstoffen van de zorg bijgehouden. Voor elke cyclus van de verwerking door desinfectie vermeldt het:
1. de registratie van gedetailleerde gegevens betreffende de kritieke parameters voor beheersing van de behandeling;
2. het verslag van de vastgestelde technische problemen en de eventueel uitgevoerde herstellingen.
De gegevens worden geregistreerd voor elke cyclus en bijgehouden op zodanige manier dat de exploitant en de bevoegde overheid de werking van de inrichting kunnen controleren. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 7, 005; Inwerkingtreding : 29-07-2023>
HOOFDSTUK 8. [1 - Gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-988c73ae428f0b4152ed934a (cited by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:
1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;
2. zich niet vermengen met de bodem.
§ 2. De aard van het bindmiddel van de gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 1, worden gebruikt, voorkomt dat de gerecycleerde granulaten zich vermengen met en uitlogen naar de bodem of het grondwater. Het bindmiddel zelf dat wordt gebruikt bij het toepassen van de gerecycleerde granulaten vermengt zich niet met, of loogt niet uit naar de bodem of het grondwater.
§ 3. De gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 2, worden gebruikt, voldoen aan de volgende cumulatieve voorwaarden:
1. ze brengen geen bodem- en grondwaterverontreiniging teweeg in de zin van de ordonnantie bodem;
2. ze komen niet in contact met het afstromend water en het grondwater. De verharding of de afdekking is zo aangebracht dat het water maximaal wegstroomt van het toepassingsgebied;
3. ze zijn duidelijk te onderscheiden van de onderliggende en omringende bodem, zodanig dat ze eenvoudig en afzonderlijk te verwijderen zijn bij het wegvallen van de functie;
4. ze hebben een stabiliserende of dragende functie voor de constructie;
5. ze hebben een functionele toepassing en waarvan de dikte gemotiveerd is in de aanvraag van stedenbouwvergunning, milieuvergunning of, in voorkomend geval, in het typebestek;
6. deze voorwaarden worden vermeld in het typebestek indien aanwezig.
§ 4. Wie beroep wilt doen op een toepassing die niet is opgenomen in paragraaf 2 of 3, dient een schriftelijke aanvraag in bij Leefmilieu Brussel. De aanvraag bevat een gedetailleerde beschrijving van de geplande toepassing van gerecycleerde granulaten en een rechtvaardiging waaruit blijkt dat de toepassing geen bodem- en grondwaterverontreiniging teweegbrengt. Leefmilieu Brussel beschikt over 30 dagen om de aanvraag goed te keuren of te weigeren.
§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:
1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;
2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;
3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;
4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden.
§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9.
§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-88fa75306343117f24b960be (cited by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4af54cb81c573440ef962d58 (context by lk-3b057a62-00fa-4777-a522-1529e3062cdf, lk-3badba59-a773-4b64-94e0-c53dcd0a4c98)

```text
Art. 4.8.2. [1 § 1. De uitbating van een vaste breker binnen het Brussels Hoofdstedelijk Gewest is onderworpen aan milieuvergunning voor de rubriek 48 van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. Laat zich registreren volgens de voorwaarden van de ordonnantie betreffende de milieuvergunningen en de voorwaarden van artikel 4.8.3, de natuurlijke of rechtspersoon die:
1. een mobiele breker op een bouw- en sloopwerf uitbaat binnen het Brussels Hoofdstedelijk Gewest;
2. een mobiele of vaste breker uitbaat buiten het Brussels Hoofdstedelijk Gewest en die de einde-afvalfase wil bekomen voor gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### ghent-lez-regulation-2026 p-c09e05cc83d7de450a0261d7 (cited by lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32, lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029, lk-a9e81582-7d38-498e-83f4-49d23330be89)

```text
moment dat de voormelde vergoeding ontvangen werd. Na ontvangst van de betaling zal
de Stad Gent binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de
LEZ-toelating goedgekeurd dan wel afgekeurd werd.
4) Onvolledige en foutieve aanvragen worden afgewezen. De reeds betaalde vergoeding
wordt binnen de 30 kalenderdagen na ontvangst van de relevante rekeninggegevens
terugbetaald aan de persoon die de betaling verricht heeft.
5) Het betreden van de lage-emissiezone alvorens het formeel bekomen van de LEZ-toelating
gebeurt op eigen risico.
c. Geldigheidsduur van de LEZ-toelating
1) De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring (schriftelijk) ervan
door de Stad Gent. De ingangs- en einddatum van de LEZ-toelating worden vermeld in die
definitieve goedkeuring. De geldigheidsduur van de LEZ-toelating kan echter nooit langer
zijn dan de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-
toelating zoals vermeld in artikel 4, §3 van dit reglement.
2) Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een
geldigheidsduur van een week, een maand, vier maanden of een jaar.
3) De verleende LEZ-toelating is enkel in de volgende gevallen overdraagbaar:
(a) Bij diefstal van de nummerplaat of verplichte vervanging van de nummerplaat is voor
hetzelfde voertuig bij dezelfde kentekenhouder een overdracht van de betaalde
toelating mogelijk naar de nieuwe nummerplaat mits de vraag wordt gesteld aan de
```

### ghent-lez-regulation-2026 p-6ac1284ad4d8438556e7d510 (cited by lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-57422733-5b05-41f9-b3ab-6fbe1c113c32, lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029, lk-a9e81582-7d38-498e-83f4-49d23330be89)

```text
verlener van de toelating, mits staving van de verplichte vervanging van de
nummerplaat of het attest van aangifte bij de politie van de diefstal.
(b) Bij overlijden van de kentekenhouder is een overdracht van de betaalde toelating naar
een persoon woonachtig op hetzelfde domicilieadres van de overleden kentekenhouder
mogelijk, dit voor hetzelfde voertuig mits het voorleggen van de nodige
stavingsstukken.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 7 van 10
4) De verleende LEZ-toelating komt enkel in aanmerking voor terugbetaling in de gevallen
bepaald in het ‘Retributiereglement voor een lage-emissiezone in Gent’.
5) Elke mogelijke wijziging met betrekking tot het voertuig moet door de titularis van de
nummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen of wijzigen van
de desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via e-mail) worden
gemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is,
wordt de LEZ-toelating ingetrokken zonder terugbetaling.
d. Vergoeding LEZ-toelating
De retributietarieven worden door de gemeenteraad vastgesteld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’. De tenuitvoerlegging, met inbegrip van de oplegging en de
inning, gebeurt door Stad Gent. Deze zal de retributies voor de LEZ-toelatingen in eigen naam en
voor eigen rekening innen.
Toegelaten motorvoertuigen mits LEZ-dagpas
```

### ghent-lez-regulation-2026 p-19493dac4206f7a233a5b8ee (context by lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5, lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-a9e81582-7d38-498e-83f4-49d23330be89)

```text
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
a. Motorvoertuigen die in aanmerking komen voor een LEZ-dagpas
Alle motorvoertuigen komen in aanmerking voor 12 LEZ-dagpassen per kalenderjaar voor de
betrokken nummerplaat, zonder bijkomende voorwaarden.
b. Procedure en voorwaarden
1) Ongebruikte dagpassen kunnen niet naar het volgende kalenderjaar overgedragen worden.
2) Bij het aankopen van een LEZ-dagpas worden de nummerplaat, de datum van eerste
inschrijving en het land van inschrijving aan Stad Gent bezorgd.
3) De LEZ-dagpas kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en
uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
4) De aankoop kan gebeuren via de website van Stad Gent of via het fysiek loket.
c. Geldigheidsduur van de LEZ-dagpas
De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’ en geeft het motorvoertuig waarvoor de LEZ-dagpas
aangeschaft werd toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-
dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
d. Vergoeding LEZ-dagpas
1) Het retributietarief wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’. De tenuitvoerlegging, met inbegrip van de oplegging en
de inning, gebeurt door Stad Gent. Deze zal de retributies voor de LEZ-toelatingen in eigen
```

### ghent-lez-regulation-2026 p-960dfd1afa66b9dd98d32923 (cited by lk-57422733-5b05-41f9-b3ab-6fbe1c113c32, lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029, lk-a9e81582-7d38-498e-83f4-49d23330be89)

```text
wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties
of voor reddingsoperaties; (iii) die bedoeld zijn voor ambulante handel en markten of foren.
(c) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 2 of II of Euronorm 1 of I of zonder gekende Euronorm (0), of met een
benzinemotor die voldoet aan Euronorm 1 of I of zonder gekende Euronorm (0) én die
bedoeld zijn voor ambulante handel en markten of foren.
(d) de motorvoertuigen die vallen onder categorie M of N en die gebruikt worden voor
ceremonieel vervoer.
b. Procedure en voorwaarden
1) De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone
en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 6 van 10
2) De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om op
geldige wijze een LEZ-toelating aan te vragen, moet:
(a) de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt
onder één van de categorieën van artikel 4, §3, a van dit reglement valt. De aanvrager voegt
bij zijn aanvraag alle dan nodige, relevante bewijsstukken toe.
(b) de vergoeding bedoeld in het ‘Retributiereglement voor een lage-emissiezone in Gent’
betaald zijn bij aanvraag.
3) De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het
```

### ghent-lez-regulation-2026 p-fd080e9fa467cbcbbe8da822 (context by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a)

```text
Artikel 6. Sancties (en strafbepalingen)
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]
Dit artikel is van toepassing op de niet-toegelaten motorvoertuigen zoals bedoeld in artikel
4 van dit reglement.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 9 van 10
Een overtreding wordt gesanctioneerd met een administratieve geldboete of onmiddellijke
inning zoals bedoeld in artikel 10 van het LEZ-decreet die ten laste wordt gelegd van de
overtreder.
De administratieve geldboete bedraagt 185,00 euro per overtreding.
De Stad Gent kan overeenkomstig artikel 10, §9 van het LEZ-decreet en artikel 7 van het
LEZ-besluit toepassing maken van de onmiddellijk inning.
Indien er zich calamiteiten of bijzondere omstandigheden voordoen op de openbare weg
buiten de lage-emissiezone en er ten gevolge van deze calamiteiten of bijzondere
omstandigheden door de politie of door de stad Gent beslist wordt om het doorgaand
verkeer (verplicht) af te leiden via de lage-emissiezone, zullen de niet-toegelaten
motorvoertuigen - voor zover zij enkel de aangeduide weg volgen en zich niet verder in de
lage-emissiezone begeven - geen administratieve geldboete verschuldigd zijn. De
beboetingsambtenaar zal concreet beoordelen of gebeurtenissen op de openbare weg als
calamiteiten of bijzondere omstandigheden kunnen worden beschouwd in de zin van dit
artikel.
```

### ghent-lez-regulation-2026 p-af5d8bf570f91c4e82604648 (cited by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a)

```text
Artikel 7. Overgangsbepalingen
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
De bepalingen omtrent de overdraagbaarheid van de LEZ-toelatingen voorzien in artikel 4, §3, c3
van dit reglement zijn reeds van toepassing op dossiers die werden ingediend voor de
inwerkingtreding van deze bepaling.
```

### ghent-lez-regulation-2026 p-61d6c64369202edd54fc51d4 (context by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a)

```text
Artikel 8. Inwerkingtreding (en duurtijd)
Dit reglement treedt in werking op 1 januari 2020.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 10 van 10
```

### ghent-lez-regulation-2026 p-ff75d65b2c46d4343b1809e8 (context by lk-7b5ff43e-f091-440e-bd14-183269f11029)

```text
d. Vergoeding registratie
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
1) De registratie bedoeld in artikel 4, §2, b, 2) van dit reglement is kosteloos.
2) Het retributietarief voor de laattijdige registratie bedoeld in artikel 4, §2, b, 3) van dit
reglement wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement voor een
lage-emissiezone in Gent’.
Toegelaten motorvoertuigen mits LEZ-toelating
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]
a. Motorvoertuigen die in aanmerking komen voor een LEZ-toelating
1) In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die
niet vallen onder de registratieplicht in aanmerking voor een LEZ-toelating.
2) Volgende motorvoertuigen komen in aanmerking voor een LEZ-toelating:
(a) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV;
(b) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 3 of III, én: (i) die blijkens bouw, uitrusting of andere permanente kenmerken
speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties
van algemeen belang; (ii) die, door of in opdracht van het leger, de politiediensten, de
```

