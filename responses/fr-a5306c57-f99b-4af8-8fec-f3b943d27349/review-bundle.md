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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at dd9d3929e65040394c89c14c385145a8d10fd7f2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at dd9d3929e65040394c89c14c385145a8d10fd7f2"
 }
]
```

## lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb

- inputSha256: `91376415f019e96c9baee65d6352a46d51902d646bd518cb66a9eacc9258a19c`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b46ee06b21ef0fddb3b726cc (context), eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (cited), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-amending-regulation-2024-2865/p-42261f18ca80ae08fca0d007 (context), eu-clp-amending-regulation-2024-2865/p-279884ece5e3436328e9c37d (cited), eu-clp-amending-regulation-2024-2865/p-44aac83212310cbe76722f93 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (cited), eu-clp-regulation-1272-2008/p-8c3060d60e34dc17dfd0e9fa (context), eu-clp-regulation-1272-2008/p-f62411c3a343332d03ac7104 (cited), eu-clp-regulation-1272-2008/p-2fc3ca0934eb7c25472d74b9 (context), eu-clp-amending-regulation-2024-2865/p-b7107f684a7a786ea4842a8e (context), eu-clp-amending-regulation-2024-2865/p-347b5334483bb7e669e87931 (cited), eu-clp-amending-regulation-2024-2865/p-4f4c0976b07a75d27ab36f89 (context), eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb","kind":"obligation","title":"CLP Annex VIII, Part A, point 5.1: a new UFI is required after certain changes in the composition of a mixture or group of mixtures","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage bevat de voorschriften waaraan de importeurs en downstreamgebruikers die mengsels in de handel brengen, hierna “indieners” genoemd, moeten voldoen met betrekking tot de indiening van informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren."},{"id":"e2","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-279884ece5e3436328e9c37d","quote":"Deze bijlage bevat de voorschriften waaraan de in artikel 45, lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs (“indieners”) die mengsels in de handel brengen, moeten voldoen met betrekking tot de indiening van de vereiste informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren."},{"id":"e3","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Wanneer een wijziging in de samenstelling van het mengsel of de groep van mengsels aan een of meer van de in deel B, punt 4.1, eerste alinea, vierde streepje, onder a), b) en c), bedoelde voorwaarden of, naargelang het geval, aan een van de in de tweede alinea van dat punt bedoelde voorwaarden voldoet, moet een nieuwe UFI worden gecreëerd."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"a) toevoeging, vervanging of weglating van een of meer bestanddelen van het mengsel die overeenkomstig punt 3.3 moeten worden vermeld;"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"b) een wijziging in de concentratie van een bestanddeel van het mengsel die buiten het concentratiebereik van de oorspronkelijke indiening valt;"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"c) de exacte concentratie van een bestanddeel was overeenkomstig punt 3.4.1 of 3.4.2 verstrekt en een wijziging in die concentratie die buiten de grenswaarden in tabel 4 valt, doet zich voor."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"a) een geactualiseerde indiening voor mengsels met een samenstelling die overeenstemt met een van de in deel D gespecificeerde standaardformules is alleen vereist wanneer de samenstelling van het mengsel zodanig wordt gewijzigd dat de samenstelling van het mengsel niet langer overeenstemt met de standaardformule;"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f62411c3a343332d03ac7104","quote":"b) voor mengsels waarvoor de informatie over de samenstelling overeenkomstig punt 3.6 of 3.7 op basis van het veiligheidsinformatieblad is verstrekt, is een geactualiseerde indiening vereist wanneer rubriek 3 van het veiligheidsinformatieblad is bijgewerkt."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld."},{"id":"e11","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-347b5334483bb7e669e87931","quote":"1 quater. Distributeurs die mengsels in de handel brengen die op grond van hun gezondheidseffecten of fysische effecten als gevaarlijk zijn ingedeeld, dienen bij het of de overeenkomstig lid 1 aangewezen orgaan of organen de in deel B van bijlage VIII bedoelde geharmoniseerde informatie in indien zij die mengsels vervolgens distribueren in andere lidstaten of wanneer zij de mengsels een andere merknaam geven of heretiketteren. Deze verplichting geldt niet indien de distributeurs kunnen aantonen dat het aangewezen orgaan of de aangewezen organen dezelfde informatie reeds van de importeurs en downstreamgebruikers hebben ontvangen."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist voor mengsels in een gegroepeerde indiening die geurstoffen bevatten, op voorwaarde dat de wijziging in samenstelling uitsluitend betrekking heeft op die geurstoffen of op de toevoeging van nieuwe geurstoffen."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist wanneer een wijziging die aan de voorwaarde van deel B, punt 4.1, eerste alinea, vierde streepje, onder a), voldoet, uitsluitend betrekking heeft op een of meer bestanddelen die zijn opgenomen in een groep van onderling uitwisselbare bestanddelen die reeds in de indiening wordt vermeld overeenkomstig deel B, punt 3.5."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage is niet van toepassing op mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling, noch op mengsels voor onderzoek en ontwikkeling gericht op producten en procedés zoals gedefinieerd in artikel 3, lid 22, van Verordening (EG) nr. 1907/2006."},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage is niet van toepassing op mengsels die slechts voor een of meer van de volgende gevaren zijn ingedeeld:"},{"id":"e16","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"gassen onder druk;"},{"id":"e17","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"ontplofbare stoffen (instabiele ontplofbare stoffen en subklassen 1.1 tot en met 1.6)."},{"id":"e18","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"In het geval van naar wens bereide verf kunnen de indieners, onverminderd artikel 25, lid 8, ervoor kiezen geen informatie in te dienen en geen unieke formule-identificatie overeenkomstig deze bijlage aan te maken."},{"id":"e19","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen."},{"id":"e20","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen."},{"id":"e21","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen."},{"id":"e22","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming zijn met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen."},{"id":"e23","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de importeurs en downstreamgebruikers in afwijking van punt 1.4 voldoen aan deze bijlage vóór dat aldus gewijzigde mengsel in de handel wordt gebracht."}],"actor":{"text":"The submitter (\"indiener\"): importers and downstream users who place mixtures on the market; from 1 January 2027 also the distributors referred to in Article 45(1c).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Create a new UFI when a change in the composition of the mixture or group of mixtures meets one of the conditions to which point 5.1, second paragraph, refers.","evidenceIds":["e4"]},"conditions":[{"text":"Ordinary cases (Part B, point 4.1, first paragraph, fourth indent): (a) one or more components that must be stated under point 3.3 are added, replaced or removed; (b) the concentration of a component moves outside the range of the original submission; or (c) an exact concentration was given under point 3.4.1 or 3.4.2 and changes beyond the limits of Table 4.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Special cases (Part B, point 4.1, second paragraph): (a) a mixture that conformed to a standard formula in Part D no longer does so because its composition changes; or (b) for a mixture whose composition was given from the safety data sheet under point 3.6 or 3.7, section 3 of that sheet has been updated.","evidenceIds":["e4","e8","e9"]},{"text":"The mixture is classified as hazardous because of its health or physical effects, so that point 3.1 requires a submission before it is placed on the market.","evidenceIds":["e10"]},{"text":"From 1 January 2027 a distributor is covered where it places on the market mixtures classified as hazardous because of their health or physical effects and either distributes them onwards in other Member States or rebrands or relabels them. This does not apply if the distributor can show that the appointed bodies have already received the same information from the importers and downstream users (Article 45(1c)).","evidenceIds":["e11","e3"]}],"exceptions":[{"text":"No new UFI is required for mixtures in a group submission that contain perfumes, provided that the change concerns only those perfumes or the addition of new perfumes.","evidenceIds":["e12"]},{"text":"No new UFI is required where a change under condition (a) of the fourth indent concerns only components in an interchangeable component group already stated in the submission under Part B, point 3.5.","evidenceIds":["e13"]},{"text":"Annex VIII does not apply to mixtures for scientific research and development, to mixtures for product and process oriented research and development, or to mixtures classified only as gases under pressure, only as explosives (unstable explosives and divisions 1.1 to 1.6), or only for both (point 2.2).","evidenceIds":["e14","e15","e16","e17"]},{"text":"Submitters of bespoke paint may choose not to submit information and not to create a UFI, without prejudice to Article 25(8) (point 2.2a).","evidenceIds":["e18"]}],"timing":[{"text":"The Annex applies to mixtures for consumer use and for professional use from 1 January 2021, and to mixtures for industrial use or with an end use not subject to notification from 1 January 2024 (points 1.1 to 1.3).","evidenceIds":["e19","e20","e21"]},{"text":"The wider meaning of submitter applies from 1 January 2027 (Regulation (EU) 2024/2865, Article 2(3), as replaced by Regulation (EU) 2025/2439).","evidenceIds":["e2","e3"]}],"limitations":["Read in the Dutch texts archived for Regulation (EC) No 1272/2008 (consolidation of 1 July 2026), Regulation (EU) 2024/2865 and Regulation (EU) 2025/2439. Earlier wordings of Annex VIII, other language versions and changes published later were not compared.","Buying or using a mixture does not by itself make a construction company a submitter. It can be one where it places mixtures on the market as importer or downstream user, or, from 1 January 2027, as a distributor covered by Article 45(1c). Whether a given company or product meets this needs its own facts.","The archived Dutch text of the new point 2.1 refers only to Article 45(1c) for importers, downstream users and distributors alike, while the new points 1.1 to 1.5 refer to Article 45(1b) and (1c). Whether this was corrected later is UNKNOWN.","Creating the first UFI is in lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf. The separate duty to update the submission is in lk-9df3ec91-020e-4b6b-bd55-502862041ba0; not every change that requires an update requires a new UFI.","The limits of Table 4 are not restated here. The archived text copy of the Regulation can lose table structure, so read the table in the Official Journal before using its values.","From 1 January 2027 Regulation (EU) 2024/2865, Annex IV, adds an indent to Part B, point 4.1, first paragraph, for other changes relevant to emergency health response. Point 5.1 refers to the fourth indent and the second paragraph, so on the archived text that addition by itself does not require a new UFI.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e19","e20"],"note":"First application date, for mixtures for consumer and professional use. For industrial use and end uses not subject to notification the date is 1 January 2024 (point 1.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts."},"verifiedOn":"2026-12-24","transitional":[{"text":"Importers and downstream users who had, before those dates, given an appointed body information on hazardous mixtures that did not comply with the Annex did not have to comply for those mixtures until 1 January 2025, unless a change listed in Part B, point 4.1, took place earlier (points 1.4 and 1.5).","evidenceIds":["e22","e23"]}]},"relationships":[{"type":"SPLIT_FROM","target":"lk-b978e51c-f23d-4199-bcf7-c4f867cdab92","evidenceIds":["e4"],"note":"Atomic successor: new UFI after a change of composition."}]}
```

## lk-172b65bf-4955-4593-98f5-5a24237714a7

