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
  "seconds": 14.0,
  "detail": "run by the remote factory executor at 6d63c3eccc6d30149038df8392942eb2afeee7da"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 6d63c3eccc6d30149038df8392942eb2afeee7da"
 }
]
```

## lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa

- inputSha256: `55c2b50393299e14734962e3f57d65fb02428205d639a940d2b357c95d697e6f`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (hindrance-reduction measures and accessibility): along the route an intact and protected footpath is always available for pedestrians (with reference to the ministerial decree of 7 May 1999 on signalling works and obstacles on the public road), with special attention for blind, visually impaired and disabled persons; where the footpath runs along the works, adequate protection is placed between the footpath and the site and between the footpath and the street","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"(M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de\nopenbare weg), met speciale aandacht voor blinden, slechtzienden en andersvalide personen. Als\nhet voetpad langs de werken ligt, dan wordt een afdoende bescherming geplaatst tussen het\nvoetpad en de werf enerzijds en tussen het voetpad en de straat anderzijds."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering\nvan hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te\nvoorzien.\nHierbij moet rekening gehouden worden met o.a. volgende maatregelen :"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, which commit to limit hindrance in carrying out their works.","evidenceIds":["e3"]},"action":{"text":"Keep an intact and protected footpath available for pedestrians along the route and, where it runs along the works, place adequate protection between footpath and site and between footpath and street.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Along the route an intact and protected footpath is always available for pedestrians, with reference to the ministerial decree of 7 May 1999 on the signalling of works and obstacles on the public road and with special attention for blind, visually impaired and disabled persons.","evidenceIds":["e1","e2"]},{"text":"Where the footpath runs along the works, adequate protection is placed between the footpath and the site on the one hand and between the footpath and the street on the other.","evidenceIds":["e2"]},{"text":"This is one of the measures to be taken into account under the commitment of the City and the clients to limit hindrance as far as possible.","evidenceIds":["e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 introduces this point as a measure that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients. The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Art. 34.1 lets the City's contact person and the utility company or client agree an exception to 'these provisions' for technical reasons; in the archived PDF that paragraph is indented under the bullet on weekends and holiday periods (lk-47ab3252-091d-46b8-bb12-eb59596a0fa5), and whether it also covers this measure is not stated.","Art. 66, § 4 (chapter III, whose commencement date is unknown) requires art. 34 to be strictly observed also for works under an annual authorisation (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","The separate art. 34.1 bullet on access to private property (homes and shops) is in lk-cc9edbf6-3bd6-49bb-8dbb-ae20f6d864d3. The Ghent definition of the site zone (section 8) and the note to art. 57 separately require a step-free corridor along the site zone with at least 1.2 m clear for pedestrians unless a wider passage is needed (lk-f2a55bea-9634-4cba-89d4-8c0a9b8e7f01); the ministerial decree of 7 May 1999 itself is not quoted in this record.","LR5 improvement 2026-12-24: split from lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f, which four blind Opus reviews (claude-w25-rev-a and -b, packages lp-6119fd8023b88a8552bedb3b and lp-9f3200f2906e7d1529ee4771, f1 ATOMICITY MAJOR) found joined two separately listed bullets of art. 34.1; this record holds the bullet on the intact and protected footpath, with the cross-reference to the site-zone corridor rule (claude-w25-rev-a final review f2). Quotations re-read against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f","evidenceIds":["e1"],"note":"Atomic successor: the art. 34.1 bullet on the intact and protected footpath along the route."}]}
```

## lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b

