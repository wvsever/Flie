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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 647d06f8abf2a82effbb0cd56002d45d0dbb03a8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 647d06f8abf2a82effbb0cd56002d45d0dbb03a8"
 }
]
```

## lk-8b58749c-7629-4e66-9b84-b9833325cadf

- inputSha256: `6b8e624e2c095f79ca92bccb6a8977739c5bc0987f826410b458f0ed04cea002`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-c55944d99c0b7c38eedc2d60 (context), ghent-infrastructure-works-regulation-2021/p-8d2ee2828bee1ad8d386320a (cited), ghent-infrastructure-works-regulation-2021/p-e99c37bf6ca6f947fc35e56d (cited), ghent-infrastructure-works-regulation-2021/p-ce03bf0d03afec3152332bd0 (cited), ghent-infrastructure-works-regulation-2021/p-8c323228a836aad47274a244 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","kind":"definition","title":"Ghent NINF regulation, art. 50 (Code Nutswerken categories): category 1 (large work) opens more than 50 m² or more than 100 running metres, or bores more than 50 m; category 2 (small work) is not category 1 and opens more than 3 m² or more than 10 m, or bores more than 10 m up to 50 m; category 3 (point work) opens at most 3 m² and at most 10 m, or bores at most 10 m; a combination of boring and opening takes the higher category; an urgent work is any work that must be done immediately for safety, continuity of the utility service or to prevent further damage; specific works include serial renewal of customer connections from 5 buildings over more than 100 m","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"• een werk waarbij een oppervlak (al dan niet een sleuf) van meer dan 50m² of een lengte van meer"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"dan 100 lopende meter wordt opengebroken of"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"• een boring van meer dan 50 lopende meter wordt uitgevoerd"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"Deze code deelt werken op in de combinaties van de categorieën, met de mate van verkeershinder"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"• een werk dat geen categorie 1 is en waarbij een oppervlak (al dan niet een sleuf) van meer dan"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"3m² of een lengte van meer dan 10 lopende meter wordt opengebroken of"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"• een boring van meer dan 10 lopende meter en minder dan of gelijk aan 50 lopende meter wordt"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"sleuf), is de categorie van dit gecombineerde werk gelijk aan de categorie van het type werk (boring"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"• een werk waarbij een oppervlak (al dan niet een sleuf) van minder dan of gelijk aan 3m² en een"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"lengte van minder dan of gelijk aan 10 lopende meter wordt opengebroken of"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"• een boring van minder dan of gelijk aan 10 lopende meter wordt uitgevoerd"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"Elk werk, onafhankelijk van de grootte, dat onmiddellijk moet uitgevoerd worden voor de veiligheid"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"of voor de continuïteit van de nutsfunctie of dienstverlening of om verdere schade te voorkomen."},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"• systematische of seriële vernieuwing of aanpassing van klantaansluitingen vanaf 5 gebouwen en"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Clients and contractors of utility and infrastructure works in Ghent, and the City, when classing a work.","evidenceIds":["e4"]},"action":{"text":"Class each work into a category, each with or without traffic hindrance; the category decides which request, notification, information and repair rules apply.","evidenceIds":["e4"]},"conditions":[{"text":"Category 1: an opened surface (trench or not) of more than 50 m² or a length of more than 100 running metres, or a boring of more than 50 running metres.","evidenceIds":["e1","e2","e3"]},{"text":"Category 2: not category 1, and an opened surface of more than 3 m² or a length of more than 10 running metres, or a boring of more than 10 and at most 50 running metres.","evidenceIds":["e5","e6","e7"]},{"text":"Category 3 (point work): an opened surface of at most 3 m² and a length of at most 10 running metres, or a boring of at most 10 running metres.","evidenceIds":["e9","e10","e11"]},{"text":"A work combining a boring and an opened surface takes the higher of the two categories.","evidenceIds":["e8"]},{"text":"Urgent work: any work, whatever its size, that must be carried out immediately for safety, for continuity of the utility function or service, or to prevent further damage.","evidenceIds":["e12","e13"]},{"text":"Specific works include systematic or serial renewal or adaptation of customer connections from 5 buildings over a length of more than 100 m.","evidenceIds":["e14"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e15"]}],"quantities":[{"text":"Thresholds: 50 m², 100 m and 50 m boring (category 1); 3 m², 10 m and 10 m boring (category 2/3 boundary); 5 buildings over 100 m (serial connections).","evidenceIds":["e1","e2","e6","e9","e14"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Traffic hindrance (art. 57) is defined separately (see the corridor and traffic-hindrance proposition).","For Flie: a Ghent work order on public domain could store the company-entered category (1, 2, 3, urgent, specific) to drive reminders the office chooses; Flie would not compute the category itself.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45

- inputSha256: `8251372366b4017c819b3aaac554e1a6c12d7fe0e79d1d631acadf1b4842f024`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-5aa7cd4c3a8da393766bebf1 (context), ghent-infrastructure-works-regulation-2021/p-953dbb5d48b889ab0c5b270a (cited), ghent-infrastructure-works-regulation-2021/p-6de29d516c5dff88767ae988 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45","kind":"obligation","title":"Ghent NINF regulation, art. 40 (stopping works): if the safety of staff, residents or traffic cannot be guaranteed or the works do not follow the agreements, the City or the police may by reasoned decision, without any compensation for the utility company or client, stop the approved works temporarily, partly or wholly, impose changes and even order their termination with restoration of the site; this is discussed beforehand except for measures needed in an acute safety problem, and does not diminish the responsibilities of the utility company or client","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"Als de veiligheid van personeel, omwonenden en/of verkeer niet kan worden gegarandeerd of als"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"niet volgens de afspraken wordt gewerkt, dan kan de Stad Gent of de politie, met gemotiveerde"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"beslissing, zonder dat het nutsbedrijf / de opdrachtgever op enige vergoeding aanspraak kan maken,"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"de goedgekeurde werken tijdelijk, gedeeltelijk of geheel stilleggen, alsook wijzigingen doorvoeren en"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"zelfs de stopzetting bevelen met herstelling van de site in haar oorspronkelijke toestand. Hierover"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"veiligheidsprobleem. Door de tussenkomst van de Stad Gent wordt geen afbreuk gedaan aan de"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City of Ghent or the police (power); the utility company or client (bears the consequences).","evidenceIds":["e2","e3"]},"action":{"text":"By reasoned decision, stop approved works temporarily, partly or wholly, impose changes or order termination with restoration of the site.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"The safety of staff, residents or traffic cannot be guaranteed, or the works are not carried out according to the agreements.","evidenceIds":["e1","e2"]},{"text":"No compensation is due to the utility company or client; the City's intervention does not reduce their responsibilities.","evidenceIds":["e3","e6"]}],"exceptions":[{"text":"Prior consultation takes place, except for measures needed in an acute safety problem.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Other articles give similar stop powers for specific breaches (information duty, working hours, temporary bans, accessibility).","For Flie: a stoppage ordered by the City could be logged by the office on the work order with its date and reason; it has no effect on workers' time records beyond what the company enters.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8d2627e4-c413-42ff-afc2-d102ae391465

- inputSha256: `924ef69bebbf37434ebdacb8b6e204e770b900c8a43b7e414e451d038ca96170`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-bbbd1e216a4075e4bef151c0 (context), ghent-infrastructure-works-regulation-2021/p-156e6df82dfb8a50f73d47f0 (cited), ghent-infrastructure-works-regulation-2021/p-aa7fdc420d3fc0977f9c7a91 (cited), ghent-infrastructure-works-regulation-2021/p-74403a75c0990cb60e88e80d (context), ghent-infrastructure-works-regulation-2021/p-e5ca61fa3cab9ad6b1f28a2b (cited), ghent-infrastructure-works-regulation-2021/p-ced83d5701e6d405f71fa621 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8d2627e4-c413-42ff-afc2-d102ae391465","kind":"obligation","title":"Ghent NINF regulation, art. 65, §§ 1-2 (chapter III): unless it can go through GIPOD, the annual authorisation is requested by e-mail to the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte (IPR); the application is admissible only with the applicant's name, enterprise number and registered address, a responsible contact person, a reasoned detailed description of the works or signalling (nature, method and repair, maximum area and duration, potential hindrance and its mitigation with attention to pedestrians and cyclists, internal planning, hindrance communication and complaints procedure) and, for a contractor, proof of appointment by a network operator, utility company or public service, with a separate application per client","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-156e6df82dfb8a50f73d47f0","quote":"§1. Tenzij de aanvraag digitaal via GIPOD kan verlopen, wordt de jaartoelating per e-mail aangevraagd\nbij de bevoegde dienst van de Stad Gent: dienst Wegen, Bruggen en Waterlopen, afdeling Innames\nPublieke Ruimte (IPR)."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-aa7fdc420d3fc0977f9c7a91","quote":"§2. De aanvraag is slechts ontvankelijk indien zij de volgende gegevens bevat:\n• Naam, ondernemingsnummer en zeteladres van de onderneming of dienst (aanvrager);\n• Naam, e-mailadres en telefoonnummer van de persoon die binnen de onderneming/dienst\nverantwoordelijk is voor de werken/signalisatie (contactpersoon aanvrager);\n• Motivering van de aanvraag en gedetailleerde beschrijving van het type werken/signalisatie\nwaarvoor de jaartoelating gevraagd wordt:\n- Aard van de werken, wijze van uitvoering en herstel;\n- Maximale oppervlakte en duur van de inname van het openbaar domein,\ndesgevallend per type werken;\n- Potentiële hinder voor alle verkeersmodi en aangelanden, alsook de wijze waarop\ndeze op het terrein zo veel mogelijk beperkt wordt met bijzondere aandacht voor het\ncomfort en de veiligheid van voetgangers en fietsers;"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-aa7fdc420d3fc0977f9c7a91","quote":"- Interne procedure inzake planning, hindercommunicatie en klachtenbehandeling."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-aa7fdc420d3fc0977f9c7a91","quote":"• Indien de aanvraag ingediend wordt door een aannemer, moet een bewijs van aanstelling\ndoor een netbeheerder, nutsbedrijf of openbare dienst toegevoegd worden. Per\nopdrachtgever dient een aannemer een afzonderlijke aanvraag in te dienen."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e5ca61fa3cab9ad6b1f28a2b","quote":"§4. De Stad Gent kan bij de aanvrager of derden alle nuttige inlichtingen inwinnen om de aanvraag\nte beoordelen, en legt de aanvraag binnen een streeftermijn van 30 dagen met een advies ten gronde\nter goedkeuring of weigering voor aan het college van burgemeester en schepenen."}],"actor":{"text":"The applicant for an annual authorisation (network operator, utility company, public service or contractor).","evidenceIds":["e1","e4"]},"action":{"text":"Requests the annual authorisation by e-mail from the competent IPR service, unless the application can be made digitally through GIPOD, with the data listed for admissibility.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Admissible only with: name, enterprise number and registered address of the applicant; name, e-mail and phone of the responsible contact person; reasons and a detailed description of the type of works or signalling (nature, execution and repair; maximum area and duration per type of works; potential hindrance for all traffic modes and frontagers and its mitigation, with special attention to pedestrians' and cyclists' comfort and safety; internal procedure for planning, hindrance communication and complaints).","evidenceIds":["e2","e3"]},{"text":"A contractor adds proof of appointment by a network operator, utility company or public service and files a separate application per client.","evidenceIds":["e4"]}],"timing":[{"text":"The city submits the application with an advice to the college within a target term of 30 days.","evidenceIds":["e5"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","Art. 65, § 4 sets a target term of 30 days for the city's advice to the college; it is a target ('streeftermijn'), not a deadline."]}
```

## lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a

- inputSha256: `d0355fa0c4c165e6793d928d8bf1b2f1e5fc42a47656eb1180bd3152cb0da3c2`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a3ae3105cd9be3a909204f90 (context), ghent-infrastructure-works-regulation-2021/p-cf47416e3714efac49398344 (cited), ghent-infrastructure-works-regulation-2021/p-d1cfe907fdb9372241dc8396 (cited), ghent-infrastructure-works-regulation-2021/p-e987cb01ddc1c9585b417abb (context), ghent-infrastructure-works-regulation-2021/p-1b3a7fc699131a8d6edd6f5a (cited), ghent-infrastructure-works-regulation-2021/p-3ead016b2bcb47645513c85a (context), ghent-infrastructure-works-regulation-2021/p-1ed494c4cc8df002ed6136b2 (context), ghent-infrastructure-works-regulation-2021/p-03a5ae71778dbc05455b06a2 (cited), ghent-infrastructure-works-regulation-2021/p-f0c6f7c60dc45afd2b242659 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a","kind":"threshold","title":"Ghent NINF regulation, art. 63 (chapter III, commencement set by the college): an annual authorisation may be granted only for certain category 3 works, urgent works or specific works and, unless otherwise provided, covers only utility or infrastructure works with an opening of at most 3 m², works without opening occupying at most 20 m², or maintenance works occupying at most 40 m², each for at most 5 consecutive working days; unless otherwise provided it may not be used for parking (site) vehicles","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cf47416e3714efac49398344","quote":"§1. De jaartoelating kan enkel verleend worden voor de uitvoering van bepaalde werken categorie 3,\ndringende werken of specifieke werken."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-d1cfe907fdb9372241dc8396","quote":"§2. Tenzij anders bepaald, mag de jaartoelating enkel gebruikt worden voor de volgende innames:\na) Het uitvoeren van nuts- of infrastructuurwerken met een maximale opbraakzone van 3m² en\neen maximumduur van 5 opeenvolgende werkdagen;\nb) Het uitvoeren van nuts- en infrastructuurwerken zonder opbraak met een maximale inname\nvan 20m² en een maximumduur van 5 opeenvolgende werkdagen;\nc) Het uitvoeren van onderhoudswerken met een maximale inname van 40m² en een\nmaximumduur van 5 opeenvolgende werkdagen."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1b3a7fc699131a8d6edd6f5a","quote":"§4. Tenzij anders bepaald, mag de jaartoelating niet gebruikt worden voor het parkeren van\n(werf)voertuigen."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-03a5ae71778dbc05455b06a2","quote":"§1. Het college van burgemeester en schepenen kan aan netbeheerders, nutsbedrijven, openbare\ndiensten en/of hun aannemers een jaartoelating verlenen voor de uitvoering van bepaalde nuts- en\ninfrastructuurwerken en/of het plaatsen van de nodige signalisatie overeenkomstig artikel 10 van het\npolitiereglement betreffende de uitvoering van werken en artikel 78.1.1 van het algemeen reglement\nop de politie van het wegverkeer en van het gebruik van de openbare weg."}],"actor":{"text":"Network operators, utility companies, public services and/or their contractors holding an annual authorisation.","evidenceIds":["e4"]},"action":{"text":"May use the annual authorisation only for the listed occupations, and not for parking (site) vehicles, unless otherwise provided.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The authorisation can only be granted for certain category 3 works, urgent works or specific works.","evidenceIds":["e1"]}],"quantities":[{"text":"Utility or infrastructure works with a maximum opening of 3 m²; works without opening with a maximum occupation of 20 m²; maintenance works with a maximum occupation of 40 m²; each for at most 5 consecutive working days.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","Art. 62 lets the college grant the annual authorisation to network operators, utility companies, public services and/or their contractors, under art. 10 of the works police regulation and art. 78.1.1 of the 1975 Road Code."]}
```

## lk-981ff420-40eb-4599-8f7f-ba902eda61a9

- inputSha256: `d6c57dbde351eb014eae62344d5ea337f4f551227e9916019197f84be7a30560`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-e0ae1eb4b1aa82a148163679 (context), ghent-infrastructure-works-regulation-2021/p-21bb3846f13cf40bf6396722 (cited), ghent-infrastructure-works-regulation-2021/p-85da86c78ed141e59baf6f88 (context), ghent-infrastructure-works-regulation-2021/p-c8d52e3674027e8ae6009c51 (cited), ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-981ff420-40eb-4599-8f7f-ba902eda61a9","kind":"deadline","title":"Ghent NINF regulation, art. 24 (start of works): the client of category 1 or 2 works or specific works (or of a new phase when the City asks) gives the City a completed notification form (model of art. 25) at the latest five working days before the start, entered in GIPOD once GIPOD allows it; public transport, waste collection and emergency services are also told five working days ahead where the works risk hindering them or need a diversion; the notification states how the residents' information duty of art. 26 was met, and the City may refuse the start or stop the works if it was not; the City may set its own system and term for category 3 notifications","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"Stad Gent, ten laatste vijf werkdagen voor de aanvang van (synergie)werken van categorie 1 of 2 of"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"specifieke werken of een nieuwe fase binnen zo’n werk (indien melding van de start van de fases"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"gevraagd door de Stad Gent) een ingevuld meldingsblad volgens het model in art. 25. Zodra GIPOD"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"Het nutsbedrijf/ de opdrachtgever (andere dan de Stad Gent) of zijn/haar aangestelde bezorgt de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"huisvuilinzameling, de noodhulp (de politie, brandweer, ambulance) het risico lopen te worden"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"gehinderd of een wegomlegging noodzakelijk is, dan worden zij eveneens ten laatste vijf werkdagen"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"Bij de melding van start van de werken moet duidelijk aangegeven worden op welke manier de informatieplicht"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"In afwachting van een adequate oplossing via GIPOD, behoudt de Stad Gent zich recht voor om een eigen"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c8d52e3674027e8ae6009c51","quote":"Nummer wachtdienst (24 uur op 24 uur en 7 dagen op 7 bereikbaar)"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client (other than the City) of the works, or its appointee.","evidenceIds":["e4"]},"action":{"text":"Notify the start of the works to the City with the art. 25 notification form, and to affected services.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"Applies to (synergy) works of category 1 or 2, specific works, and a new phase of such a work where the City asks for phase notifications.","evidenceIds":["e1","e2","e3"]},{"text":"The form (art. 25) includes, among other things, a 24/7 standby number, place, nature, start date and expected end date (including repair) and contractor details.","evidenceIds":["e10"]},{"text":"Public transport, household waste collection and emergency services (police, fire brigade, ambulance) are also notified, likewise at the latest five working days before, when they risk being hindered or a diversion is needed.","evidenceIds":["e5","e6"]},{"text":"The notification states how the information duty of art. 26 was fulfilled; if it was not, the City may refuse the start or stop the works.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"For category 3 works the City reserves its own system and term for notification, pending a GIPOD solution.","evidenceIds":["e9"]}],"timing":[{"text":"At the latest five working days before the start of the works or phase; entered in GIPOD as soon as GIPOD allows.","evidenceIds":["e1","e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e11"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The rest of art. 24 (a later passage) adds that a start delayed by more than one week must be announced to the City and residents; not stated here.","For Flie: a Ghent work order could carry an office reminder five working days before its planned start to send the notification; Flie sends nothing to the City or GIPOD.","Not stated in the claims: for category 3 works the Code text of art. 24 has the client send the City a digital overview list of started works at the latest on the first working day after the start (or at the moment of the start where it reports in real time); Ghent's partly derogating provision reserves the City's own system and term for these notifications.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-af5874ec-2555-4a6b-9dcd-179269958290

- inputSha256: `c03f3077ff6f99746a40829a17060418967c67cf0eb787174d2cf1beda0cc9b1`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (cited), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af5874ec-2555-4a6b-9dcd-179269958290","kind":"deadline","title":"Ghent NINF regulation, art. 26 (information of residents, Ghent supplementary and partly derogating provisions): the client informs in time about the nature, extent, duration, diversions and contacts of the works; where works affect mobility or accessibility of streets the residents' letter is delivered at the latest 7 calendar days before the start; where they affect access to shops, catering, businesses or community facilities, permitted terraces, or interrupt utility supply, operators are contacted directly at the latest 5 calendar days before; for category 1 and 2 and specific works residents nearby receive written information at least 48 hours before the start; if the duty is not met the City may refuse or postpone the start or stop the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"bewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden.."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Bij werken die impact hebben op de toegang tot handels- en horecazaken, bedrijven of gemeenschaps-"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"laatste 5 kalenderdagen vóór de start van de werken rechtstreeks contact opgenomen worden met de uitbaters"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"(werfverantwoordelijke) en – indien verschillend – de verantwoordelijke voor de signalisatie."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Een bijkomende bewonersbrief moet bedeeld worden bij koppelingen, huisaansluitingen en andere werken die"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Er moet tijdig en duidelijk gecommuniceerd worden over de aard en het waarom van de nuts- en"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"tenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"aan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of the works (for category 1 and 2 and specific works).","evidenceIds":["e9"]},"action":{"text":"Inform residents and operators in writing and in time about the works.","evidenceIds":["e7","e9","e10"]},"conditions":[{"text":"The information covers the nature and reason of the works, extent and duration (start and end date) of the hindrance, diversions per mode, waste collection and delivery arrangements, and contact details of the client or pilot, the site manager and, if different, the person responsible for signalling.","evidenceIds":["e5","e7"]},{"text":"An extra residents' letter is needed for connections, house connections and other later-phase works of the same permitted project.","evidenceIds":["e6"]},{"text":"For category 1 and 2 and specific works the Ghent terms apply unless the permit or prior agreements with the City provide otherwise.","evidenceIds":["e8"]},{"text":"If the start notification or the written information to residents was not given or not given in time, the City may refuse or postpone the start or stop the works.","evidenceIds":["e11","e13","e14"]}],"exceptions":[{"text":"Urgent works and category 3 works that are not part of a larger project follow adapted rules (art. 26.3).","evidenceIds":["e12"]}],"timing":[{"text":"Residents' letter at the latest 7 calendar days before the start where works affect mobility or accessibility of one or more streets.","evidenceIds":["e1","e2"]},{"text":"Direct contact with operators at the latest 5 calendar days before the start where access to shops, catering, businesses or community facilities, permitted use of adjoining public domain, or utility supply is affected.","evidenceIds":["e3","e4"]},{"text":"Written information to residents in the immediate surroundings at least 48 hours before the start.","evidenceIds":["e9","e10"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e15"]}],"quantities":[{"text":"7 calendar days, 5 calendar days and 48 hours before the start.","evidenceIds":["e2","e4","e10"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Consequence: the City may refuse or postpone the start or stop the works until the information is delivered plus the minimum term (art. 26.4).","For Flie: office reminders tied to a Ghent work order's planned start (7 days, 5 days, 48 hours) could help the company meet these terms; Flie sends no letters itself and keeps no residents' data.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba

- inputSha256: `c333a756f987c898d0904e72be1221173c6afaa527f4d2c27217df64b8a76721`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-2d969d5facbffdab07e45ea5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (nuisance and accessibility measures): homes and shops stay permanently accessible on foot, with the trench filled or bridged by a pedestrian bridge with side supports; an intact and protected footpath stays available along the route; garage entrances are interrupted as briefly as possible and access is restored at the end of each day unless agreed otherwise; trench filling and re-paving follow laying as closely as possible and no more than 250 m of trench may be open without express City permission; before a weekend or holiday of at least two calendar days all trenches and pits in the public domain are filled (even provisionally) to paving level and, inside built-up areas, less than 50 m of trench length remains to be re-paved (the re-paving rule does not apply to urgent works, and exceptions for technical reasons may be agreed with the City's contact person)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"permanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"met een personenbruggetje voorzien van zijdelingse steunen;"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"de betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"openliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"opdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken."},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"de sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89bbb28ec197e9f88cdaf21e","quote":"In overleg tussen de contactpersoon van de Stad Gent en het nutsbedrijf/ de opdrachtgever kan"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89bbb28ec197e9f88cdaf21e","quote":"op deze bepalingen een uitzondering worden toegestaan om technische redenen. Onder meer bij"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, and their contractors on site.","evidenceIds":["e5"]},"action":{"text":"Keep properties and footpaths accessible and limit open trenches during the works.","evidenceIds":["e1","e4","e8"]},"conditions":[{"text":"Homes and shops stay permanently accessible for pedestrians; the trench is filled or bridged with a pedestrian bridge with side supports.","evidenceIds":["e1","e2","e3"]},{"text":"An intact and protected footpath is always available along the route.","evidenceIds":["e4"]},{"text":"Entrances and passages to garages are interrupted as briefly as possible unless technically unavoidable; unless otherwise agreed and communicated, access is restored at the end of each day.","evidenceIds":["e6","e7"]},{"text":"Filling the trench and re-laying the paving follow the laying of the lines as closely as possible; the open trench never exceeds 250 m without express City permission.","evidenceIds":["e13","e8"]},{"text":"Before a weekend or holiday period of at least two calendar days, all trenches and pits in the public domain are filled (even provisionally) to paving level, and inside built-up areas the part still to be re-paved is under 50 m of trench length, with signalling.","evidenceIds":["e9","e10","e11","e12"]}],"exceptions":[{"text":"The re-paving rule before weekends does not apply to urgent works.","evidenceIds":["e12"]},{"text":"In consultation between the City's contact person and the utility company or client, an exception to these provisions may be allowed for technical reasons, among other things to the re-paving rule for connections (overkoppelingen) within a work.","evidenceIds":["e15","e16"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e14"]}],"quantities":[{"text":"250 m maximum open trench; under 50 m left to re-pave before a weekend or holiday of at least two calendar days.","evidenceIds":["e8","e11","e9"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a Friday or pre-holiday checklist item on a Ghent trench work order (trenches filled, length left to re-pave) could be offered as an office-configured option, off by default for workers.","Art. 34.1 introduces these points as measures that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients; only the 250 m limit and the weekend rules are worded as firm limits. The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75

- inputSha256: `a9de3868522cb0b3bff55e7afa5ae1e31919b488b818453faf85b7075541a4f6`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (cited), ghent-infrastructure-works-regulation-2021/p-f30c9f7623d98a431c8ad1e4 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-2423092d1cfc36ffc3be8a5e (cited), ghent-infrastructure-works-regulation-2021/p-171393f550d1f238da220974 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-public-peace-safety-police-regulation-2026/p-8b9b342ef85138f7e3567b76 (context), ghent-public-peace-safety-police-regulation-2026/p-7e9e788ed8a69c599f379d9a (cited), ghent-public-peace-safety-police-regulation-2026/p-090589d4e5a88c5c4061262f (context), ghent-works-execution-police-regulation/p-3612cafe1d032664333c1a42 (context), ghent-works-execution-police-regulation/p-9e22508a80e4cb80c521558d (cited), ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (context), ghent-works-execution-police-regulation/p-ffed25ab68a9f5388834b10b (context), ghent-works-execution-police-regulation/p-7c625551aba8685cd5784181 (cited), ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75","kind":"obligation","title":"Ghent NINF regulation, arts. 29, 30 and 59: utility and infrastructure works in Ghent are carried out only on working days (Monday to Friday except public holidays) between 7:00 and 18:00, including all directly or indirectly linked activities such as deliveries, transport and site set-up, unless the City allows otherwise; urgent works and category 3 customer connections are excepted, and category 3 customer connections may also be done on Saturday 7:00-18:00; deliveries between 22:00 and 6:00 and night work need prior permission under the Ghent police regulations; the City may restrict or, on reasoned request, extend the hours and may stop works that breach them; the Ghent police regulation on public peace and safety (art. 7) separately forbids night noise that can disturb residents between 22:00 and 6:00; the Ghent police regulation on the execution of works (art. 5) forbids delivering building materials to building sites between 22:00 and 6:00 except with the mayor's permission","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Er wordt slechts gewerkt op werkdagen (art. 59) tussen 7 en 18 uur. Dit geldt voor alle activiteiten"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"die direct of indirect met het werk verbonden zijn zoals leveringen, transporten, werfinrichting e.d."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Hiervan kan alleen afgeweken worden als er toestemming is van de Stad Gent. Deze verplichting geldt"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"algemeen met uitzondering van dringende werken en klantaansluitingen categorie 3."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Klantaansluitingen categorie 3 mogen ook op zaterdag tussen 7 en 18 uur."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Belevering van werven tussen 22u00 en 6u00 en uitvoering van werken buiten de normale uren (zoals"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"nachtwerk) is enkel mogelijk met de nodige voorafgaande toelating overeenkomstig de politiereglementering"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"De uren waarop gewerkt mag worden kunnen beperkt worden door de Stad Gent en kunnen zo nodig op basis"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2423092d1cfc36ffc3be8a5e","quote":"Als de afspraken uit deze code over de uren voor de uitvoering van de werken en over de daarmee"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e12","sourceId":"ghent-public-peace-safety-police-regulation-2026","passageId":"p-7e9e788ed8a69c599f379d9a","quote":"Het is verboden, van 22.00 u tot 6.00 u ‘s morgens, nachtgerucht of nachtrumoer"},{"id":"e13","sourceId":"ghent-public-peace-safety-police-regulation-2026","passageId":"p-7e9e788ed8a69c599f379d9a","quote":"te veroorzaken, waardoor de rust van de inwoners kan worden verstoord."},{"id":"e14","sourceId":"ghent-works-execution-police-regulation","passageId":"p-9e22508a80e4cb80c521558d","quote":"Het is verboden om bouwmaterialen op de bouwwerven te leveren tussen 22 uur en"},{"id":"e15","sourceId":"ghent-works-execution-police-regulation","passageId":"p-9e22508a80e4cb80c521558d","quote":"6 uur, behalve met toelating van de burgemeester."},{"id":"e16","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"belangrijke verkeershinder en na overleg met de aanvrager, de uitvoering geheel"},{"id":"e17","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"of gedeeltelijk buiten de normale werkuren opleggen."}],"actor":{"text":"The utility company or other client (opdrachtgever) of the works and its contractor working on Ghent public domain.","evidenceIds":["e1","e10"]},"action":{"text":"Work only on working days between 7:00 and 18:00, for the works and every activity directly or indirectly linked to them, unless the City of Ghent allows a deviation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A working day is Monday to Friday, except public holidays.","evidenceIds":["e9"]},{"text":"The City may restrict the permitted hours and, where needed, extend them on a reasoned request.","evidenceIds":["e8"]},{"text":"Ghent police regulation on public peace and safety, art. 7 (as amended up to the council decision of 29 September 2026): causing night noise between 22:00 and 6:00 that can disturb residents is prohibited; the article itself provides no permission procedure.","evidenceIds":["e12","e13"]},{"text":"Ghent police regulation on the execution of works (council 3 December 1991, amended up to 27 June 2023), art. 5: delivering building materials to building sites between 22:00 and 6:00 is prohibited except with the mayor's permission; art. 10: for works with major traffic hindrance the mayor may, after consulting the applicant, impose execution wholly or partly outside normal working hours.","evidenceIds":["e14","e15","e16","e17"]}],"exceptions":[{"text":"The general rule does not apply to urgent works and category 3 customer connections; category 3 customer connections may also be carried out on Saturday between 7:00 and 18:00.","evidenceIds":["e4","e5"]},{"text":"Site deliveries between 22:00 and 6:00 and work outside normal hours, such as night work, are possible only with prior permission under the Ghent police regulations.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e11"]}],"quantities":[{"text":"Hours 7:00-18:00 on working days; Saturday 7:00-18:00 for category 3 customer connections; deliveries 22:00-6:00 only with permission.","evidenceIds":["e1","e5","e6"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 30 lets the City stop works that breach the hours and transport rules and requires clients to stipulate penalties for it in their contracts (separate proposition). The federal rules on Saturday, Sunday and public-holiday work are a separate question (REG-bc1cc87f).","For Flie: the City's hours could be shown as a planning note on a Ghent site record entered by the office, with planned shifts outside 7:00-18:00 flagged for the planner to check against the permit; the worker's check-in is never blocked on it.","Follow-up 2026-12-10: the police regulation on public peace and safety (`ghent-public-peace-safety-police-regulation-2026`, council 29 September 2026, published 1 October 2026) is archived; its art. 7 is a general ban on night noise from 22:00 to 6:00 and holds no permission procedure (its art. 5 permission by the mayor covers sound amplification only). Corrected at the second reading of 10 December 2026: the Ghent police regulation on the execution of works is archived as well (`ghent-works-execution-police-regulation`), contrary to the earlier statement here. Its art. 5 holds the 'prior permission under the police regulations' for night deliveries (the mayor's permission for deliveries of building materials between 22:00 and 6:00). For night work it holds no separate permission procedure: art. 10 makes works on the public road subject to the mayor's prior permit under the police regulation on private occupation of the public road, in which conditions can be imposed, and lets the mayor impose execution outside normal working hours. The city's general conditions for occupation permits (`ghent-public-space-occupation-general-conditions`, guidance, not law) say that any deviation from the ban on deliveries and night noise between 22:00 and 6:00 must be stated explicitly in the permit, and cite art. 6 of the works regulation where the archived text has the delivery ban in art. 5. Whether these regulations were amended after the archived versions was not checked. These rules are cumulative, not a conflict between sources: the working-hours rule, the delivery ban with the mayor's permission and the night-noise ban can all be met.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-e670c0a5-5660-4cfe-81fb-58f1db698a68

- inputSha256: `4a7286974c4919d35446ac173d386947bec0da0a5d897d13b79641e7835d9533`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-42ddf2911ac1140e0c8f1c06 (context), ghent-infrastructure-works-regulation-2021/p-e0ae1eb4b1aa82a148163679 (cited), ghent-infrastructure-works-regulation-2021/p-21bb3846f13cf40bf6396722 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e670c0a5-5660-4cfe-81fb-58f1db698a68","kind":"prohibition","title":"Ghent NINF regulation, art. 23: unless the City or police expressly allow it, it is prohibited during certain periods in certain zones (for example neighbourhood parties, markets, play streets and fairs) to carry out works (except urgent works), leave trenches and pits open, or bring in or store materials; the City draws up a non-exhaustive yearly list of dates and streets, preferably in GIPOD; the ban does not apply if the period or zone was not known and communicated when the signalling permit was granted or the work notified, although site securing can always be imposed; on breach the City may stop the works at once and require the site to be restored or secured, or do so itself at the client's cost","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Behoudens uitdrukkelijke toelating van de Stad Gent of de politie is het verboden tijdens bepaalde"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"periodes in bepaalde zones werken (met uitzondering van dringende werken) uit te voeren, sleuven"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"en putten open te laten liggen en materialen aan te voeren of te stockeren. Dit kan bijvoorbeeld gaan"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"om evenementen zoals buurtfeesten, markten, speelstraten, foren en dergelijke meer."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Jaarlijks wordt een lijst met data en straten opgemaakt. Deze lijst is niet limitatief en kan in de loop"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Dit tijdelijk verbod geldt niet als de afgebakende periode of zone nog niet gekend was en niet"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"materialen, …) kan de Stad Gent of de politie wel steeds opleggen."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Bij overtreding van dit tijdelijk verbod kan de Stad Gent de werken onmiddellijk laten stilleggen en"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Utility companies, clients and their contractors working in Ghent.","evidenceIds":["e1","e2"]},"action":{"text":"Do not carry out works, leave trenches or pits open, or bring in or store materials in the banned periods and zones without express permission.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Periods and zones are for example neighbourhood parties, markets, play streets and fairs; the City makes a yearly, non-exhaustive list of dates and streets that may change during the year.","evidenceIds":["e3","e4","e5"]},{"text":"On breach, the City may stop the works immediately and require the site zone to be restored or secured, failing which it may do so at the client's cost.","evidenceIds":["e8"]}],"exceptions":[{"text":"Urgent works are excepted.","evidenceIds":["e2"]},{"text":"The ban does not apply if the period or zone was not yet known and communicated when the signalling permit was granted or the work notified; securing the site can still always be imposed.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e9"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner could see office-entered Ghent blackout dates for a site's street; Flie does not import the City's list or GIPOD data.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01

- inputSha256: `2e38345c0f4f7e7aa4c57bbc34dacb928a9a603ba9bfb33fb089135e65dffabd`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-9686ff7dfaaaa365ccb4d8e0 (context), ghent-infrastructure-works-regulation-2021/p-e789c99e46220ebdef239407 (cited), ghent-infrastructure-works-regulation-2021/p-c55944d99c0b7c38eedc2d60 (context), ghent-infrastructure-works-regulation-2021/p-3e05c363d627b5bdc7cbe6f5 (context), ghent-infrastructure-works-regulation-2021/p-fd1ebce99557eb0c366984ec (cited), ghent-infrastructure-works-regulation-2021/p-c914d788249cf4d83bbac424 (cited), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), road-works-signalling-ministerial-decree-1999/p-531bee79f0e545f0f4cac297 (context), road-works-signalling-ministerial-decree-1999/p-f700156632f75ea2e42c9cdd (cited), road-works-signalling-ministerial-decree-1999/p-b9f54714fe083f514e858f07 (context), road-works-signalling-ministerial-decree-1999/p-395ec86b3b08b527bf0b65e8 (context), road-works-signalling-ministerial-decree-1999/p-60f4bf01e0b014bb43515700 (cited), road-works-signalling-ministerial-decree-1999/p-a6c26dea559ef1f11c046861 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01","kind":"threshold","title":"Ghent NINF regulation, section 8 (definitions, Ghent supplementary provision) and art. 57 (traffic hindrance, with Ghent interpretative note): the site zone (werfzone) is the planned occupation needed for the works, storage and passage of materials and site vehicles, and safe passage of pedestrians and cyclists; along it a step-free corridor free of site manoeuvres is provided, keeping at least 1.2 m clear for pedestrians and 1 m for cyclists (one direction) unless a wider passage is needed; if not feasible the best alternative is studied beforehand in the permit application, and a diversion is allowed only if there is no other solution and with a permit; traffic hindrance includes occupying a lane or part of one requiring alternating priority or temporary lights, changing one-way traffic, closing a street, setting a diversion, and an insufficient passage for pedestrians and cyclists; the ministerial decree of 7 May 1999, to which the regulation refers, requires wider corridors where users must leave the footway or cycle path (at least 1.50 m for one user category, 2 m shared, exceptionally 1 m)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e789c99e46220ebdef239407","quote":"’Werfzone’ wordt gedefinieerd als een zone die de plaats aangeeft van de geplande inname die nodig is voor de"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e789c99e46220ebdef239407","quote":"een corridor wordt voorzien. De corridor moet drempelloos zijn en volledig gevrijwaard van werfmanoeuvres."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e789c99e46220ebdef239407","quote":"minstens 1,2 meter vrije doorgang behouden en fietsers minstens 1 meter (enkele rijrichting). Als dit niet"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e789c99e46220ebdef239407","quote":"De definities zijn van toepassing voor zover deze in overeenstemming zijn met het GIPOD-decreet en"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"overeenkomstig het STOP-principe enkel als er geen andere oplossing is en enkel met de nodige vergunning."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"In deze code wordt onder verkeershinder verstaan:"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"o een deel van een rijstrook waardoor er een beurtelingse voorrangsregeling moet voorzien"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"b. het opheffen van eenrichtingsverkeer of het instellen van eenrichtingsverkeer (met omleiding);"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-fd1ebce99557eb0c366984ec","quote":"besproken worden in kader van de vergunningsaanvraag. Een omleiding voor voetgangers en/of fietsers kan"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c914d788249cf4d83bbac424","quote":"c. het afsluiten van een straat waarvoor eventueel een omleiding moet ingesteld worden;"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c914d788249cf4d83bbac424","quote":"Als de doorgang niet voldoet, dan is dit een overtreding tegen de wegcode en wordt dit beschouwd"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c914d788249cf4d83bbac424","quote":"Voor voetgangers en fietsers moet steeds doorgang voorzien worden zoals bepaald in het M.B."},{"id":"e14","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van :"},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"- ten minste 1,50 m wanneer slechts ��n van de categorie�n van weggebruikers er moet gebruik van maken;"},{"id":"e16","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m."},{"id":"e17","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-60f4bf01e0b014bb43515700","quote":"5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen om het trottoir of fietspad te verlaten, zonder op de rijbaan te komen."}],"actor":{"text":"Clients and contractors setting up a site zone for utility or infrastructure works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Provide a safe, step-free corridor of minimum width along the site zone; treat the listed situations as traffic hindrance.","evidenceIds":["e2","e3","e6"]},"conditions":[{"text":"The Ghent definitions apply in so far as they are consistent with the GIPOD decree, its implementing decrees and other higher rules.","evidenceIds":["e4"]},{"text":"The site zone covers the planned occupation for the ground works or works, storage or passage of material, site vehicles and equipment, and safe passage of pedestrians and cyclists.","evidenceIds":["e1"]},{"text":"If the minimum width is not feasible, the best possible alternative is studied spatially and traffic-wise beforehand and discussed in the permit application; a diversion for pedestrians or cyclists is possible only if there is no other solution and with the necessary permit.","evidenceIds":["e9","e5"]},{"text":"Traffic hindrance includes occupying a lane or a part of a lane that requires alternating priority or temporary traffic lights, lifting or introducing one-way traffic, closing a street and setting up a diversion.","evidenceIds":["e6","e7","e8","e10"]},{"text":"A passage for pedestrians and cyclists that does not meet the ministerial decree of 7 May 1999 on signalling of works is an offence against the highway code and counts as traffic hindrance.","evidenceIds":["e11"]},{"text":"The regulation also requires passage for pedestrians and cyclists as set in the ministerial decree of 7 May 1999; where works force pedestrians, cyclists and moped riders off the footway or cycle path (onto the carriageway for second- and third-category works, or off it without reaching the carriageway for fourth-category works), that decree requires a corridor of at least 1.50 m for one category of users and at least 2 m where they share it, reducible to 1 m only in exceptional circumstances where the site does not allow more.","evidenceIds":["e13","e14","e15","e16","e17"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e12"]}],"quantities":[{"text":"At least 1.2 m clear passage for pedestrians and 1 m for cyclists (one direction), unless a wider passage is needed.","evidenceIds":["e3"]},{"text":"Ministerial decree of 7 May 1999: at least 1.50 m (one user category) or 2 m (shared), exceptionally 1 m.","evidenceIds":["e15","e16"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The Ghent definitions apply in so far as they agree with the GIPOD decree and higher rules, as the regulation itself says.","For Flie: documentation for planners; a site layout note could record the corridor widths the permit sets. Flie measures nothing on site.","Follow-up 2026-12-10: the ministerial decree of 7 May 1999 (`road-works-signalling-ministerial-decree-1999`) is now cited. Its corridor widths (1.50 m, 2 m, exceptionally 1 m) and Ghent's minimums (1.2 m pedestrians, 1 m cyclists) are both minimums, and the Ghent text itself defers to that decree and to higher rules, so they are not a conflict between legal sources: a corridor meets both by taking the larger width that applies. The widths change no Flie behaviour (Flie measures nothing), so nothing is recorded in the open-question register. The decree's art. 3.2.3 (second category) and 4.2.3 (third category) state the same widths; art. 2 (first category) requires at least 1.00 m.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-c55944d99c0b7c38eedc2d60 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf, lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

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

### ghent-infrastructure-works-regulation-2021 p-8c323228a836aad47274a244 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
categorie 1 of 2
• Verzwaring van het net omwille van niet voorzienbare toekomstige exploitatienoden
Als het werk een combinatie is van een boring en een opgebroken oppervlak (al dan niet een sleuf),
dan is de categorie van dit gecombineerde werk gelijk aan de categorie van het type werk (boring of
opbraak) met de hoogste categorie.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf, lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45, lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-af5874ec-2555-4a6b-9dcd-179269958290, lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68, lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-8b58749c-7629-4e66-9b84-b9833325cadf, lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45, lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-af5874ec-2555-4a6b-9dcd-179269958290, lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68, lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf, lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45, lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-af5874ec-2555-4a6b-9dcd-179269958290, lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68, lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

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

### ghent-infrastructure-works-regulation-2021 p-5aa7cd4c3a8da393766bebf1 (context by lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45)

```text
zoals bepaald in het SB 250. De schade wordt hersteld volgens dit artikel. Bij onmogelijkheid tot
herstel komen de compensaties/vergoedingen zoals bepaald in het SB 250 de eigenaar van de
beplanting toe.
Bij beschadiging van bestaande installaties, verwittigt diegene die de schade heeft veroorzaakt de
betrokken eigenaar.
```

### ghent-infrastructure-works-regulation-2021 p-953dbb5d48b889ab0c5b270a (cited by lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45)

```text
Artikel 40. Stilleggen van de werken
Als de veiligheid van personeel, omwonenden en/of verkeer niet kan worden gegarandeerd of als
niet volgens de afspraken wordt gewerkt, dan kan de Stad Gent of de politie, met gemotiveerde
beslissing, zonder dat het nutsbedrijf / de opdrachtgever op enige vergoeding aanspraak kan maken,
de goedgekeurde werken tijdelijk, gedeeltelijk of geheel stilleggen, alsook wijzigingen doorvoeren en
zelfs de stopzetting bevelen met herstelling van de site in haar oorspronkelijke toestand. Hierover
wordt vooraf overlegd, tenzij voor maatregelen die noodzakelijk zijn bij een acuut
Reglement over infrastructuur- en nutswerken in Gent - pag 39 van 56
veiligheidsprobleem. Door de tussenkomst van de Stad Gent wordt geen afbreuk gedaan aan de
verantwoordelijkheden van het nutsbedrijf / de opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-6de29d516c5dff88767ae988 (context by lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45)

