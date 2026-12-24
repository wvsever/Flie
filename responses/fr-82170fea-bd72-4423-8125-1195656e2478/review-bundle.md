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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-3429a2d5-47c0-4e63-b348-be7c61595bf6

- inputSha256: `d4009efed8f736a8305285220d124c124457beedc6f19d86cdae14b23cb6cded`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-ffed25ab68a9f5388834b10b (context), ghent-works-execution-police-regulation/p-7c625551aba8685cd5784181 (cited), ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3429a2d5-47c0-4e63-b348-be7c61595bf6","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 10: works on the public road and works with a private occupation of the public road need a prior permit from the mayor under the police regulation on private occupation, which may set conditions to minimise hindrance; utility companies get a global annual permit for small or permanent maintenance works, but whoever the client or executor, a separate permit is needed for works lasting more than 5 calendar days; utility companies indemnify the city contractually against third-party claims; for works with major traffic hindrance the mayor may, after consulting the applicant, impose execution wholly or partly outside normal working hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"De werken op de openbare weg, alsook de werken die gepaard gaan met een\nprivatieve ingebruikneming van de openbare weg, zijn slechts toegelaten mits een\nvoorafgaande vergunning, afgeleverd door de burgemeester, zoals bepaald in het\npolitiereglement op de privatieve inname van de openbare weg of het openbaar\ndomein."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"In deze vergunning kunnen voorwaarden opgelegd worden teneinde de hinder tot\neen minimum te beperken, zowel voor de weggebruikers als voor de omwonenden."},{"id":"e3","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"Voor de kleine werken of permanente onderhoudswerken uitgevoerd door of in\nopdracht van nutsbedrijven wordt, zowel inzake tijdsduur als omvang, een globale\njaarvergunning afgeleverd.\nOngeacht de opdrachtgever of uitvoerder moet een afzonderlijke\nvergunning aangevraagd worden wanneer de werken meer dan 5\nkalenderdagen duren."},{"id":"e4","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"De nutsbedrijven dienen hierbij het stadsbestuur contractueel te vrijwaren\ntegen aanspraken van derden."},{"id":"e5","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"Ongeacht de opdrachtgever of uitvoerder kan de burgemeester, bij werken met\nbelangrijke verkeershinder en na overleg met de aanvrager, de uitvoering geheel\nof gedeeltelijk buiten de normale werkuren opleggen."}],"actor":{"text":"Whoever carries out works on the public road or works with a private occupation of it, whatever the client or executor.","evidenceIds":["e1","e3"]},"action":{"text":"Obtains a prior permit from the mayor, as provided in the police regulation on private occupation of the public road or public domain, and complies with its conditions to minimise hindrance for road users and residents.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For works with major traffic hindrance the mayor may, after consulting the applicant, impose execution wholly or partly outside normal working hours.","evidenceIds":["e5"]}],"exceptions":[{"text":"For small works or permanent maintenance works by or for utility companies a global annual permit is issued as to duration and extent; utility companies contractually indemnify the city against third-party claims.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"A separate permit is needed when the works last more than 5 calendar days.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","The NINF regulation's chapter III (annual authorisation) refers to this article; whether that chapter is in force is not in the copies (see the NINF propositions).","LR5 improvement 2026-12-24: split into lk-aa19facf-60a6-4907-87de-0c497303fbd5 (prior permit, with the art. 1bis exemptions of the private-occupation regulation), lk-20ada791-f2fa-44ac-bcbf-ebf989c979a1 (utility global annual permit and the 5-day limit), lk-54ce8eaa-595a-4e40-a057-259fc8dbd51f (utilities' indemnity) and lk-fa7495b8-6a80-4b5b-b9fa-341fbedfa130 (mayor's off-hours power) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found this record compound (ATOMICITY, MAJOR). This record is kept unchanged as history; its successors carry the corrections."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining four rules of art. 10 with different actors and triggers (prior permit; utility global annual permit with the 5-day limit; utilities' indemnity; mayor's off-hours power), with the power filed as a condition and the utility regime as an exception, and without the art. 1bis exemptions of the private-occupation regulation it refers to. Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) asked for a split. Original meaning and history are kept.","successorIds":["lk-aa19facf-60a6-4907-87de-0c497303fbd5","lk-20ada791-f2fa-44ac-bcbf-ebf989c979a1","lk-54ce8eaa-595a-4e40-a057-259fc8dbd51f","lk-fa7495b8-6a80-4b5b-b9fa-341fbedfa130"]}}
```

## lk-4009a054-2ed3-4733-ba50-b711010dfaa1

- inputSha256: `0903633497864c191bb68c439585c39d460ee231f4201b5b5f727cc4b9c9576c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-d1cfe907fdb9372241dc8396 (context), ghent-infrastructure-works-regulation-2021/p-e987cb01ddc1c9585b417abb (cited), ghent-infrastructure-works-regulation-2021/p-1b3a7fc699131a8d6edd6f5a (context), ghent-infrastructure-works-regulation-2021/p-3e05c363d627b5bdc7cbe6f5 (context), ghent-infrastructure-works-regulation-2021/p-fd1ebce99557eb0c366984ec (cited), ghent-infrastructure-works-regulation-2021/p-c914d788249cf4d83bbac424 (cited), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-f0c6f7c60dc45afd2b242659 (context), ghent-infrastructure-works-regulation-2021/p-4e5115a820e0af03d567ebbe (cited), ghent-infrastructure-works-regulation-2021/p-a3ae3105cd9be3a909204f90 (context), ghent-infrastructure-works-regulation-2021/p-35276fd92f53ec7f2720727f (context), ghent-infrastructure-works-regulation-2021/p-89a183b981e86cae49c23ccf (cited), ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4009a054-2ed3-4733-ba50-b711010dfaa1","kind":"obligation","title":"Ghent NINF regulation, art. 63, § 3 (chapter III): works under an annual authorisation that cause traffic hindrance always need a signalling permit, unless other arrangements were made with the competent city service under the partly deviating provision of art. 21","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e987cb01ddc1c9585b417abb","quote":"§3. Voor werken met verkeershinder is altijd een signalisatievergunning vereist, tenzij er\nandersluidende afspraken zijn gemaakt met de bevoegde dienst van de Stad Gent zoals voorzien in\nde deels afwijkende bepaling onder artikel 21 van dit reglement."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"In deze code wordt onder verkeershinder verstaan:"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"Hinder voor voetgangers en fietsers waarbij een veilige corridor moet\nworden voorzien wordt ook steeds aanzien als verkeershinder."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c914d788249cf4d83bbac424","quote":"Als de doorgang niet voldoet, dan is dit een overtreding tegen de wegcode en wordt dit beschouwd\nals verkeershinder."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4e5115a820e0af03d567ebbe","quote":"§3. De overige bepalingen van dit reglement blijven van toepassing op dit hoofdstuk, met inbegrip\nvan de definities, tenzij er uitdrukkelijk van afgeweken wordt."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"Voor categorie 3 werken met verkeershinder en klantaansluitingen garandeert de Stad Gent geen standaard\nantwoordtermijn van 5 werkdagen."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"Er kunnen hieromtrent bilaterale afspraken gemaakt worden\nmet de bevoegde dienst. De Stad Gent kan steeds opleggen dat bepaalde werken categorie 3 enkel uitgevoerd\nmogen worden met een signalisatievergunning."}],"actor":{"text":"The holder of an annual authorisation carrying out works with traffic hindrance.","evidenceIds":["e1"]},"action":{"text":"Obtains a signalling permit.","evidenceIds":["e1"]},"conditions":[{"text":"'Traffic hindrance' has the meaning of art. 57 (taking a traffic lane, or part of one so that alternating priority or temporary traffic lights are needed, including by the compulsory passage for cyclists or pedestrians; lifting or introducing one-way traffic, closing a street or introducing a diversion; insufficient passage for pedestrians and cyclists is also regarded as traffic hindrance); the Ghent interpretative note to art. 57 adds that hindrance for pedestrians and cyclists for which a safe corridor must be provided is always regarded as traffic hindrance. By art. 62, § 3 the definitions apply to chapter III unless expressly derogated from.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"Unless other arrangements were made with the competent service of the City of Ghent as provided in the partly deviating provision under art. 21. That provision says the City guarantees no standard 5-working-day answer term for signalling requests for category 3 works with traffic hindrance and customer connections, that bilateral arrangements on this may be made with the competent service, and that the City may always require that certain category 3 works be carried out only with a signalling permit.","evidenceIds":["e1","e6","e7"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","LR5 improvement 2026-12-24: following a blind Opus initial review (claude-w25-rev-b), the art. 57 definition of traffic hindrance with its Ghent interpretative note (applicable to chapter III by art. 62, § 3) is added as a condition, and the exception now states what the art. 21 partly derogating provision says."]}
```

## lk-8b58749c-7629-4e66-9b84-b9833325cadf

- inputSha256: `746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-c55944d99c0b7c38eedc2d60 (context), ghent-infrastructure-works-regulation-2021/p-8d2ee2828bee1ad8d386320a (cited), ghent-infrastructure-works-regulation-2021/p-e99c37bf6ca6f947fc35e56d (cited), ghent-infrastructure-works-regulation-2021/p-ce03bf0d03afec3152332bd0 (cited), ghent-infrastructure-works-regulation-2021/p-8c323228a836aad47274a244 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-9686ff7dfaaaa365ccb4d8e0 (context), ghent-infrastructure-works-regulation-2021/p-e789c99e46220ebdef239407 (cited), ghent-infrastructure-works-regulation-2021/p-18f1fe42eb45fdce57986341 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","kind":"definition","title":"Ghent NINF regulation, art. 50 (Code Nutswerken categories): category 1 (large work) opens more than 50 m² or more than 100 running metres, or bores more than 50 m; category 2 (small work) is not category 1 and opens more than 3 m² or more than 10 m, or bores more than 10 m up to 50 m; category 3 (point work) opens at most 3 m² and at most 10 m, or bores at most 10 m; a combination of boring and opening takes the higher category; an urgent work is any work that must be done immediately for safety, continuity of the utility service or to prevent further damage; a specific work is one that is hard to class in these categories and/or needs specific arrangements with the municipality, and includes among others serial renewal of customer connections from 5 buildings over more than 100 m, serial connections not part of a category 1 or 2 work and network reinforcement for unforeseeable future needs; under a Ghent interpretative note the definitions apply only insofar as they are consistent with the GIPOD decree, its implementing decrees or other higher regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"• een werk waarbij een oppervlak (al dan niet een sleuf) van meer dan 50m² of een lengte van meer"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"dan 100 lopende meter wordt opengebroken of"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"• een boring van meer dan 50 lopende meter wordt uitgevoerd"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"Deze code deelt werken op in de combinaties van de categorieën, met de mate van verkeershinder"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"• een werk dat geen categorie 1 is en waarbij een oppervlak (al dan niet een sleuf) van meer dan"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"3m² of een lengte van meer dan 10 lopende meter wordt opengebroken of"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"• een boring van meer dan 10 lopende meter en minder dan of gelijk aan 50 lopende meter wordt"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"sleuf), is de categorie van dit gecombineerde werk gelijk aan de categorie van het type werk (boring"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"• een werk waarbij een oppervlak (al dan niet een sleuf) van minder dan of gelijk aan 3m² en een"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"lengte van minder dan of gelijk aan 10 lopende meter wordt opengebroken of"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"• een boring van minder dan of gelijk aan 10 lopende meter wordt uitgevoerd"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"Elk werk, onafhankelijk van de grootte, dat onmiddellijk moet uitgevoerd worden voor de veiligheid"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"of voor de continuïteit van de nutsfunctie of dienstverlening of om verdere schade te voorkomen."},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"• systematische of seriële vernieuwing of aanpassing van klantaansluitingen vanaf 5 gebouwen en"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e789c99e46220ebdef239407","quote":"De definities zijn van toepassing voor zover deze in overeenstemming zijn met het GIPOD-decreet en\nuitvoeringsbesluiten of andere hogere regelgeving."},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"Een specifiek werk dat moeilijk onder de hier vooraf gedefinieerde categorieën in te delen is en/of\nwaarvoor specifieke afspraken met de gemeenten moeten gemaakt worden (zie art. 17)."},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"• systematische of seriële overkoppelingen die geen onderdeel uitmaken van een werk van"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8c323228a836aad47274a244","quote":"categorie 1 of 2\n• Verzwaring van het net omwille van niet voorzienbare toekomstige exploitatienoden"},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"Een boring is een werkwijze, anders dan sleufwerken, om te komen tot de installatie van een of meer\nondergrondse leiding(en). Deze techniek vermijdt het opbreken van het wegdek grotendeels. Er\nwordt slechts een beperkte oppervlakte opengebroken aan het intrede en uittredepunt."},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"Hieronder valt bijvoorbeeld ook een werk noodzakelijk voor de aansluiting voor één individuele klant\nals deze niet tot categorie 2 of categorie 1 behoort."},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"over een lengte van meer dan 100 m (de lengte = volledige lengte tussen de twee\nklantaansluitingen die het verste uit elkaar liggen)"}],"actor":{"text":"Clients and contractors of utility and infrastructure works in Ghent, and the City, when classing a work.","evidenceIds":["e4"]},"action":{"text":"Class each work into a category, each with or without traffic hindrance; the category decides which request, notification, information and repair rules apply.","evidenceIds":["e4"]},"conditions":[{"text":"Category 1: an opened surface (trench or not) of more than 50 m² or a length of more than 100 running metres, or a boring of more than 50 running metres.","evidenceIds":["e1","e2","e3"]},{"text":"Category 2: not category 1, and an opened surface of more than 3 m² or a length of more than 10 running metres, or a boring of more than 10 and at most 50 running metres.","evidenceIds":["e5","e6","e7"]},{"text":"Category 3 (point work): an opened surface of at most 3 m² and a length of at most 10 running metres, or a boring of at most 10 running metres.","evidenceIds":["e9","e10","e11"]},{"text":"Category 3 also includes, for example, a work needed to connect one individual customer where it does not belong to category 2 or category 1.","evidenceIds":["e21"]},{"text":"A boring is a method, other than trench works, of installing one or more underground lines; it largely avoids breaking up the road surface, opening only a limited area at the entry and exit points.","evidenceIds":["e20"]},{"text":"A work combining a boring and an opened surface takes the higher of the two categories.","evidenceIds":["e8"]},{"text":"Urgent work: any work, whatever its size, that must be carried out immediately for safety, for continuity of the utility function or service, or to prevent further damage.","evidenceIds":["e12","e13"]},{"text":"Specific work: a work that is hard to class in the predefined categories and/or for which specific arrangements must be made with the municipalities (see art. 17). It includes among others systematic or serial renewal or adaptation of customer connections from 5 buildings over a length of more than 100 m (the full length between the two customer connections furthest apart), systematic or serial connections (overkoppelingen) that are not part of a category 1 or 2 work, and reinforcement of the network for unforeseeable future operating needs.","evidenceIds":["e17","e14","e22","e18","e19"]},{"text":"Ghent interpretative note to section 8 (definitions): the definitions apply only insofar as they are consistent with the GIPOD decree and its implementing decrees or other higher regulation.","evidenceIds":["e16"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e15"]}],"quantities":[{"text":"Thresholds: 50 m², 100 m and 50 m boring (category 1); 3 m², 10 m and 10 m boring (category 2/3 boundary); 5 buildings over 100 m (serial connections).","evidenceIds":["e1","e2","e6","e9","e14"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Traffic hindrance (art. 57) is defined separately (see the corridor and traffic-hindrance proposition).","For Flie: a Ghent work order on public domain could store the company-entered category (1, 2, 3, urgent, specific) to drive reminders the office chooses; Flie would not compute the category itself.","LR5 improvement 2026-12-24: added the general definition of a specific work and its further listed examples (art. 50.6), the boring definition (art. 50.4), the single-customer connection example of category 3 (art. 50.3) and the Ghent interpretative note subordinating the definitions of section 8 to the GIPOD decree and higher regulation. The further examples of art. 50.1 and 50.2 (connections within trench works and extension or reinforcement works on new customer requests of the same size) are not stated here.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a

- inputSha256: `1dbba14bf3e0a48137417b1feff35d67d0fc3510b5ee2e79d2a35279419ff249`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a3ae3105cd9be3a909204f90 (context), ghent-infrastructure-works-regulation-2021/p-cf47416e3714efac49398344 (cited), ghent-infrastructure-works-regulation-2021/p-d1cfe907fdb9372241dc8396 (cited), ghent-infrastructure-works-regulation-2021/p-e987cb01ddc1c9585b417abb (context), ghent-infrastructure-works-regulation-2021/p-1b3a7fc699131a8d6edd6f5a (cited), ghent-infrastructure-works-regulation-2021/p-3ead016b2bcb47645513c85a (context), ghent-infrastructure-works-regulation-2021/p-1ed494c4cc8df002ed6136b2 (context), ghent-infrastructure-works-regulation-2021/p-03a5ae71778dbc05455b06a2 (cited), ghent-infrastructure-works-regulation-2021/p-f0c6f7c60dc45afd2b242659 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a","kind":"threshold","title":"Ghent NINF regulation, art. 63 (chapter III, commencement set by the college): an annual authorisation may be granted only for certain category 3 works, urgent works or specific works and, unless otherwise provided, covers only utility or infrastructure works with an opening of at most 3 m², works without opening occupying at most 20 m², or maintenance works occupying at most 40 m², each for at most 5 consecutive working days; unless otherwise provided it may not be used for parking (site) vehicles","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cf47416e3714efac49398344","quote":"§1. De jaartoelating kan enkel verleend worden voor de uitvoering van bepaalde werken categorie 3,\ndringende werken of specifieke werken."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-d1cfe907fdb9372241dc8396","quote":"§2. Tenzij anders bepaald, mag de jaartoelating enkel gebruikt worden voor de volgende innames:\na) Het uitvoeren van nuts- of infrastructuurwerken met een maximale opbraakzone van 3m² en\neen maximumduur van 5 opeenvolgende werkdagen;\nb) Het uitvoeren van nuts- en infrastructuurwerken zonder opbraak met een maximale inname\nvan 20m² en een maximumduur van 5 opeenvolgende werkdagen;\nc) Het uitvoeren van onderhoudswerken met een maximale inname van 40m² en een\nmaximumduur van 5 opeenvolgende werkdagen."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1b3a7fc699131a8d6edd6f5a","quote":"§4. Tenzij anders bepaald, mag de jaartoelating niet gebruikt worden voor het parkeren van\n(werf)voertuigen."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-03a5ae71778dbc05455b06a2","quote":"§1. Het college van burgemeester en schepenen kan aan netbeheerders, nutsbedrijven, openbare\ndiensten en/of hun aannemers een jaartoelating verlenen voor de uitvoering van bepaalde nuts- en\ninfrastructuurwerken en/of het plaatsen van de nodige signalisatie overeenkomstig artikel 10 van het\npolitiereglement betreffende de uitvoering van werken en artikel 78.1.1 van het algemeen reglement\nop de politie van het wegverkeer en van het gebruik van de openbare weg."}],"actor":{"text":"Network operators, utility companies, public services and/or their contractors holding an annual authorisation.","evidenceIds":["e4"]},"action":{"text":"May use the annual authorisation only for the listed occupations, and not for parking (site) vehicles, unless otherwise provided.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The authorisation can only be granted for certain category 3 works, urgent works or specific works.","evidenceIds":["e1"]}],"quantities":[{"text":"Utility or infrastructure works with a maximum opening of 3 m²; works without opening with a maximum occupation of 20 m²; maintenance works with a maximum occupation of 40 m²; each for at most 5 consecutive working days.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","Art. 62 lets the college grant the annual authorisation to network operators, utility companies, public services and/or their contractors, under art. 10 of the works police regulation and art. 78.1.1 of the 1975 Road Code.","LR5 improvement 2026-12-24: art. 63 § 3 adds that works with traffic hindrance always need a signalling permit, unless other arrangements were made with the competent service of the City of Ghent as provided in the partly deviating provision under art. 21; that rule limits what the annual authorisation alone covers and is stated in lk-4009a054-2ed3-4733-ba50-b711010dfaa1, not here."]}
```

## lk-981ff420-40eb-4599-8f7f-ba902eda61a9

- inputSha256: `dc8ad9d1a672e8a724fcd11f8e59cf43d2f4157a8b12fd4f906673ea61c199aa`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-e0ae1eb4b1aa82a148163679 (context), ghent-infrastructure-works-regulation-2021/p-21bb3846f13cf40bf6396722 (cited), ghent-infrastructure-works-regulation-2021/p-85da86c78ed141e59baf6f88 (context), ghent-infrastructure-works-regulation-2021/p-c8d52e3674027e8ae6009c51 (cited), ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-981ff420-40eb-4599-8f7f-ba902eda61a9","kind":"deadline","title":"Ghent NINF regulation, art. 24 (start of works): the client of category 1 or 2 works or specific works (or of a new phase when the City asks) gives the City a completed notification form (model of art. 25) at the latest five working days before the start, entered in GIPOD once GIPOD allows it; public transport, waste collection and emergency services are also told five working days ahead where the works risk hindering them or need a diversion; the notification states how the residents' information duty of art. 26 was met, unless this was already done beforehand, and the City may refuse the start or stop the works if it was not; the City may set its own system and term for category 3 notifications","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"Stad Gent, ten laatste vijf werkdagen voor de aanvang van (synergie)werken van categorie 1 of 2 of"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"specifieke werken of een nieuwe fase binnen zo’n werk (indien melding van de start van de fases"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"gevraagd door de Stad Gent) een ingevuld meldingsblad volgens het model in art. 25. Zodra GIPOD"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"Het nutsbedrijf/ de opdrachtgever (andere dan de Stad Gent) of zijn/haar aangestelde bezorgt de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"huisvuilinzameling, de noodhulp (de politie, brandweer, ambulance) het risico lopen te worden"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"gehinderd of een wegomlegging noodzakelijk is, dan worden zij eveneens ten laatste vijf werkdagen"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"Bij de melding van start van de werken moet duidelijk aangegeven worden op welke manier de informatieplicht"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"In afwachting van een adequate oplossing via GIPOD, behoudt de Stad Gent zich recht voor om een eigen"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c8d52e3674027e8ae6009c51","quote":"Nummer wachtdienst (24 uur op 24 uur en 7 dagen op 7 bereikbaar)"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"van artikel 26 vervuld werd, tenzij dit reeds op voorhand is gebeurd."}],"actor":{"text":"The utility company or client (other than the City) of the works, or its appointee.","evidenceIds":["e4"]},"action":{"text":"Notify the start of the works to the City with the art. 25 notification form, and to affected services.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"Applies to (synergy) works of category 1 or 2, specific works, and a new phase of such a work where the City asks for phase notifications.","evidenceIds":["e1","e2","e3"]},{"text":"The form (art. 25) includes, among other things, a 24/7 standby number, place, nature, start date and expected end date (including repair) and contractor details.","evidenceIds":["e10"]},{"text":"Public transport, household waste collection and emergency services (police, fire brigade, ambulance) are also notified, likewise at the latest five working days before, when they risk being hindered or a diversion is needed.","evidenceIds":["e5","e6"]},{"text":"The notification states how the information duty of art. 26 was fulfilled, unless this was already done beforehand; if the information duty was not fulfilled, the City may refuse the start or stop the works.","evidenceIds":["e7","e12","e8"]}],"exceptions":[{"text":"For category 3 works the City reserves its own system and term for notification, pending a GIPOD solution.","evidenceIds":["e9"]}],"timing":[{"text":"At the latest five working days before the start of the works or phase; entered in GIPOD as soon as GIPOD allows.","evidenceIds":["e1","e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e11"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The rest of art. 24 (a later passage) adds that a start delayed by more than one week must be announced to the City and residents; not stated here.","For Flie: a Ghent work order could carry an office reminder five working days before its planned start to send the notification; Flie sends nothing to the City or GIPOD.","Not stated in the claims: for category 3 works the Code text of art. 24 has the client send the City a digital overview list of started works at the latest on the first working day after the start (or at the moment of the start where it reports in real time); Ghent's partly derogating provision reserves the City's own system and term for these notifications.","LR5 improvement 2026-12-24: condition 3 now carries the proviso of the Ghent partly derogating provision to art. 24 ('tenzij dit reeds op voorhand is gebeurd': unless this was already done beforehand).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-af5874ec-2555-4a6b-9dcd-179269958290

- inputSha256: `3a2abc71115fba1de0e4269301ee438004c67445b0cffaa47a13c2d08299c96e`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (cited), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (cited), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af5874ec-2555-4a6b-9dcd-179269958290","kind":"deadline","title":"Ghent NINF regulation, art. 26 (information of residents, Ghent supplementary and partly derogating provisions): the client informs in time about the nature, extent, duration, diversions and contacts of the works; where works affect mobility or accessibility of streets the residents' letter is delivered at the latest 7 calendar days before the start; where they affect access to shops, catering, businesses or community facilities, permitted terraces, or interrupt utility supply, operators are contacted directly at the latest 5 calendar days before; for category 1 and 2 and specific works residents nearby receive written information at least 48 hours before the start, the City receives a digital copy of that letter before the works start and a site board states the client's name, a client telephone number, the start date and the expected end date or execution period; if the duty is not met the City may refuse or postpone the start or stop the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"bewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden.."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Bij werken die impact hebben op de toegang tot handels- en horecazaken, bedrijven of gemeenschaps-"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"laatste 5 kalenderdagen vóór de start van de werken rechtstreeks contact opgenomen worden met de uitbaters"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"(werfverantwoordelijke) en – indien verschillend – de verantwoordelijke voor de signalisatie."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Een bijkomende bewonersbrief moet bedeeld worden bij koppelingen, huisaansluitingen en andere werken die"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Er moet tijdig en duidelijk gecommuniceerd worden over de aard en het waarom van de nuts- en"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"tenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"aan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal\neen kopie van deze brief ."},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"Een bord aan de werf vermeldt de naam van de opdrachtgever, een telefoonnummer van de\nopdrachtgever de startdatum, de vermoedelijke einddatum of de uitvoeringstermijn."}],"actor":{"text":"The utility company or client of works in Ghent; the 48-hour written information to residents, the copy to the City and the site board of art. 26.2 apply to category 1 and 2 and specific works.","evidenceIds":["e9","e16","e17"]},"action":{"text":"Inform residents and operators in writing and in time about the works.","evidenceIds":["e7","e9","e10"]},"conditions":[{"text":"The information covers the nature and reason of the works, extent and duration (start and end date) of the hindrance, diversions per mode, waste collection and delivery arrangements, and contact details of the client or pilot, the site manager and, if different, the person responsible for signalling.","evidenceIds":["e5","e7"]},{"text":"An extra residents' letter is needed for connections, house connections and other later-phase works of the same permitted project.","evidenceIds":["e6"]},{"text":"For category 1 and 2 and specific works the Ghent terms apply unless the permit or prior agreements with the City provide otherwise.","evidenceIds":["e8"]},{"text":"For category 1 and 2 and specific works (art. 26.2), the utility company or client sends the City a digital copy of the written residents' information before the works start.","evidenceIds":["e16"]},{"text":"For category 1 and 2 and specific works (art. 26.2), a board at the site states the name of the client, a telephone number of the client, the start date and the expected end date or the execution period.","evidenceIds":["e17"]},{"text":"If the start notification or the written information to residents was not given or not given in time, the City may refuse or postpone the start or stop the works.","evidenceIds":["e11","e13","e14"]}],"exceptions":[{"text":"Urgent works and category 3 works that are not part of a larger project follow adapted rules (art. 26.3).","evidenceIds":["e12"]}],"timing":[{"text":"Residents' letter at the latest 7 calendar days before the start where works affect mobility or accessibility of one or more streets.","evidenceIds":["e1","e2"]},{"text":"Direct contact with operators at the latest 5 calendar days before the start where access to shops, catering, businesses or community facilities, permitted use of adjoining public domain, or utility supply is affected.","evidenceIds":["e3","e4"]},{"text":"Written information to residents in the immediate surroundings at least 48 hours before the start.","evidenceIds":["e9","e10"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e15"]}],"quantities":[{"text":"7 calendar days, 5 calendar days and 48 hours before the start.","evidenceIds":["e2","e4","e10"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Consequence: the City may refuse or postpone the start or stop the works until the information is delivered plus the minimum term (art. 26.4).","For Flie: office reminders tied to a Ghent work order's planned start (7 days, 5 days, 48 hours) could help the company meet these terms; Flie sends no letters itself and keeps no residents' data.","LR5 improvement 2026-12-24: the actor is no longer limited to category 1 and 2 and specific works: the Ghent supplementary provision to art. 26 (content of the communication, 7-calendar-day residents' letter, 5-calendar-day contact with operators) is not limited to those categories, and only urgent works and category 3 works not part of a larger project follow adapted rules (art. 26.3). Added the art. 26.2 duties to send the City a digital copy of the residents' letter and to place a site board.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba

- inputSha256: `e99ac8fba312d00d2db1739d5708f4b531b756410323420d77bd212df7046752`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-2d969d5facbffdab07e45ea5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (nuisance and accessibility measures): homes and shops stay permanently accessible on foot, with the trench filled or bridged by a pedestrian bridge with side supports; an intact and protected footpath stays available along the route; garage entrances are interrupted as briefly as possible and access is restored at the end of each day unless agreed otherwise; trench filling and re-paving follow laying as closely as possible and no more than 250 m of trench may be open without express City permission; before a weekend or holiday of at least two calendar days all trenches and pits in the public domain are filled (even provisionally) to paving level and, inside built-up areas, less than 50 m of trench length remains to be re-paved (the re-paving rule does not apply to urgent works, and exceptions for technical reasons may be agreed with the City's contact person)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"permanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"met een personenbruggetje voorzien van zijdelingse steunen;"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"de betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"openliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"opdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken."},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"de sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89bbb28ec197e9f88cdaf21e","quote":"In overleg tussen de contactpersoon van de Stad Gent en het nutsbedrijf/ de opdrachtgever kan"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89bbb28ec197e9f88cdaf21e","quote":"op deze bepalingen een uitzondering worden toegestaan om technische redenen. Onder meer bij"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, and their contractors on site.","evidenceIds":["e5"]},"action":{"text":"Keep properties and footpaths accessible and limit open trenches during the works.","evidenceIds":["e1","e4","e8"]},"conditions":[{"text":"Homes and shops stay permanently accessible for pedestrians; the trench is filled or bridged with a pedestrian bridge with side supports.","evidenceIds":["e1","e2","e3"]},{"text":"An intact and protected footpath is always available along the route.","evidenceIds":["e4"]},{"text":"Entrances and passages to garages are interrupted as briefly as possible unless technically unavoidable; unless otherwise agreed and communicated, access is restored at the end of each day.","evidenceIds":["e6","e7"]},{"text":"Filling the trench and re-laying the paving follow the laying of the lines as closely as possible; the open trench never exceeds 250 m without express City permission.","evidenceIds":["e13","e8"]},{"text":"Before a weekend or holiday period of at least two calendar days, all trenches and pits in the public domain are filled (even provisionally) to paving level, and inside built-up areas the part still to be re-paved is under 50 m of trench length, with signalling.","evidenceIds":["e9","e10","e11","e12"]}],"exceptions":[{"text":"The re-paving rule before weekends does not apply to urgent works.","evidenceIds":["e12"]},{"text":"In consultation between the City's contact person and the utility company or client, an exception to 'these provisions' may be allowed for technical reasons, among other things to the re-paving rule for connections (overkoppelingen) within a work. In the archived PDF this paragraph is indented under the bullet on weekends and holiday periods, so it appears to refer to the weekend and holiday rules; the text does not say expressly whether it also covers the other measures of art. 34.1.","evidenceIds":["e15","e16"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e14"]}],"quantities":[{"text":"250 m maximum open trench; under 50 m left to re-pave before a weekend or holiday of at least two calendar days.","evidenceIds":["e8","e11","e9"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a Friday or pre-holiday checklist item on a Ghent trench work order (trenches filled, length left to re-pave) could be offered as an office-configured option, off by default for workers.","Art. 34.1 introduces these points as measures that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients; only the 250 m limit and the weekend rules are worded as firm limits. The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","LR5 improvement 2026-12-24: the technical-reasons exception is no longer stated as an exception to all of art. 34.1: its place in the archived layout (indented under the weekend and holiday bullet) ties it to those rules, and its wider reach is left unknown.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75

- inputSha256: `dbb3e5a3068dae19a8557e8860efe01434644879f248f50323df3af7bb70b96f`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (cited), ghent-infrastructure-works-regulation-2021/p-f30c9f7623d98a431c8ad1e4 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-2423092d1cfc36ffc3be8a5e (cited), ghent-infrastructure-works-regulation-2021/p-171393f550d1f238da220974 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75","kind":"obligation","title":"Ghent NINF regulation, arts. 29 and 59: utility and infrastructure works in Ghent are carried out only on working days (Monday to Friday except public holidays) between 7:00 and 18:00, including all directly or indirectly linked activities such as deliveries, transport and site set-up, unless the City allows otherwise; urgent works and category 3 customer connections are excepted, and category 3 customer connections may also be done on Saturday 7:00-18:00; deliveries between 22:00 and 6:00 and night work need prior permission under the Ghent police regulations; the City may restrict or, on reasoned request, extend the hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Er wordt slechts gewerkt op werkdagen (art. 59) tussen 7 en 18 uur. Dit geldt voor alle activiteiten"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"die direct of indirect met het werk verbonden zijn zoals leveringen, transporten, werfinrichting e.d."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Hiervan kan alleen afgeweken worden als er toestemming is van de Stad Gent. Deze verplichting geldt"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"algemeen met uitzondering van dringende werken en klantaansluitingen categorie 3."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Klantaansluitingen categorie 3 mogen ook op zaterdag tussen 7 en 18 uur."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Belevering van werven tussen 22u00 en 6u00 en uitvoering van werken buiten de normale uren (zoals"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"nachtwerk) is enkel mogelijk met de nodige voorafgaande toelating overeenkomstig de politiereglementering"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"De uren waarop gewerkt mag worden kunnen beperkt worden door de Stad Gent en kunnen zo nodig op basis"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2423092d1cfc36ffc3be8a5e","quote":"Als de afspraken uit deze code over de uren voor de uitvoering van de werken en over de daarmee"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or other client (opdrachtgever) of the works and its contractor working on Ghent public domain.","evidenceIds":["e1","e10"]},"action":{"text":"Work only on working days between 7:00 and 18:00, for the works and every activity directly or indirectly linked to them, unless the City of Ghent allows a deviation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A working day is Monday to Friday, except public holidays.","evidenceIds":["e9"]},{"text":"The City may restrict the permitted hours and, where needed, extend them on a reasoned request.","evidenceIds":["e8"]}],"exceptions":[{"text":"The general rule does not apply to urgent works and category 3 customer connections; category 3 customer connections may also be carried out on Saturday between 7:00 and 18:00.","evidenceIds":["e4","e5"]},{"text":"Site deliveries between 22:00 and 6:00 and work outside normal hours, such as night work, are possible only with prior permission under the Ghent police regulations.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e11"]}],"quantities":[{"text":"Hours 7:00-18:00 on working days; Saturday 7:00-18:00 for category 3 customer connections; deliveries 22:00-6:00 only with permission.","evidenceIds":["e1","e5","e6"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 30 lets the City stop works that breach the hours and transport rules and requires clients to stipulate penalties for it in their contracts (separate proposition). The federal rules on Saturday, Sunday and public-holiday work are a separate question (REG-bc1cc87f).","For Flie: the City's hours could be shown as a planning note on a Ghent site record entered by the office, with planned shifts outside 7:00-18:00 flagged for the planner to check against the permit; the worker's check-in is never blocked on it.","Follow-up 2026-12-10: the police regulation on public peace and safety (`ghent-public-peace-safety-police-regulation-2026`, council 29 September 2026, published 1 October 2026) is archived; its art. 7 is a general ban on night noise from 22:00 to 6:00 and holds no permission procedure (its art. 5 permission by the mayor covers sound amplification only). Corrected at the second reading of 10 December 2026: the Ghent police regulation on the execution of works is archived as well (`ghent-works-execution-police-regulation`), contrary to the earlier statement here. Its art. 5 holds the 'prior permission under the police regulations' for night deliveries (the mayor's permission for deliveries of building materials between 22:00 and 6:00). For night work it holds no separate permission procedure: art. 10 makes works on the public road subject to the mayor's prior permit under the police regulation on private occupation of the public road, in which conditions can be imposed, and lets the mayor impose execution outside normal working hours. The city's general conditions for occupation permits (`ghent-public-space-occupation-general-conditions`, guidance, not law) say that any deviation from the ban on deliveries and night noise between 22:00 and 6:00 must be stated explicitly in the permit, and cite art. 6 of the works regulation where the archived text has the delivery ban in art. 5. Whether these regulations were amended after the archived versions was not checked. These rules are cumulative, not a conflict between sources: the working-hours rule, the delivery ban with the mayor's permission and the night-noise ban can all be met.","LR5 improvement 2026-12-24: narrowed to the NINF working-hours rule (arts. 29 and 59). The separate rules of other instruments formerly stated here as conditions are not part of this record: the ban on delivering building materials to building sites between 22:00 and 6:00 except with the mayor's permission (art. 5 of the Ghent police regulation on the execution of works) and the night-noise ban of art. 7 of the Ghent police regulation on public peace and safety are stated in lk-8eaeec2d-08a3-457f-a9ce-a368b15dbe3f; the mayor's power under art. 10 of the works regulation to impose execution wholly or partly outside normal working hours for works with major traffic hindrance is stated in lk-3429a2d5-47c0-4e63-b348-be7c61595bf6. Those records carry their own actors, scope and versions and apply alongside this one. The stop power and penalty clauses of NINF art. 30 are mentioned only in the limitation above.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### ghent-infrastructure-works-regulation-2021 p-d1cfe907fdb9372241dc8396 (cited by lk-4009a054-2ed3-4733-ba50-b711010dfaa1, lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§2. Tenzij anders bepaald, mag de jaartoelating enkel gebruikt worden voor de volgende innames:
a) Het uitvoeren van nuts- of infrastructuurwerken met een maximale opbraakzone van 3m² en
een maximumduur van 5 opeenvolgende werkdagen;
b) Het uitvoeren van nuts- en infrastructuurwerken zonder opbraak met een maximale inname
van 20m² en een maximumduur van 5 opeenvolgende werkdagen;
c) Het uitvoeren van onderhoudswerken met een maximale inname van 40m² en een
maximumduur van 5 opeenvolgende werkdagen.
```

