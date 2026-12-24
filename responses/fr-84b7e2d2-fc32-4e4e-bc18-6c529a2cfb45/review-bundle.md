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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 }
]
```

## lk-3d2c5162-86eb-450c-995f-258212ce65ef

- inputSha256: `f8e4a5d8b9a006e5729b63f3f4d4f14ff978e5c936e4696b9e9d34b44451d628`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-e0d77b090b8c33697bdc9024 (context), royal-decree-2001-01-25/p-2ac04420af2993712dc95de3 (cited), royal-decree-2001-01-25/p-f519b86564715c10bccb4358 (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d2c5162-86eb-450c-995f-258212ce65ef","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 3 (applied by contractors under art. 50): on temporary or mobile construction sites, escape routes and emergency exits are free of obstacles and lead by the shortest way to a safe zone; all workplaces can be evacuated quickly and as safely as possible; their number, distribution and size depend on the site and the maximum number of persons present; specific escape routes and exits are durably marked under the safety-signs rules; escape routes, exits and the traffic routes and doors leading to them are kept free so they can be used at all times; and where lighting is needed they have safety lighting of sufficient intensity if the power fails","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"3. a. Vluchtroutes en nooduitgangen dienen vrij te zijn van obstakels en via de kortste weg naar een"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"veiligheidszone te voeren."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"3. b. Bij gevaar moeten alle werkplekken snel en onder maximale veiligheidsomstandigheden kunnen worden"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"3. c. Het aantal, de verdeling en de afmetingen van de vluchtroutes en uitgangen zijn afhankelijk van de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"bestemming, de outillage en de afmetingen van de bouwplaats en de ruimten alsmede van het maximale aantal"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"3. d. De specifieke vluchtroutes en nooduitgangen dienen gemarkeerd te zijn in overeenstemming met de"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"Deze markering dient duurzaam te zijn en op daarvoor in aanmerking komende plaatsen te worden"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"3. e. De vluchtroutes en nooduitgangen alsmede de verkeersroutes en de deuren die daarop uitkomen dienen"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"vrij te zijn van obstakels zodat ze te allen tijde zonder belemmeringen kunnen worden gebruikt."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"3. f. Vluchtroutes en nooduitgangen waar verlichting noodzakelijk is, dienen te worden voorzien van een"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"veiligheidsverlichting die bij het uitvallen van de elektrische stroom voldoende lichtsterkte bezit."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites within the scope of the royal decree: art. 50 has them apply the rules of annex III, to the extent that no specific or stricter rules adopted under the Welfare Act exist.","evidenceIds":["e12"]},"action":{"text":"Keep escape routes and emergency exits free of obstacles and leading by the shortest way to a safe zone (3 a), so that in danger all workplaces can be evacuated quickly and under maximum safety (3 b); keep the escape routes, emergency exits and the traffic routes and doors that lead to them free of obstacles so they can be used without hindrance at all times (3 e).","evidenceIds":["e1","e2","e3","e8","e9"]},"conditions":[{"text":"The number, distribution and dimensions of escape routes and exits depend on the use, equipment and dimensions of the site and the rooms and on the maximum number of persons who may be present (3 c); the text sets no figures.","evidenceIds":["e4","e5"]},{"text":"Specific escape routes and emergency exits are marked in accordance with the rules on safety or health signs at work; the marking is durable and placed at appropriate points (3 d).","evidenceIds":["e6","e7"]},{"text":"Only where lighting is necessary: escape routes and emergency exits have safety lighting of sufficient intensity in case of power failure (3 f).","evidenceIds":["e10","e11"]}],"limitations":["Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. The index labels annex III mechanically as 'Art. 72'; the annex and item named in the title are the real ones.","Annex III applies as a minimum set, without prejudice to specific or stricter rules adopted under the Act of 4 August 1996 (art. 50). The 2017 Codex on well-being at work does not replace it for these sites: Codex title III.1 on workplaces states that it does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°; wellbeing-at-work-code-2017 passage p-aa0e03bae59da47b0a11d80b). Other Codex titles (for example on safety signs, which items 3 d and 4 c refer to) were not read for this proposition.","Not triggered: item 3 f does not require safety lighting on a route or exit where lighting is not necessary (for example an open-air site worked only in daylight); whether lighting is necessary is a fact the text leaves to the site. Item 3 c gives no number or size of routes.","For Flie: these are physical site conditions, not records. Flie could at most offer an optional site checklist or a photo note for the office; it must not present a completed checklist as compliance.","LR5 improvement 2026-12-11: split from the compound record lk-0fb3477e-1155-485b-aac4-057b328f258f, which two independent reviews found joined four independently amendable annex III part A items (3 to 6) and stored items 4 to 6 as conditions of the escape-route duty. This record states item 3 (escape routes and emergency exits, sub-items a to f) only, with all its sub-items as they read in the archived text; the original keeps its text, evidence and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0fb3477e-1155-485b-aac4-057b328f258f","evidenceIds":["e1"],"note":"Atomic successor for annex III part A item 3 (escape routes and emergency exits), which the original stated as its action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b

- inputSha256: `bfff71bb99784a55a2020d544a0cfaeddbe3207a7e0e97b78c1404aa54d22d1d`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (cited), royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (cited), royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 4: workers are protected collectively against falling objects where technically possible; materials and equipment are placed or stacked so they cannot collapse, shift, fall over or tip; where necessary, covered passageways are provided or access to danger zones is made impossible; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"De werknemers moeten, wanneer dat technisch mogelijk is, als groep met algemene middelen tegen vallende"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"voorwerpen worden beschermd."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"Materialen en uitrusting moeten zodanig worden geplaatst of gestapeld dat zij niet kunnen instorten,"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"verschuiven, omvallen of kantelen."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"Zo nodig moet er op de bouwplaats in overdekte doorgangen worden voorzien of moet de toegang tot"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e6"]},"action":{"text":"Protect workers as a group with collective means against falling objects, where technically possible; place or stack materials and equipment so that they cannot collapse, shift, fall over or tip; where necessary, provide covered passageways on the site or make access to danger zones impossible.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e8"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-446a018b-a18f-4226-8710-36430a02d400, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 4 (falling objects) only, with the qualifier 'where technically possible' that the original title dropped; the stacking and covered-passage sentences were added. The original keeps its text and history.","Related, more detailed Codex rules on temporary work at height exist in other records and were not compared item by item: art. IV.5-2 (lk-f07901f4-cd33-49ca-a4f6-964a92526589), annex IX.1-2 on collective protection where the fall exceeds 2 m (lk-42f4a2af-009f-456c-91d1-776784daf316), art. IV.5-5 on ladders (lk-ad345cba-c673-4882-a729-e21f08709886), arts. IV.5-8 and IV.5-10 (lk-7ad136b6-121c-47f0-b4af-8f47782e0f1e), art. IV.5-11 (lk-487c535e-9dba-4308-a985-84e8373f5404), art. IV.5-13 (lk-8b8bc9ce-b8a8-48f9-ae12-21b2b6e63efc) and art. IV.5-15 (lk-1bd810b9-2e18-4806-bb5e-09238ad94274). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","For Flie: no worker-screen feature follows from this item; a site checklist, if any, is the company's own record and not proof of compliance.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-446a018b-a18f-4226-8710-36430a02d400","evidenceIds":["e1"],"note":"Atomic successor: annex III part B section II item 4 (falling objects)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3

- inputSha256: `909a70caed4351f3a647bc3c67d8aa3e8ac9cb670c626d8fb146cf6ecd735fb9`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (context), royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (cited), royal-decree-2001-01-25/p-458f8b9a502300f9070207db (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 8: all vehicles and earth-moving and material-handling machines are properly designed and constructed with regard to ergonomics, kept in good repair and used correctly; their drivers and operators are specially trained; precautions prevent them from falling into excavations or water; and earth-moving and material-handling machines have a structure that protects the driver from being crushed if the machine overturns and against falling objects; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"8. a. Alle voertuigen en grondverzet- en materiaalverladingsmachines moeten :"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"2° in een goede staat van onderhoud zijn;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"3° op de juiste wijze worden gebruikt."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"8. b. De bestuurders en bedieners van voertuigen en machines voor grondverzetwerkzaamheden en"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"materiaalverlading moeten hiervoor speciaal zijn opgeleid."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"8. c. Er moeten voorzorgsmaatregelen worden getroffen om te voorkomen dat voertuigen of machines voor"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"grondverzetwerkzaamheden en materiaalverlading in uitgravingen of in het water terechtkomen."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"8. d. Evenwel moeten grondverzet- en materiaalverladingsmachines voorzien zijn van een constructie die moet"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"voorkomen dat de bestuurder, ingeval de machine omslaat, wordt verpletterd en die bescherming biedt tegen"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e11"]},"action":{"text":"Ensure all vehicles and earth-moving and material-handling machines are properly designed and constructed, taking ergonomic principles into account as far as possible, kept in good repair and used correctly (8 a); that their drivers and operators are specially trained (8 b); that precautions prevent them from falling into excavations or water (8 c); and that earth-moving and material-handling machines have a structure protecting the driver against being crushed if the machine overturns and against falling objects (8 d).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e13"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e11","e12"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-4224cb67-7f34-433c-818a-c6641a561c62, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 8 (vehicles and earth-moving and material-handling machines) only, which the original recorded as a condition of the lifting-appliance duty; item 8 a was added. The original keeps its text and history.","The content of the special training (8 b) is not set in this item; operator certificates under sector rules were not read here. Codex book IV on work equipment was not compared item by item; whether it holds specific or stricter provisions displacing this item under art. 50 is not determined here.","For Flie: an operator-training record per worker (for example excavator or forklift) could support planning; Flie can warn the office when an assigned operator has no recorded training, but must not block assignment or check-in on it.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4224cb67-7f34-433c-818a-c6641a561c62","evidenceIds":["e5","e6","e7","e10"],"note":"Atomic successor: annex III part B section II item 8 (vehicles and earth-moving and material-handling machines)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6ed26500-df8b-4164-a5b5-24e739f8fb77

- inputSha256: `454d5fb75ad04b10f59106763ab29c7343d67d038370197c35c7529b3746c7df`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (cited), royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ed26500-df8b-4164-a5b5-24e739f8fb77","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 5: falls from height are prevented physically, in particular by sturdy, high enough guardrails with at least a toe board, a handrail and an intermediate rail or equivalent; work at height is in principle done only with suitable equipment and collective protection such as guardrails, platforms and safety nets, and where the nature of the work excludes such equipment, suitable means of access and a harness or other anchored safety devices are used; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"5. a. Het vallen van een hoogte moet materieel worden voorkomen door met name stevige leuningen die hoog"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"genoeg zijn en ten minste een kantplank, een handleuning en een tussenregel of een andere gelijkwaardige"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"5. b. Werkzaamheden op een hoogte mogen in beginsel alleen worden uitgevoerd met behulp van adequate"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"uitrustingen en algemene beschermingsmiddelen zoals leuningen, platforms en vangnetten."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"Indien het gebruik van dergelijke uitrustingen is uitgesloten op grond van de aard van de werkzaamheden, dient"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"te worden voorzien in passende toegangsmiddelen en gebruik te worden gemaakt van een hangtuig of andere"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e7"]},"action":{"text":"Prevent falls from height physically, in particular with sturdy guardrails that are high enough and have at least a toe board, a handrail and an intermediate rail or an equivalent alternative (5 a); carry out work at height in principle only with suitable equipment and collective protection such as guardrails, platforms and safety nets (5 b).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e9"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e7","e8"]},{"text":"Only where the nature of the work excludes such equipment: provide suitable means of access and use a harness or other anchored safety devices (5 b).","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-446a018b-a18f-4226-8710-36430a02d400, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 5 (falls from height) only; the principle of 5 b was added. The original keeps its text and history.","Item 5 sets no height threshold or rail dimensions; the Codex annex IX.1-2 record names a fall of more than 2 m and rail heights, which were not compared with this item here.","Related, more detailed Codex rules on temporary work at height exist in other records and were not compared item by item: art. IV.5-2 (lk-f07901f4-cd33-49ca-a4f6-964a92526589), annex IX.1-2 on collective protection where the fall exceeds 2 m (lk-42f4a2af-009f-456c-91d1-776784daf316), art. IV.5-5 on ladders (lk-ad345cba-c673-4882-a729-e21f08709886), arts. IV.5-8 and IV.5-10 (lk-7ad136b6-121c-47f0-b4af-8f47782e0f1e), art. IV.5-11 (lk-487c535e-9dba-4308-a985-84e8373f5404), art. IV.5-13 (lk-8b8bc9ce-b8a8-48f9-ae12-21b2b6e63efc) and art. IV.5-15 (lk-1bd810b9-2e18-4806-bb5e-09238ad94274). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-446a018b-a18f-4226-8710-36430a02d400","evidenceIds":["e1","e2","e5"],"note":"Atomic successor: annex III part B section II item 5 (falls from height)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8dcff235-8ee2-4f57-932c-2ced0eb49188

- inputSha256: `bef7c5426903574810550f4da136c84ceded4a787cd21e3a2f9f1169fc5be3c0`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (context), royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (cited), royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8dcff235-8ee2-4f57-932c-2ced0eb49188","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 7: every lifting appliance and accessory, including components, attachments, anchorings and supports, is well designed and strong enough for its use, correctly installed and used, well maintained, regularly examined, tested and checked under the rules in force, and operated by qualified, specially trained workers; it clearly shows its maximum load and is not used for other purposes than intended; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"7. a. Ieder hefwerktuig en elk hulpstuk, met inbegrip van de bestanddelen, bevestigingspunten, verankeringen"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"1° goed zijn ontworpen en geconstrueerd en stevig genoeg zijn voor het gebruik dat ervan wordt gemaakt;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"2° op de juiste wijze worden geïnstalleerd en gebruikt;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"3° in een goede staat van onderhoud zijn;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"4° overeenkomstig de vigerende wetsvoorschriften regelmatig worden nagekeken en aan tests en controles"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"5° worden bediend door gekwalificeerde werknemers die hiervoor speciaal zijn opgeleid."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"7. b. Op elk hefwerktuig en elk hulpstuk moet het maximumlaadvermogen duidelijk zichtbaar zijn aangegeven."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"7. c. De hefwerktuigen en de hulpstukken mogen niet voor andere doeleinden worden gebruikt dan die"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e9"]},"action":{"text":"Ensure every lifting appliance and accessory, including its components, attachments, anchorings and supports, is well designed and constructed and strong enough for its use, installed and used correctly, kept in good repair, regularly examined, tested and checked in accordance with the rules in force, and operated by qualified workers specially trained for it (7 a); clearly marked with its maximum load (7 b); and not used for other purposes than those for which it is intended (7 c).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e11"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-4224cb67-7f34-433c-818a-c6641a561c62, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 7 (lifting appliances) only; items 8 and 9, which the original recorded as conditions, are lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3 and lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11. Items 7 a 1° to 3° and 7 c were added. The original keeps its text and history.","The examination intervals and the 'rules in force' referred to in 7 a 4° are set elsewhere and were not read here.","Related, more detailed Codex rules exist in other records and were not compared item by item: lifting equipment (Codex arts. IV.4-1 to IV.4-4, lk-36891c3e-f9f7-4650-8d9c-f6363331326d; arts. IV.4-15 to IV.4-17, lk-9f8746e8-4789-4ec9-bbe0-9f4e1cc83da7) and checks of work equipment (lk-f6653f1d-29de-428d-b31f-56057c575e06). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","For Flie: an equipment inspection due date per machine and an operator-training record per worker could support planning; Flie can warn the office but must not block assignment or check-in on it.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4224cb67-7f34-433c-818a-c6641a561c62","evidenceIds":["e1","e5","e6","e7"],"note":"Atomic successor: annex III part B section II item 7 (lifting appliances)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ab200cc-9431-4761-9386-45ef5862333a

- inputSha256: `50e5a89480cde635e2edd4b4d9273c02c7af38beee6bf09b65ee95114fa29eae`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-ce41d7961e53ed3187a6f99e (context), royal-decree-2001-01-25/p-1f6c5865e3cbdcb0910397dd (cited), royal-decree-2001-01-25/p-8056ac40b95752eb359bcd1d (cited), royal-decree-2001-01-25/p-8c2eb12451fe3457205a30cb (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ab200cc-9431-4761-9386-45ef5862333a","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A items 10 and 18 a: site traffic routes are designed, marked, checked and maintained for safe use with a safety distance or protection where vehicles are used; vehicle routes are kept away from doors and pedestrian passages; restricted-access zones are equipped to keep unauthorised workers out and danger zones are very clearly marked; the site surroundings and perimeter are marked and fenced so they are clearly visible","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-1f6c5865e3cbdcb0910397dd","quote":"10. a. Verkeersroutes, met inbegrip van trappen, vaste ladders en laadplatforms en -hellingen, moeten zodanig"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-8056ac40b95752eb359bcd1d","quote":"Wanneer op deze verkeersroutes vervoermiddelen worden gebruikt, dient voor de andere op de bouwplaats"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-8056ac40b95752eb359bcd1d","quote":"De routes dienen duidelijk te worden gemarkeerd, regelmatig gecontroleerd en onderhouden."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-8056ac40b95752eb359bcd1d","quote":"10. c. De voor voertuigen bestemde verkeersroutes dienen op voldoende afstand te zijn gelegen van deuren,"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-8056ac40b95752eb359bcd1d","quote":"10. d. Indien de bouwplaats zones bevat waarvoor een beperkte toegang geldt, dienen deze zones te worden"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8056ac40b95752eb359bcd1d","quote":"Gevarenzones dienen zeer duidelijk gemarkeerd te worden."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"18. a. De omgeving en de omtrek van de bouwplaats dienen te worden gemarkeerd en te zijn omgeven door"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites (art. 50).","evidenceIds":["e8"]},"action":{"text":"Design, place and prepare traffic routes, including stairs, fixed ladders and loading bays, for safe use; mark them clearly and check and maintain them regularly.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Where vehicles use traffic routes, keep a sufficient safety distance for other persons or take protective measures; place vehicle routes at a sufficient distance from doors, gates, pedestrian passages, corridors and stairs.","evidenceIds":["e2","e4"]},{"text":"Equip restricted-access zones with devices preventing unauthorised workers from entering, and mark danger zones very clearly.","evidenceIds":["e5","e6"]},{"text":"Mark the surroundings and perimeter of the site and surround them with fencing so they are clearly visible and recognisable.","evidenceIds":["e7"]}],"limitations":["Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25). Assigned (p-1f6c5865e3cbdcb0910397dd in the first, the others in the second) passages p-1f6c5865e3cbdcb0910397dd and p-8056ac40b95752eb359bcd1d (items 9 to 13), p-4bf56afcac5089d123a6d1d7 (items 15 to 18).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Annex III (art. 50) sets minimum requirements that contractors apply to the extent no specific or stricter rules adopted under the Welfare Act exist; many items are detailed further in the Codex on well-being at work, which was not read for this proposition.","Traffic on public roads around a site is governed by road-signage rules (see the Walloon road-works propositions of this batch), not by this annex.","For Flie: these are physical site conditions, not records. Flie could at most offer an optional site checklist or a photo note for the office; it must not present a completed checklist as compliance.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f

- inputSha256: `450b8053714ef3cd90e1cbf5da97e206649a4ee843c5b583d2446df20fd6fc94`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (cited), royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 3: workers on outdoor workplaces on sites are protected against adverse weather conditions that may endanger their safety and health; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"3. Ongunstige weersomstandigheden."},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"De werknemers moeten worden beschermd tegen ongunstige weersomstandigheden die hun veiligheid en"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"gezondheid in gevaar kunnen brengen."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e4"]},"action":{"text":"Protect workers against adverse weather conditions that may endanger their safety and health.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e6"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 12 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Many annex III items are detailed further in the Codex on well-being at work, which was not read for this proposition; whether and where its rules are the specific or stricter provisions that displace this item under art. 50 is not determined here.","The item names no temperature, wind or other threshold and no specific measure; none is implied here.","LR5 improvement 2026-12-12: split from the compound record lk-daeb792d-d8f6-474e-926a-1242fb43da41, which two blind reviews (run-lr5-opus-w3-075e-a and -b) found joined annex III part B section II items 2, 3 and 10 and recorded items 2, 3 and 10 c-d as conditions of the excavation duty; this record states item 3 (adverse weather) only; item 2 is lk-0785a505-3094-4340-92d2-c7e59897953d and item 10 is lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab. The original keeps its text and history.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-daeb792d-d8f6-474e-926a-1242fb43da41","evidenceIds":["e2"],"note":"Atomic successor: annex III part B section II item 3 (adverse weather)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-affd0ddf-82ab-4b17-9f36-d52f90636785

- inputSha256: `2cba1f32e9c70156383e33f4ee96d31ab9880e176dc4d0e91b1581b5c80c8692`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-2ac04420af2993712dc95de3 (context), royal-decree-2001-01-25/p-f519b86564715c10bccb4358 (cited), royal-decree-2001-01-25/p-ce41d7961e53ed3187a6f99e (cited), royal-decree-2001-01-25/p-1f6c5865e3cbdcb0910397dd (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-affd0ddf-82ab-4b17-9f36-d52f90636785","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 6 (applied by contractors under art. 50): on temporary or mobile construction sites, workers are not exposed to harmful noise or harmful outside influences such as gases, vapours or dust; where workers must enter a zone whose atmosphere may contain a toxic or harmful substance, too little oxygen or be flammable, the atmosphere is checked and suitable measures are taken; a worker may in no case be exposed to a higher-risk atmosphere and must in any event be observed permanently from outside, with every precaution for immediate effective help","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"6. a. De werknemers mogen niet worden blootgesteld aan een schadelijk geluidsniveau noch aan schadelijke"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"invloeden van buitenaf (bijvoorbeeld gassen, dampen of stof)."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"6. b. Indien werknemers een zone moeten betreden waar de atmosfeer mogelijk een giftige of schadelijke stof"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-ce41d7961e53ed3187a6f99e","quote":"of onvoldoende zuurstof bevat, of ontvlambaar kan zijn, dient de atmosfeer in deze zone te worden"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-ce41d7961e53ed3187a6f99e","quote":"gecontroleerd en moeten passende maatregelen worden genomen om elk gevaar te voorkomen."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-ce41d7961e53ed3187a6f99e","quote":"6. c. Een werknemer mag in geen enkel geval worden blootgesteld aan een atmosfeer met verhoogd risico."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-ce41d7961e53ed3187a6f99e","quote":"Hij moet in ieder geval permanent van buitenaf worden geobserveerd en alle passende voorzorgsmaatregelen"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-ce41d7961e53ed3187a6f99e","quote":"moeten worden getroffen opdat hem onmiddellijk op doeltreffende wijze hulp kan worden geboden."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites within the scope of the royal decree: art. 50 has them apply the rules of annex III, to the extent that no specific or stricter rules adopted under the Welfare Act exist.","evidenceIds":["e9"]},"action":{"text":"Do not expose workers to a harmful noise level or to harmful outside influences such as gases, vapours or dust (6 a).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only where workers must enter a zone whose atmosphere may contain a toxic or harmful substance or too little oxygen, or may be flammable: check the atmosphere in that zone and take suitable measures to prevent any danger (6 b).","evidenceIds":["e3","e4","e5"]},{"text":"A worker may in no case be exposed to a higher-risk atmosphere; he must in any event be observed permanently from outside, and all suitable precautions are taken so that he can be given effective help immediately (6 c). The text states both sentences side by side; how the second applies when the first is met is not explained in the text.","evidenceIds":["e6","e7","e8"]}],"limitations":["Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. The index labels annex III mechanically as 'Art. 72'; the annex and item named in the title are the real ones.","Annex III applies as a minimum set, without prejudice to specific or stricter rules adopted under the Act of 4 August 1996 (art. 50). The 2017 Codex on well-being at work does not replace it for these sites: Codex title III.1 on workplaces states that it does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°; wellbeing-at-work-code-2017 passage p-aa0e03bae59da47b0a11d80b). Other Codex titles (for example on safety signs, which items 3 d and 4 c refer to) were not read for this proposition.","Not triggered: item 6 b applies only where workers must enter a zone with a possibly toxic, harmful, oxygen-poor or flammable atmosphere; a site where no worker enters such a zone does not trigger the atmosphere check. Item 6 a sets no noise or exposure values; limit values are in other rules not read here.","For Flie: these are physical site conditions, not records. Flie could at most offer an optional site checklist or a photo note for the office; it must not present a completed checklist as compliance.","LR5 improvement 2026-12-11: split from the compound record lk-0fb3477e-1155-485b-aac4-057b328f258f, which two independent reviews found joined four independently amendable annex III part A items (3 to 6) and stored items 4 to 6 as conditions of the escape-route duty. This record states item 6 (exposure to special risks, sub-items a to c) only, with all its sub-items as they read in the archived text; the original keeps its text, evidence and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0fb3477e-1155-485b-aac4-057b328f258f","evidenceIds":["e3"],"note":"Atomic successor for annex III part A item 6 (special risks and hazardous atmospheres), which the original stored as a condition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b5294550-851e-4211-a693-d9bac83ce581

- inputSha256: `af15e571d99bf1ff80150c161f55c63bd3de23a46c68f514df3b962fdaf2f2bc`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (cited), royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (cited), royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b5294550-851e-4211-a693-d9bac83ce581","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 6 a, b, d and e: every scaffold is properly designed, constructed and maintained so it cannot collapse or move accidentally; scaffold platforms, gangways and ladders are built, sized, protected and used so nobody can fall or be hit by falling objects; ladders are strong enough, properly maintained and used correctly where intended; mobile scaffolds are secured against unintended movement; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"6. a. Iedere steiger moet naar behoren zijn ontworpen, geconstrueerd en onderhouden, zodat hij niet kan"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"6. b. De platforms, doorgangen en ladders van de bouwsteiger moeten dusdanig worden geconstrueerd,"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"gedimensioneerd, beschermd en gebruikt dat niemand kan vallen of door vallende voorwerpen kan worden"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"6. d. De ladders moeten stevig genoeg zijn en op de juiste wijze worden onderhouden."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"Zij moeten op de juiste wijze worden gebruikt op de plaatsen waarvoor zij bestemd zijn."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"6. e. De verrijdbare steigers moeten worden beveiligd tegen ongewilde verplaatsingen."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e7"]},"action":{"text":"Ensure every scaffold is properly designed, constructed and maintained so that it cannot collapse or move accidentally (6 a); that scaffold platforms, gangways and ladders are constructed, sized, protected and used so that nobody can fall or be hit by falling objects (6 b); that ladders are strong enough, properly maintained and used correctly in the places they are meant for (6 d); and that mobile scaffolds are secured against unintended movement (6 e).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e9"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-446a018b-a18f-4226-8710-36430a02d400, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 6 a, b, d and e (scaffolds and ladders); the scaffold inspection of 6 c is lk-f1031c28-0f84-4790-9b09-c733f4a83f90. The original recorded 6 a and 6 e as conditions of the platform and fall duties; 6 b and 6 d were added. The original keeps its text and history.","Related, more detailed Codex rules on temporary work at height exist in other records and were not compared item by item: art. IV.5-2 (lk-f07901f4-cd33-49ca-a4f6-964a92526589), annex IX.1-2 on collective protection where the fall exceeds 2 m (lk-42f4a2af-009f-456c-91d1-776784daf316), art. IV.5-5 on ladders (lk-ad345cba-c673-4882-a729-e21f08709886), arts. IV.5-8 and IV.5-10 (lk-7ad136b6-121c-47f0-b4af-8f47782e0f1e), art. IV.5-11 (lk-487c535e-9dba-4308-a985-84e8373f5404), art. IV.5-13 (lk-8b8bc9ce-b8a8-48f9-ae12-21b2b6e63efc) and art. IV.5-15 (lk-1bd810b9-2e18-4806-bb5e-09238ad94274). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-446a018b-a18f-4226-8710-36430a02d400","evidenceIds":["e1","e6"],"note":"Atomic successor: annex III part B section II item 6 a, b, d and e (scaffolds and ladders)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11

- inputSha256: `b08c81b1a66cd4f185d92a18dd90ccbc9cb8d244370a2aff26a86164fd8dd849`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (context), royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (cited), royal-decree-2001-01-25/p-458f8b9a502300f9070207db (cited), royal-decree-2001-01-25/p-026431281fa996001641d1cb (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 9: installations, machines and equipment, including powered or non-powered hand tools, are properly designed and constructed with regard to ergonomics, kept in good repair, used only for the work they were designed for and operated by specially trained workers; pressure installations and equipment are regularly examined, tested and checked under the rules in force; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"9. a. Installaties, machines en uitrustingen, met inbegrip van al dan niet gemotoriseerde handwerktuigen,"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"2° in een goede staat van onderhoud zijn;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-a11fc943d23557ba34bcecac","quote":"3° uitsluitend worden gebruikt voor werkzaamheden waarvoor zij zijn ontworpen;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"4° worden bediend door werknemers die hiervoor speciaal zijn opgeleid."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"9. b. Installaties en toestellen onder druk moeten, overeenkomstig de vigerende wetsvoorschriften, regelmatig"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"worden nagekeken en aan tests en controles worden onderworpen."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e8"]},"action":{"text":"Ensure installations, machines and equipment, including powered or non-powered hand tools, are properly designed and constructed, taking ergonomic principles into account as far as possible, kept in good repair, used only for the work they were designed for and operated by workers specially trained for it (9 a); and that pressure installations and equipment are regularly examined, tested and checked in accordance with the rules in force (9 b).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e10"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-4224cb67-7f34-433c-818a-c6641a561c62, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 9 (installations, machines and equipment) only, which the original recorded as a condition of the lifting-appliance duty; items 9 a 1° and 2° were added. The original keeps its text and history.","The examination intervals and the 'rules in force' referred to in 9 b are set elsewhere and were not read here. Codex book IV on work equipment (for example lk-f6653f1d-29de-428d-b31f-56057c575e06 on checks of work equipment) was not compared item by item; whether it holds specific or stricter provisions displacing this item under art. 50 is not determined here.","For Flie: an inspection due date per machine or pressure installation could be kept as the company's own data; Flie must not mark equipment safe or block work on it.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4224cb67-7f34-433c-818a-c6641a561c62","evidenceIds":["e4","e5","e6"],"note":"Atomic successor: annex III part B section II item 9 (installations, machines and equipment)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8f9dd34-f0d8-4f76-ace5-f0f40340886d

- inputSha256: `d09cfb9faac1b6bfb9158da5ca7ecb3fb88bce37776f5f886186aca10950799b`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-2ac04420af2993712dc95de3 (context), royal-decree-2001-01-25/p-f519b86564715c10bccb4358 (cited), royal-decree-2001-01-25/p-ce41d7961e53ed3187a6f99e (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8f9dd34-f0d8-4f76-ace5-f0f40340886d","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 5 (applied by contractors under art. 50): on temporary or mobile construction sites, workers have enough fresh air given the working methods and physical demands; a ventilation installation, where used, is kept in working order and does not expose workers to draughts harmful to health; and a control system signals faults where workers' health requires it","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"De werknemers dienen met inachtneming van de werkmethoden en de fysieke belemmeringen waaraan zij zijn"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"onderworpen, over voldoende verse lucht te beschikken."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"Bij gebruik van een ventilatie-inrichting dient deze in gebruiksklare toestand te worden gehouden en de"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"werknemers niet bloot te stellen aan luchtstromingen die de gezondheid schaden."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"Een controlesysteem dient storingen te melden wanneer dat voor de gezondheid van de werknemers nodig is."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites within the scope of the royal decree: art. 50 has them apply the rules of annex III, to the extent that no specific or stricter rules adopted under the Welfare Act exist.","evidenceIds":["e6"]},"action":{"text":"Ensure that workers have sufficient fresh air, taking account of the working methods and the physical demands placed on them.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where a ventilation installation is used: keep it in working order and do not expose workers to air currents that harm their health.","evidenceIds":["e3","e4"]},{"text":"A control system signals faults where that is necessary for the workers' health.","evidenceIds":["e5"]}],"limitations":["Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. The index labels annex III mechanically as 'Art. 72'; the annex and item named in the title are the real ones.","Annex III applies as a minimum set, without prejudice to specific or stricter rules adopted under the Act of 4 August 1996 (art. 50). The 2017 Codex on well-being at work does not replace it for these sites: Codex title III.1 on workplaces states that it does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°; wellbeing-at-work-code-2017 passage p-aa0e03bae59da47b0a11d80b). Other Codex titles (for example on safety signs, which items 3 d and 4 c refer to) were not read for this proposition.","Not triggered: the second and third sentences apply only where a ventilation installation is used, and the fault signal only where workers' health requires it; the first sentence (sufficient fresh air) applies in every case.","For Flie: these are physical site conditions, not records. Flie could at most offer an optional site checklist or a photo note for the office; it must not present a completed checklist as compliance.","LR5 improvement 2026-12-11: split from the compound record lk-0fb3477e-1155-485b-aac4-057b328f258f, which two independent reviews found joined four independently amendable annex III part A items (3 to 6) and stored items 4 to 6 as conditions of the escape-route duty. This record states item 5 (ventilation, all three sentences) only, with all its sub-items as they read in the archived text; the original keeps its text, evidence and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0fb3477e-1155-485b-aac4-057b328f258f","evidenceIds":["e2"],"note":"Atomic successor for annex III part A item 5 (ventilation), which the original stored as a condition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f1031c28-0f84-4790-9b09-c733f4a83f90

- inputSha256: `5052a67de93591d30c43470f8532cbfee3286315371c16dc69578e146b934ab1`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (context), royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (cited), royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1031c28-0f84-4790-9b09-c733f4a83f90","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 6 c: scaffolds are inspected by a competent person before they are put into use, then at regular intervals, and after every alteration, period of non-use, exposure to weather or earth tremors, or other circumstance that may have affected their strength or stability; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"6. c. De steigers moeten door een bevoegd persoon worden geïnspecteerd :"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"1° voor hun ingebruikname;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"2° daarna, op gezette tijden;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"3° na iedere wijziging, periode van niet-gebruiken, blootstelling aan weer en wind of aardschokken, of andere"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-6f8baedc5746b885f4e8dd8d","quote":"omstandigheden waardoor de stevigheid of stabiliteit ervan mogelijk is aangetast."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e6"]},"action":{"text":"Have scaffolds inspected by a competent person.","evidenceIds":["e1"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e8"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Before they are put into use; then at regular intervals; and after every alteration, period of non-use, exposure to weather or earth tremors, or other circumstance by which their strength or stability may have been affected.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-446a018b-a18f-4226-8710-36430a02d400, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the scaffold inspection of item 6 c as its own duty; the original recorded it as the timing of the platform and fall duties. The original keeps its text and history.","Item 6 c sets no interval for 'op gezette tijden' and no record-keeping; who is a competent person is not defined in this item. Related, more detailed Codex rules on temporary work at height exist in other records and were not compared item by item: art. IV.5-2 (lk-f07901f4-cd33-49ca-a4f6-964a92526589), annex IX.1-2 on collective protection where the fall exceeds 2 m (lk-42f4a2af-009f-456c-91d1-776784daf316), art. IV.5-5 on ladders (lk-ad345cba-c673-4882-a729-e21f08709886), arts. IV.5-8 and IV.5-10 (lk-7ad136b6-121c-47f0-b4af-8f47782e0f1e), art. IV.5-11 (lk-487c535e-9dba-4308-a985-84e8373f5404), art. IV.5-13 (lk-8b8bc9ce-b8a8-48f9-ae12-21b2b6e63efc) and art. IV.5-15 (lk-1bd810b9-2e18-4806-bb5e-09238ad94274). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","For Flie: a scaffold inspection log per site (date, inspector, result, photo) is a plausible optional office feature; Flie must not mark a scaffold safe or block work on the log.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-446a018b-a18f-4226-8710-36430a02d400","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor: annex III part B section II item 6 c (scaffold inspection)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5

- inputSha256: `51f743e6a3c4c5b0a35cc6c9ea21ce916629522549a3b5c165a12a7331a532cc`
- dependencyDigests: `{"lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a": "eb6a772fe5414d6c230ec2975a0323f6bae9cd5b62b495dab4309cd9b46dae4d", "lk-38b625cf-1e6e-4292-9345-5716467c54a1": "0512f8fc1e43994e202f97fd1ca03e08768d8e0e2d639dca61b22bd925db27ef"}`
- passages: royal-decree-38-1967/p-072f5b1e24ca60449d04edec (context), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (cited), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-c287c94742d6a704410f9234 (cited), royal-decree-38-1967/p-1021c54531de4522bf34e157 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5","kind":"financial","title":"Royal decree no. 38 art. 17bis § 2/1, third paragraph (in force 1 July 2024): on a repeat infringement within the year after notification of a decision imposing a KBO working-partner or helper fine (§ 1ter or § 1quater), an administrative fine of EUR 1,000 to 8,000 may be imposed","jurisdiction":"BE","regulatoryIds":["REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de"},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000"},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"A company (art. 17bis § 1ter) or self-employed person (§ 1quater) on whom a fine for the KBO working-partner or helper formalities was imposed and who commits the infringement again within the year following notification of that decision.","evidenceIds":["e1","e2"]},"action":{"text":"May be imposed an administrative fine of EUR 1,000 to 8,000 instead of the § 1ter or § 1quater range; the text gives the RSVZ official a power ('kan'), not an automatic increase.","evidenceIds":["e2"]},"conditions":[{"text":"Repetition within one year from the date of notification of the decision imposing the earlier § 1ter or § 1quater fine.","evidenceIds":["e1","e2"]}],"timing":[{"text":"One-year window running from the date of notification of the earlier fine decision.","evidenceIds":["e1"]},{"text":"Paragraph inserted by the Programme Act of 22 December 2023, art. 66, in force 1 July 2024 (Justel note).","evidenceIds":["e3"]}],"quantities":[{"text":"EUR 1,000 to 8,000 per repeat infringement.","evidenceIds":["e2"]}],"limitations":["Source: royal decree no. 38 (royal-decree-38-1967), Justel consolidation with amendments published up to 1 June 2026 (copy dated 9 June 2026), art. 17bis as amended by the Programme Act of 22 December 2023, art. 66; the enacted amending article is also archived (programme-act-2023-12-22 p-094699b71f8780533071e873, same wording). Later amendments after 1 June 2026 were not verified.","Negative scenario: a second infringement found more than a year after notification of the first decision, or before any decision was notified, falls under the ordinary § 1ter or § 1quater range. The first paragraph of § 2/1 (EUR 1,000 to 4,000 for § 1 fines) and its other paragraphs (§ 1bis and § 1quinquies) do not concern the KBO register. Whether the § 2 reduction below the minimum applies to the repeat amount is not stated in § 2, which refers to the minimum of §§ 1, 1ter and 1quater.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w15-7785-imp): successor created by splitting lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b (repeat fine), after the blind Opus initial review run-lr5-opus-w15-7785-a (SPLIT) and the atomicity note of review -b."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b","evidenceIds":["e1","e2"],"note":"Atomic successor for the repeat fine of art. 17bis § 2/1, third paragraph, from the consolidated royal decree no. 38."},{"type":"DEPENDS_ON","target":"lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a","evidenceIds":["e2"],"note":"Applies on repetition after a decision imposing the § 1ter fine stated in the target."},{"type":"DEPENDS_ON","target":"lk-38b625cf-1e6e-4292-9345-5716467c54a1","evidenceIds":["e2"],"note":"Applies on repetition after a decision imposing the § 1quater fine stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 23bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac994167-27c1-4535-bf45-ce95bb4e8173

- inputSha256: `7da27ca304b145d7107a76273ba729d4230aeed178dcc2cd8d98f4b8faff3cbd`
- dependencyDigests: `{"lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a": "eb6a772fe5414d6c230ec2975a0323f6bae9cd5b62b495dab4309cd9b46dae4d", "lk-38b625cf-1e6e-4292-9345-5716467c54a1": "0512f8fc1e43994e202f97fd1ca03e08768d8e0e2d639dca61b22bd925db27ef"}`
- passages: royal-decree-38-1967/p-480d18105e50960318975559 (context), royal-decree-38-1967/p-072f5b1e24ca60449d04edec (cited), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (context), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-c287c94742d6a704410f9234 (cited), royal-decree-38-1967/p-1021c54531de4522bf34e157 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac994167-27c1-4535-bf45-ce95bb4e8173","kind":"exception","title":"Royal decree no. 38 art. 17bis § 2, first and second paragraphs: where there are mitigating circumstances the RSVZ official, or on appeal the labour courts, may set a KBO working-partner or helper fine (§ 1ter or § 1quater) below the EUR 500 minimum, but not below 40 percent of it","jurisdiction":"BE","regulatoryIds":["REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een"},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §"},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.]5"},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"In geval van beroep tegen de beslissing van de bevoegde ambtenaar kunnen de arbeidsgerechten, wanneer"},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"verzachtende omstandigheden aanwezig zijn, het bedrag van een opgelegde administratieve geldboete onder het"},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"in het artikel 17bis vermelde minimumbedrag verminderen, zonder dat de geldboete lager mag zijn dan 40 pct."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"The RSVZ official referred to in art. 17ter who imposes the fine and, on appeal against that decision, the labour courts; the company or self-employed person fined under § 1ter or § 1quater benefits.","evidenceIds":["e1","e4"]},"action":{"text":"May, where mitigating circumstances exist, impose (official) or reduce (labour courts) the fine below the minimum of § 1ter or § 1quater, without going below 40 percent of that minimum.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Mitigating circumstances are present; the text does not define them.","evidenceIds":["e1","e5"]}],"timing":[{"text":"The first paragraph in this wording was inserted by the Programme Act of 22 December 2023, art. 66, in force 1 July 2024 (Justel note); the labour courts' power in the second paragraph predates it.","evidenceIds":["e3","e7"]}],"quantities":[{"text":"Floor of 40 percent of the minimum; for the EUR 500 minimum of §§ 1ter and 1quater that is EUR 200 (computed, not stated in the text).","evidenceIds":["e3","e6"]}],"limitations":["Source: royal decree no. 38 (royal-decree-38-1967), Justel consolidation with amendments published up to 1 June 2026 (copy dated 9 June 2026), art. 17bis as amended by the Programme Act of 22 December 2023, art. 66; the enacted amending article is also archived (programme-act-2023-12-22 p-094699b71f8780533071e873, same wording). Later amendments after 1 June 2026 were not verified.","The same paragraph applies to the § 1 fines and the § 1quinquies withholding fine, which are outside this record. Its further paragraphs let the official (and on appeal the labour courts) grant full or partial suspension of payment for a five-year probation period, only if no other administrative fine was imposed on the person in the five years before the infringement; that rule is not stated here. Negative scenario: without mitigating circumstances the fine stays within EUR 500 to 4,000.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w15-7785-imp): successor created by splitting lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b (reduction for mitigating circumstances, now also stating the labour courts' power flagged by both blind Opus reviews), and superseding the mitigation exception of the bill-based lk-a4c3b6d1-3dfa-4286-a019-26a11aa59431. The second-paragraph insertion date was not traced in the archived notes."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9516ac11-7b2f-41dc-9cc9-7f09a7244e6b","evidenceIds":["e1","e2"],"note":"Atomic successor for the reduction below the minimum of art. 17bis § 2 as it applies to the §§ 1ter and 1quater fines."},{"type":"SUPERSEDES","target":"lk-a4c3b6d1-3dfa-4286-a019-26a11aa59431","evidenceIds":["e2","e3"],"note":"The bill's mitigation clause recorded in the target was enacted unchanged as art. 17bis § 2, first paragraph (Programme Act of 22 December 2023, art. 66, in force 1 July 2024)."},{"type":"EXCEPTION_TO","target":"lk-21a2d5f4-ab1e-403c-ad5a-4ee29669904a","evidenceIds":["e2","e3"],"note":"Allows the § 1ter fine to be set below its EUR 500 minimum, down to 40 percent of it."},{"type":"EXCEPTION_TO","target":"lk-38b625cf-1e6e-4292-9345-5716467c54a1","evidenceIds":["e2","e3"],"note":"Allows the § 1quater fine to be set below its EUR 500 minimum, down to 40 percent of it."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 23bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae

- inputSha256: `c5a6e35b3374adabe48d525e90d8123f84b1157b70ae48975e11efe1d589abc6`
- dependencyDigests: `{"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10": "aec8a89b07d14b99b3e8573bf8af7b1d450df504fc3e518e821c29c92f178e77"}`
- passages: social-documents-royal-decree-5-1978/p-dd17952e04340ed04357a556 (context), social-documents-royal-decree-5-1978/p-2721b2268f7c34ea0c131f7d (cited), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (cited), social-documents-royal-decree-5-1978/p-b04323817756abfdd55d3f4b (context), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (context), social-documents-royal-decree-5-1978/p-4eba4fa6ee3364e37106d347 (cited), social-documents-royal-decree-5-1978/p-509c0bca5ea367f578f531a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae","kind":"exception","title":"Royal decree No. 5 of 23 October 1978 art. 6octies (from 11 July 2022): an employer established abroad that employs one or more drivers in Belgium in road-transport sector activities (Posting Act art. 2, 5°) is exempt from drawing up and keeping the chapter II social documents","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"Bijzondere reglementering voor werkgevers die in Belgi"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"Voor de toepassing van dit hoofdstuk wordt verstaan onder"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"daadwerkelijk substanti"},{"id":"e4","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in Belgi"},{"id":"e5","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"van wie de onderneming in een ander land dan Belgi"},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5"},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"n of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit."},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"<W 2020-06-12/05, art. 12, 020; Inwerkingtreding : 30-07-2020>"},{"id":"e12","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-8e68d695bc29f708a419597f","quote":"<W 2016-12-11/03, art. 19, 016; Inwerkingtreding : 30-12-2016>"}],"actor":{"text":"An employer within chapter IIbis of the decree (special rules for employers posting workers in Belgium): under art. 6ter, 1°, an employer whose undertaking actually carries out substantial activities in a country other than Belgium and that employs in Belgium workers who temporarily work there and usually work abroad or were recruited abroad (art. 6ter, 2°), that employs one or more drivers within the meaning of the Act of 5 March 2002 in road-transport sector activities as defined in art. 2, 5° of that Act.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Is exempt from drawing up and keeping the social documents required by or under chapter II of the decree.","evidenceIds":["e7","e8"]},"timing":[{"text":"Art. 6octies was inserted by the Act of 19 June 2022, in force 11 July 2022 according to the Justel footnote.","evidenceIds":["e9"]}],"limitations":["Split in LR5 from lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b; passages p-4eba4fa6ee3364e37106d347 (art. 6octies), p-8e68d695bc29f708a419597f (art. 6ter) and p-2721b2268f7c34ea0c131f7d (chapter IIbis heading).","Unlike art. 6quater, art. 6octies states no period and no exception for the individual account. Arts. 6quater and 6septies do not apply to these employers; that exclusion is recorded in lk-7900d094-3693-4679-955c-7bebb1d6eaf1 and lk-c4b16ab1-699a-455c-933d-455f0c233db2. The documents such an employer must keep on board and supply under the Posting Act are recorded in lk-0e943c86-732a-4cd1-ace6-502746155bef and lk-1ddc0cd9-d696-4bd4-b3ba-6458fbbfa85b. The Act of 19 June 2022 is not archived; its date comes from the Justel footnote.","Construction employers can fall under art. 2, 5° of the Posting Act when they carry out road transport for third parties within the construction joint committee (see lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10). Flie relevance: Flie should not infer which social documents a foreign employer keeps.","9 December 2026, archived texts: Justel's page of royal decree No. 5 as retrieved on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) is byte-identical to the saved copy used here (same SHA-256), so Justel shows no amendment after the text update to 11 July 2022; an amendment Justel has not yet processed would not appear. Source: Justel consolidated text of royal decree No. 5 of 23 October 1978 on keeping social documents (Gazette 2 December 1978, text update to 11 July 2022); legislation. The extraction renders the section sign, the degree sign and some accented letters as a replacement character; quotes avoid those characters.","LR5 improvement 2026-12-16: split from the compound record lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states the art. 6octies exemption for employers established abroad that employ drivers in road-transport activities. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b","evidenceIds":["e8"],"note":"Atomic successor: art. 6octies of royal decree No. 5 (road-transport employers of drivers)."},{"type":"DEPENDS_ON","target":"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10","evidenceIds":["e6"],"note":"The exemption applies to road-transport sector activities as defined in art. 2, 5° of the Posting Act 2002, recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 6octies, Art. 6bis, Art. 6ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-78103a57-1304-479a-b292-e7564c989d7c

- inputSha256: `daff56947ea2544e6c9e6a0a0c8f31cbd1858ca6409101e0bc8c6bc19cf9f226`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-0ff169d595bdb2ef6217c26b (context), social-penal-code-2010/p-7ec3dc3c2f5ade361dbd2422 (cited), social-penal-code-2010/p-d57a23e9058036c8a8487da0 (cited), social-penal-code-2010/p-42299fcfcb3f6e614215a1a1 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78103a57-1304-479a-b292-e7564c989d7c","kind":"prohibition","title":"Social Penal Code, article 117: medical tests and examinations outside the permitted purposes (level 2)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-7ec3dc3c2f5ade361dbd2422","quote":"Met een sanctie van niveau 2 wordt bestraft :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-7ec3dc3c2f5ade361dbd2422","quote":"1° De werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 28 januari 2003 betreffende de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-7ec3dc3c2f5ade361dbd2422","quote":"a) biologische tests, medische onderzoeken of mondelinge informatiegaring heeft laten uitvoeren met het oog"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-7ec3dc3c2f5ade361dbd2422","quote":"werknemer of kandidaat-werknemer om andere redenen dan die welke verband houden met de huidige"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-7ec3dc3c2f5ade361dbd2422","quote":"geschiktheid van de werknemer voor en de specifieke kenmerken van de openstaande betrekking, buiten de"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-7ec3dc3c2f5ade361dbd2422","quote":"b) biologische tests of medische onderzoeken heeft laten uitvoeren door een persoon die niet de"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-d57a23e9058036c8a8487da0","quote":"Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-d57a23e9058036c8a8487da0","quote":"werknemers of kandidaat-werknemers."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-7ec3dc3c2f5ade361dbd2422","quote":"preventieadviseur- arbeidsgeneesheer was, die verbonden is aan de afdeling belast met het medisch toezicht van"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-7ec3dc3c2f5ade361dbd2422","quote":"gevallen bij een besluit vastgesteld na overleg in de Ministerraad;"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e2"]},"action":{"text":"Is punished with a level 2 sanction for, contrary to the Act of 28 January 2003 on medical examinations in employment relations, having biological tests, medical examinations or oral information gathering carried out to obtain medical information on the health or family history of a worker or candidate for reasons other than the worker's present fitness for and the specific characteristics of the vacant job, outside the cases set by a decree deliberated in the Council of Ministers; or having biological tests or medical examinations carried out by a person who is not the prevention adviser-occupational physician attached to the medical surveillance department of the internal or external prevention service the employer uses.","evidenceIds":["e1","e2","e3","e4","e5","e10","e6","e9"]},"quantities":[{"text":"The fine is multiplied by the number of workers or candidates concerned.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-028dcef24a3f53846f5953bb70773305 (p-7ec3dc3c2f5ade361dbd2422). Context passages outside the package: p-d57a23e9058036c8a8487da0. Items 2° and 3° (the occupational physician and any other person) and the additional penalties in the following paragraphs (disqualification, ban on practising medicine) are not mapped.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: Flie must not collect medical test results or health questions; the company's occupational physician holds medical data.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 117."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ff1d5e2d-b97b-40a0-bbb0-1d4ae7119ce7

- inputSha256: `d802bab3a4f995a94113d08b7e4b8f2d356724902ab65a48ed4dc2856abd1d2f`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-54639b623fda74b49de524ae (context), social-penal-code-2010/p-9ea99bf8f3e237d7ff21a756 (cited), social-penal-code-2010/p-6ba9a872df0b1aa9bee0cbed (cited), social-penal-code-2010/p-7cc22699c0053c9b937fcfbc (cited), social-penal-code-2010/p-1487e00f930c828a510e931a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff1d5e2d-b97b-40a0-bbb0-1d4ae7119ce7","kind":"prohibition","title":"Social Penal Code, article 122/1: failures in handling requests for formal psychosocial intervention (level 3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-9ea99bf8f3e237d7ff21a756","quote":"Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9ea99bf8f3e237d7ff21a756","quote":"1° in het kader van een verzoek tot formele psychosociale interventie met een hoofdzakelijk collectief karakter :"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-6ba9a872df0b1aa9bee0cbed","quote":"c) niet de werknemer bedoeld in b) hoort tijdens een onderhoud waarbij deze zich kan laten bijstaan door een"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-6ba9a872df0b1aa9bee0cbed","quote":"d) niet zijn gemotiveerde beslissing meedeelt betreffende de gevolgen die hij aan het verzoek geeft, onder de"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-6ba9a872df0b1aa9bee0cbed","quote":"b) nalaat contact te leggen met de werkgever van de onderneming van buitenaf, wiens werknemers permanent"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-6ba9a872df0b1aa9bee0cbed","quote":"c) geen afschrift van het advies van de preventieadviseur psychosociale aspecten meedeelt op verzoek van de"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-6ba9a872df0b1aa9bee0cbed","quote":"3° in het kader van een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-7cc22699c0053c9b937fcfbc","quote":"De inbreuk bedoeld in het eerste lid, 2°, e), wordt bestraft met een sanctie van niveau 4 wanneer ze"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-7cc22699c0053c9b937fcfbc","quote":"gezondheidsschade of een arbeidsongeval tot gevolg heeft gehad voor een werknemer.]1"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-7cc22699c0053c9b937fcfbc","quote":"(1)<Ingevoegd bij W 2016-02-29/09, art. 11, 017; Inwerkingtreding : 01-05-2016>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-6ba9a872df0b1aa9bee0cbed","quote":"e) voor zover hij een impact heeft op het gevaar, niet de passende preventiemaatregelen treft om een einde te"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-7cc22699c0053c9b937fcfbc","quote":"<Ingevoegd bij W 2016-02-29/09, art. 11, 017; Inwerkingtreding : 01-05-2016>"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 3 sanction for listed failures in handling requests for formal psychosocial intervention, collective or individual, and for violence, harassment or sexual harassment, such as not hearing the worker, not communicating a reasoned decision, not contacting an outside employer whose workers are present, or not providing a copy of the psychosocial adviser's opinion on request.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The failure of item 2°, e) (not taking, as far as the employer has an impact on the danger, the appropriate prevention measures to end the harm suffered by the worker who made the request) is a level 4 infringement when it caused damage to health or an accident at work for a worker.","evidenceIds":["e8","e11","e9"]}],"timing":[{"text":"Article 122/1 was inserted by the Act of 29 February 2016, in force 1 May 2016.","evidenceIds":["e10"]}],"limitations":["Research package rq-028dcef24a3f53846f5953bb70773305 (p-6ba9a872df0b1aa9bee0cbed). Context passages outside the package: p-7cc22699c0053c9b937fcfbc, p-9ea99bf8f3e237d7ff21a756.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Items are listed selectively. Flie relevance: Flie must not process psychosocial complaints; background only.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-05-01","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 122/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2001-01-25 p-e0d77b090b8c33697bdc9024 (context by lk-3d2c5162-86eb-450c-995f-258212ce65ef)

```text
11. Gepland aantal ondernemingen en zelfstandigen op de
bouwplaats : ........................................................
12. Identificatie van de reeds geselecteerde ondernemingen : ............
Art. N3. Bijlage III. - Minimumvoorschriften inzake veiligheid en gezondheid van toepassing op bouwplaatsen,
zoals bedoeld in artikel 50.
Art. 1N3. Deel A. - Algemene minimumvoorschriften voor de arbeidsplaatsen op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. De materialen, de outillage en algemeen gesproken elk element dat bij welke verplaatsing dan ook de
veiligheid en gezondheid van de werknemers in gevaar kan brengen, moeten op passende veilige wijze worden
gestabiliseerd.
1. b. De toegang tot elke oppervlakte bestaande uit materialen die onvoldoende weerstand bieden, is slechts
toegestaan indien de benodigde uitrusting of passende middelen worden geleverd om de werkzaamheden op
een veilige manier te verwezenlijken.
2. Installaties voor energiedistributie.
2. a. Deze installaties dienen zodanig te zijn ontworpen en uitgevoerd en te worden gebruikt dat zij geen brand-
of ontploffingsgevaar opleveren en dat personen op afdoende wijze worden beschermd tegen het gevaar van
elektrocutie door directe of indirecte aanraking.
2. b. Bij het ontwerp, de uitvoering en de keuze van het materiaal en de beschermingsvoorzieningen dient
rekening te worden gehouden met de aard en het vermogen van de verdeelde energie, externe invloeden en de
deskundigheid van de personen die tot delen van de installatie toegang hebben.
```

### royal-decree-2001-01-25 p-2ac04420af2993712dc95de3 (cited by lk-3d2c5162-86eb-450c-995f-258212ce65ef, lk-affd0ddf-82ab-4b17-9f36-d52f90636785, lk-e8f9dd34-f0d8-4f76-ace5-f0f40340886d)

```text
3. Vluchtroutes en nooduitgangen.
3. a. Vluchtroutes en nooduitgangen dienen vrij te zijn van obstakels en via de kortste weg naar een
veiligheidszone te voeren.
Pagina 28 van 37 Copyright Belgisch S taatsblad 18-04-2023
3. b. Bij gevaar moeten alle werkplekken snel en onder maximale veiligheidsomstandigheden kunnen worden
geëvacueerd.
3. c. Het aantal, de verdeling en de afmetingen van de vluchtroutes en uitgangen zijn afhankelijk van de
bestemming, de outillage en de afmetingen van de bouwplaats en de ruimten alsmede van het maximale aantal
personen dat zich aldaar kan ophouden.
3. d. De specifieke vluchtroutes en nooduitgangen dienen gemarkeerd te zijn in overeenstemming met de
bepalingen betreffende de veiligheids- of gezondheidssignalering op het werk.
Deze markering dient duurzaam te zijn en op daarvoor in aanmerking komende plaatsen te worden
aangebracht.
3. e. De vluchtroutes en nooduitgangen alsmede de verkeersroutes en de deuren die daarop uitkomen dienen
vrij te zijn van obstakels zodat ze te allen tijde zonder belemmeringen kunnen worden gebruikt.
3. f. Vluchtroutes en nooduitgangen waar verlichting noodzakelijk is, dienen te worden voorzien van een
veiligheidsverlichting die bij het uitvallen van de elektrische stroom voldoende lichtsterkte bezit.
4. Brandmelding en -bestrijding.
4. a. Afhankelijk van de kenmerken van de bouwplaats en de afmetingen en het gebruik van de ruimten, de
aanwezige uitrusting, de fysische en chemische eigenschappen van de aanwezige stoffen of materialen alsmede
```

### royal-decree-2001-01-25 p-f519b86564715c10bccb4358 (cited by lk-3d2c5162-86eb-450c-995f-258212ce65ef, lk-affd0ddf-82ab-4b17-9f36-d52f90636785, lk-e8f9dd34-f0d8-4f76-ace5-f0f40340886d)

```text
het maximale aantal personen dat aanwezig kan zijn, dient er een voldoende aantal passende
brandbestrijdingsmiddelen en voor zover nodig brandmelders en alarmsystemen te worden geplaatst.
4. b. Deze brandbestrijdingsmiddelen, brandmelders en alarmsystemen dienen regelmatig te worden
gecontroleerd en onderhouden.
Op gezette tijden moeten testen en relevante oefeningen plaatsvinden.
4. c. De niet-automatische brandbestrijdingsmiddelen dienen gemakkelijk bereikbaar en te gebruiken te zijn.
Zij dienen te worden voorzien van een markering in overeenstemming met de bepalingen betreffende de
veiligheids- of gezondheidssignalering op het werk.
Deze markering dient duurzaam te zijn en op de daarvoor in aanmerking komende plaatsen te worden
aangebracht.
5. Ventilatie.
De werknemers dienen met inachtneming van de werkmethoden en de fysieke belemmeringen waaraan zij zijn
onderworpen, over voldoende verse lucht te beschikken.
Bij gebruik van een ventilatie-inrichting dient deze in gebruiksklare toestand te worden gehouden en de
werknemers niet bloot te stellen aan luchtstromingen die de gezondheid schaden.
Een controlesysteem dient storingen te melden wanneer dat voor de gezondheid van de werknemers nodig is.
6. Blootstelling aan bijzondere risico's.
6. a. De werknemers mogen niet worden blootgesteld aan een schadelijk geluidsniveau noch aan schadelijke
invloeden van buitenaf (bijvoorbeeld gassen, dampen of stof).
6. b. Indien werknemers een zone moeten betreden waar de atmosfeer mogelijk een giftige of schadelijke stof
```

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-3d2c5162-86eb-450c-995f-258212ce65ef, lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-9ab200cc-9431-4761-9386-45ef5862333a, lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f, lk-affd0ddf-82ab-4b17-9f36-d52f90636785, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-e8f9dd34-f0d8-4f76-ace5-f0f40340886d, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
Art. 49bis. <Ingevoegd bij KB 2006-03-22/45, art. 6; Inwerkingtreding : 22-04-2006> In de gevallen van
bouwwerken of groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-
eigendom van toepassing zijn, kunnen de mede-eigenaars, in hun hoedanigheid van eventuele toekomstige
opdrachtgevers, hun taken en verplichtingen inzake het gedeelte van het postinterventiedossier dat betrekking
heeft op de delen van deze bouwwerken in gedwongen mede-eigendom, aan de syndicus toevertrouwen.
De beslissing dienaangaande wordt opgenomen in de statuten bedoeld in artikel 577-4, § 1, van het Burgerlijk
Wetboek, wanneer de statuten voor de eerste maal zijn vastgesteld na 30 april 2006.
Wanneer de statuten vóór of op deze datum zijn vastgesteld, wordt de beslissing opgetekend in het proces-
verbaal van de algemene vergadering van de vereniging van mede-eigenaars en nadien in de statuten
overgeschreven, naar aanleiding van de eerstvolgende statutenwijziging om andere redenen.
Bij toepassing van het eerste lid, bevindt het postinterventiedossier zich op het kantoor van de syndicus van de
vereniging van mede-eigenaars, waar het kosteloos door iedere belanghebbende kan worden geraadpleegd, en
wordt de verplichting tot het overhandigen van het dossier tussen opeenvolgende eigenaars bij een gedeeltelijke
overdracht van het bouwwerk, beperkt tot de gedeelten ervan die betrekking hebben op de overgedragen
privatieve delen.
Onderafdeling IV. - Specifieke verplichtingen van de aannemers.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-3d2c5162-86eb-450c-995f-258212ce65ef, lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-9ab200cc-9431-4761-9386-45ef5862333a, lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f, lk-affd0ddf-82ab-4b17-9f36-d52f90636785, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-e8f9dd34-f0d8-4f76-ace5-f0f40340886d, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-3d2c5162-86eb-450c-995f-258212ce65ef, lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-9ab200cc-9431-4761-9386-45ef5862333a, lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f, lk-affd0ddf-82ab-4b17-9f36-d52f90636785, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-e8f9dd34-f0d8-4f76-ace5-f0f40340886d, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-3d2c5162-86eb-450c-995f-258212ce65ef, lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-9ab200cc-9431-4761-9386-45ef5862333a, lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f, lk-affd0ddf-82ab-4b17-9f36-d52f90636785, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-e8f9dd34-f0d8-4f76-ace5-f0f40340886d, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-3d2c5162-86eb-450c-995f-258212ce65ef, lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-9ab200cc-9431-4761-9386-45ef5862333a, lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f, lk-affd0ddf-82ab-4b17-9f36-d52f90636785, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-e8f9dd34-f0d8-4f76-ace5-f0f40340886d, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### royal-decree-2001-01-25 p-a00e75c1ec21c8c918c23483 (cited by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
9. Verkeersroutes.
Voor zover gebruik en uitrusting van de ruimten dat noodzakelijk maken om de veiligheid van de werknemers te
garanderen, dienen de verkeersroutes duidelijk te worden afgebakend.
10. Specifieke maatregelen voor roltrappen en -paden.
Roltrappen en -paden moeten veilig functioneren.
Zij dienen van de nodige veiligheidsinrichtingen te zijn voorzien.
Zij dienen met gemakkelijk herkenbare en toegankelijke noodstopvoorzieningen te zijn uitgerust.
11. Afmetingen en luchtvolume van de ruimten.
Arbeidsruimten dienen een zodanige oppervlakte en hoogte te bezitten dat de werknemers zonder gevaar voor
hun veiligheid, gezondheid of welzijn hun werk kunnen doen.
Afdeling II. - Werkplekken in de open lucht op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. Hoger of lager gesitueerde mobiele of vaste werkplekken moeten stevig en stabiel zijn, waarbij rekening
wordt gehouden met :
- het aantal werknemers dat zich op een plek bevindt;
- de maximale belasting en de verdeling daarvan;
- eventuele externe invloeden.
Indien de ondersteunende en de andere samenstellende delen van deze werkplekken zelf niet stabiel zijn, moet
men voor stabiliteit zorgen door middel van geschikte, veilige bevestigingsmiddelen ten einde een toevallige of
ongewilde verplaatsing van de gehele werkplek of delen ervan te voorkomen.
```