```text
Artikel 41. Termijn voor uitvoering van de werken
In de signalisatievergunning kan de Stad Gent verplichten dat de werken tegen een bepaalde datum
(binnen een redelijke termijn) worden uitgevoerd. De opdrachtgever kan overleg vragen als ze de
termijn niet redelijk vindt. De Stad Gent moet ingaan op de vraag tot overleg.
Bij een werk met de Stad Gent als bouwheer, worden de termijnen voor uitvoering voor elke partner-
opdrachtgever definitief afgesproken tijdens de coördinatievergadering over de uitvoering met de
aannemer. De aannemer voert zo snel mogelijk en binnen de afgesproken termijn de werken uit om
de uitvoeringstermijn en de hinder te beperken.
Als blijkt dat de uitvoeringstermijn niet gehaald zal worden, dan kan de opdrachtgever steeds overleg
vragen met de Stad Gent (bijvoorbeeld over gevallen van overmacht). De Stad Gent beslist over het
al dan niet verschuiven van de einddatum.
De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor het overschrijden van
de afgesproken termijn voor uitvoering van werken. De geldstraf geldt per dag van overschrijding. De
opdrachtgever engageert zich om deze geldstraffen toe te passen bij effectieve overtredingen. Op
vraag van de Stad Gent moet de opdrachtgever aantonen dat de geldstraffen zijn toegepast bij
effectieve overtredingen.
Afdeling 5. Einde van de werken
```