### ghent-infrastructure-works-regulation-2021 p-e987cb01ddc1c9585b417abb (cited by lk-4009a054-2ed3-4733-ba50-b711010dfaa1, lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§3. Voor werken met verkeershinder is altijd een signalisatievergunning vereist, tenzij er
andersluidende afspraken zijn gemaakt met de bevoegde dienst van de Stad Gent zoals voorzien in
de deels afwijkende bepaling onder artikel 21 van dit reglement.
```

### ghent-infrastructure-works-regulation-2021 p-1b3a7fc699131a8d6edd6f5a (cited by lk-4009a054-2ed3-4733-ba50-b711010dfaa1, lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§4. Tenzij anders bepaald, mag de jaartoelating niet gebruikt worden voor het parkeren van
(werf)voertuigen.
```

### ghent-infrastructure-works-regulation-2021 p-3e05c363d627b5bdc7cbe6f5 (context by lk-4009a054-2ed3-4733-ba50-b711010dfaa1)

```text
Artikel 56. Synergie-aanvraag
Een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel
het creëren van een synergie. [art. 3 10° GIPODdecreet]
```

### ghent-infrastructure-works-regulation-2021 p-fd1ebce99557eb0c366984ec (cited by lk-4009a054-2ed3-4733-ba50-b711010dfaa1)