- inputSha256: `6518f0f80f7f541a762f9a7688ccf5a1ef399a0c69753b860b189d154443a503`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b","kind":"obligation","title":"Ghent NINF regulation, art. 37.2 (provisional repair, method): for trench works of category 1 and 2 and specific works, the provisional repair is filled and compacted with sandy soil (reused or supplied) from the bottom to the top of the foundation, with small-scale materials, lean concrete or asphalt on top at the level of the paving; the City may always make specific arrangements with the client on the methods of provisional repair","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"tot de bovenkant van de fundering. Daarop komen kleinschalige materialen/magere beton/asfalt op"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"kan de Stad Gent steeds specifieke afspraken maken met de opdrachtgever."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client (opdrachtgever), which always carries out the provisional repair.","evidenceIds":["e1"]},"action":{"text":"Carry out the provisional repair of category 1 and 2 trench works and specific works by filling and compacting with sandy soil up to the top of the foundation, with small-scale materials, lean concrete or asphalt on top at paving level.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The method applies to provisional repair of trench works of category 1 and 2 and specific works (categories defined in art. 50).","evidenceIds":["e2"]},{"text":"The fill is sandy soil (reused or supplied), compacted from the bottom to the top of the foundation; on top come small-scale materials, lean concrete or asphalt at the same level as the paving.","evidenceIds":["e2","e3","e4"]},{"text":"The City may always make specific arrangements with the client on the methods of provisional repair.","evidenceIds":["e5"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e6"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","When provisional repair applies, who carries it out and its 5-working-day term are in lk-1440b336-4c98-4d92-9432-6f55e2fdef94. The categories of works and specific works are defined in art. 50 (lk-8b58749c-7629-4e66-9b84-b9833325cadf). Art. 37.1 separately bars reusing bituminous paving, also for temporary repair (lk-6929ff17-cd80-43ce-8598-e7a619a08e91). The method for category 3 works is not stated in art. 37.2.","LR5 improvement 2026-12-24: split from lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87, which a blind Opus review (claude-w25-rev-a, package lp-6119fd8023b88a8552bedb3b, f1 ATOMICITY MAJOR) found joined the separate method rule, with its narrower scope and the City's power to agree other methods, with the cases and term of provisional repair; this record holds the method rule. Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87","evidenceIds":["e2"],"note":"Atomic successor: the art. 37.2 method of provisional repair for category 1 and 2 trench works and specific works."},{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e2"],"note":"The method rule applies to 'sleufwerken categorie 1 en 2 en specifieke werken'; the categories and specific works are defined in art. 50, recorded in the target."}]}
```

## lk-1440b336-4c98-4d92-9432-6f55e2fdef94

- inputSha256: `e18d1fdfab739338f79e0be7ed40fdf93f8cfd5c5eafef6ec6765e8a34a3421d`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1440b336-4c98-4d92-9432-6f55e2fdef94","kind":"obligation","title":"Ghent NINF regulation, art. 37.2 (provisional repair): the client repairs provisionally where, by way of exception, it cannot repair definitively at once (within five working days), where the definitive repair is carried out by the City's contractor, in the art. 34.1 situations on less nuisance and accessibility or where specific circumstances require it; provisional repair is always carried out by the utility company or client and, where it applies at the end of the work in the trench or pit, within 5 working days after that end (unless reasoned and in special circumstances)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"onmiddellijk (binnen de vijf werkdagen) definitief kan herstellen of als het definitief herstel wordt"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"bepaald in art. 34.1 inzake minder hinder en toegankelijkheid of indien gevraagd door specifieke"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"Als voorlopig herstel van toepassing is aan het einde van het werk in de sleuf/put, dan wordt het"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"gemotiveerd en mits bijzondere omstandigheden)."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"De Stad Gent kan voorwaarden stellen over de termijn tussen voorlopig herstel en definitief herstel."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Voor zover de Stad Gent geen opdrachtgever is van het definitief herstel. De periode tussen voorlopig"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of the works (the utility company or other client, opdrachtgever).","evidenceIds":["e1","e5"]},"action":{"text":"Carry out a provisional repair of the public domain where art. 37.2 requires it, within the set term.","evidenceIds":["e1","e6","e7"]},"conditions":[{"text":"Provisional repair applies where the client, by way of exception (art. 37.3, para. 1), cannot repair definitively at once (within five working days), or where the definitive repair is carried out by the City's contractor.","evidenceIds":["e1","e2","e3"]},{"text":"The client also repairs provisionally in the situations of art. 34.1 on less nuisance and accessibility, or where specific circumstances require it.","evidenceIds":["e3","e4"]},{"text":"Provisional repair is always carried out by the utility company or client.","evidenceIds":["e5"]},{"text":"Where the City is not the client of the definitive repair, it may set conditions on the term between provisional and definitive repair; the period between provisional repair ordered by the client and definitive repair by the City's contractor is set in art. 37.4.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"The 5-working-day term does not apply where a departure is reasoned and there are special circumstances.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Where provisional repair applies at the end of the work in the trench or pit, it is carried out within 5 working days after that end.","evidenceIds":["e6","e7"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e12"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e13"]}],"quantities":[{"text":"5 working days.","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 (less nuisance and accessibility) lists measures to be taken into account; among them, before a weekend or holiday period of at least two calendar days all trenches and pits in the public domain are filled (even provisionally) to paving level (lk-47ab3252-091d-46b8-bb12-eb59596a0fa5). Art. 37.2 does not list which art. 34.1 situations it means, so that rule is not stated as the only one. Working hours on working days are in lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75.","The method of provisional repair for category 1 and 2 trench works and specific works (art. 37.2, last paragraph) is in lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b.","For Flie: a Ghent work order could carry the date the trench work ended and an office-visible due date for the provisional repair; Flie does not decide whether provisional repair applies.","LR5 improvement 2026-12-24: split from lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87, which a blind Opus review (claude-w25-rev-a, package lp-6119fd8023b88a8552bedb3b, f1 ATOMICITY MAJOR) found joined the cases, actor and term of provisional repair with the separate method rule for category 1 and 2 trench works and specific works; this record holds the cases, actor and term, and replaces the 'art. 34.1 not analysed' limitation with a reference to the art. 34.1 weekend and holiday filling rule (claude-w25-rev-a f2, claude-w25-rev-b f2). Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87","evidenceIds":["e5"],"note":"Atomic successor: the art. 37.2 cases in which provisional repair applies, who carries it out and its 5-working-day term."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000005

- inputSha256: `3086d6fd934a580d90aa1d95d215f0dd29236c4c0bff6486dab575f9141f94ca`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-173acca20b88f796baccbcc9 (context), flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (cited), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (context), flemish-vlarebo-2007/p-c5b42a6464c57174be2f1e1a (context), flemish-vlarebo-2007/p-3f004aeb39bfb58c61f35c55 (cited), flemish-vlarebo-2007/p-0630d709cc90f4b2dcd70c12 (context), flemish-vlarebo-2007/p-c34d266a7e5381b38b2e41d3 (context), flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (cited), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (context), flemish-vlarebo-2007/p-366465094661da4f7f0ee603 (context), flemish-vlarebo-2007/p-7e9f1b78f2384d2661ac935a (cited), flemish-vlarebo-2007/p-375d342eac61bc2b67b183df (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000005","kind":"definition","title":"VLAREBO Annex I legend B, for risk installations whose operation began before 1 June 2015 and that art. 21 does not exclude: orienting soil investigation at transfer, closure and bankruptcy, and every ten years","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9aff58caeb21fa7f9a20e3b5","versionId":"1540185","versionStart":"2014-10-04","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3f004aeb39bfb58c61f35c55","versionId":"1540322","versionStart":"2014-10-04","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-92db4e3b25536d257e3fc1bf","versionId":"1540340","versionStart":"2014-10-04","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-7e9f1b78f2384d2661ac935a","versionId":"1540440","versionStart":"2016-02-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e16","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid,"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"2° vervolgens periodiek om de tien jaar."},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"1° een eerste maal :"}],"actor":{"text":"A risk installation marked B in the 'Categorie' column of VLAREBO Annex I (risk installations whose operation began before 1 June 2015).","evidenceIds":["e1","e2","e3","e4","e5","e19","e6","e7"]},"action":{"text":"Under the Annex I legend, an orienting investigation (oriënterend onderzoek) is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5","e19"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk installations whose operation (exploitatie) began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version from 12 February 2024; Annex I heading, version from 1 April 2019).","evidenceIds":["e6","e7"]},{"text":"For risk installations whose operation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°), not Annex I; that column was not read, so this record states nothing about such installations (UNKNOWN).","evidenceIds":["e8"]},{"text":"The rubric number is only indicative and refers to the VLAREM I annex 1 classification list as in force on 31 May 2015; a later change of that list does not affect the operator's and transferor's obligations under the Soil Decree or VLAREBO (Annex I footnote (1)).","evidenceIds":["e17"]}],"exceptions":[{"text":"Not regarded as risk installations for the Soil Decree and VLAREBO (art. 21, second paragraph): installations closed before 11 February 1946.","evidenceIds":["e9","e10"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): temporary installations and activities of DABM art. 5.1.1, 11° (installations and activities designated by the Flemish Government, used on a temporary basis for at most one year when linked to a construction site (bouwwerf) or at most three months otherwise, whose operation has no lasting effects on people and the environment), and mobile or movable installations or activities of DABM art. 5.1.1, 10° (designated by the Flemish Government, deployable at different locations by their nature). Which installations the Flemish Government has designated was not read (UNKNOWN).","evidenceIds":["e9","e11","e12","e15","e16"]},{"text":"Not regarded as risk installations (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and installations within soil remediation works whose conformity certificate of the soil remediation project or limited soil remediation project counts as notification or environmental permit.","evidenceIds":["e9","e13","e14"]},{"text":"The explanations, remarks and exceptions in the corresponding rubric of VLAREM I annex 1 as in force on 31 May 2015 apply correspondingly (Annex I footnote (4)); that historical text is not archived and was not read (UNKNOWN).","evidenceIds":["e18"]}],"timing":[{"text":"Transfer, closure, bankruptcy and every ten years (Annex I legend B). The legend itself sets no date.","evidenceIds":["e1","e2","e3","e4","e5","e19"]},{"text":"The operative schedule for operators of installations marked B in the Annex I 'Categorie' column is VLAREBO art. 61 (version from 23 February 2017): an orienting soil investigation at their own cost, a first time by the dates or within the periods of art. 61, 1°, a) to d), which depend on when operation began, and then periodically every ten years (2°). Full schedule: lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a.","evidenceIds":["e20","e21","e23","e22"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Repeated legend consolidated across five packages; not a classification of a particular business. The legend wording is identical in consolidated Annex I version 1356683 (from 1 April 2019). Category letters in column 8 of the current classification list (including A* and B*) are defined outside Annex I and are not covered.","LR5 improvement 2026-12-24: the record presented the B legend without its scope, extended it to 'the applicable classification list', and gave no operative schedule. Added from archived binding text: the Annex I heading and VLAREBO art. 21, first paragraph, 1° (operation begun before 1 June 2015) and 2° (column 8, not read), the five art. 21, second paragraph, exclusions with the DABM art. 5.1.1, 10° and 11° definitions, Annex I footnotes (1) and (4), and the VLAREBO art. 61 schedule (version 1310285) with a reference to lk-a2badaac-6b16-48dd-bb3f-1155f5c27e1a. Art. 21 is quoted in its version from 12 February 2024; earlier versions were not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1","e2","e3"],"note":"Start of the oldest archived Codex Vlaanderen versions of VLAREBO Annex I (rubrics 1, 26 and 50) that contain this legend. The same legend stands in the versions of 1 February 2016 and 1 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e

- inputSha256: `749d8cd933ebbd39e8fc9fc10a9568370f2b2dedf8866d4e2425a3d578d218d7`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (cited), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (context), flemish-vlarebo-2007/p-2af85cd190e3f6b0c045a78d (context), flemish-vlarebo-2007/p-09747c0604f598c2358fe659 (cited), flemish-vlarebo-2007/p-415691e1b0145691d7336cde (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e","kind":"deadline","title":"Soil Decree art. 154, § 1 (version from 20 August 2026), with art. 153 and art. 4, § 1: appeal to the Flemish Government against an OVAM decision within thirty days after notification, by registered letter or delivery against receipt, with a copy of the contested decision, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;"},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-a237270a7b9f6297d0ff84d7","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-09747c0604f598c2358fe659","versionId":"1553785","versionStart":"2026-12-06","quote":"Het beroep, vermeld in artikel 146 en 153 van het Bodemdecreet, wordt met een ter post aangetekende zending betekend of tegen ontvangstbewijs afgegeven aan de Vlaamse Regering, per adres van de juridische dienst."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-09747c0604f598c2358fe659","versionId":"1553785","versionStart":"2026-12-06","quote":"Bij het beroep, vermeld in artikel 153 van het Bodemdecreet, wordt, op straffe van niet-ontvankelijkheid, een afschrift van de bestreden beslissing gevoegd."}],"actor":{"text":"Any interested party (elke belanghebbende) lodging the non-suspensive appeal of art. 153 with the Flemish Government against an OVAM decision open to appeal under the Soil Decree, except in the cases for which arts. 146 to 152 lay down the appeal procedure.","evidenceIds":["e3"]},"action":{"text":"Lodge the appeal by registered letter or deliver it against receipt within thirty days after notification of the OVAM decision in accordance with the decree, and attach a copy of the contested decision, each on pain of inadmissibility (art. 154, § 1).","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Flemish Government may determine which other documents must be attached to the appeal, on pain of inadmissibility (art. 154, § 1, second paragraph). VLAREBO art. 211 (archived version 1553785, publisher start 6 December 2026) repeats only the copy requirement for the art. 153 appeal; whether any other implementing provision prescribes further documents was not searched and is unknown.","evidenceIds":["e2","e11"]},{"text":"VLAREBO art. 211, first paragraph (archived version 1553785, publisher start 6 December 2026): the appeal of Soil Decree art. 153 is served by registered post or delivered against receipt to the Flemish Government, at the address of its legal service. Earlier versions of art. 211 are not stated here.","evidenceIds":["e10"]},{"text":"Art. 4, § 2 allows notifications, communications and procedures under the decree and its implementing orders, as determined by the Flemish Government, to take place digitally under rules the Flemish Government sets; whether such rules provide a digital route for this appeal was not read and is unknown.","evidenceIds":["e9"]},{"text":"The appeal is non-suspensive ('niet-schorsend').","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. 153 does not apply to cases for which the appeal procedure of arts. 146 to 152 is laid down.","evidenceIds":["e3"]}],"timing":[{"text":"Thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e1"]},{"text":"Start of the term (art. 4, § 1, version from 1 April 2019, which applies to the terms in the decree unless a provision says otherwise; art. 154, § 1 sets no other start rule): where OVAM notified the decision by registered letter with acknowledgment of receipt, on the first day after the day the letter was offered at the addressee's domicile or registered or administrative seat (1°); by registered or ordinary letter, on the third working day after the day the letter was handed to the postal services, unless the addressee proves otherwise (2°); by delivery against receipt, on the day after the date of the receipt (3°); for a digital notification (art. 4, § 2) the start day is not set by art. 4, § 1 and is unknown.","evidenceIds":["e1","e4","e5","e6","e7"]},{"text":"End of the term (art. 4, § 1, last paragraph): it expires at midnight of its last day; if the last day is a Saturday, Sunday or legal holiday, it expires on the next working day.","evidenceIds":["e8"]}],"limitations":["Draft reading of archived Article 154. (Codex version 1548629; publisher start 2026-08-20T00:00:00, end 2999-12-31T00:00:00). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","LR5 improvement 2026-12-24: the record counted thirty days 'of notification', named the actor only as an 'appellant under article 153 regime', left the further-documents power unstated, gave no article in the title and ended with an instruction instead of a rule. Added from archived binding text: the art. 153 actor, scope, carve-out for arts. 146 to 152 and non-suspensive effect (version 1124492); the art. 4, § 1 start and expiry rules and the art. 4, § 2 digital route (version 1329939); the further-documents power; and VLAREBO art. 211 (version 1553785). Removed the instruction. 'Werkdag' is not defined in the passages read, and which notification mode OVAM uses is a fact of the notification.","Arts. 153 and 154 have future versions (Codex 1429133 and 1429134, publisher start 3000-01-01) whose archived text is only '...'; their commencement and content are unknown and they are not presented as current law. Art. 154, § 2 (admissibility notice within fourteen days) is not recorded here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 154 of the Soil Decree, the latest version start among the quoted Soil Decree passages; the VLAREBO art. 211 wording quoted in the conditions is in its version from 6 December 2026. The quoted § 1 may already have applied before this date: according to art. 59 of the amending decree of 26 June 2026 (Gazette 10 August 2026), read in Codex Vlaanderen on 24 December 2026 but not archived, this version changed only § 2. The earlier versions are not archived, so an earlier start is not proven here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date is fixed. The archive shows that the quoted version of art. 154 ends on a date that the Flemish Government still has to set (publisher's placeholder 31 December 2999); the future versions of arts. 153 to 155 in the archive, without a start date, show only '...'; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8aed5ca7-a4a7-4f40-9038-14a2bbbfd523

- inputSha256: `31b46c2b27e98c37963e41dbf2aa356d77aea9dab4e91594d0c8ada2fa299cf7`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-6ed354665db872aa68bd3505 (context), ghent-parking-annual-permit-regulation-2018/p-a301c20102e6ea7068ee8858 (cited), ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8aed5ca7-a4a7-4f40-9038-14a2bbbfd523","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, § 1, first paragraph, first sentence: the annual authorisation may be used only for the own business activities of the company that holds it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de\nonderneming die er de houder van is."}],"actor":{"text":"The company that holds the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Uses the annual authorisation only for its own business activities.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The second sentence of the same paragraph (a holder that uses subcontractors stays directly liable towards the City of Ghent for compliance with the regulation) is recorded in lk-a1ca2393-2fee-482d-bdc4-2c9469abea28.","The sticker rules of art. 5, § 6 are in lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221; its second sentence allows third parties to use the 'Jaartoelating' sticker only in the context of subcontracting on behalf of the holder, in accordance with art. 5, § 1.","LR5 improvement 2026-12-24: split from lk-1de6a659-0dad-43f1-853c-ab6890f0535a, which the final review claude-w25-rev-b (package lp-23a26cd27e55c1884bf26240) found joined two separately amendable rules of art. 5, § 1, first paragraph (the own-business use restriction and the holder's direct liability when it uses subcontractors) with different triggers; this record states one of them from the archived text. The original keeps its text and history.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1de6a659-0dad-43f1-853c-ab6890f0535a","evidenceIds":["e1"],"note":"Atomic successor: own business use only (art. 5, § 1, first paragraph, first sentence)."}]}
```