### ghent-infrastructure-works-regulation-2021 p-bbbd1e216a4075e4bef151c0 (context by lk-8d2627e4-c413-42ff-afc2-d102ae391465)

```text
Artikel 65. Aanvraagprocedure voor de jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-156e6df82dfb8a50f73d47f0 (cited by lk-8d2627e4-c413-42ff-afc2-d102ae391465)

```text
§1. Tenzij de aanvraag digitaal via GIPOD kan verlopen, wordt de jaartoelating per e-mail aangevraagd
bij de bevoegde dienst van de Stad Gent: dienst Wegen, Bruggen en Waterlopen, afdeling Innames
Publieke Ruimte (IPR).
```

### ghent-infrastructure-works-regulation-2021 p-aa7fdc420d3fc0977f9c7a91 (cited by lk-8d2627e4-c413-42ff-afc2-d102ae391465)

```text
§2. De aanvraag is slechts ontvankelijk indien zij de volgende gegevens bevat:
• Naam, ondernemingsnummer en zeteladres van de onderneming of dienst (aanvrager);
• Naam, e-mailadres en telefoonnummer van de persoon die binnen de onderneming/dienst
verantwoordelijk is voor de werken/signalisatie (contactpersoon aanvrager);
• Motivering van de aanvraag en gedetailleerde beschrijving van het type werken/signalisatie
waarvoor de jaartoelating gevraagd wordt:
- Aard van de werken, wijze van uitvoering en herstel;
- Maximale oppervlakte en duur van de inname van het openbaar domein,
desgevallend per type werken;
- Potentiële hinder voor alle verkeersmodi en aangelanden, alsook de wijze waarop
deze op het terrein zo veel mogelijk beperkt wordt met bijzondere aandacht voor het
comfort en de veiligheid van voetgangers en fietsers;
Reglement over infrastructuur- en nutswerken in Gent - pag 50 van 56
- Interne procedure inzake planning, hindercommunicatie en klachtenbehandeling.
• Indien de aanvraag ingediend wordt door een aannemer, moet een bewijs van aanstelling
door een netbeheerder, nutsbedrijf of openbare dienst toegevoegd worden. Per
opdrachtgever dient een aannemer een afzonderlijke aanvraag in te dienen.
```

### ghent-infrastructure-works-regulation-2021 p-74403a75c0990cb60e88e80d (context by lk-8d2627e4-c413-42ff-afc2-d102ae391465)

```text
§3. Door het indienen van de aanvraag, verklaart de aanvrager kennis te hebben genomen van dit
reglement en alle bepalingen strikt te zullen naleven, rekening houdend met het minderhinder-beleid
van de Stad Gent.
```

### ghent-infrastructure-works-regulation-2021 p-e5ca61fa3cab9ad6b1f28a2b (cited by lk-8d2627e4-c413-42ff-afc2-d102ae391465)

```text
§4. De Stad Gent kan bij de aanvrager of derden alle nuttige inlichtingen inwinnen om de aanvraag
te beoordelen, en legt de aanvraag binnen een streeftermijn van 30 dagen met een advies ten gronde
ter goedkeuring of weigering voor aan het college van burgemeester en schepenen.
```

### ghent-infrastructure-works-regulation-2021 p-ced83d5701e6d405f71fa621 (context by lk-8d2627e4-c413-42ff-afc2-d102ae391465)

```text
§5. Tenzij anders bepaald door het college van burgemeester en schepenen, is de jaartoelating geldig
van 1 januari t.e.m. 31 december en wordt deze stilzwijgend verlengd.
```

### ghent-infrastructure-works-regulation-2021 p-a3ae3105cd9be3a909204f90 (context by lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
Artikel 63. Uitvoering van werken onder jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-cf47416e3714efac49398344 (cited by lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§1. De jaartoelating kan enkel verleend worden voor de uitvoering van bepaalde werken categorie 3,
dringende werken of specifieke werken.
```