- inputSha256: `ce41716c05b48fab93ae87ec376ae6cf5849fca84f76eab89a2b5120c9571016`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-ad1a4287a700fd2664f73198 (context), eu-construction-products-regulation-2024-3110/p-1e4b2a9fa920e1cc462ede42 (cited), eu-construction-products-regulation-2024-3110/p-837bd4e773f8dbb4470ac5e7 (context), eu-construction-products-regulation-2024-3110/p-32ffde030c717707203b6f99 (cited), eu-construction-products-regulation-2024-3110/p-bdda08d5f4ea468f5408a29f (cited), eu-construction-products-regulation-2024-3110/p-a4a091009af5f4b7f4bc862f (context), eu-construction-products-regulation-2024-3110/p-ca0b2b5c209728695bbf2364 (cited), eu-construction-products-regulation-2024-3110/p-418f9e14c191e83b8c4fbe7b (context), eu-construction-products-regulation-2024-3110/p-9f2e520caaf4f4752866a3d3 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context), eu-construction-products-regulation-2024-3110/p-c8c016a8fac3f521300573ce (context), eu-construction-products-regulation-2024-3110/p-05f3ee3865f2d1a4a0361aba (cited), eu-construction-products-regulation-2024-3110/p-89cc87e07fdc653e7bb0f43e (context), eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-172b65bf-4955-4593-98f5-5a24237714a7","kind":"obligation","title":"CPR Article 78(b): a recipient has easy and free access to the digital product passport according to their access rights","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1e4b2a9fa920e1cc462ede42","quote":"Het technisch ontwerp en de werking van het digitale productpaspoort voldoen aan de volgende essentiële vereisten:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1e4b2a9fa920e1cc462ede42","quote":"een ontvanger van het digitale productpaspoort heeft gemakkelijk en kosteloos toegang tot het paspoort op basis van zijn respectieve rechten op toegang tot het systeem van digitale productpaspoorten voor de bouw;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-bdda08d5f4ea468f5408a29f","quote":"de toegang tot de informatie in het digitale productpaspoort wordt in overeenstemming met de essentiële vereisten van artikel 78 gereguleerd en de specifieke toegangsrechten worden vastgesteld in overeenstemming met de toegangsniveaus van het systeem van digitale productpaspoorten voor de bouw;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ca0b2b5c209728695bbf2364","quote":"bepaalt welke actoren, met inbegrip van marktdeelnemers, klanten, de-installateurs, gebruikers en bevoegde nationale autoriteiten, toegang moeten hebben tot informatie in het digitale productpaspoort en tot welke informatie zij toegang moeten hebben, rekening houdend met de noodzaak om intellectuele-eigendomsrechten en gevoelige commerciële informatie te beschermen en de veiligheid van bouwwerken te waarborgen;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-32ffde030c717707203b6f99","quote":"Producten waarvoor de vrijstelling van artikel 14 geldt, zijn eveneens vrijgesteld van de verplichting om een digitaal productpaspoort aan te bieden."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-05f3ee3865f2d1a4a0361aba","quote":"Zes maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling is het systeem volledig operationeel en voldoet het aan de beoogde doelstellingen, met inbegrip van de in artikel 76 bepaalde functionaliteiten."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ca0b2b5c209728695bbf2364","quote":"1. De Commissie stelt overeenkomstig artikel 89 gedelegeerde handelingen vast om deze verordening aan te vullen, door een systeem van digitale productpaspoorten voor de bouw in te stellen overeenkomstig de voorwaarden van dit hoofdstuk."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g)."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-05f3ee3865f2d1a4a0361aba","quote":"Achttien maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling zijn de op grond van artikel 22, lid 7, vastgestelde verplichtingen van toepassing."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-05f3ee3865f2d1a4a0361aba","quote":"Het systeem mag in de overgangsperiode op vrijwillige basis door fabrikanten worden gebruikt."}],"actor":{"text":"The technical design and operation of the digital product passport. Article 78 names no person who must meet the requirement.","evidenceIds":["e1"]},"action":{"text":"A recipient of the digital product passport has easy access to the passport, free of charge, on the basis of their respective rights of access to the construction digital product passport system.","evidenceIds":["e2"]},"conditions":[{"text":"The access depends on the recipient's rights in the system. The specific access rights follow the access levels of the system (Article 77(1)(g)), and the system determines which actors need access and to which information (Article 75(2)(c)).","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Products covered by the exemption of Article 14 are also exempt from the obligation to have a digital product passport (Article 76(4)).","evidenceIds":["e5"]}],"timing":[{"text":"Applies from 8 January 2026: Article 96 sets that date and does not list Article 78 among the exceptions.","evidenceIds":["e6"]},{"text":"The system is to be fully operational six months after the delegated act of Article 75(1) enters into force (Article 80(1)).","evidenceIds":["e7","e8"]},{"text":"The manufacturer must make a passport available no later than 18 months after that delegated act enters into force; until then manufacturers may use the system voluntarily (Articles 22(7) and 80(1)).","evidenceIds":["e9","e10","e11"]}],"limitations":["Read in the Dutch text of Regulation (EU) 2024/3110 as published. Later amendments and corrigenda and other language versions were not compared.","The system of digital product passports for construction is set up by delegated acts (Article 75(1)). None is archived; whether one has been adopted, and therefore from when passports must be available in practice, is UNKNOWN.","This is a requirement for the passport system and not a general duty of a construction company that uses products or consults a passport. The task of the Commission is in Article 75(1), and the duty of the manufacturer to make a passport available is in Article 22(7) (lk-0759ebc5-0d68-498e-bcb7-0221d7de1144).","Article 95(9) postpones requirements and obligations for economic operators in Chapters I to III per product family. Article 78 is not in those chapters; the manufacturer duty of Article 22(7) is.","The Commission may revise Article 78 by delegated act to ensure compatibility and interoperability with Regulation (EU) 2024/1781 (Article 80(2)(b)). Whether it has done so is UNKNOWN.","This is not unrestricted public access. Article 75(2)(c) names customers and users among the actors whose access the system determines, but which rights a construction company gets as a recipient is UNKNOWN while no delegated act is archived.","Interoperability, Article 78(a), is in lk-6ed6928c-8e60-4099-bda6-11dc57ff9624.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e6"],"note":"General date of application; Article 78 is not among the exceptions. Practical use also depends on the delegated act of Article 75(1) (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240","evidenceIds":["e2"],"note":"Atomic successor: access for a recipient, Article 78(b)."}]}
```

## lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf

- inputSha256: `52319d0609ddf2932232b19cfaea618f554624fa246c11b08a80c72105690102`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b46ee06b21ef0fddb3b726cc (context), eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (cited), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-amending-regulation-2024-2865/p-42261f18ca80ae08fca0d007 (context), eu-clp-amending-regulation-2024-2865/p-279884ece5e3436328e9c37d (cited), eu-clp-amending-regulation-2024-2865/p-44aac83212310cbe76722f93 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context), eu-clp-amending-regulation-2024-2865/p-b7107f684a7a786ea4842a8e (context), eu-clp-amending-regulation-2024-2865/p-347b5334483bb7e669e87931 (cited), eu-clp-amending-regulation-2024-2865/p-4f4c0976b07a75d27ab36f89 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf","kind":"obligation","title":"CLP Annex VIII, Part A, point 5.1: the submitter creates a unique formula identifier (UFI) for a hazardous mixture subject to submission","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage bevat de voorschriften waaraan de importeurs en downstreamgebruikers die mengsels in de handel brengen, hierna “indieners” genoemd, moeten voldoen met betrekking tot de indiening van informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren."},{"id":"e2","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-279884ece5e3436328e9c37d","quote":"Deze bijlage bevat de voorschriften waaraan de in artikel 45, lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs (“indieners”) die mengsels in de handel brengen, moeten voldoen met betrekking tot de indiening van de vereiste informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren."},{"id":"e3","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Aan de hand van een door het Agentschap ter beschikking gesteld elektronisch instrument creëert de indiener een unieke formule-identificatie (UFI)."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"De UFI is een unieke alfanumerieke code die de ingediende informatie over de samenstelling van een mengsel of een groep van mengsels onmiskenbaar koppelt aan een specifiek mengsel of een specifieke groep van mengsels."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"De toekenning van een UFI is gratis."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld."},{"id":"e8","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-347b5334483bb7e669e87931","quote":"1 quater. Distributeurs die mengsels in de handel brengen die op grond van hun gezondheidseffecten of fysische effecten als gevaarlijk zijn ingedeeld, dienen bij het of de overeenkomstig lid 1 aangewezen orgaan of organen de in deel B van bijlage VIII bedoelde geharmoniseerde informatie in indien zij die mengsels vervolgens distribueren in andere lidstaten of wanneer zij de mengsels een andere merknaam geven of heretiketteren. Deze verplichting geldt niet indien de distributeurs kunnen aantonen dat het aangewezen orgaan of de aangewezen organen dezelfde informatie reeds van de importeurs en downstreamgebruikers hebben ontvangen."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage is niet van toepassing op mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling, noch op mengsels voor onderzoek en ontwikkeling gericht op producten en procedés zoals gedefinieerd in artikel 3, lid 22, van Verordening (EG) nr. 1907/2006."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage is niet van toepassing op mengsels die slechts voor een of meer van de volgende gevaren zijn ingedeeld:"},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"gassen onder druk;"},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"ontplofbare stoffen (instabiele ontplofbare stoffen en subklassen 1.1 tot en met 1.6)."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"In het geval van naar wens bereide verf kunnen de indieners, onverminderd artikel 25, lid 8, ervoor kiezen geen informatie in te dienen en geen unieke formule-identificatie overeenkomstig deze bijlage aan te maken."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen."},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen."},{"id":"e16","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen."},{"id":"e17","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming zijn met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen."},{"id":"e18","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de importeurs en downstreamgebruikers in afwijking van punt 1.4 voldoen aan deze bijlage vóór dat aldus gewijzigde mengsel in de handel wordt gebracht."}],"actor":{"text":"The submitter (\"indiener\"): importers and downstream users who place mixtures on the market; from 1 January 2027 also the distributors referred to in Article 45(1c).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Create a UFI with the electronic tool made available by the European Chemicals Agency. The UFI is a unique alphanumeric code that links the submitted information on the composition of a mixture or group of mixtures to that mixture or group. It is assigned free of charge.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"The mixture is classified as hazardous because of its health or physical effects, so that point 3.1 requires a submission before it is placed on the market.","evidenceIds":["e7"]},{"text":"From 1 January 2027 a distributor is covered where it places on the market mixtures classified as hazardous because of their health or physical effects and either distributes them onwards in other Member States or rebrands or relabels them. This does not apply if the distributor can show that the appointed bodies have already received the same information from the importers and downstream users (Article 45(1c)).","evidenceIds":["e8","e3"]}],"exceptions":[{"text":"Annex VIII does not apply to mixtures for scientific research and development, to mixtures for product and process oriented research and development, or to mixtures classified only as gases under pressure, only as explosives (unstable explosives and divisions 1.1 to 1.6), or only for both (point 2.2).","evidenceIds":["e9","e10","e11","e12"]},{"text":"Submitters of bespoke paint may choose not to submit information and not to create a UFI, without prejudice to Article 25(8) (point 2.2a).","evidenceIds":["e13"]}],"timing":[{"text":"The Annex applies to mixtures for consumer use and for professional use from 1 January 2021, and to mixtures for industrial use or with an end use not subject to notification from 1 January 2024 (points 1.1 to 1.3).","evidenceIds":["e14","e15","e16"]},{"text":"The wider meaning of submitter applies from 1 January 2027 (Regulation (EU) 2024/2865, Article 2(3), as replaced by Regulation (EU) 2025/2439).","evidenceIds":["e2","e3"]}],"limitations":["Read in the Dutch texts archived for Regulation (EC) No 1272/2008 (consolidation of 1 July 2026), Regulation (EU) 2024/2865 and Regulation (EU) 2025/2439. Earlier wordings of Annex VIII, other language versions and changes published later were not compared.","Buying or using a mixture does not by itself make a construction company a submitter. It can be one where it places mixtures on the market as importer or downstream user, or, from 1 January 2027, as a distributor covered by Article 45(1c). Whether a given company or product meets this needs its own facts.","The archived Dutch text of the new point 2.1 refers only to Article 45(1c) for importers, downstream users and distributors alike, while the new points 1.1 to 1.5 refer to Article 45(1b) and (1c). Whether this was corrected later is UNKNOWN.","This record covers the first UFI only. The new UFI after a change of composition is in lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb. The presentation of the UFI is in lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2 and the update of a submission in lk-9df3ec91-020e-4b6b-bd55-502862041ba0.","Point 5.1 does not itself state a deadline. Part B, point 1.1, requires the UFIs to be stated in the submission, which point 3.1 requires before the mixture is placed on the market; that link is read from the text and is not a separate date.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e14","e15"],"note":"First application date, for mixtures for consumer and professional use. For industrial use and end uses not subject to notification the date is 1 January 2024 (point 1.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts."},"verifiedOn":"2026-12-24","transitional":[{"text":"Importers and downstream users who had, before those dates, given an appointed body information on hazardous mixtures that did not comply with the Annex did not have to comply for those mixtures until 1 January 2025, unless a change listed in Part B, point 4.1, took place earlier (points 1.4 and 1.5).","evidenceIds":["e17","e18"]}]},"relationships":[{"type":"SPLIT_FROM","target":"lk-b978e51c-f23d-4199-bcf7-c4f867cdab92","evidenceIds":["e4"],"note":"Atomic successor: creation of the first UFI."}]}
```

## lk-6ed6928c-8e60-4099-bda6-11dc57ff9624