```text
Artikel 57. Verkeershinder
Interpretatieve nota Stad Gent
Bij de beoordeling van verkeershinder moet maximaal rekening gehouden worden met de regels en principes
van het minderhinder-beleid van de Stad Gent, waarbij het comfort en de veiligheid van voetgangers en fietsers
de hoogst mogelijke prioriteit krijgt. Hinder voor voetgangers en fietsers waarbij een veilige corridor moet
worden voorzien wordt ook steeds aanzien als verkeershinder.
De veilige doorgang voor fietsers en voetgangers impliceert dat er minimaal langs de afgebakende werfzone
een corridor wordt voorzien. De corridor moet drempelloos zijn en volledig gevrijwaard van werfmanoeuvres.
Reglement over infrastructuur- en nutswerken in Gent - pag 45 van 56
Tenzij een bredere doorgang vereist is (bvb. op drukke voetgangers- of fietsassen), moeten voetgangers
minstens 1,2 meter vrije doorgang behouden en fietsers minstens 1 meter (enkele rijrichting). Als dit niet
haalbaar is, moet het best mogelijke alternatief op voorhand ruimtelijk en verkeerstechnisch onderzocht en
besproken worden in kader van de vergunningsaanvraag. Een omleiding voor voetgangers en/of fietsers kan
overeenkomstig het STOP-principe enkel als er geen andere oplossing is en enkel met de nodige vergunning.
In deze code wordt onder verkeershinder verstaan:
a. het innemen (o.a. ook de inname door de verplichte gang voor fietsers en/of voetgangers) van:
o een rijstrook of
o een deel van een rijstrook waardoor er een beurtelingse voorrangsregeling moet voorzien
worden of het gebruik van tijdelijke verkeerslichten;
b. het opheffen van eenrichtingsverkeer of het instellen van eenrichtingsverkeer (met omleiding);
```