### royal-decree-2001-01-25 p-6edb3788e87485e275df4164 (cited by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
1. b. Controle
De stabiliteit en de stevigheid moeten adequaat en vooral na een eventuele wijziging van de hoogte of van de
diepte van de werkplek worden gecontroleerd.
2. Installaties voor energiedistributie.
2. a. Op de bouwplaats aanwezige installaties voor energiedistributie, met name die welke aan externe invloeden
blootstaan, dienen regelmatig te worden gecontroleerd en onderhouden.
2. b. Installaties die al voor het begin van de werkzaamheden op de bouwplaats aanwezig waren dienen te
worden geïdentificeerd, gecontroleerd en duidelijk gekenmerkt.
2. c. Wanneer er bovengrondse elektriciteitsleidingen zijn, dienen deze zoveel mogelijk hetzij buiten de
bouwplaats om te worden geleid, hetzij spanningloos te worden gemaakt.
Indien dit niet mogelijk is, moeten er hekken of waarschuwingen worden geplaatst om voertuigen en installaties
op een afstand te houden.
Wanneer voertuigen op de bouwplaats onder elektriciteitsleidingen door moeten rijden, dienen passende
waarschuwingen en een bescherming onder deze draden te zijn aangebracht.
3. Ongunstige weersomstandigheden.
De werknemers moeten worden beschermd tegen ongunstige weersomstandigheden die hun veiligheid en
gezondheid in gevaar kunnen brengen.
4. Vallende voorwerpen.
Pagina 32 van 37 Copyright Belgisch S taatsblad 18-04-2023
De werknemers moeten, wanneer dat technisch mogelijk is, als groep met algemene middelen tegen vallende
```

### royal-decree-2001-01-25 p-89f0d91d81cd087e70755f09 (cited by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
voorwerpen worden beschermd.
Materialen en uitrusting moeten zodanig worden geplaatst of gestapeld dat zij niet kunnen instorten,
verschuiven, omvallen of kantelen.
Zo nodig moet er op de bouwplaats in overdekte doorgangen worden voorzien of moet de toegang tot
gevaarlijke zones onmogelijk worden gemaakt.
5. Naar beneden vallen van een hoogte.
5. a. Het vallen van een hoogte moet materieel worden voorkomen door met name stevige leuningen die hoog
genoeg zijn en ten minste een kantplank, een handleuning en een tussenregel of een andere gelijkwaardige
voorziening hebben.
5. b. Werkzaamheden op een hoogte mogen in beginsel alleen worden uitgevoerd met behulp van adequate
uitrustingen en algemene beschermingsmiddelen zoals leuningen, platforms en vangnetten.
Indien het gebruik van dergelijke uitrustingen is uitgesloten op grond van de aard van de werkzaamheden, dient
te worden voorzien in passende toegangsmiddelen en gebruik te worden gemaakt van een hangtuig of andere
veiligheidsvoorzieningen met verankering.
6. Bouwsteigers en ladders.
6. a. Iedere steiger moet naar behoren zijn ontworpen, geconstrueerd en onderhouden, zodat hij niet kan
instorten of bij toeval gaan schuiven.
6. b. De platforms, doorgangen en ladders van de bouwsteiger moeten dusdanig worden geconstrueerd,
gedimensioneerd, beschermd en gebruikt dat niemand kan vallen of door vallende voorwerpen kan worden
getroffen.
```