- inputSha256: `e59c517e5b65bfa195ffb6ee3c8dddfcef6b027814510bd298f5554730788b84`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-ad1a4287a700fd2664f73198 (context), eu-construction-products-regulation-2024-3110/p-1e4b2a9fa920e1cc462ede42 (cited), eu-construction-products-regulation-2024-3110/p-837bd4e773f8dbb4470ac5e7 (context), eu-construction-products-regulation-2024-3110/p-9f2e520caaf4f4752866a3d3 (context), eu-construction-products-regulation-2024-3110/p-32ffde030c717707203b6f99 (cited), eu-construction-products-regulation-2024-3110/p-bdda08d5f4ea468f5408a29f (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (context), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context), eu-construction-products-regulation-2024-3110/p-c8c016a8fac3f521300573ce (context), eu-construction-products-regulation-2024-3110/p-05f3ee3865f2d1a4a0361aba (cited), eu-construction-products-regulation-2024-3110/p-89cc87e07fdc653e7bb0f43e (context), eu-construction-products-regulation-2024-3110/p-a4a091009af5f4b7f4bc862f (context), eu-construction-products-regulation-2024-3110/p-ca0b2b5c209728695bbf2364 (cited), eu-construction-products-regulation-2024-3110/p-418f9e14c191e83b8c4fbe7b (context), eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ed6928c-8e60-4099-bda6-11dc57ff9624","kind":"obligation","title":"CPR Article 78(a): digital product passports must be fully interoperable with other digital product passports","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1e4b2a9fa920e1cc462ede42","quote":"Het technisch ontwerp en de werking van het digitale productpaspoort voldoen aan de volgende essentiële vereisten:"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1e4b2a9fa920e1cc462ede42","quote":"digitale productpaspoorten zijn volledig interoperabel met andere digitale productpaspoorten wat betreft de technische, semantische en organisatorische aspecten van end-to-end-communicatie en gegevensoverdracht;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-32ffde030c717707203b6f99","quote":"Producten waarvoor de vrijstelling van artikel 14 geldt, zijn eveneens vrijgesteld van de verplichting om een digitaal productpaspoort aan te bieden."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-05f3ee3865f2d1a4a0361aba","quote":"Zes maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling is het systeem volledig operationeel en voldoet het aan de beoogde doelstellingen, met inbegrip van de in artikel 76 bepaalde functionaliteiten."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-ca0b2b5c209728695bbf2364","quote":"1. De Commissie stelt overeenkomstig artikel 89 gedelegeerde handelingen vast om deze verordening aan te vullen, door een systeem van digitale productpaspoorten voor de bouw in te stellen overeenkomstig de voorwaarden van dit hoofdstuk."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g)."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-05f3ee3865f2d1a4a0361aba","quote":"Achttien maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling zijn de op grond van artikel 22, lid 7, vastgestelde verplichtingen van toepassing."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-05f3ee3865f2d1a4a0361aba","quote":"Het systeem mag in de overgangsperiode op vrijwillige basis door fabrikanten worden gebruikt."}],"actor":{"text":"The technical design and operation of the digital product passport. Article 78 names no person who must meet the requirement.","evidenceIds":["e1"]},"action":{"text":"Digital product passports are fully interoperable with other digital product passports as regards the technical, semantic and organisational aspects of end-to-end communication and data transfer.","evidenceIds":["e2"]},"exceptions":[{"text":"Products covered by the exemption of Article 14 are also exempt from the obligation to have a digital product passport (Article 76(4)).","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 8 January 2026: Article 96 sets that date and does not list Article 78 among the exceptions.","evidenceIds":["e4"]},{"text":"The system is to be fully operational six months after the delegated act of Article 75(1) enters into force (Article 80(1)).","evidenceIds":["e5","e6"]},{"text":"The manufacturer must make a passport available no later than 18 months after that delegated act enters into force; until then manufacturers may use the system voluntarily (Articles 22(7) and 80(1)).","evidenceIds":["e7","e8","e9"]}],"limitations":["Read in the Dutch text of Regulation (EU) 2024/3110 as published. Later amendments and corrigenda and other language versions were not compared.","The system of digital product passports for construction is set up by delegated acts (Article 75(1)). None is archived; whether one has been adopted, and therefore from when passports must be available in practice, is UNKNOWN.","This is a requirement for the passport system and not a general duty of a construction company that uses products or consults a passport. The task of the Commission is in Article 75(1), and the duty of the manufacturer to make a passport available is in Article 22(7) (lk-0759ebc5-0d68-498e-bcb7-0221d7de1144).","Article 95(9) postpones requirements and obligations for economic operators in Chapters I to III per product family. Article 78 is not in those chapters; the manufacturer duty of Article 22(7) is.","The Commission may revise Article 78 by delegated act to ensure compatibility and interoperability with Regulation (EU) 2024/1781 (Article 80(2)(b)). Whether it has done so is UNKNOWN.","The requirement concerns interoperability between digital product passports. It does not say that a passport must work with any other software. Article 77(1)(d) has its own rule on open standards and its own exemption for certain documents; that exemption is not part of Article 78(a).","Access for a recipient, Article 78(b), is in lk-172b65bf-4955-4593-98f5-5a24237714a7.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e4"],"note":"General date of application; Article 78 is not among the exceptions. Practical use also depends on the delegated act of Article 75(1) (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8b617e5a-8d15-47ab-a983-d8c44e6b6240","evidenceIds":["e2"],"note":"Atomic successor: interoperability, Article 78(a)."}]}
```

## lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2

- inputSha256: `f582937d5997a533e3cf09c2c7a796a44c9f85c0632ebb5b310ee63adf235cc2`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (cited), eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context), eu-clp-regulation-1272-2008/p-b46ee06b21ef0fddb3b726cc (context), eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (cited), eu-clp-amending-regulation-2024-2865/p-42261f18ca80ae08fca0d007 (context), eu-clp-amending-regulation-2024-2865/p-279884ece5e3436328e9c37d (cited), eu-clp-amending-regulation-2024-2865/p-44aac83212310cbe76722f93 (context), eu-clp-application-dates-regulation-2025-2439/p-2e771df0230b297d19153f7a (context), eu-clp-application-dates-regulation-2025-2439/p-aa2edba3454e27b076a45e53 (cited), eu-clp-application-dates-regulation-2025-2439/p-ac9bd87bfff7f6e06f31ec77 (context), eu-clp-regulation-1272-2008/p-9cc939fa2516b7c405892521 (context), eu-clp-regulation-1272-2008/p-5a02a2746f02d8be13946bee (cited), eu-clp-regulation-1272-2008/p-5f11788dd8c44567c7244e4c (context), eu-clp-amending-regulation-2024-2865/p-b7107f684a7a786ea4842a8e (context), eu-clp-amending-regulation-2024-2865/p-347b5334483bb7e669e87931 (cited), eu-clp-amending-regulation-2024-2865/p-4f4c0976b07a75d27ab36f89 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2","kind":"obligation","title":"CLP Annex VIII, Part A, point 5.2: how the UFI must be presented","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"De UFI moet worden voorafgegaan door de afkorting “UFI” in hoofdletters, gevolgd door een dubbelepunt (“UFI:”) en moet duidelijk zichtbaar, leesbaar en onuitwisbaar worden aangebracht."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage bevat de voorschriften waaraan de importeurs en downstreamgebruikers die mengsels in de handel brengen, hierna “indieners” genoemd, moeten voldoen met betrekking tot de indiening van informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren."},{"id":"e3","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-279884ece5e3436328e9c37d","quote":"Deze bijlage bevat de voorschriften waaraan de in artikel 45, lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs (“indieners”) die mengsels in de handel brengen, moeten voldoen met betrekking tot de indiening van de vereiste informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren."},{"id":"e4","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5a02a2746f02d8be13946bee","quote":"Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie (Unique Formula Identifier) creëert, moet deze overeenkomstig deel A, punt 5, van die bijlage in de aanvullende informatie op het etiket worden vermeld."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Aan de hand van een door het Agentschap ter beschikking gesteld elektronisch instrument creëert de indiener een unieke formule-identificatie (UFI)."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld."},{"id":"e8","sourceId":"eu-clp-amending-regulation-2024-2865","passageId":"p-347b5334483bb7e669e87931","quote":"1 quater. Distributeurs die mengsels in de handel brengen die op grond van hun gezondheidseffecten of fysische effecten als gevaarlijk zijn ingedeeld, dienen bij het of de overeenkomstig lid 1 aangewezen orgaan of organen de in deel B van bijlage VIII bedoelde geharmoniseerde informatie in indien zij die mengsels vervolgens distribueren in andere lidstaten of wanneer zij de mengsels een andere merknaam geven of heretiketteren. Deze verplichting geldt niet indien de distributeurs kunnen aantonen dat het aangewezen orgaan of de aangewezen organen dezelfde informatie reeds van de importeurs en downstreamgebruikers hebben ontvangen."},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"In plaats van de UFI in de aanvullende informatie op het etiket te vermelden, kan de indiener ervoor kiezen deze bij de andere etiketteringselementen op de binnenverpakking af te drukken of aan te brengen."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"Indien de vorm van de binnenverpakking van dien aard is, of de binnenverpakking dermate klein is dat het onmogelijk is om de UFI daarop aan te brengen, kan de indiener de UFI bij de andere etiketteringselementen op een buitenverpakking afdrukken of aanbrengen."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"In het geval van niet-verpakte mengsels moet de UFI op het veiligheidsinformatieblad worden vermeld of moet de UFI, naargelang het geval, worden opgenomen in het in artikel 29, lid 3, bedoelde afschrift van de etiketteringselementen."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-9e3dfd11e100fe82dab3ff41","quote":"In het geval van verpakte mengsels die worden geleverd voor gebruik op een industrielocatie, kan de indiener, in plaats van de UFI op het etiket of de verpakking te vermelden, ervoor kiezen deze op het veiligheidsinformatieblad te vermelden."},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage is niet van toepassing op mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling, noch op mengsels voor onderzoek en ontwikkeling gericht op producten en procedés zoals gedefinieerd in artikel 3, lid 22, van Verordening (EG) nr. 1907/2006."},{"id":"e14","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage is niet van toepassing op mengsels die slechts voor een of meer van de volgende gevaren zijn ingedeeld:"},{"id":"e15","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"gassen onder druk;"},{"id":"e16","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"ontplofbare stoffen (instabiele ontplofbare stoffen en subklassen 1.1 tot en met 1.6)."},{"id":"e17","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"In het geval van naar wens bereide verf kunnen de indieners, onverminderd artikel 25, lid 8, ervoor kiezen geen informatie in te dienen en geen unieke formule-identificatie overeenkomstig deze bijlage aan te maken."},{"id":"e18","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-5a02a2746f02d8be13946bee","quote":"In het geval van een naar wens bereide verf waarvoor geen indiening overeenkomstig bijlage VIII heeft plaatsgevonden en geen overeenkomstige unieke formule-identificatie is aangemaakt, worden de unieke formule-identificaties van alle in een concentratie van meer dan 0,1 % in de naar wens bereide verf voorkomende mengsels die krachtens artikel 45 moeten worden gemeld, opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, bij elkaar en in afnemende volgorde van de concentratie van de mengsels in de naar wens bereide verf, overeenkomstig de bepalingen van bijlage VIII, deel A, punt 5."},{"id":"e19","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen."},{"id":"e20","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen."},{"id":"e21","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen."},{"id":"e22","sourceId":"eu-clp-application-dates-regulation-2025-2439","passageId":"p-aa2edba3454e27b076a45e53","quote":"5. In afwijking van artikel 1, lid 1, artikel 18, lid 3, punt b), artikel 45, leden 1 en 3, van Verordening (EG) nr. 1272/2008 en bijlage VIII, deel A, punten 1 en 2.1 en punt 2.4, eerste alinea, deel B, punt 1, punt 3.1, derde alinea, punt 3.6, punt 3.7, tabel 3, eerste rij, punt 4.1, eerste alinea, deel C., punten 1.2 en 1.4, deel D, punten 1, 2 en 3, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 31 december 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 1 en 9, artikel 1, punten 24, b) en d), van deze verordening en bijlage IV bij deze verordening."},{"id":"e23","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"De importeurs en downstreamgebruikers die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming zijn met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen."},{"id":"e24","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de importeurs en downstreamgebruikers in afwijking van punt 1.4 voldoen aan deze bijlage vóór dat aldus gewijzigde mengsel in de handel wordt gebracht."}],"actor":{"text":"The submitter (\"indiener\"): importers and downstream users who place mixtures on the market; from 1 January 2027 also the distributors referred to in Article 45(1c).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Precede the UFI with the abbreviation \"UFI\" in capital letters followed by a colon (\"UFI:\"), and apply it so that it is clearly visible, legible and indelible.","evidenceIds":["e1"]},"conditions":[{"text":"A UFI has been created for the mixture under Annex VIII, Part A, point 5.1.","evidenceIds":["e5","e6"]},{"text":"The mixture is classified as hazardous because of its health or physical effects, so that point 3.1 requires a submission before it is placed on the market.","evidenceIds":["e7"]},{"text":"From 1 January 2027 a distributor is covered where it places on the market mixtures classified as hazardous because of their health or physical effects and either distributes them onwards in other Member States or rebrands or relabels them. This does not apply if the distributor can show that the appointed bodies have already received the same information from the importers and downstream users (Article 45(1c)).","evidenceIds":["e8","e4"]},{"text":"The place of the UFI follows other rules. It goes in the supplemental label information (Article 25(7)) or, at the choice of the submitter, on the inner packaging with the other label elements. If the inner packaging has such a shape or is so small that this is impossible, it may go on an outer packaging with the other label elements (point 5.3).","evidenceIds":["e5","e9","e10"]},{"text":"For mixtures that are not packaged, the UFI goes on the safety data sheet or, where applicable, in the copy of the label elements referred to in Article 29(3). For packaged mixtures supplied for use at an industrial site, the submitter may state it on the safety data sheet instead of the label or packaging (point 5.3).","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Annex VIII does not apply to mixtures for scientific research and development, to mixtures for product and process oriented research and development, or to mixtures classified only as gases under pressure, only as explosives (unstable explosives and divisions 1.1 to 1.6), or only for both (point 2.2).","evidenceIds":["e13","e14","e15","e16"]},{"text":"For bespoke paint without its own submission and UFI, the supplemental label information instead gives the UFIs of all mixtures present in it above 0.1 % that must be notified under Article 45, together and in descending order of concentration, in accordance with Annex VIII, Part A, point 5 (Article 25(8)).","evidenceIds":["e17","e18"]}],"timing":[{"text":"The Annex applies to mixtures for consumer use and for professional use from 1 January 2021, and to mixtures for industrial use or with an end use not subject to notification from 1 January 2024 (points 1.1 to 1.3).","evidenceIds":["e19","e20","e21"]},{"text":"The wider meaning of submitter applies from 1 January 2027 (Regulation (EU) 2024/2865, Article 2(3), as replaced by Regulation (EU) 2025/2439).","evidenceIds":["e3","e4"]},{"text":"Until 31 December 2026 mixtures may already be classified, labelled and packaged in accordance with the amended text (Regulation (EU) 2024/2865, Article 2(5), as replaced). The text does not mention submissions.","evidenceIds":["e22"]}],"limitations":["Read in the Dutch texts archived for Regulation (EC) No 1272/2008 (consolidation of 1 July 2026), Regulation (EU) 2024/2865 and Regulation (EU) 2025/2439. Earlier wordings of Annex VIII, other language versions and changes published later were not compared.","Buying or using a mixture does not by itself make a construction company a submitter. It can be one where it places mixtures on the market as importer or downstream user, or, from 1 January 2027, as a distributor covered by Article 45(1c). Whether a given company or product meets this needs its own facts.","The archived Dutch text of the new point 2.1 refers only to Article 45(1c) for importers, downstream users and distributors alike, while the new points 1.1 to 1.5 refer to Article 45(1b) and (1c). Whether this was corrected later is UNKNOWN.","The duty to create the UFI is in lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf and lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb. Its place on the label is in lk-c8d19b0f-f8af-4532-b875-948d31bfc008 and the alternative placement in lk-b467bd84-58f3-4adf-9a7b-8ed1acac30a3. The second paragraph of Article 25(8), on concentrations above 5 %, is not restated.","Article 29(3) was amended and its archived wording speaks of label information under Part 5 of Annex II, not of a copy of the label elements. Point 5.3 still refers to such a copy; how the two fit together is UNKNOWN.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e19","e20"],"note":"First application date, for mixtures for consumer and professional use. For industrial use and end uses not subject to notification the date is 1 January 2024 (point 1.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts."},"verifiedOn":"2026-12-24","transitional":[{"text":"Importers and downstream users who had, before those dates, given an appointed body information on hazardous mixtures that did not comply with the Annex did not have to comply for those mixtures until 1 January 2025, unless a change listed in Part B, point 4.1, took place earlier (points 1.4 and 1.5).","evidenceIds":["e23","e24"]}]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-b46ee06b21ef0fddb3b726cc (context by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
N; R59 | | Ozone | ►M2 H420 ◄
Noot 1 Voor deze klassen kan de aanbevolen minimumindeling als omschreven in bijlage VI, afdeling 1.2.1.1, worden gebruikt. Gegevens of andere informatie kunnen beschikbaar zijn om aan te geven dat een nieuwe indeling in een strengere categorie wenselijk is. ▼M12 Noot 2 Op grond van de oorspronkelijke gegevens is het wellicht niet mogelijk onderscheid te maken tussen categorie 1B en 1C, aangezien de blootstellingsduur volgens Verordening (EG) nr. 440/2008 in de regel maximaal 4 uur was. In deze gevallen wordt categorie 1 toegekend. Wanneer de gegevens echter afkomstig zijn van tests met een sequentiële benadering, zoals in Verordening (EG) nr. 440/2008 is voorzien, moet een verdere onderverdeling in categorie 1B of categorie 1C als mogelijkheid worden overwogen. ▼C1 Noot 3 De blootstellingsroute kan aan de gevarenaanduiding worden toegevoegd, indien afdoende bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is. ▼M4 Noot 4: De gevarenaanduidingen H360 en H361 duiden op een algemeen risico voor de vruchtbaarheid en/of ontwikkeling: „Kan de vruchtbaarheid of het ongeboren kind schaden” en „Wordt ervan verdacht de vruchtbaarheid of het ongeboren kind te schaden”. In voorkomend geval kan de algemene gevarenaanduiding worden vervangen door een specifiekere gevarenaanduiding overeenkomstig punt 1.1.2.1.2 van bijlage VI, waarin wordt aangeven om welk gevaar het gaat. Wanneer de andere onderverdeling niet wordt genoemd, is dit ofwel omdat er bewijs is dat dat gevaar niet bestaat, ofwel omdat de gegevens geen uitsluitsel geven, ofwel dat er geen gegevens zijn. In dat geval zijn de verplichtingen van artikel 4, lid 3, van toepassing op die onderverdeling. ▼C1
▼B
Tabel 1.2
Omzetting van de waarschuwingszinnen van Richtlijn 67/548/EEG naar de aanvullende etiketteringsvoorschriften van deze verordening
Richtlijn 67/548/EEG | Deze verordening
R1 | EUH001
▼M4 —————
▼B
R14 | EUH014
R18 | EUH018
R19 | EUH019
R44 | EUH044
R29 | EUH029
R31 | EUH031
R32 | EUH032
R66 | EUH066
R39-41 | EUH070
▼M26
BIJLAGE VIII
```

### eu-clp-regulation-1272-2008 p-cb3ba1487dcce670beb8c29f (cited by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
GEHARMONISEERDE INFORMATIE IN VERBAND MET DE GEZONDHEID, MET HET OOG OP RESPONS IN NOODGEVALLEN EN PREVENTIEVE MAATREGELEN
DEEL A
ALGEMENE VOORSCHRIFTEN
1. TOEPASSING
1.1. De importeurs en downstreamgebruikers die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.2. De importeurs en downstreamgebruikers die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.3. De importeurs en downstreamgebruikers die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen.
1.4. De importeurs en downstreamgebruikers die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming zijn met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen.
1.5. Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de importeurs en downstreamgebruikers in afwijking van punt 1.4 voldoen aan deze bijlage vóór dat aldus gewijzigde mengsel in de handel wordt gebracht.
2. DOEL, DEFINITIES EN WERKINGSSFEER
2.1. Deze bijlage bevat de voorschriften waaraan de importeurs en downstreamgebruikers die mengsels in de handel brengen, hierna “indieners” genoemd, moeten voldoen met betrekking tot de indiening van informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren.
2.2. Deze bijlage is niet van toepassing op mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling, noch op mengsels voor onderzoek en ontwikkeling gericht op producten en procedés zoals gedefinieerd in artikel 3, lid 22, van Verordening (EG) nr. 1907/2006.
Deze bijlage is niet van toepassing op mengsels die slechts voor een of meer van de volgende gevaren zijn ingedeeld:
1. gassen onder druk;
2. ontplofbare stoffen (instabiele ontplofbare stoffen en subklassen 1.1 tot en met 1.6).
2.2 bis. In het geval van naar wens bereide verf kunnen de indieners, onverminderd artikel 25, lid 8, ervoor kiezen geen informatie in te dienen en geen unieke formule-identificatie overeenkomstig deze bijlage aan te maken.
2.3. In het geval van mengsels met een eindgebruik waarvoor geen meldingsplicht geldt of mengsels die uitsluitend voor industrieel gebruik in de handel zijn gebracht, kunnen de indieners overeenkomstig deel B, punt 3.1, tweede alinea, kiezen voor een beperkte indiening als alternatief voor de algemene indieningsvoorschriften, op voorwaarde dat snelle toegang tot gedetailleerde aanvullende productinformatie zoals vastgesteld in punt 1.3 van dat deel beschikbaar is.
2.4. Voor de toepassing van deze bijlage wordt verstaan onder:
1) “mengsel voor gebruik door consumenten”: een mengsel bedoeld om door consumenten te worden gebruikt, hetzij als zodanig, hetzij verwerkt in een ander mengsel dat bedoeld is om door consumenten te worden gebruikt en waarvoor de informatievereisten van artikel 45 gelden;
2) “mengsel voor beroepsmatig gebruik”: een mengsel bedoeld om door professionele gebruikers te worden gebruikt, maar niet op industrielocaties, hetzij als zodanig, hetzij verwerkt in een ander mengsel dat bedoeld is om door professionele gebruikers te worden gebruikt, maar niet op industrielocaties en waarvoor de informatievereisten van artikel 45 gelden;
```

### eu-clp-regulation-1272-2008 p-56d8365323c9ccec7e27dc9e (cited by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
3) “mengsel voor industrieel gebruik”: een mengsel uitsluitend bedoeld om op industrielocaties te worden gebruikt;
4) “mengsel met een eindgebruik waarvoor geen meldingsplicht geldt”: een mengsel dat verwerkt is in een ander mengsel, waarbij dat laatstgenoemde mengsel bedoeld is om door consumenten of professionele gebruikers te worden gebruikt, maar waarvoor de informatievereisten van artikel 45 niet gelden;
5) “naar wens bereide verf”: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
Indien mengsels meer dan één vorm van gebruik hebben, moet aan de voorschriften voor alle relevante categorieën van gebruik worden voldaan.
3. INDIENINGSVOORSCHRIFTEN
3.1. Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld.
De indiening moet de in deel B neergelegde informatie bevatten. Zij wordt elektronisch ingediend in het door het Agentschap kosteloos ter beschikking gestelde XML-formaat.
3.2. Indien een aangewezen orgaan na ontvangst van een indiening uit hoofde van punt 3.1 een met redenen omkleed verzoek aan de indiener richt waarin dat orgaan verzoekt om aanvullende informatie of verduidelijking die het nodig heeft voor het vervullen van de taken waarvoor het op grond van artikel 45 verantwoordelijk is, moet de indiener zonder onnodige vertraging de nodige informatie of verduidelijking verstrekken.
3.3. De indiening wordt opgesteld in de officiële taal of talen van de lidstaat (lidstaten) waar het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders is bepaald.
3.4. Het beoogde gebruik van het mengsel wordt omschreven in overeenstemming met een door het Agentschap verstrekt geharmoniseerd productindelingssysteem.
3.5. Als aan de in deel B, punt 4.1, neergelegde voorwaarden is voldaan, moet zonder onnodige vertraging een geactualiseerde indiening worden verstrekt.
4. GEGROEPEERDE INDIENING
4.1. Voor meer dan één mengsel kan één enkele indiening volstaan indien alle mengsels in de groep op dezelfde wijze zijn ingedeeld voor gezondheids- en fysische gevaren. Een dergelijke indiening wordt “gegroepeerde indiening” genoemd.
4.2. Een gegroepeerde indiening is alleen toegestaan als alle mengsels in de groep dezelfde bestanddelen bevatten (zoals vastgesteld in deel B, punt 3.2) en het gerapporteerde concentratiebereik voor elk van de bestanddelen hetzelfde is voor alle mengsels (zoals bedoeld in deel B, punt 3.4).
4.3. In afwijking van punt 4.2 is een gegroepeerde indiening ook toegestaan indien het verschil in samenstelling tussen verscheidene mengsels in de groep alleen betrekking heeft op geurstoffen, op voorwaarde dat de totale concentratie van de afwijkende geurstoffen in geen enkel mengsel meer dan 5 % bedraagt.
4.4. In het geval van een gegroepeerde indiening moet de in deel B vereiste informatie in voorkomend geval voor elk van de in de groep opgenomen mengsels worden verstrekt.
5. UNIEKE FORMULE-IDENTIFICATIE (UNIQUE FORMULA IDENTIFIER — UFI)
5.1. Aan de hand van een door het Agentschap ter beschikking gesteld elektronisch instrument creëert de indiener een unieke formule-identificatie (UFI). De UFI is een unieke alfanumerieke code die de ingediende informatie over de samenstelling van een mengsel of een groep van mengsels onmiskenbaar koppelt aan een specifiek mengsel of een specifieke groep van mengsels. De toekenning van een UFI is gratis.
Wanneer een wijziging in de samenstelling van het mengsel of de groep van mengsels aan een of meer van de in deel B, punt 4.1, eerste alinea, vierde streepje, onder a), b) en c), bedoelde voorwaarden of, naargelang het geval, aan een van de in de tweede alinea van dat punt bedoelde voorwaarden voldoet, moet een nieuwe UFI worden gecreëerd.
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist voor mengsels in een gegroepeerde indiening die geurstoffen bevatten, op voorwaarde dat de wijziging in samenstelling uitsluitend betrekking heeft op die geurstoffen of op de toevoeging van nieuwe geurstoffen.
```