### ghent-infrastructure-works-regulation-2021 p-d1cfe907fdb9372241dc8396 (cited by lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§2. Tenzij anders bepaald, mag de jaartoelating enkel gebruikt worden voor de volgende innames:
a) Het uitvoeren van nuts- of infrastructuurwerken met een maximale opbraakzone van 3m² en
een maximumduur van 5 opeenvolgende werkdagen;
b) Het uitvoeren van nuts- en infrastructuurwerken zonder opbraak met een maximale inname
van 20m² en een maximumduur van 5 opeenvolgende werkdagen;
c) Het uitvoeren van onderhoudswerken met een maximale inname van 40m² en een
maximumduur van 5 opeenvolgende werkdagen.
```

### ghent-infrastructure-works-regulation-2021 p-e987cb01ddc1c9585b417abb (context by lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§3. Voor werken met verkeershinder is altijd een signalisatievergunning vereist, tenzij er
andersluidende afspraken zijn gemaakt met de bevoegde dienst van de Stad Gent zoals voorzien in
de deels afwijkende bepaling onder artikel 21 van dit reglement.
```

### ghent-infrastructure-works-regulation-2021 p-1b3a7fc699131a8d6edd6f5a (cited by lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§4. Tenzij anders bepaald, mag de jaartoelating niet gebruikt worden voor het parkeren van
(werf)voertuigen.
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