### royal-decree-2001-01-25 p-6f8baedc5746b885f4e8dd8d (cited by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
6. c. De steigers moeten door een bevoegd persoon worden geïnspecteerd :
1° voor hun ingebruikname;
2° daarna, op gezette tijden;
3° na iedere wijziging, periode van niet-gebruiken, blootstelling aan weer en wind of aardschokken, of andere
omstandigheden waardoor de stevigheid of stabiliteit ervan mogelijk is aangetast.
6. d. De ladders moeten stevig genoeg zijn en op de juiste wijze worden onderhouden.
Zij moeten op de juiste wijze worden gebruikt op de plaatsen waarvoor zij bestemd zijn.
6. e. De verrijdbare steigers moeten worden beveiligd tegen ongewilde verplaatsingen.
7. Hefwerktuigen.
7. a. Ieder hefwerktuig en elk hulpstuk, met inbegrip van de bestanddelen, bevestigingspunten, verankeringen
en steunen moeten :
1° goed zijn ontworpen en geconstrueerd en stevig genoeg zijn voor het gebruik dat ervan wordt gemaakt;
2° op de juiste wijze worden geïnstalleerd en gebruikt;
3° in een goede staat van onderhoud zijn;
4° overeenkomstig de vigerende wetsvoorschriften regelmatig worden nagekeken en aan tests en controles
worden onderworpen;
5° worden bediend door gekwalificeerde werknemers die hiervoor speciaal zijn opgeleid.
7. b. Op elk hefwerktuig en elk hulpstuk moet het maximumlaadvermogen duidelijk zichtbaar zijn aangegeven.
7. c. De hefwerktuigen en de hulpstukken mogen niet voor andere doeleinden worden gebruikt dan die
waarvoor zij bestemd zijn.
```

### royal-decree-2001-01-25 p-36f0b898f680ba95dd56852c (context by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
6. c. Transparante of lichtdoorlatende wanden en met name volledig glazen wanden in de ruimten of in de
onmiddellijke omgeving van werkplekken en verkeersroutes, dienen duidelijk te worden gemarkeerd en van
veiligheidsmateriaal vervaardigd te zijn of goed gescheiden te zijn van deze werkplekken en verkeersroutes en
wel zodanig dat de werknemers niet met deze wanden in aanraking kunnen komen en niet gewond kunnen raken
bij verbrijzeling ervan.
7. Ramen en bovenlichten van de ruimten.
7. a. Ramen, bovenlichten en ventilatie-inrichtingen dienen door de werknemers zonder risico te kunnen worden
geopend, gesloten, geregeld en vastgezet.
In geopende stand mogen zij geen gevaar voor de werknemers opleveren.
7. b. Ramen en bovenlichten dienen zodanig te zijn ontworpen en uitgerust dat zij kunnen worden
schoongemaakt zonder gevaar voor de werknemers die dit schoonmaakwerk verrichten of voor de aanwezige
werknemers.
8. Deuren en poorten.
8. a. De lokatie, het aantal, de gebruikte materialen en de afmetingen van deuren en poorten zijn afhankelijk van
de aard en de bestemming van de ruimten.
8. b. Op doorzichtige deuren dient op ooghoogte een markering te worden aangebracht.
8. c. Klapdeuren en poorten moeten transparant zijn of van transparante kijkvensters zijn voorzien.
8. d. Wanneer de transparante of lichtdoorlatende oppervlakten van deuren en poorten niet van
veiligheidsmateriaal zijn vervaardigd en de vrees bestaat dat werknemers bij het verbrijzelen van een van deze
oppervlakten gewond kunnen raken, dienen deze oppervlakten tegen indrukken of induwen te zijn beschermd.
```

