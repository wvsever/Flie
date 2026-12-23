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
  "seconds": 9.2,
  "detail": "run by the remote factory executor at 95244c72abc0ef92e2067ad3052279227c409446"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 95244c72abc0ef92e2067ad3052279227c409446"
 }
]
```

## lk-00da8b81-5828-41d2-98c8-86870c5d83a1

- inputSha256: `9ba6591a95b3264c28dd3da09ca4d779972e155765e584b6e8b0cb5739697731`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (context), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (cited), flemish-energy-decree-2010/p-974534895b6a2ab570e698d5 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2009/p-32b153004d516d1908ddfeaf (context), flemish-energy-decree-2009/p-b0eb01d70159bafe32ace7fe (cited), flemish-energy-decree-2009/p-45ebfb52dac74f3e4ba5991a (context), flemish-energy-decree-2009/p-ce289a8c65f644aa07002043 (context), flemish-energy-decree-2009/p-f3e3270558aba6e7250f0ec6 (cited), flemish-energy-decree-2009/p-c02d3eb6c9a01c89bac8b503 (context), flemish-energy-decree-2010/p-fb6c9cafc75113798a9697da (context), flemish-energy-decree-2010/p-5873610b28245c0d5d6e16fc (cited), flemish-energy-decree-2010/p-e780fc308fad666b0da5cca4 (context), flemish-energy-decree-2010/p-2390aefe683dad093559bc8c (context), flemish-energy-decree-2010/p-88287c8ca7f8844a161b441e (cited), flemish-energy-decree-2010/p-468516ec0598161f706a8331 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00da8b81-5828-41d2-98c8-86870c5d83a1","kind":"definition","title":"Energiebesluit art. 1.1.1, § 2, 46/2° (version to 31 December 2026, same wording from 1 January 2027): partial rebuilding (gedeeltelijke herbouw) is a new building after demolition of part of an existing one, with a new part of more than 800 m3 protected volume or at least one dwelling unit, or a renovation in which at least 75% of the outer separating structures around the total protected volume after the works are new","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d10739ff268779d4b7556cf5","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 2. In dit besluit wordt verstaan onder :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b0eb01d70159bafe32ace7fe","versionId":"1547365","versionStart":"2026-08-13","quote":"14° beschermd volume : het beschermde volume van het gebouw zoals dat gedefinieerd is in de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f3e3270558aba6e7250f0ec6","versionId":"1547365","versionStart":"2026-08-13","quote":"139° wooneenheid : elke eenheid in een woongebouw die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-5873610b28245c0d5d6e16fc","versionId":"1552302","versionStart":"2027-01-01","quote":"§ 2. In dit besluit wordt verstaan onder :"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-88287c8ca7f8844a161b441e","versionId":"1552302","versionStart":"2027-01-01","quote":"46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;"}],"actor":{"text":"Nobody is addressed: the item defines a term for the whole Energiebesluit. It is used by whoever classifies the works for the EPB requirements, usually the permit holder or notifier as EPB declarant (Energy Decree art. 11.1.9, § 1), not specifically the contractor.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Partial rebuilding means one of two things: (1) constructing a new building after prior demolition of part of an existing building, whether or not combined with renovation of the remaining parts, where the new part has a protected volume over 800 m3 or contains at least one dwelling unit; or (2) a renovation of an existing building in which at least 75% of the separating structures that enclose the total protected volume after the works and border the outside are new.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Protected volume (beschermd volume) is the protected volume of the building as defined in the Belgian standard or the specifications laid down by the Flemish authorities (Energy Decree art. 1.1.3, 14°).","evidenceIds":["e4"]},{"text":"A dwelling unit (wooneenheid) is a unit in a residential building with the housing facilities needed to function autonomously (Energy Decree art. 1.1.3, 139°).","evidenceIds":["e5"]}],"timing":[{"text":"The same definition stands in the version from 1 January 2027.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"New part over 800 m3 protected volume, or at least one dwelling unit; or at least 75% new outer separating structures, measured on the total protected volume after the works.","evidenceIds":["e2"]}],"limitations":["The definition stands in the version of art. 1.1.1 from 20 July 2026, which ends on 31 December 2026; the archived successor version from 1 January 2027 (Codex 1552302) has the same wording for this item. Dates are publisher metadata, not verified legal applicability; earlier versions are not archived.","The sentence joins its limbs with \"of\" without numbering; the split into two alternatives is the reading taken here. The 75% share concerns new structures; the 75% share in the definition of major energy renovation (50°) concerns insulated structures. How the share is measured (for example by area) is not stated.","Works that are partial rebuilding are excluded from \"renovatie\" (112°) and from \"ingrijpende energetische renovatie\" (50°). Which EPB requirements apply to partial rebuilding is not set by this definition.","Whether given works fall in this category is a question of fact for the file; the paragraph names no authority that decides it. Research record only. No executable rule, compliance conclusion or government submission."]}
```

## lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45

- inputSha256: `6cf5da607fc8630746b5e8b562bbaa7be10f9e2940c9d61bf807947d60919f7b`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "6d0a655178e2a8690a6b57a26f2bf366e45353c93632fab4fff6de02d06a477f"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45","kind":"obligation","title":"VLAREBO art. 173/1, § 1, second paragraph: works contractor holds the client's declaration that no technical report is required","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Works contractor (uitvoerder van de werken, art. 158, 10°).","evidenceIds":["e1","e3"]},"action":{"text":"Have available the declaration of the client (bouwheer) that no technical report needs to be drawn up.","evidenceIds":["e1"]},"conditions":[{"text":"Drawing up a technical report is not mandatory for the works (art. 173 exemptions).","evidenceIds":["e1","e5"]},{"text":"Literal reading only: art. 173/1, § 2 (vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes) by its words lifts only the report of the transport to the recognised soil management organisation; it does not mention this declaration, and nothing in art. 173/1 lifts the declaration duty for such transport.","evidenceIds":["e2","e1"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7.","LR5 improvement 2026-12-16: split from the compound record lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7, which two blind Opus initial reviews (run-lr5-opus-w19-c4c2-a and -b, package lp-c4c26a36f17ed1d901e77ee0) found to bundle the art. 173/1 transport-report routes with the separate duty to hold the client's declaration (reviewer b: MAJOR ATOMICITY; reviewer a: MINOR). This record states the duty to hold the client's declaration. Quotations re-checked against the archived text; the original keeps its text and history.","The vehicle-mass derogation of art. 173/1, § 2 (e2) only lifts the duty to report transport to the recognised soil management organisation; on its words it does not lift the duty to hold the declaration. The text sets no form, content, timing or retention period for the declaration; those stay unknown. Whether the duty applies when no soil materials leave the site is not stated (the sentence stands in the transport article); unknown. Flie must not treat the duty as established, or as lifted, for works in which no soil materials are transported.","Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","LR5 improvement 2026-12-23: following blind Opus review claude-w25-rev-a (LOGIC, MINOR) and GPT-6.2 reviews chatgpt-20261220-1731-a7e4 (COVERAGE, MAJOR) and chatgpt-20261220-1725-6d3e (SCOPE, MAJOR), the second condition now states only the literal reading of art. 173/1, § 2 instead of a settled rule 'whatever the vehicle mass', and the limitation says that application to works without transport off site stays unknown in both directions. Art. 173/1 re-read in the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7","evidenceIds":["e1"],"note":"Atomic successor: art. 173/1, § 1, second paragraph, second sentence (client declaration)."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e5"],"note":"Whether a technical report is mandatory follows from art. 173, stated in that record."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-c3d6289294de78d0e6eb6f2d (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-d10739ff268779d4b7556cf5 (cited by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
```

### flemish-energy-decree-2010 p-974534895b6a2ab570e698d5 (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
9° ...;
9°/0 biomassabrandstoffen: gasvormige of vaste brandstoffen die uit biomassa worden geproduceerd;
9° /1 biomethaan : een gas uit organisch-biologische stof dat geproduceerd is met hernieuwbare energiebronnen waarvan de eigenschappen werden gewijzigd als gevolg van een fysische en/of chemische behandeling om het uitwisselbaar te maken met aardgas van het net of het aardgas gebruikt voor voertuigen;
10° biotransportbrandstof : biomassa die wordt aangewend om een voertuig aan te drijven;
10°/0 bosbiomassa: van bosbouw afkomstige biomassa;
10° /1 brandstofcelwagen: een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter, gevoed door een brandstofcel;
11° bruikbare vloeroppervlakte : de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door het VEKA vastgelegde specificaties;
11° /0 bruto nominaal (elektrisch) vermogen: het bruto geïnstalleerd elektrisch vermogen dat de productie-installatie maximaal kan leveren, en dat niet softwarematig of op een andere manier wordt begrensd;
11° /1 bruto thermisch vermogen : het door de constructeur in de technische specificaties van de installatie vermelde maximaal thermisch vermogen, met uitsluiting van het ingaand thermisch vermogen;
11/1/1° burgerparticipatie: het betrekken van minstens 200 burgers door hen financieel te laten participeren, bijvoorbeeld door het aanbieden van aandelen via een coöperatieve vennootschap, of door het aanbieden van een obligatielening;".
11/2° cataloguswaarde : de aanbevolen catalogusprijs van het voertuig in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief BTW, voor een periode van 36 maanden gerekend;
11/3° centrale verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een warmtemeter of een warmwatermeter om het verbruik van verwarming, koeling en warm water te meten, op te slaan en weer te geven, geïnstalleerd bij de warmtewisselaar of het leveringspunt als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient;
12° certificaatgerechtigde : natuurlijke persoon of rechtspersoon die recht heeft op groenestroomcertificaten, overeenkomstig artikel 7.1.1 van het Energiedecreet van 8 mei 2009, of op warmtekrachtcertificaten, overeenkomstig artikel 7.1.2 van het Energiedecreet van 8 mei 2009;
13° certificatenverplichting : verplichting tot het inleveren van een aantal groenestroomcertificaten of warmtekrachtcertificaten, als vermeld in respectievelijk artikel 7.1.10 en 7.1.11 van het Energiedecreet van 8 mei 2009;
14° certificatiesoftware niet-residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type D voor de certificering van een of meer types van bestaande niet-residentiële gebouwen, waarmee het energieprestatiecertificaat niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat niet-residentiële gebouwen, kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° certificatiesoftware residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type A voor de certificering van bestaande residentiële gebouwen en bestaande kleine niet-residentiële gebouwen, en waarmee het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° /1 collectief woongebouw: een residentiële gebouweenheid waarbij verschillende personen die geen huishouden vormen samen wonen met uitzondering van welzijns- of gezondheidsvoorzieningen, internaten in een onderwijsinstelling, slaap-, verblijf- en leefruimtes in kazernes, religieuze gebouwen en penitentiaire voorzieningen;
16° collectieve huisvesting : huisvesting waarbij verschillende personen buiten gezinsverband in hetzelfde residentiële gebouw zijn gedomicilieerd;
16° /1 DABM : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
17° dagmeter : elektriciteitsmeter waarmee het verbruik wordt gemeten tijdens de normale uren, zoals vastgelegd door de netbeheerder;
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1; excerpt; retrieve the complete passage with source.passages)

```text
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het verwarmen van ruimten of processen;
40° /6 factureringsinformatie: de informatie die word
[... 78 more characters]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (cited by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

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

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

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

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-32b153004d516d1908ddfeaf (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
9° /2 afgeleide persoonsgegevens: persoonsgegevens die afgeleid kunnen worden uit de persoonsgegevens die in het kader van dit decreet verzameld worden;
10° afnamepunt : punt waar elektriciteit of aardgas van het net wordt afgenomen en verbruikt;
10° /1 afnamepunt voor thermische energie: punt waar thermische energie van het warmte- of koudenet wordt afgenomen en verbruikt;
10°/2 afnamepunt voor waterstof: punt waar waterstof van een waterstofnet wordt afgenomen en verbruikt;
11° afnemer : elke natuurlijke persoon of rechtspersoon die elektriciteit of aardgas afneemt om te voorzien in zijn eigen behoeftes;
11° /1 afnemer van thermische energie: elke natuurlijke persoon of rechtspersoon die thermische energie afneemt om te voorzien in zijn eigen behoeftes;
12° afsluiten : het buiten dienst stellen van de aansluiting of het ontzeggen van de toegang tot het net door de aansluiting af te koppelen van de installaties van de afnemer;
12° /0 aggregatie: een functie van een natuurlijke persoon of rechtspersoon die verschillende energiehoeveelheden voor afname, consumptie, productie of injectie combineert om op een elektriciteitsmarkt aan te kopen, te verkopen of te veilen;
12° /1 aggregator: een natuurlijke persoon of rechtspersoon die als dienstverrichter verschillende energiehoeveelheden van verschillende afnemers, tussenpersonen en producenten voor afname, consumptie, productie of injectie combineert om op een elektriciteitsmarkt aan te kopen, te verkopen of te veilen;
12° /2 algemene verordening gegevensbescherming: de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG ("algemene verordening gegevensbescherming" of "AVG");
13° allocatie : toewijzing van energiehoeveelheden aan de verschillende marktpartijen;
13° /0 analoge meter: meter die op een elektromechanische manier energiestromen meet en registreert;
13° /1 bandingdeler : de bandingdeler is gelijk aan :
a) 97 euro per groenestroomcertificaat voor de berekening van de bandingfactor voor de toekenning van groenestroomcertificaten;
b) 35 euro per warmte-krachtcertificaat voor de berekening van de bandingfactor voor de toekenning van warmte-krachtcertificaten;
13° /2 bandingfactor : onrendabele top gedeeld door de bandingdeler;
13°/2/1 bedrijfsdatacentrum: een datacentrum dat door een onderneming wordt geëxploiteerd en dat uitsluitend tot doel heeft de benodigde informatietechnologieapparatuur van de onderneming te leveren en te beheren;
13° /3 beheerder van een gesloten distributienet: iedere natuurlijke persoon of rechtspersoon die exploitant is van een gesloten distributienet;
13°/4 beheerder van het vervoersnet: de instantie die overeenkomstig de federale Gaswet als beheerder van het vervoersnet is aangewezen;
13°/5 belangrijke investeringsbeslissing: een beslissing met concrete financiële gevolgen voor specifieke, individuele projecten met een aanzienlijke impact op het energieverbruik;
```

### flemish-energy-decree-2009 p-b0eb01d70159bafe32ace7fe (cited by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
13°/6 beleidsbeslissing: de ontwikkeling, de evaluatie en uitvoering van beleid of regelgeving door nationale, regionale of lokale overheden met een aanzienlijke impact op het energieverbruik;
14° beschermd volume : het beschermde volume van het gebouw zoals dat gedefinieerd is in de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
15° ...
16° bevrachter : rechtspersoon die een contract heeft afgesloten met een vervoeronderneming met betrekking tot het vervoer van aardgas tussen een of meer injectiepunten en afnamepunten op het vervoernet;
16/1° bijna-energieneutraal gebouw : een gebouw met een zeer hoge energieprestatie, waarbij de dichtbij nul liggende of zeer lage hoeveelheid energie die nog vereist is, in zeer aanzienlijke mate wordt geleverd uit hernieuwbare energiebronnen die ter plaatse of dichtbij wordt geproduceerd;
17° binnenmilieukwaliteit: het resultaat van een beoordeling van de omstan-digheden in een gebouw die de gezondheid en het welzijn van de bewo-ners beïnvloeden, op basis van parameters zoals de temperatuur, de voch-tigheid, de ventilatiesnelheid en de aanwezigheid van verontreinigende stoffen;
18° ...
18°/1 biobrandstoffen: vloeibare brandstoffen voor vervoer die geproduceerd zijn uit biomassa;
18° /1/1 biogas: gas uit de anaerobe vergisting van organisch-biologische stoffen;
18°/2 biomassa : de biologisch afbreekbare fractie van producten, afvalstoffen en residuen van biologische oorsprong uit de landbouw (met inbegrip van plantaardige en dierlijke stoffen), de bosbouw en aanverwante bedrijfstakken, met inbegrip van de visserij en de aquacultuur, alsmede de biologisch afbreekbare fractie van afval, met inbegrip van industrieel en huishoudelijk afval van biologische oorsprong;
19° BKG-installatie: een vaste technische eenheid met inrichtingen of activiteiten die in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als BKG-inrichting of activiteit zijn aangeduid, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende inrichtingen of activiteiten die technisch in verband staan met de voormelde inrichtingen of activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
20° brandstofleveranciers : elke natuurlijke persoon of rechtspersoon die aan afnemers aardgas, stookolie, steenkool, methaan, butaan en propaan levert;
21° ...
22° bruto binnenlands energieverbruik : het primaire energieverbruik verminderd met de geleverde energie aan de internationale lucht- en scheepvaartbunkers;
22/1° Btot: de totale bandingcoëfficiënt, dat is de verhouding tussen het aantal toegekende, voor de certificatenverplichting aanvaardbare groenestroomcertificaten in kalenderjaar n-2 en de totale brutoproductie van groene stroom in het Vlaamse Gewest in datzelfde kalenderjaar zoals te rapporteren in het kader van de richtlijn 2009/28/EG en volgens de daarin vastgelegde berekeningsmethode;
23° budgetmeter : een budgetmeter voor elektriciteit of een budgetmeter voor aardgas;
24° budgetmeter voor aardgas: aardgasmeter met hulpkrediet die toelaat te werken via een systeem van voorafbetaling in het kader van een aan de netbeheerder opgelegde openbaredienstverplichting inzake de bescherming van huishoudelijke afnemers bij wanbetaling;
25° budgetmeter voor elektriciteit: elektriciteitsmeter met begrenzer en hulpkrediet die toelaat te werken via een systeem van voorafbetaling in het kader van een aan de netbeheerder opgelegde openbaredienstverplichting inzake de bescherming van huishoudelijke afnemers bij wanbetaling;
25°/0/0 congestiegebied: een gebied waar de elektriciteitsnetcapaciteit voor nieuwe aansluitingen of het verhogen van de capaciteit van bestaande aansluitingen op het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit beperkt of niet beschikbaar is;
25°/0/2 colocatiedatacentrum: een datacentrum waarin een of meer klanten hun eigen netwerk of netwerken, servers en opslagapparatuur en -diensten installeren en beheren;
```