### eu-clp-amending-regulation-2024-2865 p-42261f18ca80ae08fca0d007 (context by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
Voorstel
Het voorstel bevat de identiteit van de desbetreffende stof(fen) en de voorgestelde geharmoniseerde indeling en etikettering.
—
Motivering van de voorgestelde geharmoniseerde indeling en etikettering
Rekening houdend met de algemene beginselen in deel 1 van bijlage I bij deze verordening wordt een vergelijking van de beschikbare informatie met de criteria van de delen 2 tot en met 5 opgesteld en gedocumenteerd volgens het in deel B van het chemisch veiligheidsrapport in bijlage I bij Verordening (EG) nr. 1907/2006 vastgestelde formaat.
—
Motivering van de voorgestelde groepering van stoffen met het oog op een geharmoniseerde indeling en etikettering
Wanneer voor een groep stoffen een voorstel voor een geharmoniseerde indeling en etikettering wordt gedaan, bevat het dossier een wetenschappelijke onderbouwing.
—
Motivering in geval van stoffen met andere effecten op Gemeenschapsniveau.
In het geval van stoffen met andere effecten dan kankerverwekkendheid, mutageniteit, voortplantingstoxiciteit, hormoonontregelende werking voor de menselijke gezondheid of het milieu, persistent, bioaccumulerend en toxisch, zeer persistent en zeer bioaccumulerend, persistent, mobiel en toxisch, zeer persistent en zeer mobiel, en sensibilisatie van de luchtwegen wordt onderbouwd dat er een aantoonbare behoefte is aan optreden op het niveau van de Unie. Dit geldt niet voor een werkzame stof in de zin van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012.”.
BIJLAGE IV
Bijlage VIII bij Verordening (EG) nr. 1272/2008 wordt als volgt gewijzigd:
1)
deel A wordt als volgt gewijzigd:
a)
punt 1 wordt vervangen door:
“1. AANVRAAG
1.1.
De in artikel 45, lid 1 ter en lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
```

### eu-clp-amending-regulation-2024-2865 p-279884ece5e3436328e9c37d (cited by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
1.2.
De in artikel 45, lid 1 ter en lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.3.
De in artikel 45, lid 1 ter en lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen.
1.4.
De in artikel 45, lid 1 ter en lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming is met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen.
1.5.
Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de in artikel 45, leden 1 ter en 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs in afwijking van punt 1.4 voldoen aan deze bijlage vóór het desbetreffende mengsel in de handel wordt gebracht.”;
b)
punt 2.1 wordt vervangen door:
“2.1.
Deze bijlage bevat de voorschriften waaraan de in artikel 45, lid 1 quater, bedoelde importeurs, downstreamgebruikers en distributeurs (“indieners”) die mengsels in de handel brengen, moeten voldoen met betrekking tot de indiening van de vereiste informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren.”;
c)
aan punt 2.4, eerste alinea, wordt het volgende punt toegevoegd:
“6)
“samenstelling die overeenstemt met een in deel D gespecificeerde standaardformule”: een samenstelling die alle bestanddelen bevat die zijn vermeld in een van de in deel D van deze bijlage vermelde standaardformules, voor zover die bestanddelen in het mengsel aanwezig zijn in concentraties binnen de in die standaardformule vermelde bereiken.”;
2)
deel B wordt als volgt gewijzigd:
a)
het volgende punt wordt ingevoegd:
```

### eu-clp-amending-regulation-2024-2865 p-44aac83212310cbe76722f93 (context by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
“1.1 bis. Naam en productomschrijving van de standaardformule of naam van de brandstof
Voor mengsels met een samenstelling die overeenstemt met een in deel D vermelde standaardformule, moeten de naam en productomschrijving van de desbetreffende standaardformule zoals aangegeven in dat deel in de indiening worden opgenomen.
Voor de in tabel 3 vermelde brandstoffen wordt de naam van de brandstof vermeld zoals aangegeven in die tabel.”;
b)
in punt 3.1 wordt de derde alinea vervangen door:
“Bestanddelen die niet in een mengsel aanwezig zijn, worden niet aangemeld. Indien die bestanddelen echter zijn aangemeld als onderdeel van een groep van onderling uitwisselbare bestanddelen overeenkomstig punt 3.5, of indien hun concentratie is ingediend als een percentagebereik overeenkomstig punt 3.6 of punt 3.7, kunnen zij worden aangemeld als het zeker is dat zij op een bepaald tijdstip in het mengsel aanwezig zullen zijn. Bovendien moet voor mengsels met een samenstelling die voldoet aan een in deel D vermelde standaardformule waarvoor de samenstelling wordt aangemeld overeenkomstig punt 3.6, eerste streepje, kennisgeving worden gedaan van de in de desbetreffende standaardformule vermelde bestanddelen, zelfs als het bestanddeel mogelijk niet of niet permanent aanwezig in gevallen waarin het in deel D vermelde concentratiebereik 0 % omvat.”;
c)
de titel van punt 3.6 wordt vervangen door:
“3.6. Mengsels met een samenstelling die overeenstemt met een standaardformule”;
d)
in punt 3.7 wordt de eerste rij van tabel 3 vervangen door:
“Naam van de brandstof
Productomschrijving”;
e)
aan de eerste alinea van punt 4.1 wordt het volgende streepje toegevoegd:
“—
wanneer er andere wijzigingen zijn van een in de handel gebracht mengsel die relevant zijn voor de in artikel 45 bedoelde respons in noodgevallen”;
3)
deel C wordt als volgt gewijzigd:
a)
```

### eu-clp-application-dates-regulation-2025-2439 p-2e771df0230b297d19153f7a (context by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
Artikel 1
Wijziging van Verordening (EU) 2024/2865
```