### royal-decree-2001-01-25 p-a11fc943d23557ba34bcecac (cited by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-8dcff235-8ee2-4f57-932c-2ced0eb49188, lk-b5294550-851e-4211-a693-d9bac83ce581, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11, lk-f1031c28-0f84-4790-9b09-c733f4a83f90)

```text
8. Voertuigen en grondverzet- en materiaalverladingsmachines.
8. a. Alle voertuigen en grondverzet- en materiaalverladingsmachines moeten :
1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen
van de ergonomie;
2° in een goede staat van onderhoud zijn;
3° op de juiste wijze worden gebruikt.
8. b. De bestuurders en bedieners van voertuigen en machines voor grondverzetwerkzaamheden en
materiaalverlading moeten hiervoor speciaal zijn opgeleid.
8. c. Er moeten voorzorgsmaatregelen worden getroffen om te voorkomen dat voertuigen of machines voor
grondverzetwerkzaamheden en materiaalverlading in uitgravingen of in het water terechtkomen.
8. d. Evenwel moeten grondverzet- en materiaalverladingsmachines voorzien zijn van een constructie die moet
voorkomen dat de bestuurder, ingeval de machine omslaat, wordt verpletterd en die bescherming biedt tegen
vallende voorwerpen.
9. Installaties, machines en uitrustingen.
9. a. Installaties, machines en uitrustingen, met inbegrip van al dan niet gemotoriseerde handwerktuigen,
moeten :
1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen
van de ergonomie;
2° in een goede staat van onderhoud zijn;
3° uitsluitend worden gebruikt voor werkzaamheden waarvoor zij zijn ontworpen;
```