### ghent-infrastructure-works-regulation-2021 p-f0c6f7c60dc45afd2b242659 (context by lk-8ebbf712-c252-45ab-b7a3-5f0e29ad165a)

```text
§2. Voor zover de voorwaarden van de jaartoelating strikt nageleefd worden, kunnen de betreffende
werken uitgevoerd worden zonder specifieke vraag voor werken en aanvraag signalisatievergunning,
zoals bepaald onder hoofdstuk II, afdeling 3 en 4 van dit reglement.
Reglement over infrastructuur- en nutswerken in Gent - pag 49 van 56
```

### ghent-infrastructure-works-regulation-2021 p-e0ae1eb4b1aa82a148163679 (cited by lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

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

### ghent-infrastructure-works-regulation-2021 p-21bb3846f13cf40bf6396722 (cited by lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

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

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (context by lk-af5874ec-2555-4a6b-9dcd-179269958290)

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

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75, lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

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

### ghent-public-peace-safety-police-regulation-2026 p-8b9b342ef85138f7e3567b76 (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 6
Op de openbare plaatsen is het verboden om de geluidsinstallatie in een
voertuig en vaartuig in werking te stellen op een zodanig geluidsniveau dat
hoorbaar is voor wie niet in het voertuig of vaartuig heeft plaatsgenomen.
```

### ghent-public-peace-safety-police-regulation-2026 p-7e9e788ed8a69c599f379d9a (cited by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 7
Het is verboden, van 22.00 u tot 6.00 u ‘s morgens, nachtgerucht of nachtrumoer
te veroorzaken, waardoor de rust van de inwoners kan worden verstoord.
```