### ghent-infrastructure-works-regulation-2021 p-c914d788249cf4d83bbac424 (cited by lk-4009a054-2ed3-4733-ba50-b711010dfaa1)

```text
c. het afsluiten van een straat waarvoor eventueel een omleiding moet ingesteld worden;
d. het instellen van een omleiding;
Voor voetgangers en fietsers moet steeds doorgang voorzien worden zoals bepaald in het M.B.
07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
Als de doorgang niet voldoet, dan is dit een overtreding tegen de wegcode en wordt dit beschouwd
als verkeershinder.
```

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-4009a054-2ed3-4733-ba50-b711010dfaa1, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 58. Werk
1. het aanvoeren en stockeren van materialen, niet-ingeschreven voertuigen, toestellen en
dergelijke meer, op of over het openbaar domein;
2. het aanleggen, verwijderen, uitbreiden, verplaatsen, vernieuwen, herstellen en/of onderhouden
van (nuts)voorzieningen (inclusief overkoppelingen, (huis)aansluitingen) en (gemeentelijke)
infrastructuurwerken, in, op, onder of over het openbaar domein
3. het verwijderen van alle vuilnis, aarde, resten van materialen en dergelijke meer, naar aanleiding
van de werken, van de werf en van het openbaar domein.
```

### ghent-infrastructure-works-regulation-2021 p-f0c6f7c60dc45afd2b242659 (context by lk-4009a054-2ed3-4733-ba50-b711010dfaa1, lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§2. Voor zover de voorwaarden van de jaartoelating strikt nageleefd worden, kunnen de betreffende
werken uitgevoerd worden zonder specifieke vraag voor werken en aanvraag signalisatievergunning,
zoals bepaald onder hoofdstuk II, afdeling 3 en 4 van dit reglement.
Reglement over infrastructuur- en nutswerken in Gent - pag 49 van 56
```