## lk-a1ca2393-2fee-482d-bdc4-2c9469abea28

- inputSha256: `c9ee1ee5ca0b2c90d5b6a96d3df9aa7eca92c3a6a572d52bbb85eb7e71e1409a`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-6ed354665db872aa68bd3505 (context), ghent-parking-annual-permit-regulation-2018/p-a301c20102e6ea7068ee8858 (cited), ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1ca2393-2fee-482d-bdc4-2c9469abea28","kind":"reference","title":"Ghent parking annual authorisation (2018), art. 5, § 1, first paragraph, second sentence: a holder of the annual authorisation that uses subcontractors stays directly liable towards the City of Ghent for compliance with the regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"Indien de houder van de jaartoelating beroep doet op\nonderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de\nnaleving van dit reglement."}],"actor":{"text":"The holder of the annual authorisation that uses subcontractors.","evidenceIds":["e1"]},"action":{"text":"Remains directly liable towards the City of Ghent for compliance with the regulation.","evidenceIds":["e1"]},"conditions":[{"text":"The holder of the annual authorisation uses subcontractors.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","Kind reference: the record states a liability rule, not a separate duty to act; the paragraph states no sanction of its own (measures and sanctions for breaches of the regulation are in art. 7).","The first sentence of the same paragraph (use only for the holder's own business activities) is recorded in lk-8aed5ca7-a4a7-4f40-9038-14a2bbbfd523.","The sticker rules of art. 5, § 6 are in lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221; its second sentence allows third parties to use the 'Jaartoelating' sticker only in the context of subcontracting on behalf of the holder, in accordance with art. 5, § 1.","LR5 improvement 2026-12-24: split from lk-1de6a659-0dad-43f1-853c-ab6890f0535a, which the final review claude-w25-rev-b (package lp-23a26cd27e55c1884bf26240) found joined two separately amendable rules of art. 5, § 1, first paragraph (the own-business use restriction and the holder's direct liability when it uses subcontractors) with different triggers; this record states one of them from the archived text. The original keeps its text and history.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1de6a659-0dad-43f1-853c-ab6890f0535a","evidenceIds":["e1"],"note":"Atomic successor: holder's direct liability when it uses subcontractors (art. 5, § 1, first paragraph, second sentence)."}]}
```

## lk-cc9edbf6-3bd6-49bb-8dbb-ae20f6d864d3

- inputSha256: `896f406359a85e495843aa8a5b7e46216148b5aad2e6d7f1bad8aa0e6fa6ed77`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc9edbf6-3bd6-49bb-8dbb-ae20f6d864d3","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (hindrance-reduction measures and accessibility): access to private property is guaranteed: homes and shops stay permanently accessible for pedestrians, for which the trench is filled or bridged with a pedestrian bridge with side supports","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten\npermanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd\nmet een personenbruggetje voorzien van zijdelingse steunen;"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering\nvan hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te\nvoorzien.\nHierbij moet rekening gehouden worden met o.a. volgende maatregelen :"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, which commit to limit hindrance in carrying out their works.","evidenceIds":["e2"]},"action":{"text":"Keep homes and shops permanently accessible for pedestrians by filling the trench or bridging it with a pedestrian bridge with side supports.","evidenceIds":["e1"]},"conditions":[{"text":"Access to private property is guaranteed: homes and shops stay permanently accessible for pedestrians; for this the trench is filled or bridged with a pedestrian bridge with side supports.","evidenceIds":["e1"]},{"text":"This is one of the measures to be taken into account under the commitment of the City and the clients to limit hindrance as far as possible.","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e3"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 introduces this point as a measure that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients. The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Art. 34.1 lets the City's contact person and the utility company or client agree an exception to 'these provisions' for technical reasons; in the archived PDF that paragraph is indented under the bullet on weekends and holiday periods (lk-47ab3252-091d-46b8-bb12-eb59596a0fa5), and whether it also covers this measure is not stated.","Art. 66, § 4 (chapter III, whose commencement date is unknown) requires art. 34 to be strictly observed also for works under an annual authorisation (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","The separate art. 34.1 bullet on an intact and protected footpath along the route is in lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa.","LR5 improvement 2026-12-24: split from lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f, which four blind Opus reviews (claude-w25-rev-a and -b, packages lp-6119fd8023b88a8552bedb3b and lp-9f3200f2906e7d1529ee4771, f1 ATOMICITY MAJOR) found joined two separately listed bullets of art. 34.1; this record holds the bullet on access to private property. Quotations re-read against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a27352bc-4ed5-40c3-b5f1-66b3ab6f479f","evidenceIds":["e1"],"note":"Atomic successor: the art. 34.1 bullet on access to private property (homes and shops permanently accessible for pedestrians)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-6c1e0f77a7e8085b245b8288 (context by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa, lk-cc9edbf6-3bd6-49bb-8dbb-ae20f6d864d3)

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

### ghent-infrastructure-works-regulation-2021 p-011d392986bdc83267611a47 (cited by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa, lk-cc9edbf6-3bd6-49bb-8dbb-ae20f6d864d3)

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

### ghent-infrastructure-works-regulation-2021 p-11fb3f72bd9ff76763bc360c (cited by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa, lk-cc9edbf6-3bd6-49bb-8dbb-ae20f6d864d3)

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

### ghent-infrastructure-works-regulation-2021 p-89bbb28ec197e9f88cdaf21e (context by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa)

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

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa, lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94, lk-cc9edbf6-3bd6-49bb-8dbb-ae20f6d864d3)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa, lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94, lk-cc9edbf6-3bd6-49bb-8dbb-ae20f6d864d3)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-054c421f-158e-4e2a-b1cf-c5b499fb56fa, lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94, lk-cc9edbf6-3bd6-49bb-8dbb-ae20f6d864d3)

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

### ghent-infrastructure-works-regulation-2021 p-75986075d44efe85382a5c99 (context by lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
Artikel 37. Opbraak en herstel
Aanvullende bepaling Stad Gent
Wegmarkeringen moeten steeds hersteld worden in hun oorspronkelijke staat en kleur, tenzij anders bepaald
door de Stad Gent.
37.1. Algemeen
De werken worden uitgevoerd overeenkomstig het SB 250.
Het (nuts)bedrijf / de opdrachtgever herstelt de werkzone volgens de regels van de kunst en met
oorspronkelijke materialen. Alleen onbeschadigde materialen mogen hergebruikt worden.
Verhardingen in herbruikbare materialen ( tegels, straatstenen, ...) alsook aanhorigheden van de
wegen (boordstenen, rioolkolken, deksels, straatgoten, trottoirbanden...) worden zeer omzichtig
opgebroken, gereinigd en gesorteerd.
Als de sleuf zich juist naast de boordsteen bevindt en de boordsteen komt vrij te staan, dan kan de
Stad Gent verplichten dat het (nuts)bedrijf / de opdrachtgever deze opnieuw plaatst waarbij de
straatgoten en trottoirbanden voor het herplaatsen volledig gezuiverd worden.
Verhardingen in beton en bitumineuze verhardingen worden steeds over de volledige dikte ingezaagd
alvorens te worden opgebroken. Bitumineuze verhardingen mogen niet hergebruikt worden, ook niet
voor tijdelijk herstel. Het herplaatsen van uitgesneden asfaltplakken of gebruik van koud asfalt is niet
toegestaan.
Bij plaatsing van een leiding in het fiets- en/of voetpad (met uitzondering van monoliete
verhardingen) gebeurt de herstelling over een breedte gelijk aan de sleufbreedte. Het nutsbedrijf /
```