### flemish-energy-decree-2009 p-45ebfb52dac74f3e4ba5991a (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
25° /0/3 datacentrum: een datacentrum als vermeld in bijlage A, punt 2.6.3.1.16, van verordening (EG) nr. 1099/2008, gewijzigd bij verordening (EU) 2022/132 van de Commissie van 28 januari 2022;
25°/1 datum van indienstneming : datum waarop een productie-installatie voor het eerst in dienst werd genomen of datum waarop een warmte-krachtinstallatie ingrijpend gewijzigd werd. Voor groenestroominstallaties is dit de datum waarop de productie-installatie voor het eerst elektriciteit uit een hernieuwbare energiebron produceerde. Voor warmte-krachtinstallaties is dat de datum waarop de eerste gelijktijdige productie van elektriciteit of mechanische energie, en nuttige warmte plaatsvond, of de datum waarop de laatste ingrijpende wijziging voor het eerst gelijktijdig elektriciteit of mechanische energie, en nuttige warmte produceerde;
25° /1/1 deelnemer aan flexibiliteit: een natuurlijke persoon of rechtspersoon die flexibiliteit aanbiedt aan de dienstverlener van flexibiliteit of in het kader van gereserveerde of niet-gereserveerde technische flexibiliteit aan de aanvrager van flexibiliteit;
25° /1/1/1 Departement Financiën en Begroting: het departement, vermeld in artikel 19 van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie;
25° /1/2 dienstverlener van flexibiliteit: een natuurlijke persoon of rechtspersoon die als dienstverrichter flexibiliteitsdiensten aan een of meer aanvragers van flexibiliteit levert of die flexibiliteit van zichzelf of van een of meer deelnemers aan flexibiliteit als flexibiliteitsdienst aan een of meer aanvragers van flexibiliteit levert;
25° /2 digitale meter: een elektronische meter die energiestromen en aanverwante fysische grootheden meet en registreert en die uitgerust is met een tweerichtingscommunicatiemiddel, dat ervoor zorgt dat de gegevens niet alleen lokaal, maar ook op afstand uitgelezen kunnen worden zodat de meter in staat is om op basis van de gegevens die hij lokaal of van op afstand ontvangt bepaalde acties uit te voeren;
26° directe lijn : een elektriciteitslijn met een nominale spanning die gelijk is aan of minder is dan 70 kilovolt, die een productieinstallatie met een afnemer verbindt;
27° directe leiding : elke leiding voor aardgasdistributie die geen deel uitmaakt van een aardgasdistributienet;
28° distributie : de activiteit die erin bestaat elektriciteit via elektrische lijnen met een nominale spanning die gelijk is aan of minder is dan 70 kilovolt, of aardgas via plaatselijke aardgasleidingen te brengen tot bij afnemers, de levering zelf niet inbegrepen;
29° distributienet : elektriciteitsdistributienet of aardgasdistributienet;
30° distributienetbeheerder : elektriciteitsdistributienetbeheerder of aardgasdistributienetbeheerder;
30° /0 dynamisch prijscontract: een contract waarin de prijsvariatie op de spotmarkten van elektriciteit, waaronder de day-ahead- en de intradaymarkten, wordt weerspiegeld in intervallen die ten minste overeenkomen met de marktvereffeningsperiode;
30° /0/1 EAN-code: code die bestaat uit achttien cijfers voor de unieke identificatie van een toegangspunt op het elektriciteits- of aardgasnet en die staat voor het begrip European Article Numbering;
30°/1 eigen site : het kadastrale perceel of de aansluitende kadastrale percelen van dezelfde natuurlijke persoon of rechtspersoon als eigenaar, erfpachter, opstalhouder of concessiehouder;
30/2° eilandwerking : de situatie waarin, met uitzondering van mobiele installaties,een productie-installatie in normale werking niet gekoppeld is aan :
a) het elektriciteitsdistributienet of daaraan gekoppelde gesloten distributienetten;
b) het plaatselijk vervoernet van elektriciteit of daaraan gekoppelde gesloten distributienetten;
c) het transmissienet of daaraan gekoppelde gesloten distributienetten of gesloten industriële netten als vermeld in artikel 2, 41°, van de federale Elektriciteitswet;
30°/3 eindgebruiker van thermische energie: een natuurlijke persoon of rechtspersoon die verwarming, koeling of warm water voor zijn eigen eindgebruik aankoopt, of een natuurlijke persoon of rechtspersoon die bewoner is van een afzonderlijk gebouw of van een eenheid in een appartementsgebouw of multifunctioneel gebouw dat beschikt over een warmte- of koudenet of een centrale bron voor verwarming, koeling of warm water, en die hiervan verwarming, koeling of warm water gebruikt, maar die geen rechtstreekse of individuele overeenkomst met de leverancier of warmte- of koudeleverancier heeft;
31° eindverbruiksector : ondernemingen en particulieren die energie afnemen of produceren om geheel of overwegend in de eigen energiebehoefte te voorzien;
```

### flemish-energy-decree-2009 p-ce289a8c65f644aa07002043 (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
127° verslaggever: de natuurlijke persoon of de rechtspersoon die in het kader van de energieprestatieregelgeving energieadvies aan de aangifteplichtige verstrekt en die instaat voor de decretaal verplichte rapporteringen, vermeld in titel XI, hoofdstuk I;
128° vervoersnet : het vervoersnet, vermeld in artikel 1, 10°, van de federale Gaswet;
129° vervoeronderneming : vervoeronderneming, vermeld in artikel 1, 9°, van de federale Gaswet;
130° ...;
131° Vlaamse Belastingdienst: het agentschap dat opgericht werd door het besluit van de Vlaamse Regering van 11 juni 2004 tot oprichting van het agentschap Vlaamse Belastingdienst;
131°/0 Vlaamse overheid: de entiteiten die vallen onder het toepassingsgebied van artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
131°/0 Vlaamse Nutsregulator: de autonome dienst met rechtspersoonlijkheid, vermeld in het decreet van […] over de operationalisering van een Vlaamse Nutsregulator;
131°/0/1 Vlaamse Ombudsdienst: ombudsdienst, opgericht door het decreet van 7 juli 1998 houdende instelling van de Vlaamse Ombudsdienst;
131°/1 vloeibare biomassa : vloeibare brandstof voor energiedoeleinden andere dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
131/2° vollasturen :
a) voor groenestroomproductie is dit de netto groenestroomproductie over een bepaalde periode die in aanmerking komt voor groenestroomcertificaten, gedeeld door het nominaal vermogen uit hernieuwbare energiebronnen, rekening houdend met de groenfactor;
b) voor warmte-krachtbesparing is dit de netto warmte-krachtbesparing over een bepaalde periode die in aanmerking komt voor warmte-krachtcertificaten, gedeeld door het theoretisch vermogen aan warmte-krachtbesparing, dat berekend wordt op basis van de constructeursgegevens zoals die gebruikt werden voor het berekenen van de RPE die werd vastgelegd in de beslissing van de Vlaamse Nutsregulator;
131° /3 volledig geïntegreerde netwerkcomponenten: netwerkcomponenten die in het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit, met inbegrip van elektriciteitsopslagfaciliteiten, geïntegreerd zijn en die uitsluitend gebruikt worden om een veilig en betrouwbaar beheer van het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit te waarborgen, en niet voor balancerings- of congestiebeheer;
131° /4 vraagrespons: een vorm van flexibiliteit, namelijk de wijziging van het profiel van verbruik of de afname van elektriciteit door afnemers ten opzichte van hun normale of bestaande verbruikspatronen, in reactie op de externe signalen of lokaal gemeten netgerelateerde grootheden, of in reactie op de aanvaarding van het bod van de eindafnemer, individueel of via aggregatie, enerzijds om vraagvermindering of -verhoging voor een bepaalde prijs te verkopen op een elektriciteitsmarkt, de markt voor lokale congestie of op de georganiseerde markt, vermeld in artikel 2.4 van uitvoeringsverordening (EU) nr. 1348/2014 van de Commissie van 17 december 2014 inzake de informatieverstrekking overeenkomstig artikel 8, leden 2 en 6, van verordening (EU) nr. 1227/2011 van het Europees Parlement en de Raad betreffende de integriteit en transparantie van de groothandelsmarkt voor energie, of anderzijds om een dienst in het energiesysteem te verlenen;
132° ...;
133° wanbetaling : de niet-betaling of onvolledige betaling van minstens één elektriciteits- of aardgasfactuur;
133° /1 warmte- of koudeleverancier: elke natuurlijke persoon of rechtspersoon die thermische energie verkoopt via een warmte- of koudenet aan afnemers van thermische energie of aan tussenpersonen bij de levering van thermische energie;
133° /2 warmte- of koudenet: geheel van onderling verbonden leidingen en de daarmee verbonden hulpmiddelen die noodzakelijk zijn voor stadsverwarming of -koeling, met uitsluiting van netwerken op een industriële site;
133° /3 warmte- of koudenetbeheerder: de beheerder van een warmte- of koudenet;
133° /4 warmte- of koudeneteigenaar: de eigenaar van een warmte- of koudenet;
```

