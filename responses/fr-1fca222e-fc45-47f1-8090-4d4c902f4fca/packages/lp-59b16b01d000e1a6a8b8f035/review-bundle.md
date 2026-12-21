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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at a26ae9f462d2fcd898539596b04f349f31d03512"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a26ae9f462d2fcd898539596b04f349f31d03512"
 }
]
```

## lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385

- inputSha256: `3571a2325e2c6952e28945255c15bbe7ca5175be7ea1284b2ba6d5c718bf9134`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (context), ghent-works-execution-police-regulation/p-c38a2411c7e029c8201065fe (cited), ghent-works-execution-police-regulation/p-5a4213e33637a3077b4ba3ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385","kind":"prohibition","title":"Ghent police regulation on the execution of works, art. 7 (wording after the 2023 amendment): throwing away or leaving waste or material from the works on the public road or letting it into drainage is prohibited; uncontaminated dewatering water is preferably returned into the soil, otherwise discharged into surface water, an artificial rainwater drain or a rainwater pipe, and into the public sewer only when best available techniques allow no other way; the contractor sprays demolition works and rubble against dust and cleans the public road without delay when the works or site transport soil it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Het is verboden afval of materiaal afkomstig van de werken weg te gooien of achter\nte laten op de openbare weg of te laten terechtkomen in afwateringsinrichtingen."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"Niet-verontreinigd bemalingswater moet bij voorkeur opnieuw in de bodem\ngebracht worden. Wanneer dat redelijkerwijs niet mogelijk is, moet het niet-\nverontreinigd bemalingswater geloosd worden in een oppervlaktewater, een\nkunstmatige afvoerweg voor hemelwater of een leiding voor hemelwater. Het lozen\nin de openbare riolering is slechts toegestaan wanneer het conform de beste\nbeschikbare technieken niet mogelijk is zich op een andere manier van het water\nte ontdoen."},{"id":"e3","sourceId":"ghent-works-execution-police-regulation","passageId":"p-c38a2411c7e029c8201065fe","quote":"De aannemer is verplicht afbraakwerken en puin te besproeien ten einde het opjagen\nvan stof te vermijden.\nAls de openbare weg door de werken of door vervoer van of naar de bouwwerf\nbevuild wordt, moet de aannemer hem onverwijld schoonmaken."}],"actor":{"text":"The contractor (aannemer) and anyone handling waste or dewatering water from works in Ghent.","evidenceIds":["e1","e3"]},"action":{"text":"Does not throw away or leave waste or material from the works on the public road or let it enter drainage; returns uncontaminated dewatering water preferably to the soil; sprays demolition works and rubble against dust; cleans the public road without delay when soiled by the works or site transport.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"If returning uncontaminated dewatering water to the soil is not reasonably possible, it is discharged into surface water, an artificial rainwater drain or a rainwater pipe.","evidenceIds":["e2"]}],"exceptions":[{"text":"Discharge into the public sewer only when, under best available techniques, no other way of disposing of the water is possible.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","The dewatering-water order resembles but does not match the cascade of VLAREM II art. 5.53.6.1.3, § 1 (version from 8 April 2025, read for this review): that cascade puts limiting the extracted volume first and useful use second, then discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, and the public sewer last, while the municipal text starts with returning the water into the soil and names neither limiting the volume nor useful use. VLAREM II (see also art. 6.2.2.1.2, § 5) sets the regional conditions; the municipal text does not replace a permit or notification. Which amendment introduced the dewatering paragraph is not shown in the copy."]}
```

## lk-3429a2d5-47c0-4e63-b348-be7c61595bf6

- inputSha256: `156f8ad08d59156291406081bb1b3caf6d9a760f0107d2d8ae960e0720605fef`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-ffed25ab68a9f5388834b10b (context), ghent-works-execution-police-regulation/p-7c625551aba8685cd5784181 (cited), ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3429a2d5-47c0-4e63-b348-be7c61595bf6","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 10: works on the public road and works with a private occupation of the public road need a prior permit from the mayor under the police regulation on private occupation, which may set conditions to minimise hindrance; utility companies get a global annual permit for small or permanent maintenance works, but whoever the client or executor, a separate permit is needed for works lasting more than 5 calendar days; utility companies indemnify the city contractually against third-party claims; for works with major traffic hindrance the mayor may, after consulting the applicant, impose execution wholly or partly outside normal working hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"De werken op de openbare weg, alsook de werken die gepaard gaan met een\nprivatieve ingebruikneming van de openbare weg, zijn slechts toegelaten mits een\nvoorafgaande vergunning, afgeleverd door de burgemeester, zoals bepaald in het\npolitiereglement op de privatieve inname van de openbare weg of het openbaar\ndomein."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"In deze vergunning kunnen voorwaarden opgelegd worden teneinde de hinder tot\neen minimum te beperken, zowel voor de weggebruikers als voor de omwonenden."},{"id":"e3","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"Voor de kleine werken of permanente onderhoudswerken uitgevoerd door of in\nopdracht van nutsbedrijven wordt, zowel inzake tijdsduur als omvang, een globale\njaarvergunning afgeleverd.\nOngeacht de opdrachtgever of uitvoerder moet een afzonderlijke\nvergunning aangevraagd worden wanneer de werken meer dan 5\nkalenderdagen duren."},{"id":"e4","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"De nutsbedrijven dienen hierbij het stadsbestuur contractueel te vrijwaren\ntegen aanspraken van derden."},{"id":"e5","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"Ongeacht de opdrachtgever of uitvoerder kan de burgemeester, bij werken met\nbelangrijke verkeershinder en na overleg met de aanvrager, de uitvoering geheel\nof gedeeltelijk buiten de normale werkuren opleggen."}],"actor":{"text":"Whoever carries out works on the public road or works with a private occupation of it, whatever the client or executor.","evidenceIds":["e1","e3"]},"action":{"text":"Obtains a prior permit from the mayor, as provided in the police regulation on private occupation of the public road or public domain, and complies with its conditions to minimise hindrance for road users and residents.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For works with major traffic hindrance the mayor may, after consulting the applicant, impose execution wholly or partly outside normal working hours.","evidenceIds":["e5"]}],"exceptions":[{"text":"For small works or permanent maintenance works by or for utility companies a global annual permit is issued as to duration and extent; utility companies contractually indemnify the city against third-party claims.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"A separate permit is needed when the works last more than 5 calendar days.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","The NINF regulation's chapter III (annual authorisation) refers to this article; whether that chapter is in force is not in the copies (see the NINF propositions)."]}
```

## lk-820a49f4-642a-4c98-a6ad-842f80a8a872

- inputSha256: `24d1b38ba94b6b506159635502b7c588df4cf1e92524b3ae1025689816017ff9`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context), ghent-public-domain-works-tax-2026/p-bcd879ef59488dfc4c54d3f2 (cited), ghent-public-domain-works-tax-2026/p-4ea15b71d2779e3f828463ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-820a49f4-642a-4c98-a6ad-842f80a8a872","kind":"deadline","title":"Ghent public-domain works occupation tax 2026, art. 7: the tax is collected by assessment roll (kohierbelasting) and must be paid within two months after the assessment notice is sent; late-payment and moratorium interest apply as for national income taxes","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-bcd879ef59488dfc4c54d3f2","quote":"Deze belasting is een kohierbelasting. De belasting moet betaald worden binnen de twee maanden\nna de verzending van het aanslagbiljet."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-bcd879ef59488dfc4c54d3f2","quote":"Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de\nRijksbelastingen op de inkomsten."}],"actor":{"text":"The taxpayer of the 2026 public-domain works occupation tax.","evidenceIds":["e1"]},"action":{"text":"Pays the roll tax.","evidenceIds":["e1"]},"conditions":[{"text":"Late-payment and moratorium interest apply as for national income taxes.","evidenceIds":["e2"]}],"timing":[{"text":"Within two months after the assessment notice is sent.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","The 2027-2031 regulation (art. 7) keeps the roll collection and interest but its copy sets no two-month payment term; that difference was not resolved.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."]}
```