### eu-clp-application-dates-regulation-2025-2439 p-aa2edba3454e27b076a45e53 (cited by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
Artikel 2 van Verordening (EU) 2024/2865 wordt als volgt gewijzigd:
a)
lid 2 wordt vervangen door:
“2. Artikel 1, punt 3, punt b), artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 17, 18, 22 en 23, bijlage I, punten 4, 8, 10 en 11, en bijlage II, punt 1, zijn van toepassing met ingang van 1 juli 2026.”
;
b)
lid 3 wordt vervangen door:
“3. Artikel 1, punten 1 en 9, artikel 1, punten 24, punt b) en d), en bijlage IV zijn van toepassing met ingang van 1 januari 2027.”
;
c)
het volgende lid wordt ingevoegd:
“3 bis. Artikel 1, punten 14, 15, punt c), 26 en 27, bijlage I, punten 2 en 3, en bijlage II, punt 2, zijn van toepassing met ingang van 1 januari 2028.”
;
d)
lid 4 wordt vervangen door:
“4. In afwijking van artikel 5, artikel 6, leden 3 en 4, artikel 9, leden 3 en 4, artikel 10, artikel 25, lid 3, artikel 29, artikel 31, lid 1, artikel 35, artikel 40, leden 1 en 2, en artikel 42, lid 1, derde alinea, van Verordening (EG) nr. 1272/2008, en bijlage I, punten 1.2.1, 1.5.1.2, en 1.5.2.4.1, bijlage II, deel 3, bij Verordening (EG) nr. 1272/2008, zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 30 juni 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 4 tot en met 7, artikel 1, punt 12, punt a), artikel 1, punt 13, artikel 1, punt 15, punt a) en b), artikel 1, punten 18 en 22, artikel 1, punt 23, punt a), van deze verordening, en bijlage I, punten 4, 8 en 10, en bijlage II, punt 1, bij deze verordening.”
;
e)
lid 5 wordt vervangen door:
“5. In afwijking van artikel 1, lid 1, artikel 18, lid 3, punt b), artikel 45, leden 1 en 3, van Verordening (EG) nr. 1272/2008 en bijlage VIII, deel A, punten 1 en 2.1 en punt 2.4, eerste alinea, deel B, punt 1, punt 3.1, derde alinea, punt 3.6, punt 3.7, tabel 3, eerste rij, punt 4.1, eerste alinea, deel C., punten 1.2 en 1.4, deel D, punten 1, 2 en 3, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024, mogen stoffen en mengsels tot en met 31 december 2026 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punten 1 en 9, artikel 1, punten 24, b) en d), van deze verordening en bijlage IV bij deze verordening.”
```

### eu-clp-application-dates-regulation-2025-2439 p-ac9bd87bfff7f6e06f31ec77 (context by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
;
f)
het volgende lid wordt toegevoegd:
“6. In afwijking van artikel 30, artikel 31, lid 3, artikel 48 van Verordening (EG) nr. 1272/2008, en bijlage I, punt 1.2.1, en bijlage II, deel 5, bij Verordening (EG) nr. 1272/2008 zoals van toepassing op 9 december 2024 mogen stoffen en mengsels tot en met 31 december 2027 worden ingedeeld, geëtiketteerd en verpakt overeenkomstig Verordening (EG) nr. 1272/2008, zoals gewijzigd bij artikel 1, punt 14, punt 15, c), en punt 26 van deze verordening en bijlage I, punten 2 en 3, en bijlage II, punt 2, bij deze verordening.”.
```

### eu-clp-regulation-1272-2008 p-9e3dfd11e100fe82dab3ff41 (cited by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist wanneer een wijziging die aan de voorwaarde van deel B, punt 4.1, eerste alinea, vierde streepje, onder a), voldoet, uitsluitend betrekking heeft op een of meer bestanddelen die zijn opgenomen in een groep van onderling uitwisselbare bestanddelen die reeds in de indiening wordt vermeld overeenkomstig deel B, punt 3.5.
5.2. De UFI moet worden voorafgegaan door de afkorting “UFI” in hoofdletters, gevolgd door een dubbelepunt (“UFI:”) en moet duidelijk zichtbaar, leesbaar en onuitwisbaar worden aangebracht.
5.3. In plaats van de UFI in de aanvullende informatie op het etiket te vermelden, kan de indiener ervoor kiezen deze bij de andere etiketteringselementen op de binnenverpakking af te drukken of aan te brengen.
Indien de vorm van de binnenverpakking van dien aard is, of de binnenverpakking dermate klein is dat het onmogelijk is om de UFI daarop aan te brengen, kan de indiener de UFI bij de andere etiketteringselementen op een buitenverpakking afdrukken of aanbrengen.
In het geval van niet-verpakte mengsels moet de UFI op het veiligheidsinformatieblad worden vermeld of moet de UFI, naargelang het geval, worden opgenomen in het in artikel 29, lid 3, bedoelde afschrift van de etiketteringselementen.
In het geval van verpakte mengsels die worden geleverd voor gebruik op een industrielocatie, kan de indiener, in plaats van de UFI op het etiket of de verpakking te vermelden, ervoor kiezen deze op het veiligheidsinformatieblad te vermelden.
6. FORMATEN EN TECHNISCHE ONDERSTEUNING VOOR DE INDIENING VAN INFORMATIE
6.1. Het Agentschap ontwerpt de specificaties voor het UFI-genereerprogramma, voor de XML-formaten voor de indieningen en voor een geharmoniseerd productindelingssysteem, onderhoudt en actualiseert deze en stelt ze kosteloos ter beschikking op zijn website.
6.2. Het Agentschap verleent technisch en wetenschappelijk advies, technische ondersteuning en levert instrumenten waarmee het indienen van informatie wordt vereenvoudigd.
DEEL B
IN TE DIENEN INFORMATIE
1. IDENTIFICATIE VAN HET MENGSEL EN VAN DE INDIENER
1.1. Productidentificatie van het mengsel
De productidentificatie moet overeenkomstig artikel 18, lid 3, onder a), worden verstrekt.
De volledige handelsnaam van het mengsel moet worden verstrekt, met inbegrip van, in voorkomend geval, de merknaam of merknamen, de naam van het product en varianten daarvan zoals vermeld op het etiket, zonder afkortingen, aan de hand waarvan de specifieke identificatie van het mengsel mogelijk is.
Bovendien moeten de UFI’s in de indiening worden vermeld.
1.2. Gegevens van de indiener en het contactpunt
De naam, het volledige adres, het telefoonnummer en het e‐mailadres van de indiener moeten worden verstrekt en, indien verschillend, de naam, het volledige adres, het telefoonnummer en het e‐mailadres van het contactpunt dat moet worden gebruikt voor het verkrijgen van nadere informatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid.
1.3. Naam, telefoonnummer en e‐mailadres voor snelle toegang tot aanvullende productinformatie
In het geval van een beperkte indiening zoals bedoeld in deel A, punt 2.3, moeten een naam, een telefoonnummer en een e‐mailadres worden verstrekt waar de gebruiker onverwijld terechtkan voor gedetailleerde aanvullende productinformatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid in de taal zoals bedoeld in deel A, punt 3.3. Het telefoonnummer moet 24 uur per dag, zeven dagen per week bereikbaar zijn.
```

### eu-clp-regulation-1272-2008 p-8c3060d60e34dc17dfd0e9fa (context by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb)

```text
In afwijking van de punten 3.2, 3.3 en 3.4 mogen voor de in tabel 3 opgesomde brandstoffen de identiteit en de concentratie van de bestanddelen van het mengsel zoals vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 worden ingediend. De identiteit en de concentratie van elk ander bekend bestanddeel moeten eveneens worden ingediend.
Tabel 3
Lijst van brandstoffen
Brandstof | Productomschrijving
Benzine EN228 | Brandstoffen voor automobielen — ongelode benzine
Benzine E85 | Brandstoffen voor automobielen — ethanol (E85) — brandstof voor automobielen
Alkylaatbenzine | Motorbrandstoffen — speciale benzine voor motorwerktuigen
Lpg | Als brandstof gebruikt vloeibaar petroleumgas
LNG | Als brandstof gebruikt vloeibaar aardgas
Dieselbrandstof | Brandstoffen voor automobielen — dieselmotorbrandstoffen met/zonder biobrandstof
Paraffinehoudende dieselbrandstoffen (bv. GTL, BTL of HVO) | Brandstoffen voor automobielen — paraffinehoudende dieselbrandstof afkomstig van synthese en waterstofbehandeling
Stookolie | Vloeibare minerale brandstoffen met de kenmerken van stookolie voor huishoudelijk gebruik
MK 1-diesel | Brandstoffen voor automobielen — dieselolie van milieuklassen 1 en 2 voor hogesnelheidsdieselmotoren
Vliegtuigbrandstoffen | Vliegtuigbrandstoffen voor turbine- en zuigermotoren
Kerosine — paraffine voor verlichting | Paraffinelampolie typen B en C
Zware stookolie | Alle soorten zware stookolie
Scheepsbrandstof | Scheepsbrandstoffen, met of zonder biodiesel
Methylesters van vetzuren (FAME) — diesel B100 | Methylesters van vetzuren (FAME) voor gebruik in dieselmotoren en verwarmingstoepassingen
3.8. Indeling van mengselbestanddelen
De indeling voor de gevolgen voor de gezondheid en de fysische effecten (gevarenklassen, gevarencategorieën en gevarenaanduidingen) van de overeenkomstig punt 3.3 geïdentificeerde en in het mengsel aanwezige stoffen moet worden verstrekt. Dit omvat de indeling voor ten minste alle overeenkomstig bijlage II, punt 3.2.1, bij Verordening (EG) nr. 1907/2006 op het veiligheidsinformatieblad van het mengsel en op het veiligheidsinformatieblad van elk in het mengsel aanwezig MIM aangegeven stoffen. Voor overeenkomstig punt 3.3 geïdentificeerde MIM’s waarvoor de indiener geen toegang heeft tot de volledige samenstelling van het MIM, moet daarnaast ook de indeling voor de gevolgen voor de gezondheid en de fysische effecten van het MIM worden verstrekt.
```

### eu-clp-regulation-1272-2008 p-f62411c3a343332d03ac7104 (cited by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb)

```text
4. INDIENING ACTUALISEREN
4.1. Voorwaarden voor het actualiseren van de indiening
Wanneer een van de volgende wijzigingen van toepassing is op een mengsel in een individuele of gegroepeerde indiening, moeten de indieners een geactualiseerde indiening verstrekken vóór dat aldus gewijzigde mengsel in de handel wordt gebracht:
— wanneer de productidentificatie of de UFI van het mengsel is gewijzigd;
— wanneer de indeling van het mengsel voor gezondheids- of fysische gevaren is gewijzigd;
— wanneer relevante nieuwe toxicologische informatie over de gevaarlijke eigenschappen van het mengsel of de bestanddelen daarvan beschikbaar wordt, die in rubriek 11 van het veiligheidsinformatieblad vereist is;
— indien een wijziging van de samenstelling van het mengsel voldoet aan een van de volgende voorwaarden:
a) toevoeging, vervanging of weglating van een of meer bestanddelen van het mengsel die overeenkomstig punt 3.3 moeten worden vermeld;
b) een wijziging in de concentratie van een bestanddeel van het mengsel die buiten het concentratiebereik van de oorspronkelijke indiening valt;
c) de exacte concentratie van een bestanddeel was overeenkomstig punt 3.4.1 of 3.4.2 verstrekt en een wijziging in die concentratie die buiten de grenswaarden in tabel 4 valt, doet zich voor.
In afwijking van de eerste alinea, vierde streepje, geldt het volgende:
a) een geactualiseerde indiening voor mengsels met een samenstelling die overeenstemt met een van de in deel D gespecificeerde standaardformules is alleen vereist wanneer de samenstelling van het mengsel zodanig wordt gewijzigd dat de samenstelling van het mengsel niet langer overeenstemt met de standaardformule;
b) voor mengsels waarvoor de informatie over de samenstelling overeenkomstig punt 3.6 of 3.7 op basis van het veiligheidsinformatieblad is verstrekt, is een geactualiseerde indiening vereist wanneer rubriek 3 van het veiligheidsinformatieblad is bijgewerkt.
Tabel 4
Variaties van de concentratie van bestanddelen waardoor een actualisering van de indiening vereist is
Exacte concentratie van het bestanddeel in het mengsel (%) | Variaties (±) ten opzichte van de oorspronkelijke concentratie van het bestanddeel waardoor een actualisering van de indiening vereist is
> 25-≤ 100 | 5 %
> 10-≤ 25 | 10 %
> 2,5-≤ 10 | 20 %
≤ 2,5 | 30 %
```

### eu-clp-regulation-1272-2008 p-2fc3ca0934eb7c25472d74b9 (context by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb)

```text
Wanneer geurstoffen uit een gegroepeerde indiening wijzigen, moet de in punt 3.1 vereiste lijst van mengsels en de geurstoffen die zij bevatten, worden bijgewerkt.
4.2. Inhoud van de geactualiseerde indiening
De geactualiseerde indiening moet een herziene versie van de vorige indiening bevatten met daarin de nieuwe beschikbare informatie zoals beschreven in punt 4.1.
DEEL C
INDIENINGSFORMAAT
1. INDIENINGSFORMAAT
1.1. Indieningsformaat
De informatie moet bij de overeenkomstig artikel 45 aangewezen organen worden ingediend in een formaat dat door het Agentschap ter beschikking wordt gesteld. Het indieningsformaat omvat de volgende elementen:
1.2. Identificatie van het mengsel, van de indiener en van het contactpunt
Productidentificatie:
— volledige handelsnaam of handelsnamen van het product (in het geval van een gegroepeerde indiening moeten alle productidentificaties worden vermeld);
— andere namen, synoniemen;
— unieke formule-identificatie(s) (UFI);
— andere identificatiegegevens (vergunningsnummer, productcodes van het bedrijf).
Gegevens van de indiener en het contactpunt:
— naam;
— volledig adres;
— telefoonnummer;
— e‐mailadres.
Contactgegevens voor snelle toegang tot aanvullende productinformatie (24 uur per dag, zeven dagen per week). Alleen voor beperkte indiening:
```

### eu-clp-amending-regulation-2024-2865 p-b7107f684a7a786ea4842a8e (context by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
24)
```