### ghent-infrastructure-works-regulation-2021 p-4e5115a820e0af03d567ebbe (cited by lk-4009a054-2ed3-4733-ba50-b711010dfaa1)

```text
§3. De overige bepalingen van dit reglement blijven van toepassing op dit hoofdstuk, met inbegrip
van de definities, tenzij er uitdrukkelijk van afgeweken wordt.
```

### ghent-infrastructure-works-regulation-2021 p-a3ae3105cd9be3a909204f90 (context by lk-4009a054-2ed3-4733-ba50-b711010dfaa1, lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
Artikel 63. Uitvoering van werken onder jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-35276fd92f53ec7f2720727f (context by lk-4009a054-2ed3-4733-ba50-b711010dfaa1)

```text
termijn;
c. Als de opdrachtgever niet herstelde binnen de opgelegde termijn of als de opdrachtgever
slecht herstelde, dan laat de Stad Gent ambtshalve het herstel uitvoeren door een aannemer
aangesteld door de Stad Gent.
3. In beide gevallen van ambtshalve herstel:
• meldt de Stad Gent dit aan de opdrachtgever en stuurt bewijsmateriaal mee met duidelijke
foto’s;
• kan de Stad Gent haar gemaakte kosten (inclusief administratieve en personeelskosten)
verhalen op de opdrachtgever.
Afdeling 4. Begin en uitvoering van de werken
Interpretatieve nota Stad Gent
De Stad Gent kan binnen haar bevoegdheden, in het kader van het NINF-reglement en het minderhinder-beleid,
steeds voorwaarden opleggen of maatregelen/sancties toepassen die niet uitdrukkelijk voorzien zijn in de Code.
```

### ghent-infrastructure-works-regulation-2021 p-89a183b981e86cae49c23ccf (cited by lk-4009a054-2ed3-4733-ba50-b711010dfaa1)

```text
Artikel 21. (Aanvraag) Signalisatie van werken
Interpretatieve nota Stad Gent
De ‘signalisatievergunning’ wordt door de Stad Gent ook aangeduid als ‘uitvoeringsvergunning’, omdat deze
vergunning naast de vereiste toelating voor tijdelijke signalisatie ook de toegestane inname van het openbaar
domein, minderhinder-maatregelen en andere uitvoeringsvoorwaarden regelt.
De bevoegde dienst is de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte (IPR).
Deels afwijkende bepaling Stad Gent
Voor categorie 3 werken met verkeershinder en klantaansluitingen garandeert de Stad Gent geen standaard
antwoordtermijn van 5 werkdagen. De snelle behandeling van signalisatieaanvragen voor dergelijke werken is
mede afhankelijk van verwachte hinder en de mate waarin nutsmaatschappijen en hun aannemers het NINF-
reglement en het minderhinder-beleid naleven. Er kunnen hieromtrent bilaterale afspraken gemaakt worden
met de bevoegde dienst. De Stad Gent kan steeds opleggen dat bepaalde werken categorie 3 enkel uitgevoerd
mogen worden met een signalisatievergunning.
De aannemer van het nutsbedrijf / de opdrachtgever legt zijn signalisatieplan (met omleidingen
indien van toepassing) ter goedkeuring voor bij de politie van de Stad Gent of de Stad Gent. De Stad
Gent/politie antwoordt binnen de maand nadat de signalisatie-aanvraag werd ingediend in het geval
van werken van categorie 1 en 2 en specifieke werken (met uitzondering van klantaansluitingen). In
Reglement over infrastructuur- en nutswerken in Gent - pag 22 van 56
het geval van categorie 3 werken met verkeershinder en in het geval van klantaansluitingen
antwoordt de Stad Gent binnen de vijf werkdagen nadat de signalisatie-aanvraag werd ingediend.
```

### ghent-infrastructure-works-regulation-2021 p-111b3a0fdf9df016201d9485 (context by lk-4009a054-2ed3-4733-ba50-b711010dfaa1)

```text
De signalisatie aanvraag mag parallel ingediend worden met de vraag* voor het werk. Voor
signalisatieaanvragen waarvoor de urgentie wordt vermeld in de vraag*, houdt de Stad Gent de
beoordelingsperiode zo kort mogelijk.
De aanvraag vermeldt o.a. ook:
• De naam van de opdrachtgever
• Het dossiernummer van de opdrachtgever
• de naam van de verantwoordelijke voor de aangebrachte signalisatie; een telefoonnummer dat
24 uur op 24 en 7 dagen op 7 bereikbaar is
• De aannemer en zijn/haar werfleider en hun coördinaten (naam, adres, telefoonnummer en/of
GSM nummer).
• de werfzone op plan met aanduiding van de laad- en loszones (in het geval van werken van
categorie 1 en 2 en specifieke werken)
• de aanduiding van de stapelruimte op plan (in het geval van werken van categorie 1 en 2 en
specifieke werken)
• voorstel van afspraken met de relevante diensten als de huisvuilophaling, het openbaar vervoer
of de noodhulp niet meer kan verzekerd worden door de omvang of door de aard van de werken
• hoe de signalisatie rekening houdt met het STOP-beginsel (art. 4, al. 2, 1° Mobiliteitsdecreet) en
voldoende duidelijk is voor de zwakke weggebruikers
• omleidingssignalisatie indien van toepassing. De aanvraag doet hiervoor een voorstel.
• Voorstel van startdatum en duur van de werken
```

### ghent-infrastructure-works-regulation-2021 p-c55944d99c0b7c38eedc2d60 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
overeenkomstig het STOP-principe enkel als er geen andere oplossing is en enkel met de nodige vergunning.
```

### ghent-infrastructure-works-regulation-2021 p-8d2ee2828bee1ad8d386320a (cited by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
Artikel 50. Categorieën van werken
Deze code deelt werken op in de combinaties van de categorieën, met de mate van verkeershinder
(art. 57):
1. Categorie 1 (grote werken) met of zonder verkeershinder;
2. Categorie 2 (kleine werken) met of zonder verkeershinder;
3. Categorie 3 (puntwerken) met of zonder verkeershinder;
4. Boringen met of zonder verkeershinder;
5. Dringende werken met of zonder verkeershinder;
6. Specifieke werken met of zonder verkeershinder.
50.1. Categorie 1 of groot werk
Is een werk van categorie 1:
• een werk waarbij een oppervlak (al dan niet een sleuf) van meer dan 50m² of een lengte van meer
dan 100 lopende meter wordt opengebroken of
• een boring van meer dan 50 lopende meter wordt uitgevoerd
Hieronder vallen bijvoorbeeld ook overkoppelingen i.k.v. sleufwerken van categorie 1
Hieronder vallen bijvoorbeeld ook uitbreidingswerken of verzwaringswerken als gevolg van nieuwe
klantaanvragen waarbij een oppervlak (al dan niet een sleuf) met een oppervlakte van meer dan 50m²
of een lengte van meer dan 100 lopende meter wordt opengebroken of waarbij een boring van meer
dan 50 lopende meter wordt uitgevoerd.
Voor elk werk dat een combinatie is van een boring en een opengebroken oppervlak (al dan niet een
```