## lk-93cf6fce-dd0b-434a-b3f2-215023fbc526

- inputSha256: `81086b3817480aa27f675b73581992a02950249766e030c2c438508318d28cf6`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6 (version from 1 February 2026): the first calendar day from the permitted (or duly notified later) start is exempt from the base tax and the parking-strip surcharge, but not for a site that started without a permit, and again for the same location only after the last occupation ended 3 months earlier; occupations by Groep Gent, recognised worship and social housing projects (pro rata for mixed projects) are exempt for the first three assessment years, as are occupations covered by a cooperation agreement that expressly grants the exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de basisbelasting en de toeslag ingenomen parkeerstrook voor de\neerste kalenderdag te rekenen vanaf de aanvangsdatum van de werf voorzien in de\nvergunning, of vanaf de latere startdatum indien deze conform Artikel 3 werd gemeld. De werf\ndie start zonder vergunning kan niet genieten van deze vrijstelling, zelfs al zou zij later alsnog\neen vergunning verkrijgen. Om opnieuw voor eenzelfde locatie van deze vrijstelling te genieten,\nmoet de laatste inname reeds 3 maanden beëindigd zijn."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor de innames:\na. door leden van Groep Gent\nb. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform\nhet Decreet betreffende de materiële organisatie en werking van de erkende erediensten,\nc. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5.\nWanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van\ntoepassing in verhouding tot de bruto vloeroppervlakte.\nDeze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een\nsamenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,\nvoor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de\nStad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of\ninvesteringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere"},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"}],"actor":{"text":"Taxpayers for occupations of the public domain for works in Ghent (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the base tax and the parking-strip surcharge for the first calendar day counted from the permitted start date, or from a later start date notified under art. 3.","evidenceIds":["e1"]},"conditions":[{"text":"A site that starts without a permit cannot benefit, even if a permit is obtained later; for the same location the exemption applies again only if the last occupation ended at least 3 months earlier.","evidenceIds":["e1"]}],"exceptions":[{"text":"Full exemption for occupations by members of Groep Gent, by recognised worship institutions whose deficits the city must cover, and for social housing projects (pro rata to gross floor area for mixed projects), limited to the first three assessment years of the site; and for occupations defined in a cooperation agreement or addendum that expressly grants this exemption as the city's share against the contractor's or client's exceptional efforts for the MinderHinder policy or other city policy objectives.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 6 marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."]}
```

## lk-aee653a9-f834-468a-9715-51efc863e3ad

- inputSha256: `d63a59b9b44abb32bcd5418b03cc5d29c4cdc8b7d64d02164444535205702980`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (cited), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2026/p-cf2ce98eeec874c041a78cad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aee653a9-f834-468a-9715-51efc863e3ad","kind":"obligation","title":"Ghent public-domain works occupation tax 2026, art. 3: the tax is computed from the duration and area of the occupation, the parking strip taken and traffic-flow hindrance; successive overlapping occupations at the same location count as one site; start, end and area are presumed to be those in the site permit unless proven otherwise; a later start counts only from a request to change the permit start made before the permitted start, an earlier end only from a request to stop the permit made after the occupation fully ended, and the permit's number of calendar days counts only if the start and end were notified in writing to the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het\nopenbaar domein, de ingenomen parkeerstrook en de doorstromingshinder. De\nopeenvolgende overlappende inname van het openbaar domein door eenzelfde of\nverschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de\noppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan\nde bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van\nde vergunning te wijzigen. Met het vroeger beëindigen van de werf kan slechts rekening\nworden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige\nbeëindiging van de inname, om de vergunning vroegtijdig stop te zetten."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden\ngehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname\naan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.\nDeze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de\nvergunningsvoorwaarden."},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar\nde bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar\nde bovenliggende meter."},{"id":"e6","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e7","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"},{"id":"e8","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-8df0d2472e57c4da48909bc8","quote":"Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan\nwordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het\nproces-verbaal staat vermeld."}],"actor":{"text":"The City of Ghent assessing the tax on occupation of the public domain for works, and the taxpayer whose site occupation is assessed.","evidenceIds":["e1"]},"action":{"text":"The tax is calculated on the duration and area of the occupation, the parking strip taken and traffic-flow hindrance; successive overlapping occupations by the same or different contractors at the same location or address count as one site.","evidenceIds":["e1"]},"conditions":[{"text":"Start, end and area are presumed, unless the contrary is proven, to match the site permit(s); a larger area than permitted is taxed on the area in the official report.","evidenceIds":["e2","e8"]},{"text":"A later start is taken into account only from a request to the competent administration, before the permitted start, to change the permit start date; an earlier end only from a request, after the occupation has fully ended, to stop the permit early.","evidenceIds":["e3"]},{"text":"The number of calendar days on the permit is taken into account only on condition of written notification of the start and end of the occupation to the Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte, as further set in the permit conditions.","evidenceIds":["e4"]}],"timing":[{"text":"The copy states validity from 1 February 2026 to 31 December 2026 and no validity from 1 January 2027.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Areas in square metres are rounded up to the next square metre and lengths in running metres to the next metre.","evidenceIds":["e5"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","The taxpayer in 2026 is the 'bouwheer' (art. 5, not in this batch's passages); a contractor applying as 'bouwheer' is irrefutably the taxpayer, and all listed persons are jointly liable. Whether the contractor or the client sends the start and end notices is not stated in art. 3; the permit conditions govern the notice.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records."]}
```

## lk-bea43a2e-7995-4986-a6cc-0c1c70d57702

- inputSha256: `19aba6c249ddd7a5b029c9b0aaedbaa37017941ae951900ba0e36fe496b7e3ac`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (context), ghent-parking-annual-permit-regulation-2018/p-bed2f363944e846b4ecfbc8a (cited), ghent-parking-annual-permit-regulation-2018/p-9bc0fa972af22bb19bf47fe9 (cited), ghent-parking-annual-permit-regulation-2018/p-448c1c6dad2be2996dd6d4f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bea43a2e-7995-4986-a6cc-0c1c70d57702","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 5, § 3: each use of the annual authorisation is notified at the latest 4 working days before the desired start through the city's digital portal; a later occupation needs the competent service's prior e-mail consent, a portal failure is reported without delay, and the authorisation gives no priority over other occupations of public space","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"§ 3. Elk gebruik van de jaartoelating moet ten laatste 4 werkdagen voor de gewenste aanvang\ngemeld worden via het digitaal portaal op de website van de Stad Gent. De houder van de\njaartoelating ontvangt een bevestiging van de melding."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"Indien de houder van de jaartoelating voormelde termijn om welke reden dan ook niet kan\nnaleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van\nde bevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem\nmet het digitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"Via het digitaal portaal kan de houder van de jaartoelating nagaan of de geplande inname al\ndan niet conflicteert met andere innames. De jaartoelating verleent als zodanig geen prioriteit\nten opzichte van andere innames van publieke ruimte."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-9bc0fa972af22bb19bf47fe9","quote":"§ 4. De bevoegde dienst kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum\nsteeds weigeren om redenen van mobiliteit, veiligheid of leefbaarheid, en de houder van de\njaartoelating verzoeken om reeds geplaatste parkeerverbodsborden en/of andere signalisatie\nonmiddellijk te verwijderen."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Notifies each use through the digital portal on the City of Ghent website and receives a confirmation.","evidenceIds":["e1"]},"conditions":[{"text":"If the term cannot be met for whatever reason, the occupation may only go ahead with the competent service's prior consent by e-mail; a technical problem with the portal preventing timely notification is reported to the service without delay.","evidenceIds":["e2"]}],"exceptions":[{"text":"The authorisation gives no priority over other occupations of public space; the service may always refuse a use at a given place or date for mobility, safety or liveability reasons and ask for immediate removal of signs already placed.","evidenceIds":["e3","e4"]}],"timing":[{"text":"At the latest 4 working days before the desired start.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","'Werkdagen' is not defined in this regulation.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221

- inputSha256: `4d9aa926b99c7ba63c0abaf886a7b4a75134cc9185a1bc2a9460bbbc55569ed4`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-9bc0fa972af22bb19bf47fe9 (context), ghent-parking-annual-permit-regulation-2018/p-448c1c6dad2be2996dd6d4f4 (cited), ghent-parking-annual-permit-regulation-2018/p-d2be7ab781e3bf58f7df885b (cited), ghent-parking-annual-permit-regulation-2018/p-aeb6d04c65ad11b38b53632e (context), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (context), ghent-parking-annual-permit-regulation-2018/p-11224b53ca19b8f5a4ab517b (cited), ghent-parking-annual-permit-regulation-2018/p-2b155fdcd5af9d1fa3bc3859 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 5, §§ 5-6: no-parking signs and other legally required signalling are placed in full conformity with traffic rules before the occupation starts, at the latest 48 hours before, and removed immediately after; the number plates of vehicles parked between the signs at that moment are reported through the city's e-form by the same deadline; each sign's blue sub-plate carries a transparent sticker 'Jaartoelating' with the reference number, dates and hours limited to what is necessary, and the holder's name and phone number on the back","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-448c1c6dad2be2996dd6d4f4","quote":"§ 5. De parkeerverbodsborden en eventuele andere wettelijk vereiste signalisatie moeten vóór de\naanvang van de inname volledig conform de verkeersreglementering geplaatst worden en zijn\nonmiddellijk erna te verwijderen. De houder van de jaartoelating kan zo nodig verplicht worden\nom op eigen kosten bijkomende signalisatie te plaatsen."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-448c1c6dad2be2996dd6d4f4","quote":"De parkeerverbodsborden worden ten laatste 48u vóór de aanvang van de inname geplaatst,\ntevens de uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op\ndat moment tussen de borden geparkeerd staan. Deze kennisgeving moet steeds gebeuren via\nhet daartoe bestemde e-formulier op de website van de Stad Gent."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"§ 6. Het blauwe onderbord van elk geplaatst parkeerverbodsbord moet voorzien zijn van een\ntransparante sticker met de vermelding ‘Jaartoelating’ en het aan de jaartoelating verbonden\nreferentienummer, conform het digitaal model en de technische vereisten bedoeld in artikel\n4,§5. Gebruik van deze sticker door derden is uitsluitend toegestaan in het kader van\nonderaanneming in opdracht van de houder van de jaartoelating, overeenkomstig artikel 5,§1."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"De data en uren op het blauwe onderbord zijn zodanig in te vullen dat parkeerplaatsen niet\nlanger dan noodzakelijk onttrokken worden aan het publiek gebruik."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"Op de rugzijde van elk geplaatst parkeerverbodsbord staan de naam en het telefoonnummer\nvan de houder van de jaartoelating duidelijk leesbaar en onuitwisbaar vermeld."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-11224b53ca19b8f5a4ab517b","quote":"§ 5. Bij de nieuwe of verlengde jaartoelating ontvangt de aanvrager een digitaal bestand en de\ntechnische vereisten voor de sticker bedoeld in artikel 5,§6. De aanvrager staat zelf in voor het\nbestellen van de nodige hoeveelheid stickers bij een onderneming naar keuze. Het digitale\nbestand is strikt gebonden aan de houder van de jaartoelating en mag niet verspreid worden."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Places the no-parking signs and other legally required signalling fully in line with the traffic rules before the occupation starts, removes them immediately afterwards, and reports the number plates of vehicles parked between the signs through the city's e-form; may be required to place additional signalling at its own cost.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Each sign's blue sub-plate carries a transparent sticker reading 'Jaartoelating' with the reference number, made from the digital file and technical requirements the holder receives (the holder orders stickers itself; the file may not be distributed); third parties may use the sticker only as subcontractors of the holder; dates and hours are filled in so that parking places are not withdrawn longer than necessary; the back of each sign shows the holder's name and phone number legibly and indelibly.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"Signs placed at the latest 48 hours before the start of the occupation, which is also the deadline for reporting the plates of vehicles parked between them.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-dd912544-4523-442d-9b18-113d7a7dc9ae

- inputSha256: `f1275d2826e9c7c5e3e6d49ba499e56bf7e4886381785366fea5b498e1f38d20`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-42a4f60870d79e807cc9ed67 (context), ghent-parking-annual-permit-regulation-2018/p-32bfbfff4557861f8d6d586f (cited), ghent-parking-annual-permit-regulation-2018/p-e8a02fb793e424093205045d (cited), ghent-parking-annual-permit-regulation-2018/p-48d13cf751c2d0f982799bad (context), ghent-parking-annual-permit-regulation-2018/p-88201575c1ae0024afe49f5f (cited), ghent-parking-annual-permit-regulation-2018/p-2e1f711b40e59eed1b028c39 (cited), ghent-parking-annual-permit-regulation-2018/p-27b1d8010dfd1a6c0b09a68f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dd912544-4523-442d-9b18-113d7a7dc9ae","kind":"threshold","title":"Ghent annual authorisation for temporary occupation of parking places (2018), arts. 1 and 3: companies that carry out at least 50 different jobs a year in Ghent needing temporary parking occupation for construction works or removals qualify; each different job may occupy at most 20 m of parking places for at most 5 consecutive calendar days with temporary E1 no-parking signs under a notification system instead of the regular permit; construction jobs at the same location count as different only with at least 7 calendar days between them; the regulation does not apply to Groep Gent or to utility and infrastructure works and maintenance of the city's public domain","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-32bfbfff4557861f8d6d586f","quote":"Dit reglement bepaalt de aanvraagprocedure en de gebruiksvoorwaarden voor een jaartoelating om\ntijdelijk parkeerplaatsen in te nemen, in afwijking van de reguliere vergunningsprocedure.\nDeze jaartoelating is bedoeld voor ondernemingen die op het grondgebied van de Stad Gent op\nregelmatige basis goederen of diensten leveren in het kader van bouwwerken of verhuizingen (bvb.\nplaatsen van bouwcontainers of verhuisliften)."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"Ondernemingen die jaarlijks in Gent ten minste 50 verschillende opdrachten uitvoeren waarbij\nhet noodzakelijk is om tijdelijk parkeerplaatsen in te nemen, conform de voorwaarden van dit\nreglement, komen in aanmerking voor een jaartoelating."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"Worden voor de toepassing van dit reglement als ‘verschillende opdrachten’ beschouwd:\n Opdrachten in het kader van bouwwerken op verschillende locaties;\n Opdrachten in het kader van bouwwerken op eenzelfde locatie, uitgevoerd op\nverschillende momenten met een tussenperiode van ten minste 7 kalenderdagen;\n Opdrachten in het kader van verhuizingen vanuit, naar of binnen Gent, uitgevoerd op\nverschillende locaties of op verschillende momenten."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"De jaartoelating biedt de mogelijkheid om voor de uitvoering van elke verschillende opdracht\nparkeerplaatsen in te nemen ten belope van maximum 20 meter en voor een maximumduur\nvan 5 opeenvolgende kalenderdagen, middels het plaatsen van tijdelijke parkeerverbods-\nborden (type E1), via een meldingssysteem dat afwijkt van de reguliere vergunningsprocedure\nvan de Stad Gent."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-2e1f711b40e59eed1b028c39","quote":"§ 2. Dit reglement is niet van toepassing op:\na. Jaartoelatingen toegekend aan de organisaties en diensten van Groep Gent;\nb. Jaartoelatingen voor de uitvoering van nuts- en infrastructuurwerken en onderhoud van het\nopenbaar domein van de Stad Gent."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Inname van parkeerplaatsen: privatief gebruik van een deel van de openbare weg waar eenieder\nvolgens de verkeersreglementering voertuigen mag parkeren (niet-voorbehouden parkeerplaatsen)."},{"id":"e7","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Bouwwerken: alle activiteiten verbonden aan het bouwen of verbouwen van een gebouw."}],"actor":{"text":"Companies that regularly deliver goods or services in Ghent in connection with construction works (building or renovating a building) or removals.","evidenceIds":["e1","e7"]},"action":{"text":"May obtain an annual authorisation to occupy non-reserved public parking places temporarily with E1 no-parking signs through a notification system that departs from the regular permit procedure.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"At least 50 different jobs a year in Ghent that need temporary parking occupation; different jobs are construction jobs at different locations, construction jobs at the same location at different moments at least 7 calendar days apart, or removals from, to or within Ghent at different locations or moments.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Not applicable to annual authorisations for organisations and services of Groep Gent, nor to those for utility and infrastructure works and maintenance of the City of Ghent's public domain.","evidenceIds":["e5"]}],"quantities":[{"text":"Per different job: at most 20 metres of parking places, for at most 5 consecutive calendar days.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-f0402c2e-533e-4109-a2af-d1e3b6380764

- inputSha256: `64231d4f009e28b3ba1699915c5d6ec054d00cf715cc34dc50902989d1c2a80a`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-ef8fcde9a420c56d31868d46 (context), ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (cited), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (cited), ghent-public-space-occupation-general-conditions/p-583a56d8a7a7682025d92ebc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f0402c2e-533e-4109-a2af-d1e3b6380764","kind":"obligation","title":"Ghent general conditions for public-space occupations (not law), 2.3-2.4: the applicant is responsible for all damage due to the occupation and pays its repair, reporting damage to the Dienst Wegen, Bruggen en Waterlopen for repair; ground anchors in the road and soiling or damage of paving are not allowed, and street furniture and signs are not moved on one's own initiative; special incidents or changes are reported immediately to the Afdeling Innames Publieke Ruimte, and costs of the city's intervention when the holder fails to correct signalling are charged to the holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-62075e0ea8740e95b256eb31","quote":"> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en\ndraagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld\naan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );\n> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn\nniet toegelaten;\n> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief\nworden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,"},{"id":"e2","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"indien goedgekeurd in bijhorende vergunning."},{"id":"e3","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen\nnoodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of\nzijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het\ngemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,\nzijn alle daaruit voortvloeiende kosten ten laste van deze laatste;\n> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst\nWegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte."}],"actor":{"text":"The applicant and holder of a Ghent occupation permit.","evidenceIds":["e1"]},"action":{"text":"Bears responsibility and the repair costs for any damage due to the occupation and reports any damage to the Dienst Wegen, Bruggen en Waterlopen for repair ('voor herstel gemeld'); reports special incidents or changes immediately to the Afdeling Innames Publieke Ruimte.","evidenceIds":["e1","e3"]},"conditions":[{"text":"No ground anchors in the public road, no soiling or damage to the paving; bicycle racks, anchored street furniture and traffic signs are not moved or removed on one's own initiative but by the city services if approved in the permit.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"If the holder fails to make required signalling corrections, the mayor or delegate may impose them, and all costs of an ex officio intervention are borne by the holder.","evidenceIds":["e3"]}],"timing":[{"text":"Special incidents and changes are reported immediately; no term is set for reporting damage.","evidenceIds":["e1","e3"]}],"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-f36d7316-5635-453d-9749-0356eb219ef4

- inputSha256: `14c47302e0ae5e495e3e3873c8eacd64691b2a136822ede4ce994096fe25392b`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-6ed354665db872aa68bd3505 (context), ghent-parking-annual-permit-regulation-2018/p-a301c20102e6ea7068ee8858 (cited), ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (cited), ghent-parking-annual-permit-regulation-2018/p-bed2f363944e846b4ecfbc8a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f36d7316-5635-453d-9749-0356eb219ef4","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, §§ 1-2: the authorisation is used only for the holder's own business, which stays directly liable for subcontractors, and is shown on site with the notification proof; it covers only parking occupations with temporary E1 signs for construction or removal deliveries that hinder traffic not or minimally, last at most 5 consecutive calendar days, take at most 20 m, change no signalling and are not used for parking vehicles; any other occupation needs a timely regular permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de\nonderneming die er de houder van is. Indien de houder van de jaartoelating beroep doet op\nonderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de\nnaleving van dit reglement."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van\nmelding overeenkomstig artikel 5,§3."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"§ 2. De jaartoelating mag enkel gebruikt worden voor de inname van parkeerplaatsen ten behoeve\nvan het leveren van goederen of diensten in het kader van bouwwerken of verhuizingen,\nmiddels het plaatsen van tijdelijke parkeerverbodsborden (type E1), voor zover de inname\nstrikt voldoet aan de volgende criteria:\na. Het verkeer wordt niet of minimaal belemmerd, en\nb. De inname duurt niet langer dan 5 opeenvolgende kalenderdagen, en\nc. De inname neemt in de lengte niet meer dan 20 meter in beslag, en\nd. De inname impliceert geen wijziging van de vaste of andere aanwezige signalisatie, en\ne. De inname wordt niet gebruikt voor het parkeren van voertuigen."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"Deze criteria gelden per verschillende opdracht zoals gedefinieerd in artikel 3,§1. Het is\nderhalve niet toegestaan om op basis van de jaartoelating in het kader van eenzelfde opdracht\nparkeerplaatsen in te nemen voor langer dan 5 opeenvolgende kalenderdagen en/of voor meer\ndan 20 meter."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"Elke inname door een houder van een jaartoelating die niet voldoet aan deze criteria, moet\ntijdig via de reguliere vergunningsprocedure aangevraagd worden."}],"actor":{"text":"The holder of the annual authorisation (also liable for its subcontractors).","evidenceIds":["e1"]},"action":{"text":"Uses the authorisation only for its own business activities and only for parking occupations with temporary E1 no-parking signs for delivering goods or services for construction works or removals, and can show the authorisation and the proof of notification on site at all times.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Per different job, cumulatively: traffic is not or minimally obstructed; the occupation lasts no longer than 5 consecutive calendar days; it is at most 20 m long; it implies no change to fixed or other signalling; it is not used for parking vehicles. Splitting one job to exceed 5 days or 20 m is not allowed.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Any occupation not meeting these criteria must be applied for in time through the regular permit procedure.","evidenceIds":["e5"]}],"quantities":[{"text":"At most 5 consecutive calendar days and 20 metres per job.","evidenceIds":["e3","e4"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-works-execution-police-regulation p-dc6905821748d417dd27e29b (context by lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385)

```text
Artikel 6
Behoudens uitzondering toegestaan door de burgemeester, mogen de werken
die stof of afval op de omringende eigendommen of op de openbare weg kunnen
verspreiden, slechts aangevat worden na het aanbrengen van ondoordringbare
schermen.
```

### ghent-works-execution-police-regulation p-c38a2411c7e029c8201065fe (cited by lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385)

```text
Artikel 7
Het is verboden afval of materiaal afkomstig van de werken weg te gooien of achter
te laten op de openbare weg of te laten terechtkomen in afwateringsinrichtingen.
Niet-verontreinigd bemalingswater moet bij voorkeur opnieuw in de bodem
gebracht worden. Wanneer dat redelijkerwijs niet mogelijk is, moet het niet-
verontreinigd bemalingswater geloosd worden in een oppervlaktewater, een
kunstmatige afvoerweg voor hemelwater of een leiding voor hemelwater. Het lozen
in de openbare riolering is slechts toegestaan wanneer het conform de beste
beschikbare technieken niet mogelijk is zich op een andere manier van het water
te ontdoen.
De aannemer is verplicht afbraakwerken en puin te besproeien ten einde het opjagen
van stof te vermijden.
Als de openbare weg door de werken of door vervoer van of naar de bouwwerf
bevuild wordt, moet de aannemer hem onverwijld schoonmaken.
```

### ghent-works-execution-police-regulation p-5a4213e33637a3077b4ba3ef (context by lk-2c2bbd6e-7016-4e68-b5f3-c042c8edf385)

```text
Artikel 8
De hydranten, kabels, leidingen, riolen, riooldeksels en dergelijke die zich op of
onder de in gebruik genomen oppervlakte bevinden moeten ingeval van defect
onmiddellijk bereikbaar zijn voor de betrokken diensten. Indien die diensten zelf
de plaats vrij moeten maken of indien er omwille van het niet nakomen van dit
voorschrift grotere schade aangericht wordt, zullen alle daaruit voortvloeiende
kosten aangerekend worden.
De straatnaamborden, pictogrammen, enz. ... die niet meer zichtbaar zouden zijn,
moeten zonder beschadiging verplaatst en op de omheining bevestigd worden.
Op het einde van de werken zullen zij door het stadsbestuur op kosten van de
belanghebbende teruggeplaatst worden.
```

### ghent-works-execution-police-regulation p-ffed25ab68a9f5388834b10b (context by lk-3429a2d5-47c0-4e63-b348-be7c61595bf6)

```text
Artikel 9
Op de afsluitingen moet goed leesbaar door de uitvoerder van de werken een bord
worden aangebracht met zijn naam, adres en telefoonnummer. Bij gebrek aan
afsluiting dienen de gegevens elders op de werf goed leesbaar aangebracht te
worden.
```

### ghent-works-execution-police-regulation p-7c625551aba8685cd5784181 (cited by lk-3429a2d5-47c0-4e63-b348-be7c61595bf6)

```text
Artikel 10
De werken op de openbare weg, alsook de werken die gepaard gaan met een
privatieve ingebruikneming van de openbare weg, zijn slechts toegelaten mits een
voorafgaande vergunning, afgeleverd door de burgemeester, zoals bepaald in het
politiereglement op de privatieve inname van de openbare weg of het openbaar
domein.
In deze vergunning kunnen voorwaarden opgelegd worden teneinde de hinder tot
een minimum te beperken, zowel voor de weggebruikers als voor de omwonenden.
Voor de kleine werken of permanente onderhoudswerken uitgevoerd door of in
opdracht van nutsbedrijven wordt, zowel inzake tijdsduur als omvang, een globale
jaarvergunning afgeleverd.
Ongeacht de opdrachtgever of uitvoerder moet een afzonderlijke
vergunning aangevraagd worden wanneer de werken meer dan 5
kalenderdagen duren.
De nutsbedrijven dienen hierbij het stadsbestuur contractueel te vrijwaren
tegen aanspraken van derden.
Ongeacht de opdrachtgever of uitvoerder kan de burgemeester, bij werken met
belangrijke verkeershinder en na overleg met de aanvrager, de uitvoering geheel
of gedeeltelijk buiten de normale werkuren opleggen.
```

### ghent-works-execution-police-regulation p-0f7ed3412bf88e27e3623301 (context by lk-3429a2d5-47c0-4e63-b348-be7c61595bf6)

```text
Artikel 11
```

### ghent-public-domain-works-tax-2026 p-187f29a3b8ad3a108e64514a (context by lk-820a49f4-642a-4c98-a6ad-842f80a8a872, lk-93cf6fce-dd0b-434a-b3f2-215023fbc526)

```text
beleidsdoelstellingen van Stad Gent.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 3 van 4
```

### ghent-public-domain-works-tax-2026 p-bcd879ef59488dfc4c54d3f2 (cited by lk-820a49f4-642a-4c98-a6ad-842f80a8a872)

```text
Artikel 7. Inning
Deze belasting is een kohierbelasting. De belasting moet betaald worden binnen de twee maanden
na de verzending van het aanslagbiljet.
Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de
Rijksbelastingen op de inkomsten.
```

### ghent-public-domain-works-tax-2026 p-4ea15b71d2779e3f828463ab (context by lk-820a49f4-642a-4c98-a6ad-842f80a8a872)

```text
Artikel 8. Bezwaren
De belastingschuldige of een vertegenwoordiger kan tegen een aanslag, een belastingverhoging
of een administratieve geldboete een schriftelijk bezwaarschrift indienen bij het college van
burgemeester en schepenen:
• per post, t.a.v. Dienst Belastingen - Departement Financiën - cel bezwaarschriften
• via het formulier te vinden op de website van de stad Gent
Op een andere manier kan geen bezwaar worden ingediend.
Het bezwaar moet ingediend worden binnen een termijn van drie maanden te rekenen vanaf:
• de derde werkdag volgend op de datum van verzending van het aanslagbiljet per post
• de elektronische verzending van het aanslagbiljet
• de kennisgeving van de aanslag op een andere manier
• de datum van de inning van de contantbelasting.
Een bezwaar dat na deze termijn wordt ingediend is niet ontvankelijk.
Het bezwaarschrift moet:
• schriftelijk ingediend worden
• ondertekend zijn door de belastingschuldige of de vertegenwoordiger
• gemotiveerd zijn, dat wil zeggen het onderwerp van het bezwaarschrift, de feiten en de
argumenten vermelden.
Als de belastingschuldige of de vertegenwoordiger wil uitgenodigd worden op de hoorzitting
moet dit in het bezwaarschrift worden gevraagd.
```

### ghent-public-domain-works-tax-2026 p-bffe24dce684bc21b33769d5 (context by lk-93cf6fce-dd0b-434a-b3f2-215023fbc526)

```text
Artikel 5. Belastingplichtige
De belastingplichtige is de bouwheer van de uit te voeren werken. De aanvrager van de
vergunning tot inname van het openbaar domein of andere toelating, die zichzelf als bouwheer
aanduidt, wordt onweerlegbaar als belastingplichtige aangeduid.
Als de bouwheer niet gekend is, is de belastingplichtige de zakelijk gerechtigde van het
onroerend goed waaraan de werken worden uitgevoerd.
Als de zakelijk gerechtigde een vruchtgebruiker is en de werken ten laste vallen van de naakte
eigenaar, is de belastingplichtige de naakte eigenaar.
Allen zijn hoofdelijk aansprakelijk tot het betalen van de belasting.
```

### ghent-public-domain-works-tax-2026 p-78d7b7494c6d3380331c8693 (cited by lk-93cf6fce-dd0b-434a-b3f2-215023fbc526)

```text
Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]
Er is een vrijstelling van de basisbelasting en de toeslag ingenomen parkeerstrook voor de
eerste kalenderdag te rekenen vanaf de aanvangsdatum van de werf voorzien in de
vergunning, of vanaf de latere startdatum indien deze conform Artikel 3 werd gemeld. De werf
die start zonder vergunning kan niet genieten van deze vrijstelling, zelfs al zou zij later alsnog
een vergunning verkrijgen. Om opnieuw voor eenzelfde locatie van deze vrijstelling te genieten,
moet de laatste inname reeds 3 maanden beëindigd zijn.
Er is een vrijstelling van de belasting voor de innames:
a. door leden van Groep Gent
b. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform
het Decreet betreffende de materiële organisatie en werking van de erkende erediensten,
c. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5.
Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van
toepassing in verhouding tot de bruto vloeroppervlakte.
Deze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt.
Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een
samenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,
voor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de
Stad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of
investeringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere
```

### ghent-public-domain-works-tax-2026 p-4af6eb5cdb8ee82af408bb3c (context by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
```

### ghent-public-domain-works-tax-2026 p-3e07410383b2dc4ba49bb2f4 (cited by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Artikel 3. Berekeningsgrondslag
De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het
openbaar domein, de ingenomen parkeerstrook en de doorstromingshinder. De
opeenvolgende overlappende inname van het openbaar domein door eenzelfde of
verschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf.
Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de
oppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd.
Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar
de bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar
de bovenliggende meter.
Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan
de bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van
de vergunning te wijzigen. Met het vroeger beëindigen van de werf kan slechts rekening
worden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige
beëindiging van de inname, om de vergunning vroegtijdig stop te zetten.
Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden
gehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname
aan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.
Deze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de
vergunningsvoorwaarden.
```

### ghent-public-domain-works-tax-2026 p-8df0d2472e57c4da48909bc8 (cited by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan
wordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het
proces-verbaal staat vermeld.
Als de inname zonder geldige stedelijke vergunning gebeurt wordt de oppervlakte in
aanmerking genomen die in het betreffend proces-verbaal staat vermeld.
```

### ghent-public-domain-works-tax-2026 p-ab7d065d548b1916e576fd23 (cited by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Belasting op de inname van het
openbaar domein voor het
uitvoeren van werken
OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027
Goedgekeurd in de gemeenteraad van 17 december 2025
Gewijzigd door de gemeenteraad van 27 januari 2026
Bekendgemaakt op 18 december 2025, 29 januari 2026
Geldig van 1 februari 2026 tot en met 31 december 2026
```

### ghent-public-domain-works-tax-2026 p-60272f386187ece97cbba5d6 (context by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2026 tot en met 2031 een belasting op de inname van het
openbaar domein voor het uitvoeren van werken.
Elke inname naar aanleiding van werken in of aan het openbaar domein zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om het openbaar domein in gebruik te
nemen.
```

### ghent-public-domain-works-tax-2026 p-cf2ce98eeec874c041a78cad (context by lk-aee653a9-f834-468a-9715-51efc863e3ad)

```text
Artikel 4. Tarief
De tarieven zijn als volgt:
2026 2027 2028 2029 2030 2031
BASISTARIEVEN
t/m 15m² (€/dag) 1,68 1,72 1,75 1,75 1,79 1,86
>15m²-100m² (€/m²/dag) 0,28 0,29 0,29 0,30 0,31 0,31
>100m²-300m² (€/m²/dag) 0,42 0,43 0,44 0,45 0,46 0,47
>300m² (€/m²/dag) 0,56 0,58 0,59 0,60 0,61 0,62
TOESLAGEN
Ingenomen parkeerstrook
(€/m/dag) 0,63 0,64 0,66 0,67 0,68 0,70
Doorstroomhinder (€/dag) 90,00 92,00 94,00 96,00 98,00 100,00
Minimumbelasting
(€/werf/aanslagjaar) 51,00 52,00 53,00 54,00 55,00 56,00
Maximumbelasting
(€/werf/1e aanslagjaar) 89.000 91.500 92.500 94.500 96.500 98.500
Maximumbelasting
(€/werf/2de aanslagjaar) 133.000 135.500 138.500 141.000 144.000 147.000
Maximumbelasting
(€/werf/3de en volgende
```

### ghent-parking-annual-permit-regulation-2018 p-c63309678f8ba7539302fb9f (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-f36d7316-5635-453d-9749-0356eb219ef4)

```text
§ 2. De jaartoelating mag enkel gebruikt worden voor de inname van parkeerplaatsen ten behoeve
van het leveren van goederen of diensten in het kader van bouwwerken of verhuizingen,
middels het plaatsen van tijdelijke parkeerverbodsborden (type E1), voor zover de inname
strikt voldoet aan de volgende criteria:
a. Het verkeer wordt niet of minimaal belemmerd, en
b. De inname duurt niet langer dan 5 opeenvolgende kalenderdagen, en
c. De inname neemt in de lengte niet meer dan 20 meter in beslag, en
d. De inname impliceert geen wijziging van de vaste of andere aanwezige signalisatie, en
e. De inname wordt niet gebruikt voor het parkeren van voertuigen.
Deze criteria gelden per verschillende opdracht zoals gedefinieerd in artikel 3,§1. Het is
derhalve niet toegestaan om op basis van de jaartoelating in het kader van eenzelfde opdracht
parkeerplaatsen in te nemen voor langer dan 5 opeenvolgende kalenderdagen en/of voor meer
dan 20 meter.
Elke inname door een houder van een jaartoelating die niet voldoet aan deze criteria, moet
tijdig via de reguliere vergunningsprocedure aangevraagd worden.
```

### ghent-parking-annual-permit-regulation-2018 p-bed2f363944e846b4ecfbc8a (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-f36d7316-5635-453d-9749-0356eb219ef4)

```text
§ 3. Elk gebruik van de jaartoelating moet ten laatste 4 werkdagen voor de gewenste aanvang
gemeld worden via het digitaal portaal op de website van de Stad Gent. De houder van de
jaartoelating ontvangt een bevestiging van de melding.
Indien de houder van de jaartoelating voormelde termijn om welke reden dan ook niet kan
naleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van
de bevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem
met het digitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst.
Via het digitaal portaal kan de houder van de jaartoelating nagaan of de geplande inname al
dan niet conflicteert met andere innames. De jaartoelating verleent als zodanig geen prioriteit
ten opzichte van andere innames van publieke ruimte.
```

### ghent-parking-annual-permit-regulation-2018 p-9bc0fa972af22bb19bf47fe9 (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 4. De bevoegde dienst kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum
steeds weigeren om redenen van mobiliteit, veiligheid of leefbaarheid, en de houder van de
jaartoelating verzoeken om reeds geplaatste parkeerverbodsborden en/of andere signalisatie
onmiddellijk te verwijderen.
```

### ghent-parking-annual-permit-regulation-2018 p-448c1c6dad2be2996dd6d4f4 (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 5. De parkeerverbodsborden en eventuele andere wettelijk vereiste signalisatie moeten vóór de
aanvang van de inname volledig conform de verkeersreglementering geplaatst worden en zijn
onmiddellijk erna te verwijderen. De houder van de jaartoelating kan zo nodig verplicht worden
om op eigen kosten bijkomende signalisatie te plaatsen.
De parkeerverbodsborden worden ten laatste 48u vóór de aanvang van de inname geplaatst,
tevens de uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op
dat moment tussen de borden geparkeerd staan. Deze kennisgeving moet steeds gebeuren via
het daartoe bestemde e-formulier op de website van de Stad Gent.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 4 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-d2be7ab781e3bf58f7df885b (cited by lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 6. Het blauwe onderbord van elk geplaatst parkeerverbodsbord moet voorzien zijn van een
transparante sticker met de vermelding ‘Jaartoelating’ en het aan de jaartoelating verbonden
referentienummer, conform het digitaal model en de technische vereisten bedoeld in artikel
4,§5. Gebruik van deze sticker door derden is uitsluitend toegestaan in het kader van
onderaanneming in opdracht van de houder van de jaartoelating, overeenkomstig artikel 5,§1.
De data en uren op het blauwe onderbord zijn zodanig in te vullen dat parkeerplaatsen niet
langer dan noodzakelijk onttrokken worden aan het publiek gebruik.
Op de rugzijde van elk geplaatst parkeerverbodsbord staan de naam en het telefoonnummer
van de houder van de jaartoelating duidelijk leesbaar en onuitwisbaar vermeld.
```

### ghent-parking-annual-permit-regulation-2018 p-aeb6d04c65ad11b38b53632e (context by lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 7. De houder van de jaartoelating neemt alle redelijke maatregelen ter voorkoming van
misbruiken, ongevallen of hinder (zoals het degelijk vastmaken van verkeersborden, palen en
voeten). De geplaatste signalisatie mag geen belemmering vormen voor het veilig en vlot
verkeer op de rijweg, voet- en fietspaden. De borden worden op of tegen de parkeerstrook of
op de berm geplaatst, niet op het voet- of fietspad. Hiervan mag enkel afgeweken worden als
er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het veilig en vlot verkeer
van voetgangers en fietsers zo min mogelijk in het gedrag komt.
```

### ghent-parking-annual-permit-regulation-2018 p-c77c4476f52f0d834ba95b4f (context by lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 4. De aanvrager ontvangt de nieuwe of verlengde jaartoelating binnen een termijn van 2 weken
na de gunstige beslissing van het college van burgemeester en schepenen, of wordt binnen
dezelfde termijn in kennis gesteld van de weigeringsbeslissing.
Indien het college van burgemeester en schepenen vóór 31 december niet beslist over een
tijdig ingediende verlengingsaanvraag, dan wordt de lopende jaartoelating van rechtswege
verlengd tot de datum van de kennisgeving van de beslissing over de verlengingsaanvraag.
```

### ghent-parking-annual-permit-regulation-2018 p-11224b53ca19b8f5a4ab517b (cited by lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 5. Bij de nieuwe of verlengde jaartoelating ontvangt de aanvrager een digitaal bestand en de
technische vereisten voor de sticker bedoeld in artikel 5,§6. De aanvrager staat zelf in voor het
bestellen van de nodige hoeveelheid stickers bij een onderneming naar keuze. Het digitale
bestand is strikt gebonden aan de houder van de jaartoelating en mag niet verspreid worden.
```

### ghent-parking-annual-permit-regulation-2018 p-2b155fdcd5af9d1fa3bc3859 (context by lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 6. De Stad Gent is in geen geval verantwoordelijk voor vertragingen die te wijten zijn aan de
aanvrager zelf of aan derden.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 3 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-42a4f60870d79e807cc9ed67 (context by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 9. Inwerkingtreding ....................................................................................................................................... 6
Reglement
```

### ghent-parking-annual-permit-regulation-2018 p-32bfbfff4557861f8d6d586f (cited by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 1. Doel
Dit reglement bepaalt de aanvraagprocedure en de gebruiksvoorwaarden voor een jaartoelating om
tijdelijk parkeerplaatsen in te nemen, in afwijking van de reguliere vergunningsprocedure.
Deze jaartoelating is bedoeld voor ondernemingen die op het grondgebied van de Stad Gent op
regelmatige basis goederen of diensten leveren in het kader van bouwwerken of verhuizingen (bvb.
plaatsen van bouwcontainers of verhuisliften).
```

### ghent-parking-annual-permit-regulation-2018 p-e8a02fb793e424093205045d (cited by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 2. Definities
In dit reglement hebben de onderstaande termen de ernaast vermelde betekenis.
Inname van parkeerplaatsen: privatief gebruik van een deel van de openbare weg waar eenieder
volgens de verkeersreglementering voertuigen mag parkeren (niet-voorbehouden parkeerplaatsen).
Verkeersreglementering: alle verkeersregels die wettelijk zijn vastgesteld, met inbegrip van de
aanvullende verkeersreglementen van de Stad Gent.
Reguliere vergunningsprocedure: de procedure voor het bekomen van een voorafgaande
schriftelijke vergunning zoals vereist door het politiereglement op de privatieve ingebruikneming
van de openbare weg van de Stad Gent.
Parkeerverbodsbord: verkeersbord van het type E1 (parkeerverbod), met een blauw onderbord dat
aanduidt tijdens welke periode het verbod geldt.
Bouwwerken: alle activiteiten verbonden aan het bouwen of verbouwen van een gebouw.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 1 van 6
Verhuizingen: alle activiteiten verbonden aan het verhuizen van goederen tussen verschillende
adressen, met uitzondering van de belevering van bedrijven en handelszaken.
Groep Gent: het geheel van publiekrechtelijke organisaties die specifiek actief zijn op het
grondgebied van de Stad Gent en waarvan de doelstellingen en activiteiten volledig of voor een
significant deel voortvloeien uit het Strategisch Meerjarenplan zoals goedgekeurd door de
democratisch verkozen organen van de Stad.
```

### ghent-parking-annual-permit-regulation-2018 p-48d13cf751c2d0f982799bad (context by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 3. Doelgroep en toepassingsgebied
```

### ghent-parking-annual-permit-regulation-2018 p-88201575c1ae0024afe49f5f (cited by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
§ 1. Dit reglement is bedoeld voor ondernemingen die op regelmatige basis goederen of diensten
leveren in het kader van bouwwerken of verhuizingen op het grondgebied van de Stad Gent.
Ondernemingen die jaarlijks in Gent ten minste 50 verschillende opdrachten uitvoeren waarbij
het noodzakelijk is om tijdelijk parkeerplaatsen in te nemen, conform de voorwaarden van dit
reglement, komen in aanmerking voor een jaartoelating.
Worden voor de toepassing van dit reglement als ‘verschillende opdrachten’ beschouwd:
 Opdrachten in het kader van bouwwerken op verschillende locaties;
 Opdrachten in het kader van bouwwerken op eenzelfde locatie, uitgevoerd op
verschillende momenten met een tussenperiode van ten minste 7 kalenderdagen;
 Opdrachten in het kader van verhuizingen vanuit, naar of binnen Gent, uitgevoerd op
verschillende locaties of op verschillende momenten.
De jaartoelating biedt de mogelijkheid om voor de uitvoering van elke verschillende opdracht
parkeerplaatsen in te nemen ten belope van maximum 20 meter en voor een maximumduur
van 5 opeenvolgende kalenderdagen, middels het plaatsen van tijdelijke parkeerverbods-
borden (type E1), via een meldingssysteem dat afwijkt van de reguliere vergunningsprocedure
van de Stad Gent.
```

### ghent-parking-annual-permit-regulation-2018 p-2e1f711b40e59eed1b028c39 (cited by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
§ 2. Dit reglement is niet van toepassing op:
a. Jaartoelatingen toegekend aan de organisaties en diensten van Groep Gent;
b. Jaartoelatingen voor de uitvoering van nuts- en infrastructuurwerken en onderhoud van het
openbaar domein van de Stad Gent.
```

### ghent-parking-annual-permit-regulation-2018 p-27b1d8010dfd1a6c0b09a68f (context by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 4. Aanvraagprocedure
```

### ghent-public-space-occupation-general-conditions p-ef8fcde9a420c56d31868d46 (context by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
belasting. Als een reglementair geparkeerd voertuig wordt getakeld dat hinder veroorzaakt voor
de uitvoering van de activiteiten waarvoor een vergunning tot private ingebruikneming van de
openbare weg werd afgeleverd dan moet de belasting betaald worden door de houder van de
vergunning.
2.2. Algemene verkeersveiligheid
> ongeacht de opdrachtgever of de uitvoerder kan de burgemeester, bij werken met belangrijke
verkeershinder na overleg met de aanvrager, de uitvoering geheel of gedeeltelijk buiten de
normale werkuren opleggen;
> toegangswegen tot woningen mogen niet gevaarlijk zijn. Putten en gevaarlijke plaatsen worden
gesignaleerd, ook ’s nachts, conform wettelijke bepalingen;
> de houder van het besluit zal zorgen dat alle woningen steeds bereikbaar zijn voor de
hulpdiensten;
> indien door de inname de toegang tot een erf van een andere eigenaar wordt gehinderd, dient
de aanvrager in het bezit te zijn van een schriftelijk onderling akkoord;
> alle verlichting dient te functioneren vanaf het invallen van de duisternis tot zonsopgang en bij
mist, sneeuwval en hevige regen en telkens wanneer de zichtbaarheid minder dan 200 meter
bedraagt. Er wordt terdege aandacht besteed aan het functioneren van de
signalisatieverlichting;
> wanneer geen verlichting is voorgeschreven en wanneer het tijdens de dag niet meer mogelijk is
te zien tot op een afstand van ongeveer 200m, moet het werk gestaakt worden en het normale
```

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (cited by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
verkeer worden hersteld;
> de houder van dit besluit zorgt voor een duidelijke, volledige en ondubbelzinnige aanduiding van
alle vereiste wegomleggingen;
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 3
> de arbeiders die werken uitvoeren op de openbare weg waar nog gemotoriseerd verkeer is
toegestaan, moeten signaalkleding dragen;
> de houder van dit besluit evalueert de signalisatie voortdurend, zowel op vlak van
verkeersveiligheid als die van mobiliteit. Hij zal noodzakelijke aanpassingen, opgelegd door het
bevoegde stadspersoneel, zoals herstellingen en bijsturingen onmiddellijk realiseren;
> de hulpdiensten dienen steeds over een obstakelvrije doorgang van 4m te beschikken,
behoudens een afwijking hierop expliciet in de vergunning is opgenomen.
2.3. Infrastructuur en schade
> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en
draagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld
aan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );
> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn
niet toegelaten;
> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief
worden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,
```

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (cited by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
indien goedgekeurd in bijhorende vergunning.
2.4. Wijzigende omstandigheden van de werken
> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen
noodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of
zijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het
gemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,
zijn alle daaruit voortvloeiende kosten ten laste van deze laatste;
> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst
Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte.
2.5. Timing van uitvoering
> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,
(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van
de politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient
expliciet opgenomen in de afgeleverde vergunning;
> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,
tussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde
vergunning.
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 4
2.6. Informatieverplichting
```

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (context by lk-f0402c2e-533e-4109-a2af-d1e3b6380764)

```text
> de houder van de toelating verwittigt de buurtbewoners en de handelaars dewelke hinder
kunnen ondervinden tijdig schriftelijk van de aard en duur der werken. Hij doet dit minstens 5
dagen voor de aanvang der werken;
> indien de rijbaan volledig wordt afgesloten zodat er geen doorgang meer mogelijk is, dient de
houder van de toelating de bewoners van de betrokken straten 10 dagen vooraf, per nota, in
kennis te stellen van deze tijdelijke verkeersmaatregel.
2.7. Verkeerd geplaatste of foutieve signalisatie
> verkeerssignalisatie geplaatst zonder vergunning kan ambtshalve verwijderd worden op kosten
en risico van de overtreder;
> verkeerd geplaatste signalisatie of foutieve verkeerssignalisatie dient binnen 24 uur na de
vaststelling ervan conform de vergunning te worden geplaatst. Indien bij een tweede controle
(na 24uur) blijkt dat de verkeerssignalisatie ter plaatse nog niet conform de vergunning is zal
ambtshalve de nodige signalisatie worden aangebracht op kosten en risico van de overtreder.
2.8. Verlenging
> minstens 7 dagen vóór de einddatum dient de vergunninghouder een nieuwe aanvraag tot
verlenging in te dienen.
3. Beroepsprocedure
Ter voldoening aan artikel 19, tweede lid van de gecoördineerde wetten op de Raad van
State wordt hierbij gewezen op de mogelijkheid een vordering tot nietigverklaring en/of tot
schorsing in te stellen, tegen de beslissing die u heden wordt betekend.
```

### ghent-parking-annual-permit-regulation-2018 p-6ed354665db872aa68bd3505 (context by lk-f36d7316-5635-453d-9749-0356eb219ef4)

```text
Artikel 5. Gebruiksvoorwaarden
```

### ghent-parking-annual-permit-regulation-2018 p-a301c20102e6ea7068ee8858 (cited by lk-f36d7316-5635-453d-9749-0356eb219ef4)

```text
§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de
onderneming die er de houder van is. Indien de houder van de jaartoelating beroep doet op
onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de
naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van
melding overeenkomstig artikel 5,§3.
```