### royal-decree-2001-01-25 p-458f8b9a502300f9070207db (cited by lk-55dccf7e-5ff2-4f8f-9370-176fa7ae12e3, lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11)

```text
4° worden bediend door werknemers die hiervoor speciaal zijn opgeleid.
9. b. Installaties en toestellen onder druk moeten, overeenkomstig de vigerende wetsvoorschriften, regelmatig
worden nagekeken en aan tests en controles worden onderworpen.
10. Uitgravingen, bouwputten, ondergrondse werkzaamheden, tunnels, grondverzetwerkzaamheden.
10. a. Bij een uitgraving, bouwput, ondergronds werk of tunnel moeten passende voorzorgsmaatregelen
worden genomen :
1° door middel van passende stut- of taludwerkzaamheden;
Pagina 33 van 37 Copyright Belgisch S taatsblad 18-04-2023
2° om gevaren in verband met het vallen van personen, materiaal of voorwerpen dan wel overstromingsgevaar
te voorkomen;
3° om te zorgen voor voldoende ventilatie op alle werkplekken zodat er een gezonde werkomgeving ontstaat
die niet gevaarlijk of schadelijk is voor de luchtwegen;
4° om de werknemers de gelegenheid te bieden om zich in geval van brand, overstroming of instorting in
veiligheid te brengen.
10. b. Vóór het begin van de grondverzetwerkzaamheden moeten maatregelen worden getroffen om gevaren
in verband met ondergrondse kabels en andere distributiesystemen op te sporen en tot een minimum te
beperken.
10. c. Er moeten veilige wegen naar en vanuit de uitgraving worden aangelegd.
10. d. De uitgegraven aarde, het materiaal en de voertuigen die in gebruik zijn moeten op veilige afstand van de
uitgravingen worden gehouden; in voorkomend geval moet passend hekwerk worden geplaatst.
```