### ghent-infrastructure-works-regulation-2021 p-e99c37bf6ca6f947fc35e56d (cited by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
sleuf), is de categorie van dit gecombineerde werk gelijk aan de categorie van het type werk (boring
of opbraak) met de hoogste categorie.
50.2. Categorie 2 of klein werk
Is een werk van categorie 2:
• een werk dat geen categorie 1 is en waarbij een oppervlak (al dan niet een sleuf) van meer dan
3m² of een lengte van meer dan 10 lopende meter wordt opengebroken of
• een boring van meer dan 10 lopende meter en minder dan of gelijk aan 50 lopende meter wordt
uitgevoerd.
Hieronder vallen bijvoorbeeld ook overkoppelingen i.k.v. sleufwerken van categorie 2
Reglement over infrastructuur- en nutswerken in Gent - pag 43 van 56
Hieronder vallen bijvoorbeeld ook uitbreidingswerken of verzwaringswerken als gevolg van nieuwe
klantaanvragen die geen categorie 1 zijn en waarbij een oppervlak (al dan niet een sleuf) met een
oppervlakte van meer dan 3m² of een lengte van meer dan 10 lopende meter wordt opengebroken
of waarbij een boring van meer dan 10 lopende meter en minder dan of gelijk aan 50 lopende meter
wordt uitgevoerd.
Voor elk werk dat een combinatie is van een boring en een opengebroken oppervlak (al dan niet een
sleuf), is de categorie van dit gecombineerde werk gelijk aan de categorie van het type werk (boring
of opbraak) met de hoogste categorie.
50.3. Categorie 3 of puntwerk
Is een werk van categorie 3:
```

### ghent-infrastructure-works-regulation-2021 p-ce03bf0d03afec3152332bd0 (cited by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
• een werk waarbij een oppervlak (al dan niet een sleuf) van minder dan of gelijk aan 3m² en een
lengte van minder dan of gelijk aan 10 lopende meter wordt opengebroken of
• een boring van minder dan of gelijk aan 10 lopende meter wordt uitgevoerd
Hieronder valt bijvoorbeeld ook een werk noodzakelijk voor de aansluiting voor één individuele klant
als deze niet tot categorie 2 of categorie 1 behoort.
50.4. Boringen
Een boring is een werkwijze, anders dan sleufwerken, om te komen tot de installatie van een of meer
ondergrondse leiding(en). Deze techniek vermijdt het opbreken van het wegdek grotendeels. Er
wordt slechts een beperkte oppervlakte opengebroken aan het intrede en uittredepunt.
50.5. Dringend werk
Elk werk, onafhankelijk van de grootte, dat onmiddellijk moet uitgevoerd worden voor de veiligheid
of voor de continuïteit van de nutsfunctie of dienstverlening of om verdere schade te voorkomen.
50.6. Specifiek werk
Een specifiek werk dat moeilijk onder de hier vooraf gedefinieerde categorieën in te delen is en/of
waarvoor specifieke afspraken met de gemeenten moeten gemaakt worden (zie art. 17).
Hieronder vallen o.a.:
• systematische of seriële vernieuwing of aanpassing van klantaansluitingen vanaf 5 gebouwen en
over een lengte van meer dan 100 m (de lengte = volledige lengte tussen de twee
klantaansluitingen die het verste uit elkaar liggen)
• systematische of seriële overkoppelingen die geen onderdeel uitmaken van een werk van
```

### ghent-infrastructure-works-regulation-2021 p-8c323228a836aad47274a244 (cited by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
categorie 1 of 2
• Verzwaring van het net omwille van niet voorzienbare toekomstige exploitatienoden
Als het werk een combinatie is van een boring en een opgebroken oppervlak (al dan niet een sleuf),
dan is de categorie van dit gecombineerde werk gelijk aan de categorie van het type werk (boring of
opbraak) met de hoogste categorie.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf, lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-af5874ec-2555-4a6b-9dcd-179269958290, lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-8b58749c-7629-4e66-9b84-b9833325cadf, lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-af5874ec-2555-4a6b-9dcd-179269958290, lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf, lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-af5874ec-2555-4a6b-9dcd-179269958290, lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-9686ff7dfaaaa365ccb4d8e0 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
Artikel 48. Procedure in geval een nutsbedrijf / opdrachtgever in gebreke blijft bij de
klachtenbehandeling over werken in het openbaar domein
Aanvullende bepaling Stad Gent
Indien er m.b.t. de klachtenbehandeling structurele problemen vastgesteld worden, behoudt de Stad Gent zich
het recht voor om desnoods zonder consensus passende maatregelen te treffen (bvb. het weigeren van een
vergunning tot er voldoende garanties zijn).
De melding door de Stad Gent van een niet binnen de gestelde termijnen opgeloste klacht gebeurt
via e-mail of website en geldt als aanmaning.
Als de Stad Gent structurele problemen vaststelt bij de behandeling van klachten over werken in het
openbaar domen, dan contacteert zij de opdrachtgever en wordt hiervoor in consensus met de
opdrachtgever een oplossing gezocht. Meetbare doelen en vaste evaluatiemomenten kunnen
hiervoor afgesproken worden.
Afdeling 7. Inwerkingtreding
```

### ghent-infrastructure-works-regulation-2021 p-e789c99e46220ebdef239407 (cited by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
Artikel 49. Inwerkingtreding
Afwijkende bepaling Stad Gent
Dit artikel is niet van toepassing in de Stad Gent. De inwerkingtreding wordt bepaald in Hoofdstuk IV
(Slotbepalingen).
(…)
Afdeling 8. Definities
Interpretatieve nota Stad Gent
De definities zijn van toepassing voor zover deze in overeenstemming zijn met het GIPOD-decreet en
uitvoeringsbesluiten of andere hogere regelgeving.
Aanvullende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 42 van 56
’Werfzone’ wordt gedefinieerd als een zone die de plaats aangeeft van de geplande inname die nodig is voor de
uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen
en de veilige doorgang van voetgangers en fietsers.
De veilige doorgang voor fietsers en voetgangers impliceert dat er minimaal langs de afgebakende werfzone
een corridor wordt voorzien. De corridor moet drempelloos zijn en volledig gevrijwaard van werfmanoeuvres.
Tenzij een bredere doorgang vereist is (bvb. op drukke voetgangers- of fietsassen), moeten voetgangers
minstens 1,2 meter vrije doorgang behouden en fietsers minstens 1 meter (enkele rijrichting). Als dit niet
haalbaar is, moet het best mogelijke alternatief op voorhand ruimtelijk en verkeerstechnisch onderzocht en
besproken worden in kader van de vergunningsaanvraag. Een omleiding voor voetgangers en/of fietsers kan
```

### ghent-infrastructure-works-regulation-2021 p-18f1fe42eb45fdce57986341 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
Artikel 51. Coördinatie-aanvraag voor een werk
Eerste vraag om deel te nemen aan een coördinatievergadering voor een werk.
```

### ghent-infrastructure-works-regulation-2021 p-cf47416e3714efac49398344 (cited by lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§1. De jaartoelating kan enkel verleend worden voor de uitvoering van bepaalde werken categorie 3,
dringende werken of specifieke werken.
```