### eu-clp-amending-regulation-2024-2865 p-347b5334483bb7e669e87931 (cited by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
artikel 45 wordt als volgt gewijzigd:
a)
lid 1 wordt vervangen door:
“1. De lidstaten wijzen een of meer organen aan die verantwoordelijk zijn voor het ontvangen van de relevante geharmoniseerde informatie in verband met de gezondheid, met het oog op respons in noodgevallen en preventieve maatregelen overeenkomstig bijlage VIII.”
;
b)
de volgende leden worden ingevoegd:
“1 bis. De lidstaten kunnen het Agentschap aanwijzen als het verantwoordelijke orgaan voor het ontvangen van informatie over de in lid 1 bedoelde respons in noodgevallen en preventieve maatregelen.
1 ter. Importeurs en downstreamgebruikers die mengsels in de handel brengen die op grond van hun gezondheidseffecten of fysische effecten als gevaarlijk zijn ingedeeld, dienen bij het of de overeenkomstig lid 1 aangewezen orgaan of organen de in deel B van bijlage VIII bedoelde informatie in.
1 quater. Distributeurs die mengsels in de handel brengen die op grond van hun gezondheidseffecten of fysische effecten als gevaarlijk zijn ingedeeld, dienen bij het of de overeenkomstig lid 1 aangewezen orgaan of organen de in deel B van bijlage VIII bedoelde geharmoniseerde informatie in indien zij die mengsels vervolgens distribueren in andere lidstaten of wanneer zij de mengsels een andere merknaam geven of heretiketteren. Deze verplichting geldt niet indien de distributeurs kunnen aantonen dat het aangewezen orgaan of de aangewezen organen dezelfde informatie reeds van de importeurs en downstreamgebruikers hebben ontvangen.”
;
c)
in lid 2 wordt punt b) vervangen door:
“b)
op verzoek van de lidstaat, de Commissie of het Agentschap om door middel van statistische analyse te bepalen waar de risicobeheersmaatregelen vatbaar zijn voor verbetering.”
;
d)
lid 3 wordt vervangen door:
“3. De aangewezen organen beschikken over alle informatie die zij van de importeurs, downstreamgebruikers en distributeurs zoals bedoeld in lid 1 quater nodig hebben om de taken waarvoor zij overeenkomstig lid 1 verantwoordelijk zijn, uit te voeren.”
;
```

### eu-clp-amending-regulation-2024-2865 p-4f4c0976b07a75d27ab36f89 (context by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-5b32ebd1-f1af-4f16-a2ea-f03bd4a08ddf, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
25)
in artikel 46 wordt het volgende lid ingevoegd:
“1 bis. Voor de toepassing van lid 1 geven de in artikel 43 van deze verordening bedoelde handhavingsautoriteiten follow-up aan klachten of meldingen in verband met niet-naleving van deze verordening en gaan zij na of de in artikel 3, punt 16, van Verordening (EU) 2019/1020 bedoelde corrigerende maatregelen zijn genomen.”
;
26)
```

### eu-clp-regulation-1272-2008 p-67cc19028c4b748098ba99da (context by lk-09a2a69e-2735-4ac5-a9c2-468092e29ceb, lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
2. IDENTIFICATIE VAN DE GEVAREN EN AANVULLENDE INFORMATIE
Dit punt bevat de informatie die vereist is met betrekking tot de gezondheids- en fysische gevaren van het mengsel en de passende waarschuwingen voor die gevaren, alsmede de aanvullende informatie die bij een indiening moet worden gevoegd.
2.1. Indeling van het mengsel
De indeling van het mengsel met betrekking tot de gezondheids- en fysische gevaren (gevarenklasse, ‐categorie en ‐aanduiding) wordt aangegeven overeenkomstig de indelingsregels van bijlage I.
2.2. Etiketteringselementen
De volgende krachtens artikel 17 vereiste etiketteringselementen moeten in voorkomend geval worden aangebracht:
— gevarenpictogramcodes (bijlage V);
— signaalwoord;
— gevarenaanduidingscodes (bijlage III, met inbegrip van aanvullende gevareninformatie);
— veiligheidsaanbevelingscodes (bijlage IV).
2.3. Toxicologische informatie
De indiening moet de informatie over de toxicologische effecten van het mengsel of de bestanddelen daarvan bevatten die overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 vereist is in rubriek 11 van het veiligheidsinformatieblad van het mengsel.
2.4. Aanvullende informatie
De volgende aanvullende informatie moet worden verstrekt:
— het type en de grootte van de verpakking waarin het mengsel voor gebruik door consumenten of voor beroepsmatig gebruik in de handel wordt gebracht;
— de kleur(en) en de fysische toestand(en) van het mengsel zoals geleverd;
— de pH, indien beschikbaar, van het mengsel zoals geleverd of, indien het product een vaste stof is, de pH van een waterige vloeistof of oplossing met een bepaalde concentratie. De concentratie van het testmengsel in water moet worden aangegeven. Als de pH niet beschikbaar is, moeten de redenen daarvoor worden opgegeven;
— de productcategorie (zie deel A, punt 3.4);
— het gebruik (door de consument, beroepsmatig gebruik, industrieel gebruik of een combinatie daarvan).
3. INFORMATIE OVER DE BESTANDDELEN VAN MENGSELS
```

### eu-construction-products-regulation-2024-3110 p-ad1a4287a700fd2664f73198 (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
3. De fabrikant die het product in de handel brengt, verstrekt actoren die het product online of via andere middelen van verkoop op afstand in de handel brengen een digitale kopie van de gegevensdrager en het productidentificatiemiddel, zodat zij die ter beschikking van klanten kunnen stellen indien die geen fysieke toegang hebben tot het product. De marktdeelnemer verstrekt die digitale kopie of een link naar een webpagina kosteloos en binnen vijf werkdagen na ontvangst van het verzoek.
```

### eu-construction-products-regulation-2024-3110 p-1e4b2a9fa920e1cc462ede42 (cited by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
Artikel 78
Technisch ontwerp en werking van het digitale productpaspoort
Het technisch ontwerp en de werking van het digitale productpaspoort voldoen aan de volgende essentiële vereisten:
a)
digitale productpaspoorten zijn volledig interoperabel met andere digitale productpaspoorten wat betreft de technische, semantische en organisatorische aspecten van end-to-end-communicatie en gegevensoverdracht;
b)
een ontvanger van het digitale productpaspoort heeft gemakkelijk en kosteloos toegang tot het paspoort op basis van zijn respectieve rechten op toegang tot het systeem van digitale productpaspoorten voor de bouw;
c)
de in het digitale productpaspoort opgenomen gegevens worden opgeslagen zoals gespecificeerd in het in artikel 75 bedoelde systeem van digitale productpaspoorten voor de bouw;
d)
indien de in het digitale productpaspoort opgenomen gegevens worden bewaard door geautoriseerde deelnemers of dienstverleners op het gebied van digitale productpaspoorten, mogen zij die gegevens niet — hetzij in hun geheel, hetzij in delen — verkopen, hergebruiken of verwerken voor andere doeleinden dan hetgeen noodzakelijk is voor het verlenen van de desbetreffende bewaar- of verwerkingsdiensten, tenzij daarover expliciet overeenstemming is bereikt met de marktdeelnemer die het product in de handel brengt;
e)
het digitale productpaspoort blijft beschikbaar gedurende de in artikel 76, lid 2, punt h), gespecificeerde periode, ook na een insolventie, liquidatie of beëindiging van de activiteiten in de Unie van de marktdeelnemer die het digitale productpaspoort heeft aangemaakt, en voldoet aan de overeenkomstig artikel 75, lid 2, punt f), vastgestelde voorwaarden met betrekking tot de verplichting om een back-upsysteem op te zetten;
f)
het recht op toegang en het recht om de informatie in het digitale productpaspoort op te nemen, te wijzigen of bij te werken zijn beperkt tot de toegangsrechten die gespecificeerd zijn in het systeem van digitale productpaspoorten voor de bouw;
g)
de bescherming van gegevens die bedrijfsgeheimen in de zin van artikel 2, lid 1, van Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad (31) of intellectuele-eigendomsrechten vormen, wordt gewaarborgd;
h)
de authenticatie, betrouwbaarheid en integriteit van de gegevens worden gewaarborgd;
i)
```

### eu-construction-products-regulation-2024-3110 p-837bd4e773f8dbb4470ac5e7 (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
digitale productpaspoorten worden ontworpen en gebruikt om een hoog niveau van beveiliging en privacy te waarborgen en fraude te voorkomen.
```

### eu-construction-products-regulation-2024-3110 p-32ffde030c717707203b6f99 (cited by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
wordt de traceerbaarheid van producten in de waardeketen verbeterd.
4. Producten waarvoor de vrijstelling van artikel 14 geldt, zijn eveneens vrijgesteld van de verplichting om een digitaal productpaspoort aan te bieden.
```

### eu-construction-products-regulation-2024-3110 p-bdda08d5f4ea468f5408a29f (cited by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
Artikel 77
Algemene vereisten voor het digitale productpaspoort
1. Een digitaal productpaspoort voldoet aan de volgende voorwaarden:
a)
het is via een of meer gegevensdragers verbonden met een permanente unieke identificatiecode van het producttype;
b)
de gegevensdrager wordt aangebracht overeenkomstig artikel 18, lid 2, punt g);
c)
de gegevensdrager voldoet aan de eisen van artikel 79, lid 1;
d)
alle informatie in het digitale productpaspoort is gebaseerd op open normen die in een interoperabel formaat zijn ontwikkeld en is, waar passend, machineleesbaar, gestructureerd, doorzoekbaar en overdraagbaar via een open interoperabel gegevensuitwisselingsnetwerk zonder afhankelijkheid van één aanbieder, in overeenstemming met de essentiële vereisten van artikel 78; documenten die samen met de in artikel 76, lid 2, punt a), i), bedoelde prestatie- en conformiteitsverklaring en de in artikel 76, lid 2, punt a), iii), bedoelde technische documentatie worden verstrekt, worden van die verplichting vrijgesteld indien dat om technische redenen gerechtvaardigd is;
e)
persoonsgegevens met betrekking tot de eindgebruiker van het product worden niet in het digitale productpaspoort opgeslagen zonder de uitdrukkelijke toestemming van de eindgebruiker in overeenstemming met artikel 6 van Verordening (EU) 2016/679 van het Europees Parlement en de Raad (30);
f)
de informatie in het digitale productpaspoort bevat een verwijzing naar het in artikel 76, lid 2, punt d), bedoelde producttype;
g)
de toegang tot de informatie in het digitale productpaspoort wordt in overeenstemming met de essentiële vereisten van artikel 78 gereguleerd en de specifieke toegangsrechten worden vastgesteld in overeenstemming met de toegangsniveaus van het systeem van digitale productpaspoorten voor de bouw;
h)
de in artikel 76, lid 2, punt a), i), bedoelde prestatie- en conformiteitsverklaring volgt de overeenkomstig artikel 16, lid 3, afgegeven richtsnoeren.
2. Indien andere Uniewetgeving vereist of toestaat dat er specifieke informatie in het digitale productpaspoort wordt opgenomen, kan die informatie in het digitale productpaspoort worden opgenomen overeenkomstig de in artikel 75, lid 1, bedoelde gedelegeerde handeling.
```

### eu-construction-products-regulation-2024-3110 p-a4a091009af5f4b7f4bc862f (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
De betrokken lidstaten zijn gezamenlijk verantwoordelijk voor de overeenkomstig dit lid genomen maatregelen.
HOOFDSTUK X
DIGITAAL PRODUCTPASPOORT
```

### eu-construction-products-regulation-2024-3110 p-ca0b2b5c209728695bbf2364 (cited by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
Artikel 75
Systeem van digitale productpaspoorten voor de bouw
1. De Commissie stelt overeenkomstig artikel 89 gedelegeerde handelingen vast om deze verordening aan te vullen, door een systeem van digitale productpaspoorten voor de bouw in te stellen overeenkomstig de voorwaarden van dit hoofdstuk.
2. Het systeem van digitale productpaspoorten voor de bouw:
a)
is compatibel en interoperabel met en gebaseerd op het digitale productpaspoort dat is ingesteld bij Verordening (EU) 2024/1781, waarbij de interoperabiliteit met bouwwerkinformatiemodellen (BIM’s) niet in het gedrang komt en tegelijkertijd rekening wordt gehouden met de specifieke kenmerken en eisen in verband met bouwproducten;
b)
beschikt over de functies die nodig zijn voor de uitvoering en het beheer van de in artikel 76 bedoelde digitale productpaspoorten;
c)
bepaalt welke actoren, met inbegrip van marktdeelnemers, klanten, de-installateurs, gebruikers en bevoegde nationale autoriteiten, toegang moeten hebben tot informatie in het digitale productpaspoort en tot welke informatie zij toegang moeten hebben, rekening houdend met de noodzaak om intellectuele-eigendomsrechten en gevoelige commerciële informatie te beschermen en de veiligheid van bouwwerken te waarborgen;
d)
bepaalt welke actoren, met inbegrip van fabrikanten, gemachtigden, importeurs, distributeurs, en dienstverleners op het gebied van digitale productpaspoorten, de informatie in het digitale productpaspoort mogen invoeren of bijwerken, zo nodig met inbegrip van het aanmaken van een nieuw digitaal productpaspoort, en welke informatie zij mogen invoeren of bijwerken;
e)
stelt gedetailleerde regelingen vast voor het bijwerken van de informatie in het digitale productpaspoort van een bestaand product;
f)
stelt procedures vast om de beschikbaarheid van digitale productpaspoorten te waarborgen na insolventie, liquidatie of beëindiging van de activiteiten in de Unie van de marktdeelnemer die het digitale productpaspoort heeft aangemaakt of, indien nodig, na afloop van de verplichtingen van fabrikanten om de beschikbaarheid ervan te waarborgen, met inbegrip van de instelling van een back-upsysteem door dienstverleners op het gebied van digitale productpaspoorten;
g)
stelt de eisen vast voor dienstverleners op het gebied van digitale productpaspoorten, waaronder zo nodig een certificeringsregeling om dergelijke eisen te verifiëren, die voor zover mogelijk gebaseerd moet zijn op ontwikkelingen in het kader van Verordening (EU) 2024/1781 met hetzelfde doel;
h)
stelt indien vereist gedetailleerdere of alternatieve regels en procedures met betrekking tot de levenscyclus van identificatiemiddelen, gegevensdragers, digitale kwalificaties en het register van digitale productpaspoorten vast ten opzichte van die welke vastgesteld zijn bij Verordening (EU) 2024/1781 met hetzelfde doel;
```