### royal-decree-2001-01-25 p-ce41d7961e53ed3187a6f99e (cited by lk-9ab200cc-9431-4761-9386-45ef5862333a, lk-affd0ddf-82ab-4b17-9f36-d52f90636785, lk-e8f9dd34-f0d8-4f76-ace5-f0f40340886d)

```text
of onvoldoende zuurstof bevat, of ontvlambaar kan zijn, dient de atmosfeer in deze zone te worden
gecontroleerd en moeten passende maatregelen worden genomen om elk gevaar te voorkomen.
6. c. Een werknemer mag in geen enkel geval worden blootgesteld aan een atmosfeer met verhoogd risico.
Hij moet in ieder geval permanent van buitenaf worden geobserveerd en alle passende voorzorgsmaatregelen
moeten worden getroffen opdat hem onmiddellijk op doeltreffende wijze hulp kan worden geboden.
7. Temperatuur.
De temperatuur dient, rekening houdende met de toegepaste werkmethoden en de van de werknemers
verlangde lichaamsinspanningen, tijdens het werken te zijn afgestemd op het menselijk organisme.
8. Natuurlijke en kunstverlichting van werkplekken, ruimten en verkeersroutes op de bouwplaats.
8. a. Werkplekken, ruimten en verkeersroutes dienen zoveel mogelijk en voldoende natuurlijk te worden verlicht
en 's nachts en overdag wanneer het daglicht niet volstaat op passende en voldoende wijze met kunstlicht te
worden verlicht. Eventueel dienen verplaatsbare, schokbestendige lichtbronnen te worden gebruikt.
De voor de kunstverlichting gebruikte kleur mag de waarneming van de markeringstekens of -borden niet
wijzigen of beïnvloeden.
8. b. De installaties voor de verlichting van ruimten, werkplekken en verkeersroutes dienen zodanig te zijn
geplaatst dat het type verlichting voor de werknemers geen ongevallenrisico meebrengt.
8. c. Ruimten, werkplekken en verkeersroutes waar het uitvallen van de kunstverlichting grote risico's voor de
werknemers kan opleveren dienen met een toereikende noodverlichting te zijn uitgerust.
9. Deuren en poorten.
9. a. Schuifdeuren moeten voorzien zijn van een veiligheidssysteem waardoor verhinderd wordt dat zij uit de
```

### royal-decree-2001-01-25 p-1f6c5865e3cbdcb0910397dd (cited by lk-9ab200cc-9431-4761-9386-45ef5862333a, lk-affd0ddf-82ab-4b17-9f36-d52f90636785)

```text
rails lopen en omvallen.
9. b. Deuren en poorten die naar boven toe opengaan dienen te zijn voorzien van een veiligheidssysteem
waardoor zij niet kunnen terugvallen.
9. c. Deuren en poorten in het tracé van vluchtroutes dienen op passende wijze te zijn gemarkeerd.
9. d. In de onmiddellijke omgeving van poorten die hoofdzakelijk voor het verkeer van voertuigen zijn bestemd,
dienen zich, althans wanneer de doorgang voor voetgangers niet veilig is, deuren voor voetgangers te bevinden
die duidelijk zichtbaar als zodanig dienen te zijn gemarkeerd en te allen tijde toegankelijk dienen te zijn.
9. e. Automatische deuren en poorten dienen zodanig te functioneren dat zij geen gevaar voor de werknemers
opleveren.
Zij dienen te zijn voorzien van gemakkelijk herkenbare en bereikbare noodstopvoorzieningen en dienen, behalve
wanneer zij bij stroomonderbreking automatisch opengaan, met de hand te kunnen worden geopend.
10. Verkeersroutes - gevarenzones.
Pagina 29 van 37 Copyright Belgisch S taatsblad 18-04-2023
10. a. Verkeersroutes, met inbegrip van trappen, vaste ladders en laadplatforms en -hellingen, moeten zodanig
worden berekend, gesitueerd, ingericht en gereedgemaakt dat zij gemakkelijk, volledig veilig en overeenkomstig
hun bestemming kunnen worden gebruikt en dat de werknemers die zich in de buurt van deze verkeersroutes
bevinden geen enkel risico lopen.
10. b. De afmetingen van voor het verkeer van personen en/of goederen bestemde verkeersroutes, inclusief
die waar wordt gelost of geladen, dienen te worden afgestemd op het mogelijke aantal gebruikers en de aard van
het werk.
```

### royal-decree-2001-01-25 p-8056ac40b95752eb359bcd1d (cited by lk-9ab200cc-9431-4761-9386-45ef5862333a)

```text
Wanneer op deze verkeersroutes vervoermiddelen worden gebruikt, dient voor de andere op de bouwplaats
aanwezige personen een voldoende veiligheidsafstand in acht te worden genomen of dienen passende
beschermende maatregelen te worden getroffen.
De routes dienen duidelijk te worden gemarkeerd, regelmatig gecontroleerd en onderhouden.
10. c. De voor voertuigen bestemde verkeersroutes dienen op voldoende afstand te zijn gelegen van deuren,
poorten, doorgangen voor voetgangers, gangen en trappen.
10. d. Indien de bouwplaats zones bevat waarvoor een beperkte toegang geldt, dienen deze zones te worden
uitgerust met voorzieningen die verhinderen dat onbevoegde werknemers deze zones betreden.
Er dienen de nodige maatregelen te worden getroffen om werknemers die gevarenzones mogen betreden te
beschermen.
Gevarenzones dienen zeer duidelijk gemarkeerd te worden.
11. Laadplatforms en -hellingen.
11. a. Laadplatforms en -hellingen dienen aangepast te zijn aan de omvang van de te vervoeren lasten.
11. b. Laadplatforms dienen over ten minste één uitgang te beschikken.
11. c. Laadhellingen dienen zo veilig te zijn dat werknemers er niet ten val kunnen komen.
12. Bewegingsruimte op de werkplek.
Het oppervlak van de werkplek moet zodanig zijn ingedeeld dat de werknemers rekening houdend met de
aanwezige noodzakelijke uitrusting of materialen, voldoende bewegingsvrijheid voor hun werkzaamheden
hebben.
13. Eerste hulp.
```