### ghent-infrastructure-works-regulation-2021 p-cce4afbed54507ca931e0766 (cited by lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
opdrachtgever is tevens verantwoordelijk voor het resultaat van het herstel naast de sleuf (30 cm
links van de sleuf en 30 cm rechts van de sleuf). Bij monoliete verhardingen gebeurt de herstelling
zoals bepaald in het SB 250.
Als de Stad Gent een werk toelaat in de sperperiode van 5 jaar, dan kan ze bijkomende voorwaarden
opleggen over het herstel om te vermijden dat het herstel in de bovenbouw zichtbaar is. De Stad
Gent schrijft deze voorwaarde in, in haar antwoord*** op de vraag* voor het werk.
Reglement over infrastructuur- en nutswerken in Gent - pag 35 van 56
Herstel van werken categorie 3, in opdracht van het nutsbedrijf of derde opdrachtgever (andere dan
de Stad Gent), mag alleen nog uitgevoerd worden door personen met een geldig certificaat van de
opleiding ‘herstel standaardbestrating puntwerken’.
37.2. Voorlopige herstelling
De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet
onmiddellijk (binnen de vijf werkdagen) definitief kan herstellen of als het definitief herstel wordt
uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals
bepaald in art. 34.1 inzake minder hinder en toegankelijkheid of indien gevraagd door specifieke
omstandigheden.
De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever.
Als voorlopig herstel van toepassing is aan het einde van het werk in de sleuf/put, dan wordt het
voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij
gemotiveerd en mits bijzondere omstandigheden).
```

### ghent-infrastructure-works-regulation-2021 p-9de581a0ae088f528ecc8275 (cited by lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
De Stad Gent kan voorwaarden stellen over de termijn tussen voorlopig herstel en definitief herstel.
Voor zover de Stad Gent geen opdrachtgever is van het definitief herstel. De periode tussen voorlopig
herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is
bepaald in art. 37.4.
Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en
verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant
tot de bovenkant van de fundering. Daarop komen kleinschalige materialen/magere beton/asfalt op
hetzelfde niveau van de bestrating. In verband met de uitvoeringsmethoden van voorlopig herstel
kan de Stad Gent steeds specifieke afspraken maken met de opdrachtgever.
37.3. Definitief herstel door de opdrachtgever en verplichting tot verbeterd herstel
Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein
onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen
kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden
verlengd.
De Stad Gent kan bij elk werk dat slecht hersteld is de opdrachtgever verplichten om het herstel te
verbeteren of te herdoen
Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan
de opdrachtgever. Dit geldt tevens als formele ingebrekestelling.
Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij
anders overeengekomen. Mits grondige motivatie (bijvoorbeeld weersomstandigheden) kan de
```