### ghent-infrastructure-works-regulation-2021 p-3ead016b2bcb47645513c85a (context by lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
Artikel 64. Plaatsen van signalisatie onder jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-1ed494c4cc8df002ed6136b2 (context by lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
Artikel 62. Doel van de jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-03a5ae71778dbc05455b06a2 (cited by lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§1. Het college van burgemeester en schepenen kan aan netbeheerders, nutsbedrijven, openbare
diensten en/of hun aannemers een jaartoelating verlenen voor de uitvoering van bepaalde nuts- en
infrastructuurwerken en/of het plaatsen van de nodige signalisatie overeenkomstig artikel 10 van het
politiereglement betreffende de uitvoering van werken en artikel 78.1.1 van het algemeen reglement
op de politie van het wegverkeer en van het gebruik van de openbare weg.
```

### ghent-infrastructure-works-regulation-2021 p-e0ae1eb4b1aa82a148163679 (context by lk-981ff420-40eb-4599-8f7f-ba902eda61a9)

```text
Artikel 23. Tijdelijk verbod voor uitvoering van werken in bepaalde perioden en zones
Behoudens uitdrukkelijke toelating van de Stad Gent of de politie is het verboden tijdens bepaalde
periodes in bepaalde zones werken (met uitzondering van dringende werken) uit te voeren, sleuven
en putten open te laten liggen en materialen aan te voeren of te stockeren. Dit kan bijvoorbeeld gaan
om evenementen zoals buurtfeesten, markten, speelstraten, foren en dergelijke meer.
Jaarlijks wordt een lijst met data en straten opgemaakt. Deze lijst is niet limitatief en kan in de loop
van het jaar aangepast worden. De Stad Gent geeft deze informatie bij voorkeur in in GIPOD.
Dit tijdelijk verbod geldt niet als de afgebakende periode of zone nog niet gekend was en niet
gecommuniceerd werd op het moment van de toekenning van de signalisatievergunning of op het
moment van de melding van een werk (voor werken die onder de jaarvergunning voor signalisatie
vallen). Het beveiligen van de werf (afsluiten sleuven en putten, veilige aanvoer en stockage van
materialen, …) kan de Stad Gent of de politie wel steeds opleggen.
Bij overtreding van dit tijdelijk verbod kan de Stad Gent de werken onmiddellijk laten stilleggen en
het nutsbedrijf/ de opdrachtgever verplichten om de werfzone te herstellen of te beveiligen. Als dit
niet gebeurt binnen de termijn die de Stad Gent oplegt, dan kan de Stad Gent dit ambtshalve laten
uitvoeren en de kosten (inclusief administratieve en personeelskosten) doorrekenen aan de
opdrachtgever/ het nutsbedrijf.
```

### ghent-infrastructure-works-regulation-2021 p-21bb3846f13cf40bf6396722 (cited by lk-981ff420-40eb-4599-8f7f-ba902eda61a9)

```text
Artikel 24. Melding van de start van de werken
Deels afwijkende bepaling Stad Gent
In afwachting van een adequate oplossing via GIPOD, behoudt de Stad Gent zich recht voor om een eigen
systeem en termijn toe te passen voor de melding van werken categorie 3. Het college van burgemeester en
schepenen kan hiervoor nadere regels vaststellen.
Bij de melding van start van de werken moet duidelijk aangegeven worden op welke manier de informatieplicht
van artikel 26 vervuld werd, tenzij dit reeds op voorhand is gebeurd. De Stad Gent kan de start van de werken
weigeren of werken stilleggen als de informatieplicht niet vervuld is.
Reglement over infrastructuur- en nutswerken in Gent - pag 24 van 56
Bij de melding van de start van de werken van categorie 1 en 2 en specifieke werken, wordt zoveel
als mogelijk gebruik gemaakt van GIPOD.
Het nutsbedrijf/ de opdrachtgever (andere dan de Stad Gent) of zijn/haar aangestelde bezorgt de
Stad Gent, ten laatste vijf werkdagen voor de aanvang van (synergie)werken van categorie 1 of 2 of
specifieke werken of een nieuwe fase binnen zo’n werk (indien melding van de start van de fases
gevraagd door de Stad Gent) een ingevuld meldingsblad volgens het model in art. 25. Zodra GIPOD
dit toelaat, worden deze gegevens ingegeven in GIPOD.
Als door de omvang of door de aard van de werken de diensten van het openbaar vervoer, de
huisvuilinzameling, de noodhulp (de politie, brandweer, ambulance) het risico lopen te worden
gehinderd of een wegomlegging noodzakelijk is, dan worden zij eveneens ten laatste vijf werkdagen
voor de aanvang van werken van categorie 1 of categorie 2 of specifieke werken of een nieuwe fase
```

### ghent-infrastructure-works-regulation-2021 p-85da86c78ed141e59baf6f88 (context by lk-981ff420-40eb-4599-8f7f-ba902eda61a9)

```text
binnen zo’n werk, gelijktijdig met het stadsbestuur verwittigd van de werkelijke begindatum van de
werken evenals van de gevolgen hiervan.
Als de start van een werk langer dan 1 week (kalenderdagen) na de gemelde startdatum plaatsvindt,
dan zorgt de opdrachtgever ervoor dat de Stad Gent en de andere diensten aan wie ook de eerste
startdatum gemeld werd, verwittigd worden van het uitstel (te bevestigen per e-mail) en van (indien
mogelijk) de juiste startdatum. De opdrachtgever zorgt er ook voor dat de bewoners in de directe
omgeving van de werken indien mogelijk 48 uur voor de exacte start van het werk opnieuw per brief
worden ingelicht over de juiste startdatum. Indien mogelijk wordt relevante signalisatie (bijvoorbeeld
parkeerverbod) ook aangepast aan de juiste startdatum.
Bij werken categorie 3 bezorgt het nutsbedrijf/ de opdrachtgever aan de Stad Gent ten laatste op de
eerstvolgende werkdag na de start van het werk digitaal een overzichtslijst van de gestarte werken
met de informatie zoals in art. 25 opgelijst. Voor opdrachtgevers die reeds beschikken over een
systeem in real time gebeurt de melding ten laatste op het moment van de start van het werk (voor
zover de melding in real time technisch mogelijk is)
```

### ghent-infrastructure-works-regulation-2021 p-c8d52e3674027e8ae6009c51 (cited by lk-981ff420-40eb-4599-8f7f-ba902eda61a9)

```text
Artikel 25. Meldingsblad voor de start van een werk
Naam van het nutsbedrijf (piloot in het geval van nutswerken in synergie):
Adres :
Postnr. + plaats :
E-mail adres :
Telefoon toezichter :
Nummer wachtdienst (24 uur op 24 uur en 7 dagen op 7 bereikbaar)
Plaats van de werken:
Dossiernummer:
Aard van de werken:
Startdatum van de werken:
Vermoedelijk einde van de werken (inclusief herstel):
Per aannemer
Naam van de aannemer
Adres :
Reglement over infrastructuur- en nutswerken in Gent - pag 25 van 56
Postnr. + plaats :
Contactpersoon :
Telefoon
GSM:
```

### ghent-infrastructure-works-regulation-2021 p-2d1093284d0b9608052853a5 (context by lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-af5874ec-2555-4a6b-9dcd-179269958290)

```text
E-mail adres :
Aard van de werken (indien gekend):
Startdatum van de werken (indien gekend):
Einde van de werken (indien gekend):
```

### ghent-infrastructure-works-regulation-2021 p-7683de519c08418c654d433f (cited by lk-af5874ec-2555-4a6b-9dcd-179269958290)

```text
Artikel 26. Informatieplicht naar de bewoners
Aanvullende bepaling Stad Gent
Er moet tijdig en duidelijk gecommuniceerd worden over de aard en het waarom van de nuts- en
infrastructuurwerken, de concrete omvang en de duur (begin- en einddatum) van de hinder, eventuele
omleidingen voor verschillende vervoersmodi, eventuele maatregelen en afspraken rond afvalinzameling,
belevering, … en de contactgegevens (naam, mail, telefoon) van de opdrachtgever/piloot, de uitvoerder
(werfverantwoordelijke) en – indien verschillend – de verantwoordelijke voor de signalisatie.
Een bijkomende bewonersbrief moet bedeeld worden bij koppelingen, huisaansluitingen en andere werken die
tot dezelfde vergunde aanleg of project behoren maar in een latere fase volgen en daardoor als nieuwe werken
geïnterpreteerd kunnen worden.
Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de
bewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden..
Bij werken die impact hebben op de toegang tot handels- en horecazaken, bedrijven of gemeenschaps-
voorzieningen, dan wel het vergund gebruik van aanpalend openbaar domein voor terrassen, uitstallingen e.d.
of bij werken die gepaard gaan met een onderbreking van de toelevering van nutsvoorzieningen, moet ten
laatste 5 kalenderdagen vóór de start van de werken rechtstreeks contact opgenomen worden met de uitbaters
om de best mogelijke aanpak te bespreken
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
```

### ghent-infrastructure-works-regulation-2021 p-ebf7f2dbc7f56f0ed74e3fbf (cited by lk-af5874ec-2555-4a6b-9dcd-179269958290)

```text
Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of
project, gelden aangepaste regels.
De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is.
26.1. Algemene principes inzake communicatie met de bewoners
De Stad Gent en de nutsbedrijven / de opdrachtgevers streven ernaar om de burger, de
handelszaken, de bedrijven, … tijdig te informeren over de geplande werken via alle beschikbare
kanalen zodat deze zich maximaal kunnen voorbereiden op de voorziene hinder.
De opdrachtgever maakt voldoende afspraken over toegankelijkheid en beleveringen o.a. met de
handelaren.
26.2. Werken van categorie 1 en 2 en specifieke werken
Deels afwijkende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 26 van 56
De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde
termijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent.
Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken
tenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:
• Naam van de opdrachtgever(s)
• Beschrijving van de werken (inclusief indien van toepassing: overkoppelingen, informatie (dit mag
algemeen zijn) over tijdelijk en definitief herstel)
• Plaats
```

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (cited by lk-af5874ec-2555-4a6b-9dcd-179269958290)

```text
• Vermoedelijke startdatum
• Uitvoeringstermijn
• Vermoedelijke hinder – standaard beschrijving mag
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Contact van de werfverantwoordelijke (minstens een telefoonnummer)
• Melding dat het telefoonnummer voor vragen over de werfsignalisatie terug te vinden is op een
bord langs de werf
• Fasering van de werken (standaard beschrijving mag)
• De specifieke afspraken met de diensten voor afvalinzameling (indien dit nodig is door de omvang
of door de aard van de werken)
Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal
een kopie van deze brief .
Een bord aan de werf vermeldt de naam van de opdrachtgever, een telefoonnummer van de
opdrachtgever de startdatum, de vermoedelijke einddatum of de uitvoeringstermijn.
Elke opdrachtgever neemt het initiatief voor de informatieverstrekking over haar eigen werken,
behalve als tijdens het voorafgaandelijk overleg de Stad Gent hierover anders oordeelt. Als de Stad
Gent meer uitgebreide communicatie-initiatieven wenst te nemen, dan gebeurt dit in samenwerking
met de nutsbedrijven/ andere opdrachtgevers.
Aanzienlijke verlenging van de duurtijd van de werken of veranderingen in de fasering worden met
de Stad Gent besproken (volgens art. 41) en worden in overleg met de Stad Gent gemeld aan de
```

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (context by lk-af5874ec-2555-4a6b-9dcd-179269958290)

```text
inwoners.
26.3. Werken van categorie 3 en dringende werken
Deels afwijkende bepaling Stad Gent
Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in
Hoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating.
Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang
tot handels- en horecazaken, bedrijven of gemeenschapsvoorzieningen, dan wel het vergund gebruik van
aanpalend openbaar domein voor terrassen, uitstallingen e.d. of bij werken die gepaard gaan met een
onderbreking van de toelevering van nutsvoorzieningen, moet ten laatste 5 kalenderdagen vóór de start van de
werken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken.
Reglement over infrastructuur- en nutswerken in Gent - pag 27 van 56
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld
worden aan de contactpersoon bij de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte
(IPR). Bij dringende werken met ernstige verkeershinder moet ook de politie onmiddellijk op de hoogte worden
gebracht.
Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de
opdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke
```

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-af5874ec-2555-4a6b-9dcd-179269958290)

```text
einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk.
Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van
de panden in de directe omgeving van het werk met:
• Naam van de opdrachtgever
• Beschrijving van het werk (inclusief indien van toepassing: informatie (dit mag algemeen zijn) over
tijdelijk en definitief herstel)
• de uitvoeringstermijn
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Indien van toepassing: melding dat het telefoonnummer voor vragen over de werfsignalisatie
terug te vinden is op een bord langs de werf
26.4. Niet naleving informatieplicht
Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie
aan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen
of de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de
start van het werk dat de info geleverd moest worden volgens art. 24-26.
Tijdens de stilstand van de werken kan de Stad Gent minder hinder maatregelen opleggen of deze
ambtshalve treffen en de kosten (inclusief administratieve en personeelskosten) verhalen op de
opdrachtgever.
De Stad Gent kan tevens de opdrachtgever aanmanen om de infoborden langs de werf te plaatsen of
om de noodzakelijke informatie/melding van de start alsnog te bezorgen.
```

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (context by lk-af5874ec-2555-4a6b-9dcd-179269958290)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-6c1e0f77a7e8085b245b8288 (context by lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba)

```text
Artikel 34. Veiligheid van de werf, minderhinder maatregelen en toegankelijkheid
34.1. Minderhindermaatregelen en toegankelijkheid
Aanvullende bepaling Stad Gent
De Stad Gent kan in het kader van haar minderhinder-beleid steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Terzake wordt o.m. ook verwezen naar de aanvullende en afwijkende bepalingen bij artikel 26 (Informatieplicht
naar de bewoners), artikel 28 (Algemene bepalingen bij de uitvoering van de werken) en artikel 29 (Uren voor
de uitvoering van de werken).
Bij het plaatsen van vergunde signalisatie zijn de volgende principes strikt na te leven.
De signalisatie moet vóór de aanvang van de inname volledig conform de verkeersreglementering geplaatst
worden en is onmiddellijk erna te verwijderen.
Parkeer(verbods)borden moeten ten laatste 48u vóór de aanvang van de inname geplaatst worden, d.i. de
uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op dat moment tussen de borden
geparkeerd staan. Deze kennisgeving moet steeds gebeuren via het daartoe bestemde e-formulier op de website
van de Stad Gent.
Reglement over infrastructuur- en nutswerken in Gent - pag 32 van 56
De data en uren op het blauwe onderbord van parkeer(verbods)borden zijn zodanig in te vullen dat
parkeerplaatsen niet langer dan noodzakelijk onttrokken worden aan het publiek gebruik, desgevallend
overeenkomstig de vergunning
De vergunninghouder neemt alle redelijke maatregelen ter voorkoming van misbruiken, ongevallen of hinder
```

### ghent-infrastructure-works-regulation-2021 p-011d392986bdc83267611a47 (cited by lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba)

```text
(zoals het degelijk vastmaken van verkeersborden, palen en voeten).
De vergunde signalisatie wordt tijdig, duidelijk zichtbaar maar ook steeds op de minst hinderlijke wijze
opgesteld, en mag geen belemmering vormen voor het veilig en vlot verkeer op de rijweg, voet- en fietspaden.
De borden worden op of tegen de parkeerstrook of op de berm geplaatst, niet op het voet- of fietspad. De
veiligheid voor voetgangers en fietsers moet altijd worden gegarandeerd. Voor de plaatsing van de borden kan
enkel worden afgeweken als er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het vlot
verkeer van voetgangers en fietsers zo min mogelijk in het gedrag komt.
Borden ‘fietsers afstappen’ zijn in principe niet toegestaan.
Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering
van hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te
voorzien.
Hierbij moet rekening gehouden worden met o.a. volgende maatregelen :
• de openbare veiligheid garanderen (onder meer signalisatie);
• ervoor zorgen dat de verkeersafwikkeling gebeurt door toepassen van het STOP-beginsel (art. 4,
al. 2, 1° Mobiliteitsdecreet) met specifieke aandacht voor de zwakke weggebruiker en onder meer
door uitvoering in verschillende fasen
• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten
permanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd
met een personenbruggetje voorzien van zijdelingse steunen;
• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers
```

### ghent-infrastructure-works-regulation-2021 p-11fb3f72bd9ff76763bc360c (cited by lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba)

```text
(M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de
openbare weg), met speciale aandacht voor blinden, slechtzienden en andersvalide personen. Als
het voetpad langs de werken ligt, dan wordt een afdoende bescherming geplaatst tussen het
voetpad en de werf enerzijds en tussen het voetpad en de straat anderzijds.
• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch
onvermijdbaar. Tenzij anders werd overeengekomen met de Stad Gent en gecommuniceerd aan
de betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen
specifieke afspraken gemaakt worden over deze termijnen.
• Na het opbreken van de verharding en de aanleg van de nutsleidingen, volgen de aanvulling van
de sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal
openliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk
toelating voor heeft gegeven.
• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,
gelden volgende regels:
(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het
niveau van de bestrating en
(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de
sleuflengte bedragen. Bij het nog te herbestraten gedeelte brengt het (nuts)bedrijf / de
opdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken.
Reglement over infrastructuur- en nutswerken in Gent - pag 33 van 56
```

### ghent-infrastructure-works-regulation-2021 p-89bbb28ec197e9f88cdaf21e (cited by lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba)

```text
In overleg tussen de contactpersoon van de Stad Gent en het nutsbedrijf/ de opdrachtgever kan
op deze bepalingen een uitzondering worden toegestaan om technische redenen. Onder meer bij
overkoppelingen i.k.v. een werk kan op de bepaling over herbestrating een uitzondering worden
toegestaan.
De Stad Gent kan, voor zover gemotiveerd door specifieke omstandigheden, specifieke ‘minder
hinder’ voorwaarden en voorwaarden inzake toegankelijkheid opleggen in haar antwoord*** op de
vraag* voor een werk of in een signalisatievergunning of in haar toelating voor inname openbaar
domein.
34.2. Veiligheid van de werf
Interpretatieve nota Stad Gent
Onder het begrip veiligheid van de werf worden ook in- en uitrijbewegingen en andere manoeuvres op of langs
de werf, die de veiligheid in het gedrang kunnen brengen, verstaan.
De werkzaamheden worden uitgevoerd rekening houdend met de openbare veiligheid en met
respect voor de privé-eigendom. Het nutsbedrijf / de opdrachtgever schikt zich naar de wetgeving
voor de signalisatie van werken en hindernissen op de openbare weg en zorgt ervoor dat alle vereiste
veiligheidsbepalingen in acht worden genomen zoals beschreven in de reglementen en wettelijke
bepalingen.
Deze bepalingen zijn van toepassing op de volledige duurtijd van de werken van bij de aanvang tot
het einde van de werken, ongeacht de opdrachtgever / aannemer / uitvoerder en ongeacht eventueel
tijdelijke onderbrekingen van de effectieve werken.
```

### ghent-infrastructure-works-regulation-2021 p-2d969d5facbffdab07e45ea5 (context by lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba)

```text
De Stad Gent kan, voor zover specifieke omstandigheden dit vereisen, specifieke voorwaarden
opleggen naar veiligheid van de werf en tijdelijke afwerking van de werf in functie van de omgeving
van het werk.
34.3. Overtreden van de afspraken inzake veiligheid en minder hinder
Bij het niet naleven van de afspraken inzake veiligheid en minder hinder uit deze code en uit de van
toepassing zijnde wetgeving, kan de Stad Gent de sancties uit de van toepassing zijnde wetgeving
toepassen op de opdrachtgever.
Bij het niet naleven van de afspraken inzake veiligheid worden sancties opgelegd zoals beschreven in
```

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-b285d69e351670c4c9e74b50 (cited by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 29. Uren voor uitvoering van de werken
Aanvullende bepaling Stad Gent
De uren waarop gewerkt mag worden kunnen beperkt worden door de Stad Gent en kunnen zo nodig op basis
van een gemotiveerde aanvraag ook uitgebreid worden.
Het opstarten van werken (inclusief het plaatsen van de nodige signalisatie) gebeurt buiten de spitsuren, tenzij
op locaties waar de opstart geen verkeershinder veroorzaakt. Hierbij moet rekening gehouden worden met de
redelijkerwijze te verwachten ochtend- en avondspitsuren (doorgaans tussen 7u00 – 9u00 en 16u30 – 18u30).
In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en
einduren van de scholen (d.i. op schooldagen tussen 7u30 en 8u30, tussen 15u30 en 16u30 uur en op woensdag
tussen 11u30 en 12u30). Uitzonderlijk kan hiervan afgeweken worden mits akkoord van de Stad Gent na
voorafgaande bespreking met de bevoegde dienst en mits de nodige flankerende maatregelen om de veiligheid
van voetgangers en fietsers te garanderen.
Belevering van werven tussen 22u00 en 6u00 en uitvoering van werken buiten de normale uren (zoals
nachtwerk) is enkel mogelijk met de nodige voorafgaande toelating overeenkomstig de politiereglementering
van de Stad Gent.
Er wordt slechts gewerkt op werkdagen (art. 59) tussen 7 en 18 uur. Dit geldt voor alle activiteiten
die direct of indirect met het werk verbonden zijn zoals leveringen, transporten, werfinrichting e.d.
Hiervan kan alleen afgeweken worden als er toestemming is van de Stad Gent. Deze verplichting geldt
algemeen met uitzondering van dringende werken en klantaansluitingen categorie 3.
Klantaansluitingen categorie 3 mogen ook op zaterdag tussen 7 en 18 uur.
```

### ghent-infrastructure-works-regulation-2021 p-f30c9f7623d98a431c8ad1e4 (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
De Stad Gent kan voor specifieke situaties ook specifieke uren voor uitvoering van de werken
opleggen.
Reglement over infrastructuur- en nutswerken in Gent - pag 30 van 56
```

### ghent-infrastructure-works-regulation-2021 p-134b1838ea9ecbd9fb564b8e (cited by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 59. Werkdag
Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen.
```

### ghent-infrastructure-works-regulation-2021 p-8e86c0e097e2b8cdcac8be20 (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 60. Bijlage met relevante wetgeving – leidraden
Standaardbestek 250 voor de wegenbouw : http://wegenenverkeer.be/documenten
Vademecum voetgangersvoorzieningen : http://wegenenverkeer.be/documenten/vademecum-
voetgangersvoorzieningen
Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare domein
https://wegenenverkeer.be/sites/awv/files/docs/MOW_MIN_2010_02_bis%5B1%5D.pdf (vermeld
in art. 15 en 28)
B.Vl.Reg. 08.01.2016 houdende goedkeuring van het technisch reglement voor de distributie van gas
in het Vlaamse Gewest (TRDG), B.S., 07.04.2016 Inforum 299682 (http://www.vreg.be/nl/technische-
reglementen):
Reglement over infrastructuur- en nutswerken in Gent - pag 46 van 56
“Art. III.3.3.23. Na goedkeuring van de offerte voor een eenvoudige aansluiting spreken de
aanvrager en de aardgasdistributienetbeheerder een uitvoeringsdatum af, waarbij de aanvrager
kan eisen dat de uitvoering gebeurt binnen vijftien werkdagen na de betaling. Enkel in
uitzonderlijke omstandigheden en na motivatie, kan de aardgasdistributienetbeheerder van die
termijn afwijken. (…)
```

### ghent-infrastructure-works-regulation-2021 p-2423092d1cfc36ffc3be8a5e (cited by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 30. Overtreding van de afspraken over de uren voor uitvoering van de werken en over
werftransporten
Als de afspraken uit deze code over de uren voor de uitvoering van de werken en over de daarmee
verbonden activiteiten zoals werftransporten (art. 29) niet worden nageleefd, dan kan de Stad Gent
het werk stilleggen.
Tijdens de stilstand kan de Stad Gent indien noodzakelijk, minder hinder maatregelen opleggen. Als
hieraan niet tijdig gevolg gegeven wordt, dan kan de Stad Gent de minder hinder maatregelen
ambtshalve nemen en de kosten (inclusief administratieve en personeelskosten) doorrekenen aan de
opdrachtgever.
De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor overtredingen tegen
de uren voor uitvoering van de werken en de daarmee verbonden activiteiten zoals werftransporten
(art. 29). De opdrachtgever engageert zich om deze geldstraffen toe te passen bij effectieve
overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat de geldstraffen zijn
toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-171393f550d1f238da220974 (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 31. Keuringen en beproevingen
Nutsbedrijven / opdrachtgevers moeten een systematiek hebben om alle werken van hun aannemers
in het openbaar domein steekproefsgewijs te controleren door middel van verdichtingsproeven. De
Stad Gent kan die systematiek opvragen en indien daar aanleiding toe is in overleg bijsturen.
De Stad Gent moet het toepassen van de systematiek steeds kunnen controleren onder meer met
beschikbare resultaten van proeven.
Als de Stad Gent dit vraagt voor werken van categorie 1 en 2 en specifieke werken die per
uitzondering worden toegestaan in de waarborgperiode en sperperiode van werken met nieuwe
bovenbouw, dan voert de opdrachtgever alle proeven zoals opgenomen in het SB 250 uit, op eigen
kosten. De opdrachtgever moet de Stad Gent uitnodigen voor proeven op werken zoals beschreven
in deze alinea.
De Stad Gent kan vragen om uitgenodigd te worden bij proeven op bepaalde werken. De
opdrachtgever kan hierop ingaan.
De Stad Gent kan beslissen om in eigen opdracht extra beproevingen te doen. Dan is de kost voor de
Stad Gent, tenzij de proef slecht herstel aan het licht brengt. In dat laatste geval is de kost voor de
opdrachtgever.
```