### ghent-public-peace-safety-police-regulation-2026 p-090589d4e5a88c5c4061262f (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 8
Het gebruik van kruitkanonnen, ter afschrikking van dieren op velden, akkers
en boomgaarden, is verboden, tenzij volgende voorwaarden cumulatief
werden voldaan:
1. voorafgaandelijk een schriftelijke toelating van de burgemeester
bekomen;
2. het gebruik is beperkt tot de periode tussen 8.00 u en 20.00 u;
3. dergelijke toestellen moeten zich minstens 100 meter van de
dichtstbijzijnde woning bevinden en;
4. de tijd tussen twee opeenvolgende ontploffingen moet minstens 15
minuten bedragen.
Titel IV. Straatmuzikanten
```

### ghent-works-execution-police-regulation p-3612cafe1d032664333c1a42 (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 4
De uitgravingen moeten gestut worden om beweging in de weg of de ondergrondse
leidingen te beletten en om ongevallen te voorkomen.
```

### ghent-works-execution-police-regulation p-9e22508a80e4cb80c521558d (cited by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 5
Onverminderd de bewerkingen nodig voor hun plaatsing, moeten de materialen
derwijze op de bouwwerf aangevoerd worden dat ze met een minimum van stof
en lawaai kunnen worden verwerkt.
Het is verboden om bouwmaterialen op de bouwwerven te leveren tussen 22 uur en
6 uur, behalve met toelating van de burgemeester.
```

### ghent-works-execution-police-regulation p-dc6905821748d417dd27e29b (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 6
Behoudens uitzondering toegestaan door de burgemeester, mogen de werken
die stof of afval op de omringende eigendommen of op de openbare weg kunnen
verspreiden, slechts aangevat worden na het aanbrengen van ondoordringbare
schermen.
```