### ghent-infrastructure-works-regulation-2021 p-7838b0f4d7fb1ee176e188a5 (context by lk-142349a7-f649-4c7d-95d8-fbec4bfdbf3b, lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
opdrachtgever afwijking van deze termijn aanvragen.
Ter controle kan de Stad Gent proeven zoals voorzien in het SB 250 eisen ten laste van de
opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt
er ter plaatse gegaan.
Als het ‘verbeterd’ herstel door de opdrachtgever opnieuw slecht is uitgevoerd of als het
nieuwe/verbeterde herstel niet is uitgevoerd binnen de door de Stad Gent opgelegde termijn, dan
kan de Stad Gent de opdrachtgever opnieuw verplichten tot verbeterd herstel volgens de procedure
zoals beschreven in dit artikel. Dan kan de Stad Gent er ook voor kiezen om ambtshalve te herstellen
ten laste van de opdrachtgever zoals beschreven in art. 37.5.
Reglement over infrastructuur- en nutswerken in Gent - pag 36 van 56
37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever
Als bovenbouw omwille van werken door een andere opdrachtgever hersteld moet worden, dan kan
de Stad Gent er zelf voor kiezen om opdracht te geven voor het herstel en om de kosten door te
rekenen aan die opdrachtgever in onderstaande gevallen:
• Bij werken van categorie 1, 2 en specifieke werken in de sperperiode van 5 jaar
• Bij werken in specifieke materialen/bestratingen waarvan de Stad Gent in de algemene toelating
voor werken of bij de vraag* voor een werk gemotiveerd heeft aangegeven dat er voorafgaand
aan de werken afspraken moeten gemaakt worden over gespecialiseerd herstel
• Bij werken van categorie 3 en bij dringende werken in bovenstaande twee situaties, zodra
sperperiodes en zones met specifieke materialen/bestratingen in GIPOD kunnen ingegeven
```

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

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

### ghent-infrastructure-works-regulation-2021 p-134b1838ea9ecbd9fb564b8e (cited by lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

```text
Artikel 59. Werkdag
Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen.
```

### ghent-infrastructure-works-regulation-2021 p-8e86c0e097e2b8cdcac8be20 (context by lk-1440b336-4c98-4d92-9432-6f55e2fdef94)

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

### flemish-vlarebo-2007 p-173acca20b88f796baccbcc9 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Van de ontvangsten van de bronretributie voor het bodemattest wordt 25 % toegewezen aan het Bodembeschermingsfonds, vermeld in artikel 17 van het decreet van 19 december 2003 houdende bepalingen tot begeleiding van de begroting 2004.
```