### eu-construction-products-regulation-2024-3110 p-418f9e14c191e83b8c4fbe7b (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
i)
zorgt ervoor dat het systeem toegankelijk is gedurende een periode van 25 jaar nadat het laatste product dat overeenkomt met het producttype in de handel is gebracht, en dat de marktdeelnemer het digitale productpaspoort ten minste 10 jaar beschikbaar stelt, zonder, in het geval van een langere periode, onevenredige kosten en lasten voor de marktdeelnemers te creëren;
j)
houdt rekening met de noodzaak om de beschikbaarheid van informatie voor het hergebruik en de herproductie van producten te waarborgen.
```

### eu-construction-products-regulation-2024-3110 p-9f2e520caaf4f4752866a3d3 (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
b)
is verbonden met een of meer gegevensdragers;
c)
is elektronisch toegankelijk via de weergegeven gegevensdrager, overeenkomstig artikel 18, lid 2, punt g);
d)
stemt overeen met het producttype en de unieke identificatiecode daarvan zoals bedoeld in artikel 22, lid 5;
e)
is kosteloos toegankelijk voor alle marktdeelnemers, klanten, gebruikers en autoriteiten via de gegevensdrager;
f)
biedt verschillende niveaus van toegang tot het systeem van digitale productpaspoorten voor de bouw;
g)
stelt actoren die in het systeem van digitale productpaspoorten voor de bouw beschreven zijn, in staat om de informatie in het digitale productpaspoort in te voeren of bij te werken;
h)
is toegankelijk gedurende een bepaalde periode nadat het laatste product dat overeenkomt met het producttype in de handel is gebracht.
3. Met de in lid 2 bedoelde voorwaarden:
a)
wordt ervoor gezorgd dat actoren in de waardeketen gemakkelijk toegang hebben tot de productinformatie die voor hen van belang is en dat ze die informatie begrijpen;
b)
wordt de verificatie van de productconformiteit door de bevoegde nationale autoriteiten vergemakkelijkt, en
c)
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
Artikel 95
Afwijkingen en overgangsbepalingen
1. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen productcontactpunten voor de bouw worden ook geacht te zijn aangewezen uit hoofde van deze verordening.
2. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen of aangemelde TBI’s en aangemelde instanties worden ook geacht te zijn aangewezen of aangemeld uit hoofde van deze verordening. Zij worden echter opnieuw beoordeeld en aangewezen door de aanwijzende lidstaten in overeenstemming met hun periodieke herbeoordelingscyclus en uiterlijk op 8 januari 2030. De bezwaarprocedure van artikel 51, lid 5, van deze verordening is van toepassing.
3. Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken.
4. Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen. Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven.
5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven.
6. Europese technische beoordelingen die zijn afgegeven op grond van Europese beoordelingsdocumenten waarvan de referentienummers op 8 januari 2026 niet in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, worden behandeld als verzoeken om Europese technische beoordeling in het kader van deze verordening. De administratieve overdracht vindt voor de fabrikant kosteloos plaats.
7. Certificaten, testverslagen en Europese technische beoordelingen die uit hoofde van Verordening (EU) nr. 305/2011 zijn afgegeven, kunnen worden gebruikt als technische basis om aan te tonen dat een product aan deze verordening voldoet wanneer het producttype overeenkomt met een producttype uit hoofde van deze verordening, en wanneer de vereisten en beoordelingsmethoden geldig zijn in het licht van de toepasselijke geharmoniseerde technische specificatie of het toepasselijke Europese beoordelingsdocument. Dergelijke documenten kunnen onder de voorwaarden van artikel 62 van deze verordening, die op overeenkomstige wijze worden toegepast, worden erkend.
8. Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen.
Voor de toepassing van artikel 5, lid 7, artikel 6, lid 1, en artikel 31, lid 2, van deze verordening worden geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die niet zijn ingetrokken, behandeld als geharmoniseerde prestatienormen.
9. De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt.
10. Uiterlijk één jaar na de datum van toepassing van vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie zoals bedoeld in lid 9 van dit artikel, schrapt de Commissie de referentienummers van geharmoniseerde normen en Europese beoordelingsdocumenten of delen daarvan, die overeenkomstig artikel 17, lid 5, en artikel 22 van Verordening (EU) nr. 305/2011 zijn bekendgemaakt, uit het Publicatieblad van de Europese Unie indien ze betrekking hebben op dezelfde productfamilie of -categorie.
```

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (cited by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
Artikel 96
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 27 november 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
BÓKA J.
(1) PB C 75 van 28.2.2023, blz. 159.
(2) Standpunt van het Europees Parlement van 10 april 2024 (nog niet in het Publicatieblad bekendgemaakt) en besluit van de Raad van 5 november 2024.
(3) Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (PB L 88 van 4.4.2011, blz. 5).
(4) PB C 474 van 24.11.2021, blz. 41.
(5) Richtlijn 2014/35/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen (PB L 96 van 29.3.2014, blz. 357).
(6) Richtlijn 2014/30/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake elektromagnetische compatibiliteit (PB L 96 van 29.3.2014, blz. 79).
(7) Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62).
(8) Richtlijn 2001/95/EG van het Europees Parlement en de Raad van 3 december 2001 inzake algemene productveiligheid (PB L 11 van 15.1.2002, blz. 4).
```

### eu-construction-products-regulation-2024-3110 p-a15a9059c4e1af7f0f0083fe (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624; excerpt; retrieve the complete passage with source.passages)

```text
(9) Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende Europese normalisatie, tot wijziging van de Richtlijnen 89/686/EEG en 93/15/EEG van de Raad alsmede de Richtlijnen 94/9/EG, 94/25/EG, 95/16/EG, 97/23/EG, 98/34/EG, 2004/22/EG, 2007/23/EG, 2009/23/EG en 2009/105/EG van het Europees Parlement en de Raad en tot intrekking van Beschikking 87/95/EEG van de Raad en Besluit nr. 1673/2006/EG van het Europees Parlement en de Raad (PB L 316 van 14.11.2012, blz. 12).
(10) Besluit nr. 768/2008/EG van het Europees Parlement en de Raad van 9 juli 2008 betreffende een gemeenschappelijk kader voor het verhandelen van producten en tot intrekking van Besluit 93/465/EEG van de Raad (PB L 218 van 13.8.2008, blz. 82).
(11) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12).
(12) Verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG (PB L, 2024/1781, 28.6.2024, ELI: http://data.europa.eu/eli/reg/2024/1781/oj).
(13) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(14) Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en tot intrekking van Verordening (EEG) nr. 339/93 (PB L 218 van 13.8.2008, blz. 30).
(15) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(16) Verordening (EU) 2023/988 van het Europees Parlement en de Raad van 10 mei 2023 inzake algemene productveiligheid, tot wijziging van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad en Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad, en tot intrekking van Richtlijn 2001/95/EG van het Europees Parlement en de Raad en Richtlijn 87/357/EEG van de Raad (PB L 135 van 23.5.2023, blz. 1).
(17) PB L 123 van 12.5.2016, blz. 1.
(18) Verordening (EU) 2024/2748 van het Europees Parlement en de Raad van 9 oktober 2024 tot wijziging van de Verordeningen (EU) nr. 305/2011, (EU) 2016/424, (EU) 2016/425, (EU) 2016/426, (EU) 2023/988 en (EU) 2023/1230 inzake noodprocedures voor conformiteitsbeoordeling, vermoeden van conformiteit, vaststelling van gemeenschappelijke specificaties en markttoezicht in geval van noodsituaties op de interne markt (PB L, 2024/2748, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2748/oj).
(19) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
(20) Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG (PB L 257 van 28.8.2014, blz. 73).
(21) Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251).
(22) Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water (PB L 435 van 23.12.2020, blz. 1).
(23) Aanbeveling 2003/361/EG van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen (PB L 124 van 20.5.2003, blz. 36).
(24) Verordening (EU) 2024/2747 van het Europees Parlement en de Raad van 9 oktober 2024 tot vaststelling van een kader van maatregelen in verband met noodsituaties op de interne markt en met de veerkracht van de interne markt en tot wijziging van Verordening (EG) nr. 2679/98 van de Raad (Verordening inzake noodsituaties op de interne markt en veerkracht van de interne markt) (PB L, 2024/2747, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2747/oj).
(25) Verordening (EU) 2018/1724 van het Europees Parlement en de Raad van 2 oktober 2018 tot oprichting van één digitale toegangspoort voor informatie, procedures en diensten voor ondersteuning en probleemoplossing en houdende wijziging van Verordening (EU) nr. 1024/2012 (PB L 295 van 21.11.2018, blz. 1).
(26) Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij (PB L 241 van 17.9.2015, blz. 1).
(27) Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie (PB L 396 van 30.12.2006, blz. 1).
(28) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een een
[... 144 more characters]
```

### eu-construction-products-regulation-2024-3110 p-c8c016a8fac3f521300573ce (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
Artikel 79
Unieke identificatiemiddelen en register van digitale productpaspoorten
1. Artikel 12 van Verordening (EU) 2024/1781 is van toepassing op de uitvoering van deze verordening wat betreft de unieke identificatiemiddelen en gegevensdragers, tenzij in de in artikel 75, lid 1, van deze verordening bedoelde gedelegeerde handeling gedetailleerdere of alternatieve regels zijn vastgelegd met betrekking tot die unieke identificatiemiddelen en gegevensdragers, zoals bedoeld in artikel 75, lid 2, punt h), van deze verordening.
2. Artikel 13 van Verordening (EU) 2024/1781 is van toepassing op de uitvoering van deze verordening wat betreft het register van digitale productpaspoorten, tenzij in de in artikel 75, lid 1, van deze verordening bedoelde gedelegeerde handeling gedetailleerdere of alternatieve regels zijn vastgelegd met betrekking tot dat register, zoals bedoeld in artikel 75, lid 2, punt h), van deze verordening.
3. Artikel 14 van Verordening (EU) 2024/1781 is van toepassing op deze verordening wat betreft het webportaal voor informatie in het digitale productpaspoort.
```

### eu-construction-products-regulation-2024-3110 p-05f3ee3865f2d1a4a0361aba (cited by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
Artikel 80
Verplicht gebruik en technische aanpassing
1. Zes maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling is het systeem volledig operationeel en voldoet het aan de beoogde doelstellingen, met inbegrip van de in artikel 76 bepaalde functionaliteiten. Achttien maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling zijn de op grond van artikel 22, lid 7, vastgestelde verplichtingen van toepassing. Het systeem mag in de overgangsperiode op vrijwillige basis door fabrikanten worden gebruikt.
2. De Commissie is bevoegd gedelegeerde handelingen vast te stellen overeenkomstig artikel 89 om deze verordening te wijzigen teneinde:
a)
de in artikel 75, lid 2, bedoelde functionaliteiten nader te specificeren, toe te voegen en te verwijderen, om die aan te passen aan de technische vooruitgang of aan het eenmaligheidsbeginsel met betrekking tot informatievereisten in ander Unierecht;
b)
```

### eu-construction-products-regulation-2024-3110 p-89cc87e07fdc653e7bb0f43e (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
artikel 77, lid 1, en artikel 78 van deze verordening te herzien om te zorgen voor compatibiliteit en interoperabiliteit met Verordening (EU) 2024/1781.
HOOFDSTUK XI
INTERNATIONALE SAMENWERKING
```