### ghent-works-execution-police-regulation p-ffed25ab68a9f5388834b10b (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 9
Op de afsluitingen moet goed leesbaar door de uitvoerder van de werken een bord
worden aangebracht met zijn naam, adres en telefoonnummer. Bij gebrek aan
afsluiting dienen de gegevens elders op de werf goed leesbaar aangebracht te
worden.
```

### ghent-works-execution-police-regulation p-7c625551aba8685cd5784181 (cited by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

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

### ghent-works-execution-police-regulation p-0f7ed3412bf88e27e3623301 (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 11
```

### ghent-infrastructure-works-regulation-2021 p-42ddf2911ac1140e0c8f1c06 (context by lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

```text
Artikel 22. Jaarvergunning voor signalisatie
Afwijkende bepaling Stad Gent
Dit artikel is niet van toepassing in de Stad Gent. De jaarvergunning voor signalisatie wordt geregeld in
Hoofdstuk III van dit reglement(Jaartoelating voor bepaalde nuts- en infrastructuurswerken en signalisatie).
(…)
```

### ghent-infrastructure-works-regulation-2021 p-9686ff7dfaaaa365ccb4d8e0 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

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

### ghent-infrastructure-works-regulation-2021 p-e789c99e46220ebdef239407 (cited by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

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

### ghent-infrastructure-works-regulation-2021 p-3e05c363d627b5bdc7cbe6f5 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Artikel 56. Synergie-aanvraag
Een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel
het creëren van een synergie. [art. 3 10° GIPODdecreet]
```

### ghent-infrastructure-works-regulation-2021 p-fd1ebce99557eb0c366984ec (cited by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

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

### ghent-infrastructure-works-regulation-2021 p-c914d788249cf4d83bbac424 (cited by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
c. het afsluiten van een straat waarvoor eventueel een omleiding moet ingesteld worden;
d. het instellen van een omleiding;
Voor voetgangers en fietsers moet steeds doorgang voorzien worden zoals bepaald in het M.B.
07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
Als de doorgang niet voldoet, dan is dit een overtreding tegen de wegcode en wordt dit beschouwd
als verkeershinder.
```

### road-works-signalling-ministerial-decree-1999 p-531bee79f0e545f0f4cac297 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in ��n richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de inplanting van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER", van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3� Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
3.1.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
3.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan be�nvloeden.
3.2.1� Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf de inrichting geplaatst op de plaats waar het werk begint; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, mag onder het gevaarsbord aangebracht worden indien tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid vereiste.
Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31, of een beter aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2� Signalisatie ter plaatse aan het begin van het werk :
```

### road-works-signalling-ministerial-decree-1999 p-f700156632f75ea2e42c9cdd (cited by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45� naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.2.3� Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van :
- ten minste 1,50 m wanneer slechts ��n van de categorie�n van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
```

### road-works-signalling-ministerial-decree-1999 p-b9f54714fe083f514e858f07 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Art. 4. Werken van 3e categorie.
4.1. Werken die het verkeer sterk hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat ten minste een rijstrook of de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan.
4.1.1� Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dat geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h, geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.1.2� Signalisatie ter plaatse aan het begin van het werk :
a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45� naar beneden gericht is, wordt geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal lichten mag niet kleiner zijn dan drie.
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in ��n richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de opstelling van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER" van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag vervangen worden door of aangevuld met de inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.1.3� Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
```

### road-works-signalling-ministerial-decree-1999 p-395ec86b3b08b527bf0b65e8 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt om het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt een gang aangebracht langsheen het volledige werk van :
- ten minste 1,50 m wanneer slechts ��n van de categorie�n van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht, overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
4.2.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
```

### road-works-signalling-ministerial-decree-1999 p-60f4bf01e0b014bb43515700 (cited by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
Art. 5. Werken van 4e categorie.
5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen om het trottoir of fietspad te verlaten, zonder op de rijbaan te komen.
5.1.1� signalisatie op afstand :
een verkeersbord A31 aangevuld met een onderbord van type I van bijlage 1 bij dit besluit, wordt geplaatst op 50 m v��r het begin van het werk.
5.1.2� signalisatie ter plaatse aan het begin van het werk :
een inrichting van bijlage 4 bij dit besluit moet aan het begin van het werk geplaatst worden. Er moet ten minste ��n oranjegeel knipperlicht op de inrichting geplaatst worden.
5.1.3� zijdelingse signalisatie :
a) Langsheen het werk wordt een gang aangebracht van :
- ten minste 1,50 m wanneer slechts ��n van de categorie�n van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
b) De zijdelingse afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt, wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit en op gepaste manier verlicht.
Wanneer verkeerskegels worden gebruikt, hebben zij een minimale hoogte van 0,40 m.
c) Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Zij worden ten hoogste op 5 m van elkaar geplaatst.
Zij hebben een minimale hoogte van 0,40 m.
d) De zijdelingse signalisatie wordt op gepaste manier verlicht met witte of gele lampen.
5.1.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
```

### road-works-signalling-ministerial-decree-1999 p-a6c26dea559ef1f11c046861 (context by lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01)

```text
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
5.2. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen niet om het trottoir of het fietspad te verlaten :
De hierna vermelde signalisatie mag slechts geplaatst worden voorzover de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen over een gang beschikken van ten minste 1,00 m breed.
Is dit niet het geval, dan wordt het werk gesignaleerd overeenkomstig artikel 5.1. van dit besluit.
5.2.1. Werken die ingeplant zijn over een afstand van meer dan ongeveer 20 m.
5.2.1.1� signalisatie op afstand :
het verkeersbord A31 aangevuld met een onderbord van type I van bijlage 1 bij dit besluit, wordt geplaatst op ongeveer 50 m.
5.2.1.2� signalisatie ter plaatse aan het begin van het werk :
een inrichting van bijlage 4 bij dit besluit wordt geplaatst over gans de breedte van het werk. Er wordt minstens ��n oranjegeel knipperlicht op de inrichting geplaatst.
5.2.1.3� zijdelingse signalisatie :
a) Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers, en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Zij worden ten hoogste op 5 m van elkaar geplaatst.
Zij hebben een minimale hoogte van 0,40 m.
b) De zijdelingse signalisatie wordt op gepaste manier verlicht met witte of geelachtige lampen.
c) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
5.2.2. Werken die ingeplant zijn over een afstand van minder dan ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht met witte of geelachtige lampen.
5.3. Werken die uitgevoerd worden op de bermen die de voetgangers moeten volgen tengevolge van het ontbreken van trottoirs.
```