### royal-decree-2001-01-25 p-8c2eb12451fe3457205a30cb (context by lk-9ab200cc-9431-4761-9386-45ef5862333a)

```text
13. a. De werkgever dient ervoor te zorgen dat er op elk moment gekwalificeerd personeel aanwezig is om
eerste hulp te verlenen.
Er dienen maatregelen te worden getroffen om werknemers die betrokken zijn bij een ongeval of die plotseling
onwel worden, te kunnen vervoeren voor medische verzorging.
13. b. Wanneer de omvang van de bouwplaats of de aard van de werkzaamheden dat noodzakelijk maakt,
dienen een of meer ruimten beschikbaar te zijn voor het verlenen van eerste hulp.
13. c. De voor het verlenen van eerste hulp bestemde ruimten dienen te worden voorzien van de uitrusting en
de materialen die voor deze hulp absoluut noodzakelijk zijn en dienen gemakkelijk met brancards toegankelijk te
zijn.
Zij moeten worden gemarkeerd overeenkomstig de bepalingen betreffende de veiligheids- en
gezondheidssignalering op het werk.
13. d. Ook op alle plaatsen waar de arbeidsomstandigheden dat vereisen dient materiaal voor eerste hulp
aanwezig te zijn.
Dit materiaal dient te zijn voorzien van een passende markering en dient gemakkelijk bereikbaar te zijn.
Het adres en het telefoonnummer van de plaatselijke eerste hulppost moeten duidelijk zichtbaar zijn
aangegeven.
14. Sanitaire voorzieningen.
14. a. Kleedkamers en garderobekasten.
14. a. 1°. Indien de werknemers speciale werkkleding moeten dragen en hun uit gezondheids- of
betamelijkheidsoverwegingen niet kan worden verzocht zich in een andere ruimte om te kleden, dienen er voor
```

### royal-decree-2001-01-25 p-1acbc3dbaac192f185b169d8 (context by lk-9ab200cc-9431-4761-9386-45ef5862333a)

```text
14. b. 3°. Wanneer er geen douches in de zin van punt 14, b, 1°, eerste alinea, noodzakelijk zijn, dienen in de
Pagina 30 van 37 Copyright Belgisch S taatsblad 18-04-2023
nabijheid van de werkplekken en de kleedruimten voldoende geschikte wastafels met stromend (zo nodig warm)
water te worden geplaatst.
Voor mannen en vrouwen dienen er aparte wastafels te worden geplaatst of de wastafels dienen gescheiden te
worden gebruikt, wanneer de betamelijkheid zulks vereist.
14. b. 4°. Indien de douche- of wasruimten en de kleedruimten van elkaar gescheiden zijn, dienen deze ruimten
onderling met elkaar in verbinding te staan.
14. c. Toiletten en wasgelegenheid.
De werknemers dienen in de nabijheid van hun werkplek te kunnen beschikken over verpozingsruimten,
kleedkamers en douche- of wasruimten en speciale ruimten voorzien van voldoende toiletten en wastafels.
Voor mannen en vrouwen dienen aparte toiletten te worden ingericht of de toiletten dienen gescheiden te
worden gebruikt.
15. Verpozingsruimten en onderkomens.
15. a. Wanneer de veiligheid of de gezondheid van de werknemers zulks met name vanwege de aard van het
werk of het aantal werknemers of vanwege de afgelegenheid van de bouwplaats noodzakelijk maakt, dienen de
werknemers de beschikking te hebben over gemakkelijk bereikbare verpozingsruimten en/of onderkomens.
15. b. De verpozingsruimten en/of onderkomens dienen voldoende ruim bemeten te zijn en uitgerust met een
gezien het aantal werknemers voldoende aantal tafels en stoelen met rugleuning.
15. c. Bij ontbreken van dergelijke ruimten dienen de werknemers de beschikking te hebben over andere
```

### royal-decree-2001-01-25 p-4bf56afcac5089d123a6d1d7 (cited by lk-9ab200cc-9431-4761-9386-45ef5862333a)

```text
faciliteiten waar zij zich tijdens werkpauzes kunnen ophouden.
15. d. Vaste onderkomens moeten voldoende sanitaire voorzieningen, een eetruimte en een
ontspanningsruimte omvatten, behalve indien zij slechts bij uitzondering worden gebruikt.
Zij moeten uitgerust zijn met bedden, kasten, tafels en stoelen met rugleuning met inachtneming van het aantal
werknemers, en bij de verdeling moet rekening worden gehouden met de eventuele aanwezigheid van
werknemers van beide seksen.
15. e. In de verpozingsruimten en onderkomens dienen de nodige maatregelen te worden getroffen om niet-
rokers te beschermen tegen de door tabaksrook veroorzaakte overlast.
16. Zwangere vrouwen en zogende moeders.
Zwangere vrouwen en zogende moeders moeten de gelegenheid hebben om onder passende omstandigheden
te gaan liggen om uit te rusten.
17. Gehandicapte werknemers.
Bij de inrichting van werkplaatsen dient, in voorkomend geval, rekening te worden gehouden met gehandicapte
werknemers.
Dit geldt met name voor deuren, verkeersroutes, trappen, douches, wastafels, toiletten en werkplekken die
door gehandicapte werknemers worden gebruikt en werkplekken waar zij rechtstreeks werkzaam zijn.
18. Voorschriften van uiteenlopende aard.
18. a. De omgeving en de omtrek van de bouwplaats dienen te worden gemarkeerd en te zijn omgeven door
afzettingen, zodat zij duidelijk zichtbaar en als zodanig herkenbaar zijn.
18. b. De werknemers dienen zowel op de bouwplaats, als in de verschillende ruimten en in de nabijheid van de
```

### royal-decree-2001-01-25 p-6fa04e9e4ef69b239f221ec0 (context by lk-9ab200cc-9431-4761-9386-45ef5862333a)

```text
werkplek, over voldoende drinkwater en eventueel over een andere geschikte, alcoholvrije drank te kunnen
beschikken.
18. c. De werknemers dienen :
- over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen nuttigen;
- zo nodig over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen
bereiden.
Art. 2N3. Deel B. - Specifieke minimumvoorschriften voor de werkplekken op bouwplaatsen.
Inleidende opmerking.
Indien specifieke omstandigheden zulks vereisen, moet de indeling van de minimumvoorschriften in twee
afdelingen, zoals hierna is gedaan, niet bindend worden geacht.
Afdeling I. - Werkplekken in ruimten op de bouwplaatsen.
1. Stabiliteit en stevigheid.
De ruimten moeten een constructie en een stabiliteit bezitten die aangepast zijn aan de aard van het gebruik dat
ervan wordt gemaakt.
2. Deuren van nooduitgangen.
De deuren van nooduitgangen dienen naar buiten open te gaan.
Deze deuren moeten op zodanige wijze zijn gesloten dat ze gemakkelijk en onmiddellijk kunnen worden geopend
door iedereen die ze in geval van nood moet gebruiken.
Schuif- en draaideuren mogen niet als nooduitgang worden gebruikt.
3. Ventilatie.
```

### royal-decree-2001-01-25 p-026431281fa996001641d1cb (context by lk-e74990ef-b42b-4860-9c4a-46b69d4b8c11)

```text
11. Sloopwerkzaamheden.
Indien de sloop van een gebouw of een werk gevaar kan opleveren :
1° moeten passende voorzorgen, methoden en procedures worden aanvaard;
2° mogen de werkzaamheden slechts worden gepland en uitgevoerd onder toezicht van een bevoegd persoon.
12. Metaal- en betonconstructies, bekisting en zware prefabelementen.
12. a. Metaal- en betonconstructies en hun onderdelen, bekistingen, prefabelementen of tijdelijke stutten en
schoren mogen slechts worden gemonteerd of gedemonteerd onder toezicht van een bevoegd persoon.
12. b. Er moeten toereikende voorzorgsmaatregelen worden getroffen om de werknemers te beschermen
tegen gevaren die samenhangen met de breekbaarheid of de tijdelijke instabiliteit van een werk.
12. c. Bekistingen, tijdelijke stutten en schoren moeten zodanig ontworpen, berekend, geïnstalleerd en
onderhouden worden dat zij zonder gevaar de spanning kunnen dragen waaraan zij kunnen blootstaan.
13. Bouwkuipen en caissons.
13. a. Alle bouwkuipen en caissons moeten :
1° goed geconstrueerd zijn, met geschikt en stevig materiaal dat voldoende resistent is;
2° voorzien zijn van een adequate uitrusting die de werknemers in staat stelt een veilig onderkomen te vinden
wanneer water of materiaal binnendringt.
13. b. Een bouwkuip of caisson mag slechts worden gebouwd, geïnstalleerd, aangepast of gedemonteerd
onder toezicht van een bevoegd persoon.
13. c. Alle bouwkuipen en caissons moeten regelmatig door een bevoegd persoon worden geïnspecteerd.
14. Werken op het dak.
```

### royal-decree-38-1967 p-072f5b1e24ca60449d04edec (cited by lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5, lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
§ 2. [5 De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een
administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §
1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.]5
In geval van beroep tegen de beslissing van de bevoegde ambtenaar kunnen de arbeidsgerechten, wanneer
verzachtende omstandigheden aanwezig zijn, het bedrag van een opgelegde administratieve geldboete onder het
in het artikel 17bis vermelde minimumbedrag verminderen, zonder dat de geldboete lager mag zijn dan 40 pct.
van het minimum van het in artikel 17bis bepaalde bedrag.
In dezelfde beslissing waarin hij een administratieve geldboete oplegt, kan de bevoegde ambtenaar geheel of
gedeeltelijk uitstel van de tenuitvoerlegging van de betaling van die geldboete toekennen.
Het uitstel is enkel mogelijk indien de bevoegde ambtenaar in de referteperiode geen andere administratieve
geldboete heeft opgelegd aan de betrokkene.
De referteperiode is de periode van [4 vijf jaar]4 voorafgaand aan de datum waarop de inbreuk gepleegd wordt
die achteraf aanleiding geeft tot de beslissing tot oplegging van een administratieve geldboete waarin de
bevoegde ambtenaar het uitstel toekent.
Het uitstel geldt voor een proefperiode van [4 vijf jaar]4. De proefperiode gaat in vanaf de datum van
kennisgeving van de beslissing tot oplegging van de administratieve geldboete.
Het uitstel wordt van rechtswege herroepen wanneer een nieuwe inbreuk wordt gepleegd binnen de
proefperiode en deze nieuwe inbreuk leidt tot een beslissing tot de oplegging van een nieuwe administratieve
geldboete.
Het uitstel wordt herroepen in dezelfde beslissing waarin een administratieve geldboete wordt opgelegd voor
```

### royal-decree-38-1967 p-2f2ee966dc507a7bc4fe10a6 (cited by lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5, lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
de nieuwe inbreuk gepleegd gedurende de proefperiode.
De administratieve geldboete waarvan de betaling uitvoerbaar wordt door de herroeping van het uitstel, wordt
zonder beperking samengevoegd met deze die wordt opgelegd voor de nieuwe inbreuk.
In geval van beroep tegen de beslissing van de bevoegde ambtenaar hebben de arbeidsgerechten dezelfde
bevoegdheden als deze ambtenaar wat betreft het uitstel. Alle voornoemde nadere regels betreffende het uitstel
zijn van toepassing.
[5 § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging
van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro
worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag
bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000
euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het
bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.]5
Pagina 18 van 38 Copyright Belgisch S taatsblad 09-06-2026
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5, lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### royal-decree-38-1967 p-c287c94742d6a704410f9234 (cited by lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5, lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
§ 4. De sanctie bedoeld in § 1, 2° en 3°, is niet van toepassing op de zelfstandigen die tegelijk een
vervangingsinkomen ontvangen en die ten gevolge van deze genoemde feiten tijdelijk het recht op dit
vervangingsinkomen verliezen of om die reden aan een andere administratieve of strafrechtelijke sanctie
onderworpen zijn.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 87, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 42, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-08-10/03, art. 20, 064; Inwerkingtreding : 28-08-2015>
(4)<W 2016-07-01/01, art. 14, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2025-07-18/06, art. 240, 099; Inwerkingtreding : 01-10-2025>
```

### royal-decree-38-1967 p-1021c54531de4522bf34e157 (context by lk-6e9744e1-7ade-47e0-96f8-d1aa45ef31a5, lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
Art. 17ter.[1 De administratieve geldboete waarvan sprake in het vorige artikel wordt opgelegd door de houder
van de managementfunctie van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, bedoeld in
```

### royal-decree-38-1967 p-480d18105e50960318975559 (context by lk-ac994167-27c1-4535-bf45-ce95bb4e8173)

```text
artikel 23bis.]5
[5 § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op
per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of
aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is
door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag
van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast.]5
```

### social-documents-royal-decree-5-1978 p-dd17952e04340ed04357a556 (context by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6. Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het geschrift bedoeld in artikel 123 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
(Dit geschrift moet worden opgesteld overeenkomstig de artikelen 123 en 124 van voornoemde wet van 3 juli 1978.) <W 2003-01-24/33, art. 3, 011; Inwerkingtreding : 01-01-2003>
```