### eu-construction-products-regulation-2024-3110 p-4a5f43c6d8d146dc04d6abe7 (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
Artikel 22
Verplichtingen van fabrikanten
1. Wanneer de fabrikant een product in de handel brengt, bepaalt hij het producttype, met inachtneming van de grenzen die daarvoor door de definitie in artikel 3, punt 27, zijn vastgesteld. De fabrikant zorgt ervoor dat de prestaties van het product worden beoordeeld, zowel met betrekking tot de verplichte essentiële kenmerken als met betrekking tot de essentiële kenmerken die moeten worden aangegeven. Indien het product onder productvereisten valt die zijn vastgesteld in gedelegeerde handelingen zoals bedoeld in artikel 7, lid 1, zorgt de fabrikant ervoor dat het product ook overeenkomstig die vereisten is ontworpen en vervaardigd.
Een natuurlijke of rechtspersoon die een product vervaardigt met gebruikmaking van 3D-printen, moet, wanneer hij het in de handel brengt, voldoen aan de verplichtingen die rusten op fabrikanten. De verplichtingen omvatten, maar zijn niet beperkt tot, het gebruik van passende 3D-datasets, het gebruik van materialen die in overeenstemming zijn met de toepasselijke procedures uit hoofde van deze verordening, en de verificatie van de compatibiliteit van de 3D-datasets, het printmateriaal en de printtechnologie die worden gebruikt.
2. Wanneer de conformiteit van een product met de toepasselijke eisen en de prestaties ervan met betrekking tot de in lid 1 van dit artikel bedoelde essentiële kenmerken zijn aangetoond overeenkomstig het toepasselijke beoordelings- en verificatiesysteem of de toepasselijke beoordelings- en verificatiesystemen van bijlage IX, stelt de fabrikant een prestatie- en conformiteitsverklaring op overeenkomstig de artikelen 13 tot en met 15, brengt hij de CE-markering aan overeenkomstig de artikelen 17 en 18 en, indien van toepassing, zorgt hij voor de beschikbaarheid van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, zoals bedoeld in lid 8 van dit artikel, en brengt hij de etikettering aan op grond van lid 9 van dit artikel.
3. De fabrikant stelt, als basis voor de prestatie- en conformiteitsverklaring, technische documentatie op waarin hij het volgende vermeldt:
a)
het aangegeven gebruik, dat binnen de reikwijdte van het toepasselijke beoogde gebruik valt;
b)
alle relevante elementen die nodig zijn om de prestaties en conformiteit aan te tonen;
c)
informatie over de procedures die ingesteld zijn zoals bedoeld in lid 4 van dit artikel;
d)
informatie over het toepasselijke systeem of de toepasselijke systemen zoals vermeld in bijlage IX;
e)
indien relevant, informatie over de toepassing van vereenvoudigde procedures die worden toegepast overeenkomstig de artikelen 59 tot en met 61, en
f)
de berekening van de prestaties inzake ecologische duurzaamheid met betrekking tot essentiële kenmerken zoals bedoeld in artikel 15, lid 2.
4. De fabrikant zorgt ervoor dat er procedures worden ingesteld om ervoor te zorgen dat producten hun aangegeven prestaties leveren en blijven voldoen aan deze verordening. Het productontwerp, met inbegrip van 3D-datasets, de productieprocessen en de gebruikte materialen moeten passend zijn. Wanneer het product wordt vervaardigd in een seriematig productieproces, zorgt de fabrikant ervoor dat er procedures zijn ingesteld om ervoor te zorgen dat het zijn aangegeven prestaties behoudt en dat het blijft voldoen aan deze verordening. Wijzigingen in het productontwerp, met inbegrip van 3D-datasets, het productieproces en het gebruikte materiaal moeten passend zijn. Er wordt terdege rekening gehouden met wijzigingen in de toepasselijke geharmoniseerde technische specificaties en, indien die de prestaties of conformiteit van het product beïnvloeden, geven zij aanleiding tot een nieuwe beoordeling overeenkomstig de desbetreffende beoordelingsprocedure.
Indien dat voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van de aangegeven prestaties en van de conformiteit van een product passend wordt geacht, voert de fabrikant steekproeven uit op in de handel gebrachte of op de markt aangeboden producten en voert hij een onderzoek naar en houdt hij zo nodig een register bij van klachten, non-conforme producten en teruggeroepen producten, waarbij hij de importeurs en distributeurs daarvan op de hoogte houdt.
```

### eu-construction-products-regulation-2024-3110 p-7b6fac3248b1310607b1d59e (cited by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
5. De fabrikant zorgt ervoor dat op zijn producten een fabrieksspecifieke unieke identificatiecode van het producttype en, indien beschikbaar, een partij- of serienummer worden aangebracht dat gemakkelijk zichtbaar en leesbaar is voor de gebruikers. Indien dat wegens de aard van het product onmogelijk is, wordt de vereiste informatie op een aangebracht etiket, op de verpakking of, indien ook dat niet mogelijk is, in een bij het product gevoegd document vermeld.
De fabrikant vermeldt op dezelfde wijze als beschreven in de eerste alinea op het product “Alleen voor professioneel gebruik” indien het gebruik ervan deskundigheid vereist, en toont het etiket aan klanten voordat zij door een verkoopovereenkomst gebonden zijn, ook in het geval van verkoop op afstand. Producten die niet zijn voorzien van de vermelding “Alleen voor professioneel gebruik” worden geacht ook bestemd te zijn voor niet-professionele gebruikers en consumenten in de zin van deze verordening en Verordening (EU) 2023/988.
De fabrikant toont klanten, voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden vermeld, ook in het geval van verkoop op afstand.
6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen.
7. Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g).
8. Om voor de beschikbaarheid te zorgen van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door voor bepaalde productfamilies en -categorieën fabrikanten de verplichting op te leggen specifieke reserveonderdelen die niet algemeen beschikbaar zijn voor de producten die zij in de handel brengen, op de markt aan te bieden.
De verplichting die is vastgelegd in de in de eerste alinea van dit lid bedoelde gedelegeerde handelingen geldt voor een periode van tien jaar nadat het laatste product van het type in kwestie in de handel is gebracht, tenzij in de gedelegeerde handeling een andere periode is vastgesteld.
Fabrikanten op wie de in de eerste alinea vastgestelde verplichting van toepassing is, bieden de reserveonderdelen aan met een redelijk korte leveringsperiode, tegen een redelijke en niet-discriminerende prijs, en stellen het publiek daarvan in kennis.
9. Om transparantie voor gebruikers te waarborgen en duurzame producten te bevorderen, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door specifieke etiketteringsvoorschriften inzake ecologische duurzaamheid vast te stellen voor bepaalde productfamilies en -categorieën wanneer aan de volgende voorwaarden is voldaan:
a)
het product wordt doorgaans door consumenten gekozen of gekocht, en
b)
het product heeft over zijn gehele levenscyclus geen significant verschillende algemene milieuprestaties afhankelijk van de installatie ervan.
De etikettering is gebaseerd op de prestaties van het product, zoals beoordeeld overeenkomstig artikel 5, lid 1, of artikel 6, lid 1, en bevat consumentvriendelijke informatie die voor niet-deskundigen begrijpelijk is.
10. In de in lid 9 bedoelde gedelegeerde handelingen wordt bepaald hoe de fabrikant het etiket moet aanbrengen, door het volgende te specificeren:
a)
de inhoud van het etiket;
b)
de opmaak van het etiket, rekening houdend met de zichtbaarheid en leesbaarheid ervan;
c)
```

### eu-construction-products-regulation-2024-3110 p-1124c7816862a4b1c03d93b1 (context by lk-172b65bf-4955-4593-98f5-5a24237714a7, lk-6ed6928c-8e60-4099-bda6-11dc57ff9624)

```text
de wijze waarop het etiket moet worden getoond aan klanten, ook in het geval van verkoop op afstand;
d)
indien passend, de elektronische middelen die moeten worden gebruikt om etiketten te genereren.
11. Een fabrikant die van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan de eisen van deze verordening voldoet, neemt onmiddellijk de nodige corrigerende maatregelen om ervoor te zorgen dat dat wel het geval is of het product zo nodig uit de handel te nemen of terug te roepen. Wanneer het probleem verband houdt met een geleverde component of een extern verleende dienst, stelt de fabrikant de leverancier of dienstverlener en de bevoegde nationale autoriteit van de fabrikant daarvan in kennis.
12. Indien het product een risico vormt, stelt de fabrikant alle gemachtigden, importeurs, distributeurs, fulfilmentdienstverleners en onlinemarktplaatsen die bij de distributie betrokken zijn, alsook de bevoegde nationale autoriteiten van de lidstaten waar de fabrikant of — voor zover hem bekend — andere marktdeelnemers het product op de markt hebben aangeboden zonder onnodige vertraging en ten laatste binnen drie werkdagen daarvan in kennis. De fabrikant verstrekt daartoe alle nuttige details en specificeert met name het type non-conformiteit, de frequentie van de ongevallen of incidenten en de genomen of aanbevolen corrigerende maatregelen. In geval van risico’s die worden veroorzaakt door producten die al in handen zijn van een eindgebruiker of consument die niet rechtstreeks kan worden geïdentificeerd of benaderd, verspreidt de fabrikant informatie over passende maatregelen om de risico’s weg te nemen of, indien dat niet mogelijk is, te beperken, via de media en andere passende kanalen, waarbij een zo breed mogelijk bereik wordt gewaarborgd. In geval van een ernstig risico moet de fabrikant het product op eigen kosten uit de handel nemen en terugroepen.
```

### eu-clp-regulation-1272-2008 p-9cc939fa2516b7c405892521 (context by lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
Artikel 24
Verzoek tot gebruik van een andere chemische naam
1. De fabrikant, importeur of downstreamgebruiker van een stof in een mengsel kan het Agentschap verzoeken een andere chemische naam voor die stof in een mengsel die de belangrijkste functionele groepen aangeeft dan wel een andere benaming te mogen gebruiken, indien de stof voldoet aan de criteria van bijlage I, deel 1, en indien hij kan aantonen dat bekendmaking van de chemische identiteit van die stof op het etiket of het veiligheidsinformatieblad de vertrouwelijkheid van zijn werkzaamheden, en in het bijzonder zijn intellectuele eigendom, in gevaar zou brengen.
2. De in lid 1 van dit artikel bedoelde verzoeken worden gedaan in het in artikel 111 van Verordening (EG) nr. 1907/2006 bedoelde formaat; voor deze verzoeken wordt een vergoeding geheven.
▼M37
De hoogte van de vergoedingen wordt door de Commissie door middel van uitvoeringshandelingen vastgesteld. Die uitvoeringshandelingen worden volgens de in artikel 54, lid 2, van deze verordening bedoelde onderzoeksprocedure vastgesteld.
▼B
Voor het MKB wordt een lagere vergoeding vastgesteld.
3. Het Agentschap kan de fabrikant, importeur of downstreamgebruiker die het verzoek heeft ingediend om nadere informatie vragen indien dat nodig is om een besluit te nemen. Indien het Agentschap binnen zes weken na het verzoek of de ontvangst van nadere informatie geen bezwaar aantekent, wordt het gebruik van de naam waarom is verzocht, geacht te zijn toegestaan.
4. Indien het Agentschap het verzoek niet aanvaardt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
5. Het Agentschap stelt de bevoegde autoriteiten in overeenstemming met lid 3 of lid 4, in kennis van het resultaat van het verzoek en verstrekt hen de door de fabrikant, importeur of downstreamgebruiker ingediende informatie.
6. Ingeval uit nieuwe informatie blijkt dat het gebruik van een andere chemische naam niet voldoende informatie verschaft voor de nodige veiligheidsaanbevelingen inzake gezondheid en veiligheid op het werk en voor minimalisatie van de risico's van het omgaan met het mengsel, herbeziet het Agentschap zijn besluit betreffende het gebruik van de andere chemische naam. Het Agentschap kan zijn besluit intrekken of wijzigen bij een besluit waarin het specificeert welke andere chemische naam mag worden gebruikt. Indien het Agentschap zijn besluit intrekt of wijzigt, zijn de praktische regelingen bedoeld in artikel 118, lid 3, van Verordening (EG) nr. 1907/2006 van toepassing.
7. Indien het gebruik van een andere chemische naam is toegestaan maar de indeling van de stof in een mengsel waarvoor de naam is gebruikt niet langer aan de criteria vastgelegd in bijlage I, afdeling 1.4.1, voldoet, gebruikt de leverancier van die stof in een mengsel de productidentificatie van de stof, overeenkomstig artikel 18, op het etiket en in het veiligheidsblad, en niet de andere chemische naam.
8. Voor stoffen, als zodanig of in een mengsel, waarvoor een verantwoording overeenkomstig artikel 10, onder a), xi), van Verordening (EG) nr. 1907/2006 betreffende informatie als bedoeld in artikel 119, lid 2, onder f) of onder g), van die verordening door het Agentschap als geldig is aanvaard, mag de fabrikant, importeur of downstreamgebruiker op het etiket en in het veiligheidsblad een naam gebruiken die op het internet openbaar wordt gemaakt. Voor stoffen in een mengsel waarvoor artikel 119, lid 2, onder f) of onder g), van die verordening niet langer van toepassing is, mag de fabrikant, importeur of downstreamgebruiker het Agentschap verzoeken een andere chemische naam, als beschreven in lid 1 van dit artikel, te mogen gebruiken.
9. Indien de leverancier van een mengsel vóór 1 juni 2015 overeenkomstig artikel 15 van Richtlijn 1999/45/EG heeft aangetoond dat bekendmaking van de chemische identiteit van een stof in een mengsel de vertrouwelijke aard van zijn werkzaamheden in gevaar zou brengen, kan hij voor de toepassing van deze verordening van de overeengekomen andere naam gebruik blijven maken.
```

### eu-clp-regulation-1272-2008 p-5a02a2746f02d8be13946bee (cited by lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
Artikel 25
Aanvullende informatie op het etiket
1. Indien als gevaarlijk ingedeelde stoffen of mengsels de in bijlage II, punten 1.1 en 1.2, bedoelde fysische of gezondheidseigenschappen hebben, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De te gebruiken vermeldingen zijn opgenomen in bijlage II, punten 1.1 en 1.2, en bijlage III, deel 2.
Indien een stof is opgenomen in bijlage VI, deel 3, worden de daarin voor die stof opgenomen aanvullende gevarenaanduidingen opgenomen in de rubriek voor aanvullende informatie op het etiket.
2. Indien als gevaarlijk ingedeelde stoffen of mengsels binnen de werkingssfeer van Richtlijn 91/414/EEG vallen, wordt een vermelding opgenomen in de rubriek voor aanvullende informatie op het etiket.
De vermelding wordt geformuleerd overeenkomstig bijlage II, deel 4, en bijlage III, deel 3, bij deze verordening.
▼M37
3. De leverancier kan in de rubriek voor aanvullende informatie op het etiket andere aanvullende informatie dan bedoeld in de leden 1, 2, en 6 tot en met 9, opnemen, mits die informatie het niet moeilijker maakt de in artikel 17, lid 1, punten a) tot en met g), genoemde etiketteringselementen te onderscheiden en die informatie nadere bijzonderheden verstrekt en niet in tegenspraak is met of twijfel zaait over de geldigheid van de met die etiketteringselementen verstrekte informatie.
▼B
4. Vermeldingen zoals „niet toxisch”, „onschadelijk”, „niet vervuilend”, „milieuvriendelijk” of andere vermeldingen die aangeven dat een stof of mengsel niet gevaarlijk is dan wel andere aanduidingen of aanbevelingen die niet stroken met de indeling van die stof of dat mengsel, mogen niet op het etiket of de verpakking van stoffen en mengsels worden aangebracht.
▼M2 —————
▼B
6. ►M37 De speciale etiketteringsvoorschriften van deel 2 van bijlage II zijn van toepassing op mengsels die stoffen als bedoeld in deel 2 van die bijlage bevatten. ◄
De aanduidingen worden geformuleerd overeenkomstig bijlage III, deel 3, en worden in de rubriek voor aanvullende informatie van het etiket geplaatst.
Op het etiket wordt voorts de in artikel 18 bedoelde productidentificatie vermeld, alsmede de naam, het adres en het telefoonnummer van de leverancier van het mengsel.
▼M21
7. Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie (Unique Formula Identifier) creëert, moet deze overeenkomstig deel A, punt 5, van die bijlage in de aanvullende informatie op het etiket worden vermeld.
▼M25
8. In het geval van een naar wens bereide verf waarvoor geen indiening overeenkomstig bijlage VIII heeft plaatsgevonden en geen overeenkomstige unieke formule-identificatie is aangemaakt, worden de unieke formule-identificaties van alle in een concentratie van meer dan 0,1 % in de naar wens bereide verf voorkomende mengsels die krachtens artikel 45 moeten worden gemeld, opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, bij elkaar en in afnemende volgorde van de concentratie van de mengsels in de naar wens bereide verf, overeenkomstig de bepalingen van bijlage VIII, deel A, punt 5.
```

### eu-clp-regulation-1272-2008 p-5f11788dd8c44567c7244e4c (context by lk-ae236b05-4d5a-4a56-b8d4-f2af1d3641c2)

```text
In een geval als bedoeld in de eerste alinea wordt, wanneer de concentratie van een mengsel met een unieke formule-identificatie in de naar wens bereide verf meer dan 5 % bedraagt, de concentratie van dat mengsel ook opgenomen in de aanvullende informatie op het etiket van de naar wens bereide verf, naast de unieke formule-identificatie ervan, overeenkomstig bijlage VIII, deel B, punt 3.4.
Voor de toepassing van dit lid wordt onder “naar wens bereide verf” verstaan: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
▼M37
9. Etiketteringselementen die voortvloeien uit voorschriften van andere handelingen van de Unie, worden geplaatst in de rubriek voor aanvullende informatie op het etiket.
▼B
```