### flemish-energy-decree-2009 p-f3e3270558aba6e7250f0ec6 (cited by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
133° /5 warmte- of koudenetgebruiker: een natuurlijke persoon of rechtspersoon die warmte injecteert op of afneemt van een warmte- of koudenet;
133° /6 warmte- of koudeproducent: iedere natuurlijke persoon of rechtspersoon die thermische energie opwekt voor een warmte- of koudenet;
134° warmtedoorgangscoëfficiënt (of U-waarde) : de warmtedoorgang door een constructieonderdeel per eenheid van oppervlakte, eenheid van tijd en eenheid van temperatuurverschil tussen de omgevingen aan beide zijden van het deel, zoals die gedefinieerd is volgens de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
135° warmtekrachtcertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode een hoeveelheid primaire energiebesparing heeft gerealiseerd door gebruik te maken van kwalitatieve warmtekrachtkoppeling ten opzichte van een moderne referentiecentrale en een moderne referentieketel;
136° warmtekrachtinstallatie : installatie die in één proces thermische warmte en elektrische of mechanische energie opwekt;
137° warmtekrachtkoppeling : gelijktijdige opwekking in één proces van thermische warmte en elektrische of mechanische energie;
137/1° warmtepomp: voor wat de toepassing van titel VII, hoofdstuk VII, en titel X en XI betreft, een machine, toestel of installatie dat/die warmte uit de natuurlijke omgeving, zoals de lucht, het water of de bodem overdraagt aan gebouwen of industriële installaties door de natuurlijke warmtestroming om te keren van een lagere naar een hogere temperatuur of waar bij omkeerbare warmtepompen de warmtestroming ook van het gebouw naar de natuurlijke omgeving kan plaatsvinden;
137°/1/1 waterstof: elk product dat hoofdzakelijk bestaat uit waterstofmoleculen
137° /2 welzijnsvoorziening: een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
138° werkmaatschappij : de privaatrechtelijke vennootschap waarin de distributienetbeheerder participeert of de publiekrechtelijke rechtspersoon die participeert in de distributienetbeheerder, die in naam en voor rekening van de distributienetbeheerder belast is met de exploitatie van zijn net en de toepassing van openbaredienstverplichtingen;
138° /0 Wonen in Vlaanderen: het intern verzelfstandigd agentschap dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen;
138/1° Woningbouwwet: de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen;
139° wooneenheid : elke eenheid in een woongebouw die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren;
139° /1 zelfverbruik van energie: het zelf produceren en vervolgens momentaan verbruiken of opslaan van energie zonder dat de energie in het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit, een gesloten distributienet van elektriciteit of een warmtenet of koudenet geïnjecteerd wordt;
140° zorgwoning: gebouweenheid die voldoet aan de voorwaarden, vermeld in artikel 4.1.1, 18°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-energy-decree-2009 p-c02d3eb6c9a01c89bac8b503 (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
Een netbeheerder en zijn werkmaatschappij kunnen geen activiteiten ondernemen inzake de levering van elektriciteit en aardgas, tenzij voor de levering ervan in het kader van een openbaredienstverplichting die door of krachtens dit decreet is opgelegd.
```

### flemish-energy-decree-2010 p-fb6c9cafc75113798a9697da (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-5873610b28245c0d5d6e16fc (cited by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8°/0 besluit (EU) 2025/2630: besluit (EU) 2025/2630 van de Europese Commissie van 16 december 2025 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen en tot intrekking van Besluit 2012/21/EU;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
```

### flemish-energy-decree-2010 p-e780fc308fad666b0da5cca4 (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
9° ...;
9°/0 biomassabrandstoffen: gasvormige of vaste brandstoffen die uit biomassa worden geproduceerd;
9° /1 biomethaan : een gas uit organisch-biologische stof dat geproduceerd is met hernieuwbare energiebronnen waarvan de eigenschappen werden gewijzigd als gevolg van een fysische en/of chemische behandeling om het uitwisselbaar te maken met aardgas van het net of het aardgas gebruikt voor voertuigen;
10° biotransportbrandstof : biomassa die wordt aangewend om een voertuig aan te drijven;
10°/0 bosbiomassa: van bosbouw afkomstige biomassa;
10° /1 brandstofcelwagen: een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter, gevoed door een brandstofcel;
11° bruikbare vloeroppervlakte : de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door het VEKA vastgelegde specificaties;
11° /0 bruto nominaal (elektrisch) vermogen: het bruto geïnstalleerd elektrisch vermogen dat de productie-installatie maximaal kan leveren, en dat niet softwarematig of op een andere manier wordt begrensd;
11° /1 bruto thermisch vermogen : het door de constructeur in de technische specificaties van de installatie vermelde maximaal thermisch vermogen, met uitsluiting van het ingaand thermisch vermogen;
11/1/1° burgerparticipatie: het betrekken van minstens 200 burgers door hen financieel te laten participeren, bijvoorbeeld door het aanbieden van aandelen via een coöperatieve vennootschap, of door het aanbieden van een obligatielening;".
11/2° cataloguswaarde : de aanbevolen catalogusprijs van het voertuig in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief BTW, voor een periode van 36 maanden gerekend;
11/3° centrale verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een warmtemeter of een warmwatermeter om het verbruik van verwarming, koeling en warm water te meten, op te slaan en weer te geven, geïnstalleerd bij de warmtewisselaar of het leveringspunt als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient;
12° certificaatgerechtigde : natuurlijke persoon of rechtspersoon die recht heeft op groenestroomcertificaten, overeenkomstig artikel 7.1.1 van het Energiedecreet van 8 mei 2009, of op warmtekrachtcertificaten, overeenkomstig artikel 7.1.2 van het Energiedecreet van 8 mei 2009;
13° certificatenverplichting : verplichting tot het inleveren van een aantal groenestroomcertificaten of warmtekrachtcertificaten, als vermeld in respectievelijk artikel 7.1.10 en 7.1.11 van het Energiedecreet van 8 mei 2009;
14° certificatiesoftware niet-residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type D voor de certificering van een of meer types van bestaande niet-residentiële gebouwen, waarmee het energieprestatiecertificaat niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat niet-residentiële gebouwen, kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° certificatiesoftware residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type A voor de certificering van bestaande residentiële gebouwen en bestaande kleine niet-residentiële gebouwen, en waarmee het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° /1 collectief woongebouw: een residentiële gebouweenheid waarbij verschillende personen die geen huishouden vormen samen wonen met uitzondering van welzijns- of gezondheidsvoorzieningen, internaten in een onderwijsinstelling, slaap-, verblijf- en leefruimtes in kazernes, religieuze gebouwen en penitentiaire voorzieningen;
16° collectieve huisvesting : huisvesting waarbij verschillende personen buiten gezinsverband in hetzelfde residentiële gebouw zijn gedomicilieerd;
16° /1 DABM : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
```

### flemish-energy-decree-2010 p-2390aefe683dad093559bc8c (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
a) over rechtspersoonlijkheid beschikken;
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het verwarmen van ruimten of processen;
```

### flemish-energy-decree-2010 p-88287c8ca7f8844a161b441e (cited by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
40° /6 factureringsinformatie: de informatie die wordt verstrekt op een factuur van een afnemer, afgezien van een betalingsverzoek;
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
```

### flemish-energy-decree-2010 p-468516ec0598161f706a8331 (context by lk-00da8b81-5828-41d2-98c8-86870c5d83a1)

```text
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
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
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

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

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
3) de aard van de verontreiniging;
4) de ernst van de verontreiniging;
e) de specifieke toepassing van bodemmaterialen die in het verleden aangevoerd zijn.
Het project kan bestaan uit de uitvoering van natuurinrichting, landinrichting of landschapsaanleg, of de ontwikkeling van een bouwwerk, infrastructuur of een civieltechnische toepassing, of meerdere van die elementen samen, waarbij de verwezenlijking van die elementen een geografisch of operationeel samenhangend geheel vormt dat gefaseerd kan worden uitgevoerd en voorwerp kan zijn van afzonderlijke vergunningen of machtigingen;
6° ontvangende grond : de grond waarop bodemmaterialen worden gebruikt;
7° ontvanger : de natuurlijke persoon of rechtspersoon die de bodemmaterialen gebruikt voor rekening van de eindgebruiker of de eindgebruiker zelf;
8° opmetingstabel : de tabel waarop de volumes en de gebruiksmogelijkheden van de bodemmaterialen vermeld staan;
9° tussentijdse opslagplaats : de locatie voor een in de tijd beperkte opslag van bodemmaterialen in afwachting van het gebruik ervan;
10° uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;
11° verdachte grond :
a) risicogrond;
b) grond die opgenomen is in het Grondeninformatieregister, als in een bodemonderzoek in het vaste deel van de aarde van die grond concentraties van stoffen zijn aangetroffen die hoger liggen dan de richtwaarden voor de bodemkwaliteit voor het vaste deel van de aarde;
c) openbare weg, oude wegbedding en wegberm;
d) grond waarvoor aanwijzingen bestaan van de aanwezigheid in het vaste deel van de aarde van stoffen in concentraties die hoger liggen dan de richtwaarden voor de bodemkwaliteit van het vaste deel van de aarde, en die is aangewezen door de minister;
e) waterbodem van een oppervlaktewaterlichaam waarin huishoudelijk afvalwater of bedrijfsafvalwater wordt geloosd, of die hemelwater ontvangt dat afkomstig is van een gewest-, provinciale en snelweg;
12° vormvast product : elk product waarin bodemmaterialen worden gebruikt en dat vormvast is gemaakt door bindmiddelen of thermische processen;
13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;
14° zoneringsplan : het plan van de plaats van de uitgraving, het baggeren of het ruimen waarop de verschillende gebruiksmogelijkheden van de uit te graven of van de uit te baggeren of te ruimen waterbodem grafisch worden voorgesteld, of het plan waarop de indeling van de verschillende gebruiksmogelijkheden van de deelpartijen van een partij opgeslagen bodemmaterialen grafisch worden voorgesteld.
```

### flemish-vlarebo-2007 p-e3e00eb355a6fcd537cf0338 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Een kadastrale werkzone wordt afgebakend conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister. De code van goede praktijk voor de afbakening van een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-6fb322968c4e242d4c43e1da (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
In afwijking van artikel 168 kunnen bodemmaterialen die voldoen aan de voorwaarden voor gebruik als bodem binnen de kadastrale werkzone, vermeld in artikel 164 en 165, voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt binnen de kadastrale werkzone.
```