### social-documents-royal-decree-5-1978 p-2721b2268f7c34ea0c131f7d (cited by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6bis.<L 2002-08-02/45, art. 110, 010; Inwerkingtreding : 29-08-2002> Worden eveneens beschouwd als sociale documenten waarvan het bijhouden voorgeschreven is door dit besluit :
a) het geschrift bedoeld in artikel 119.4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en opgesteld overeenkomstig de bepalingen van artikel 119.4;
b) het geschrift dat de (beroepsinleverings-overeenkomst) vaststelt bedoeld in artikel 105 van de wet van... en opgesteld overeenkomstig artikel 106 van dezelfde wet. <Erratum, zie B.St. 04.10.2002, p. 45091>
(c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4.)
[1 d) de overeenkomst bedoeld in artikel 7 van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding;]1
[2 e) de overeenkomst bedoeld in artikel 7 van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget.]2 <W 2006-12-27/30, art. 182, 012; Inwerkingtreding : 01-01-2007>
----------
(1)<W 2018-03-30/32, art. 16, 017; Inwerkingtreding : 01-01-2018>
(2)<W 2019-03-17/05, art. 16, 019; Inwerkingtreding : 01-03-2019>
Hoofdstuk IIbis. <Ingevoegd bij W 2002-03-05/30, art. 9; Inwerkingtreding : 01-04-2002> Bijzondere reglementering voor werkgevers die in België werknemers [1 detacheren]1.
----------
(1)<W 2020-06-12/05, art. 12, 020; Inwerkingtreding : 30-07-2020>
```

### social-documents-royal-decree-5-1978 p-8e68d695bc29f708a419597f (cited by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6ter.[1 Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgisch grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van dit artikel tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.]1
----------
(1)<W 2016-12-11/03, art. 19, 016; Inwerkingtreding : 30-12-2016>
```

### social-documents-royal-decree-5-1978 p-b04323817756abfdd55d3f4b (context by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6quater.<W 2006-12-27/30, art. 144, 012; Inwerkingtreding : 01-04-2007> De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit.
[1 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-ba0f2772ec9c9232b3a3ee76 (context by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007> Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden.
[1 Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-4eba4fa6ee3364e37106d347 (cited by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 6octies. [1 De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>
Hoofdstuk III. _ Toezicht.
```

### social-documents-royal-decree-5-1978 p-509c0bca5ea367f578f531a9 (context by lk-8c27d1a8-d5e6-47ed-a9f4-2a3795623cae)

```text
Art. 7. [1 De inbreuken op de bepalingen van dit koninklijk besluit en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit koninklijk besluit en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 7, 015; Inwerkingtreding : 01-07-2011>
```

### social-penal-code-2010 p-0ff169d595bdb2ef6217c26b (context by lk-78103a57-1304-479a-b292-e7564c989d7c)

```text
§ 9. In geval van beroep tegen de beslissing van de bevoegde administratie tot oplegging van een
administratieve geldboete kunnen de arbeidsgerechten het uitstel dat door de bevoegde administratie werd
verleend niet herroepen. Ze kunnen evenwel het uitstel verlenen wanneer de bevoegde administratie het
geweigerd heeft.
[2 De arbeidsgerechten kunnen uitstel verlenen onder dezelfde voorwaarden en volgens dezelfde nadere regels
als deze die in de vorige paragrafen zijn bepaald voor de bevoegde administratie.]2
----------
(1)<W 2013-11-11/03, art. 10, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-15/19, art. 57, 068; Inwerkingtreding : 01-07-2024>
(3)<W 2026-03-16/16, art. 34, 073; Inwerkingtreding : 01-09-2026>
BOEK 2. - De inbreuken en hun bestraffing in het bijzonder
HOOFDSTUK 1. - Inbreuken tegen de persoon van de werknemer
Afdeling 1. - De persoonlijke levenssfeer van de werknemer
```

### social-penal-code-2010 p-7ec3dc3c2f5ade361dbd2422 (cited by lk-78103a57-1304-479a-b292-e7564c989d7c)

```text
Art. 117. Medische onderzoeken
Met een sanctie van niveau 2 wordt bestraft :
1° De werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 28 januari 2003 betreffende de
medische onderzoeken die binnen het kader van de arbeidsverhoudingen worden uitgevoerd :
a) biologische tests, medische onderzoeken of mondelinge informatiegaring heeft laten uitvoeren met het oog
op het verkrijgen van medische informatie over de gezondheidstoestand of stamboominformatie van een
werknemer of kandidaat-werknemer om andere redenen dan die welke verband houden met de huidige
geschiktheid van de werknemer voor en de specifieke kenmerken van de openstaande betrekking, buiten de
gevallen bij een besluit vastgesteld na overleg in de Ministerraad;
b) biologische tests of medische onderzoeken heeft laten uitvoeren door een persoon die niet de
preventieadviseur- arbeidsgeneesheer was, die verbonden is aan de afdeling belast met het medisch toezicht van
de interne dienst voor preventie en bescherming op het werk of aan de afdeling belast met het medisch toezicht
van de externe dienst voor preventie en bescherming op het werk waarop de werkgever een beroep doet;
2° de preventieadviseur-arbeidsgeneesheer die de krachtens 1°, a) verboden biologische tests, medische
onderzoeken of mondelinge informatiegaring heeft aangevraagd of [1 uitgevoerd]1, in strijd met de voornoemde
wet van 28 januari 2003;
Pagina 65 van 130 Copyright Belgisch S taatsblad 10-09-2026
3° eenieder die, in strijd met de voornoemde wet van 28 januari 2003, biologische tests of medische
onderzoeken heeft [1 uitgevoerd]1, terwijl hij niet de preventieadviseur-arbeidsgeneesheer was, die verbonden is
aan de afdeling belast met het medisch toezicht van de interne dienst voor preventie en bescherming op het
```

### social-penal-code-2010 p-d57a23e9058036c8a8487da0 (cited by lk-78103a57-1304-479a-b292-e7564c989d7c)

```text
werk of aan de afdeling belast met het medisch toezicht van de externe dienst voor preventie en bescherming
op het werk waarop de werkgever een beroep doet;
[2 De daders van of deelnemers aan]2 de inbreuken bedoeld in het eerste lid, 1°, 2° en 3° kunnen worden
veroordeeld tot ontzetting overeenkomstig [2 artikel 47]2 van het Strafwetboek.
[2 Indien de daders van of de deelnemers aan]2 inbreuken bedoeld in het eerste lid, 1°, 2° en 3° beoefenaars
van de geneeskunde zijn, kan de rechter hun bovendien het verbod opleggen om gedurende een termijn van een
maand tot drie jaar de geneeskunde uit te oefenen.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers of kandidaat-werknemers.
----------
(1)<W 2016-02-29/09, art. 59, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2026-03-16/16, art. 35, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-42299fcfcb3f6e614215a1a1 (context by lk-78103a57-1304-479a-b292-e7564c989d7c)

```text
Art. 118.Informatie inzake medische onderzoeken
Met een sanctie [1 van niveau 1]1 wordt bestraft, de werkgever [1 ...]1 die, in strijd met de wet van 28 januari
2003 betreffende de medische onderzoeken die binnen het kader van de arbeidsverhoudingen worden
uitgevoerd, wanneer hij heeft besloten om een werknemer of een kandidaat-werknemer aan een medisch
onderzoek of een toegelaten biologische test te onderwerpen, hem tien dagen voor het onderzoek bij een
vertrouwelijke en aangetekende brief niet heeft meegedeeld naar welke gegevens wordt gezocht, welk onderzoek
wordt uitgevoerd en om welke redenen dat gebeurt.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers of kandidaat-werknemers.
----------
(1)<W 2024-05-15/19, art. 58, 068; Inwerkingtreding : 01-07-2024>
Afdeling 2. [1 - De preventie van psychosociale risico's op het werk, waaronder stress, geweld, pesterijen of
ongewenst seksueel gedrag op het werk, gezondheid en veiligheid op het werk en welzijn van de werknemers bij
de uitvoering van hun werk]1
----------
(1)<W 2016-02-29/09, art. 7, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-78103a57-1304-479a-b292-e7564c989d7c)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-78103a57-1304-479a-b292-e7564c989d7c)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### social-penal-code-2010 p-54639b623fda74b49de524ae (context by lk-ff1d5e2d-b97b-40a0-bbb0-1d4ae7119ce7)

```text
wettelijke bepalingen;
10° niet de verplichtingen van de hiërarchische lijn bepaalt inzake de preventie van psychosociale risico's op het
werk;
11° niet de nodige maatregelen treft opdat de werknemers, de leden van de hiërarchische lijn en de leden van
het comité voor preventie en bescherming op het werk zouden beschikken over de nuttige informatie die is
voorgeschreven door de Koning;
12° er niet op toeziet dat de werknemers, de leden van de hiërarchische lijn en de leden van het comité voor
preventie en bescherming op het werk de door de Koning vastgestelde opleiding ontvangen.
De inbreuken bedoeld in het eerste lid, 4° en 5° worden bestraft met een sanctie van niveau 4 wanneer ze
Pagina 67 van 130 Copyright Belgisch S taatsblad 10-09-2026
gezondheidsschade of een arbeidsongeval tot gevolg hebben gehad voor een werknemer.]1
----------
(1)<W 2016-02-29/09, art. 10, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-9ea99bf8f3e237d7ff21a756 (cited by lk-ff1d5e2d-b97b-40a0-bbb0-1d4ae7119ce7)

```text
Art. 122/1. [1 Toepassing van de procedures die toegankelijk zijn voor de werknemers
Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en de
uitvoeringsbesluiten ervan :
1° in het kader van een verzoek tot formele psychosociale interventie met een hoofdzakelijk collectief karakter :
a) geen overleg pleegt met het comité voor preventie en bescherming op het werk of met de
vakbondsafvaardiging, onder de voorwaarden en volgens de nadere regels bepaald door de Koning;
b) niet zijn gemotiveerde beslissing meedeelt betreffende de gevolgen die hij aan het verzoek geeft, onder de
voorwaarden en volgens de nadere regels bepaald door de Koning;
c) niet de nodige collectieve preventiemaatregelen treft, voor zover hij een impact heeft op het gevaar;
d) naar aanleiding van de voorstellen van de preventieadviseur psychosociale aspecten, geen
preventiemaatregelen treft die tot doel hebben de risico's die een individueel karakter vertonen te ondervangen
om te voorkomen dat de gezondheid van de werknemer die het verzoek heeft ingediend ernstig wordt
aangetast, voor zover hij een impact heeft op het gevaar;
2° in het kader van een verzoek tot formele psychosociale interventie met een hoofdzakelijk individueel
karakter of voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk :
a) niet de werknemer op de hoogte brengt van de individuele maatregelen die hij ten aanzien van hem
overweegt te nemen, onder de voorwaarden en volgens de nadere regels bepaald door de Koning;
b) geen afschrift van het advies van de preventieadviseur psychosociale aspecten meedeelt aan de werknemer
ten aanzien van wie hij overweegt individuele maatregelen te nemen die zijn arbeidsvoorwaarden wijzigen;
```

### social-penal-code-2010 p-6ba9a872df0b1aa9bee0cbed (cited by lk-ff1d5e2d-b97b-40a0-bbb0-1d4ae7119ce7)

```text
c) niet de werknemer bedoeld in b) hoort tijdens een onderhoud waarbij deze zich kan laten bijstaan door een
persoon naar zijn keuze;
d) niet zijn gemotiveerde beslissing meedeelt betreffende de gevolgen die hij aan het verzoek geeft, onder de
voorwaarden en volgens de nadere regels bepaald door de Koning;
e) voor zover hij een impact heeft op het gevaar, niet de passende preventiemaatregelen treft om een einde te
maken aan de schade geleden door de werknemer die het verzoek heeft ingediend;
3° in het kader van een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of
ongewenst seksueel gedrag op het werk :
a) niet zijn gemotiveerde beslissing meedeelt betreffende de gevolgen die hij geeft aan de voorstellen voor
bewarende maatregelen van de preventieadviseur psychosociale aspecten onder de voorwaarden en volgens de
nadere regels bepaald door de Koning;
b) nalaat contact te leggen met de werkgever van de onderneming van buitenaf, wiens werknemers permanent
werkzaamheden uitvoeren bij de werkgever, opdat de individuele preventiemaatregelen die moeten getroffen
worden ten aanzien van een werknemer van deze onderneming die gebruik heeft gemaakt van de interne
procedure bij de werkgever onder de voorwaarden bepaald door de Koning, daadwerkelijk zouden kunnen
toegepast worden;
c) geen afschrift van het advies van de preventieadviseur psychosociale aspecten meedeelt op verzoek van de
persoon die het verzoek heeft ingediend of van de in dit verzoek vermelde aangeklaagde, in de hypothese dat zij
overwegen een rechtsvordering in te stellen;
4° elementen van het advies van de preventieadviseur psychosociale aspecten meedeelt aan een lid van de
```

### social-penal-code-2010 p-7cc22699c0053c9b937fcfbc (cited by lk-ff1d5e2d-b97b-40a0-bbb0-1d4ae7119ce7)

```text
hiërarchische lijn van de verzoeker, zonder dat dit noodzakelijk is voor de toepassing van de
preventiemaatregelen.
De inbreuk bedoeld in het eerste lid, 2°, e), wordt bestraft met een sanctie van niveau 4 wanneer ze
gezondheidsschade of een arbeidsongeval tot gevolg heeft gehad voor een werknemer.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 11, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-1487e00f930c828a510e931a (context by lk-ff1d5e2d-b97b-40a0-bbb0-1d4ae7119ce7)

```text
Art. 122/2.[1 De preventieadviseur psychosociale aspecten
```