### flemish-vlarebo-2007 p-9aff58caeb21fa7f9a20e3b5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1. Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.) B
1.2. Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg A
1.3. Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt B
1.4. Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer B
1.5. Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-b2f2d146a4f31e42005d325c (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 3. AFVALWATER EN KOELWATER
3.6. Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3. voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2° van meer dan 5 m3/h tot en met 50 m3/h A
3° van meer dan 50 m3/h B
4. voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3° met een capaciteit van 500 tot 100.000 inwonerequivalenten O
4° met een capaciteit van 100.000 inwonerequivalenten of meer A
6. onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer A
7. Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013 A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c5b42a6464c57174be2f1e1a (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 24. LABORATORIA (al dan niet geïntegreerd in een elders ingedeelde inrichting)
24.1. Laboratoria die enige biologische of scheikundige, minerale of organische bedrijvigheid uitoefenen met het oog op opzoekingen, proeven, analyses, toepassing of ontwikkeling van producten, kwaliteitscontrole op producten, of met een didactisch doel, die door hun afvalwater een hoeveelheid gevaarlijke stoffen lozen per maand en per stof die opgenomen is in lijst I van bijlage 2C:
2° meer dan 1 kg O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3f004aeb39bfb58c61f35c55 (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 26. LIJMEN EN NIET VOOR CONSUMPTIE BESTEMDE GELATINE
26.1. Inrichtingen voor het bereiden van lijmen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
26.2. Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 10 ton A
26.3. Inrichtingen voor de productie van gelatine en osseïne met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
```

### flemish-vlarebo-2007 p-0630d709cc90f4b2dcd70c12 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c34d266a7e5381b38b2e41d3 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 48. ZEEHAVENGEBIEDEN EN HAVENS
48.1. Doorvoeropslagplaatsen gelegen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. IMDG (International Maritime Dangerous Goods Code)-goederen
1° Opslagplaatsen voor IMDG-goederen, waaronder gevaarlijke stoffen als bedoeld in bijlage 6 (delen I en II) bij titel I van het VLAREM, in minimale hoeveelheden:
a) zoals vermeld in kolom 2 van deze bijlage 6 (opslagplaatsen waarop artikel 7, § 1 van titel I van het VLAREM van toepassing is) A
b) zoals vermeld in kolom 3 van deze bijlage 6 (VR-plichtige opslagplaats overeenkomstig artikel 7, § 3 van titel I van het VLAREM) A
2° Overige opslagplaatsen voor IMDG-goederen A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-92db4e3b25536d257e3fc1bf (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 50. ZOUT (strooizout)
50. Opslagplaatsen van strooizout, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 20 ton A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-99e973e7180e48e80a4900cf (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 52. LOZINGEN IN GRONDWATER
52.1 Binnen de waterwingebieden en beschermingszones
52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
52.1.2. Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II A
52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-366465094661da4f7f0ee603 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
7.14. De productie van roet waarbij organische stoffen zoals olie, teer en kraak- en destillatieresiduen worden verkoold, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7e9f1b78f2384d2661ac935a (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 16. GASSEN
16.1. De productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
b) Overige (dan gasrafinaderijen), met een productiecapaciteit van:
3° meer dan 100 Nm³/h B, I
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-375d342eac61bc2b67b183df (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 20. INDUSTRIËLE INRICHTINGEN DIE BEHOREN TOT BIJZONDERE CATEGORIEËN
20.1. Energie-industrie (zie ook rubriek 6)
20.1.1. De productie van cokes B, I
20.1.2. Het raffineren van ruwe aardolie
(Zie ook rubriek 1.1.) B
20.1.3. Het vergassen of vloeibaar maken van:
a) steenkool B, I
b) andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer B, I
20.1.4. Installaties voor het produceren van vaste brandstoffen:
20.1.4.1 industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1° 1.000 ton tot en met 10.000 ton A
2° meer dan 10.000 ton B
20.1.4.2 steenkoolwalserijen met een capaciteit van 1 ton per uur of meer; B
20.1.4.3 installaties voor de fabricage van steenkoolproducten en vaste rookvrije brandstof. B
20.2. Productie en omzetting van metalen
```

### flemish-vlarebo-2007 p-fb88e9b70b7dcae07a2b9cdb (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m3 O
```

### flemish-vlarebo-2007 p-0487c96fb04a101414e9eba5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 29. METALEN (zie ook rubriek 20.2)
29.1. Ertsen:
29.1.1. Niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A, I
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A, I
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B, I
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B, I
29.1.2. Inrichtingen voor de opslag of overslag van ertsen, met uitzondering van die, vermeld in rubriek 48, met een oppervlakte van:
1° 1 tot en met 10 ha A
2° meer dan 10 ha A
29.2. De verwerking van ferro-metalen:
29.2.1. Walserijen
1° warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur B
```

### flemish-vlarebo-2007 p-9581318fe12441d83273fc80 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
2° overige walserijen B
29.2.2. Staaldraadtrekkerijen B
29.3. Non-ferrometalen:
29.3.1. Walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
29.4. Metaalgieterijen en metaalpoeders:
29.4.1. Gieterijen
Met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a) 1 dm3 tot en met 1 m3 A
b) meer dan 1 m3 B
29.4.2. Metaalpoeders (inrichtingen voor het vervaardigen van) B, I
29.4.3. Inrichtingen voor het vervaardigen van metaaloxiden B, I
29.5. Metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.2. Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-soil-decree-2006 p-f5d0c1bcb437888ef9852571 (context by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
§ 4. De uitspraak wordt op de wijze, vastgesteld krachtens artikel 51, bekendgemaakt.
```

### flemish-soil-decree-2006 p-e354834b6aef262b42c395a0 (cited by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet.
Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-947cea77898d49958aee24c6 (context by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikelen 126 en 127, beroep indienen bij de Vlaamse Regering overeenkomstig artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-79fe547ed71c75817acf51e2 (cited by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend.
```

### flemish-soil-decree-2006 p-60d959765e9fd812090cc1a8 (context by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
Bodemsaneringswerken worden uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden en de termijn vermeld in het conformiteitsattest en de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure worden de bodemsaneringswerken uitgevoerd volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (context by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (cited by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-0d1572ded0d328df61e44ef8 (context by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant, vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1 : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker werden vrijgesteld van de verplichting op grond van artikel 12, § 1 : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
Als de zelfstandige saneringsplicht, vermeld in artikel 9, niet onverwijld wordt uitgevoerd, kan de OVAM de saneringsplichtige, vermeld in het eerste lid, wijzen op zijn zelfstandige saneringsplicht en hierbij de termijn bepalen waarbinnen het beschrijvend bodemonderzoek of de bodemsanering wordt uitgevoerd. Alle belanghebbenden kunnen tegen deze beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-vlarebo-2007 p-2af85cd190e3f6b0c045a78d (context by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
De OVAM stelt de verdeelsleutel voor de (pre)financiering van de kosten van de bodemsanering van de waterbodem en van de gronden die verontreinigd zijn door de verspreiding van de verontreiniging van de waterbodem of het oppervlaktewater naar alle redelijkheid vast op basis van de beschikbare gegevens in de beslissing, vermeld in artikel 126 van het Bodemdecreet.
Na de conformverklaring van het bodemsaneringsproject kan de OVAM op basis van nieuwe gegevens uit het bodemsaneringsproject naar alle redelijkheid een nieuwe verdeelsleutel vaststellen voor de kosten van de bodemsaneringswerken en het eindevaluatieonderzoek.
Na de eindverklaring over de bodemsaneringswerken kan de OVAM op basis van nieuwe gegevens uit de bodemsaneringswerken of het eindevaluatieonderzoek naar alle redelijkheid een nieuwe verdeelsleutel vaststellen voor de kosten van de bodemsaneringswerken en het eindevaluatieonderzoek.
```

### flemish-vlarebo-2007 p-09747c0604f598c2358fe659 (cited by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
Het beroep, vermeld in artikel 146 en 153 van het Bodemdecreet, wordt met een ter post aangetekende zending betekend of tegen ontvangstbewijs afgegeven aan de Vlaamse Regering, per adres van de juridische dienst.
Bij het beroep, vermeld in artikel 153 van het Bodemdecreet, wordt, op straffe van niet-ontvankelijkheid, een afschrift van de bestreden beslissing gevoegd.
```

### flemish-vlarebo-2007 p-415691e1b0145691d7336cde (context by lk-8603465a-f175-4e81-b8b9-2d50b11ccd7e)

```text
De juridische dienst onderzoekt de ontvankelijkheid van het beroep.
Als de juridische dienst van oordeel is dat het beroep onontvankelijk is, deelt het hoofd van de juridische dienst die beslissing mee aan de indiener van het beroep en de OVAM.
Als de juridische dienst van oordeel is dat het beroep ontvankelijk is, deelt ze die beslissing mee aan de indiener van het beroep, de OVAM en de volgende personen :
1° als het gaat om een beroep als vermeld in artikel 146 van het Bodemdecreet, dat schorsend is : de personen, vermeld in artikel 88, § 2, van dit besluit;
2° in de andere gevallen :
a) de plichtige, vermeld in artikel 11 of 22 van het Bodemdecreet;
b) de opdrachtgever van het beschrijvend bodemonderzoek, het oriënterende en beschrijvend bodemonderzoek, het bodemsaneringsproject, het beperkt bodemsaneringsproject of het waterbodemonderzoek waarop het beroep betrekking heeft.
```

### ghent-parking-annual-permit-regulation-2018 p-6ed354665db872aa68bd3505 (context by lk-8aed5ca7-a4a7-4f40-9038-14a2bbbfd523, lk-a1ca2393-2fee-482d-bdc4-2c9469abea28)

```text
Artikel 5. Gebruiksvoorwaarden
```

### ghent-parking-annual-permit-regulation-2018 p-a301c20102e6ea7068ee8858 (cited by lk-8aed5ca7-a4a7-4f40-9038-14a2bbbfd523, lk-a1ca2393-2fee-482d-bdc4-2c9469abea28)

```text
§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de
onderneming die er de houder van is. Indien de houder van de jaartoelating beroep doet op
onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de
naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van
melding overeenkomstig artikel 5,§3.
```

### ghent-parking-annual-permit-regulation-2018 p-c63309678f8ba7539302fb9f (context by lk-8aed5ca7-a4a7-4f40-9038-14a2bbbfd523, lk-a1ca2393-2fee-482d-bdc4-2c9469abea28)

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

