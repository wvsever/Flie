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
  "seconds": 13.5,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 }
]
```

## lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94

- inputSha256: `1a85357f694516b5f0a05d2743e12fdde54d7ba1d3bd9aa1e03cb977aef709bb`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-cb2becad2c0a1f877a0eb532 (context), eu-reach-regulation-1907-2006/p-d551cd1f36c9232f749b1a78 (cited), eu-reach-regulation-1907-2006/p-db1344ddf3a428cd05580779 (context), eu-reach-regulation-1907-2006/p-78d4d2b4df4ebddfb46e03bc (context), eu-reach-regulation-1907-2006/p-7d95b8eb8cf9320e142e1339 (cited), eu-reach-regulation-1907-2006/p-757e5bb6dc1bc47834d23ac2 (context), eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context), eu-reach-regulation-1907-2006/p-4f617aa86353f6ff4884692a (cited), eu-reach-regulation-1907-2006/p-4a30529ddeccbbec885d2272 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94","kind":"obligation","title":"REACH Article 33(1): article suppliers give professional recipients safe-use information on listed substances above 0.1%","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d551cd1f36c9232f749b1a78","quote":"Elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, verstrekt de afnemer van het voorwerp voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7d95b8eb8cf9320e142e1339","quote":"De procedure van de leden 2 tot en met 10 van dit artikel wordt toegepast voor de vaststelling van stoffen die aan de criteria van artikel 57 voldoen en voor de opstelling van een lijst van stoffen die in aanmerking komen om uiteindelijk in bijlage XIV te worden opgenomen."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4f617aa86353f6ff4884692a","quote":"„voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door de chemische samenstelling;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;"}],"actor":{"text":"Supplier of an article: a producer or importer of an article, a distributor or another actor in the supply chain placing an article on the market.","evidenceIds":["e1","e4"]},"action":{"text":"Must provide the recipient of the article with sufficient information, available to the supplier, to allow safe use of the article, including at least the name of the substance.","evidenceIds":["e1"]},"conditions":[{"text":"The article contains a substance that meets the criteria of Article 57 and is identified in accordance with Article 59(1), the procedure for identifying such substances and establishing the candidate list for Annex XIV.","evidenceIds":["e1","e2"]},{"text":"Article means an object which during production is given a special shape, surface or design which determines its function to a greater degree than its chemical composition.","evidenceIds":["e3"]},{"text":"Recipient of the article means an industrial or professional user, or a distributor, to whom an article is supplied; consumers are not recipients. No request is needed.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Concentration above 0.1% weight by weight (w/w); exactly 0.1% does not meet this threshold.","evidenceIds":["e1"]}],"limitations":["Denominator not settled here: the archived text does not say whether, for a complex product assembled from several articles, the 0.1% is measured per constituent article or on the whole product. An independent reviewer reports that the Court of Justice (C-106/14, 10 September 2015) decided for each constituent article that keeps its status as an article. That judgment is not in the archive, so this record does not state it as a verified rule; until it is archived and checked, a result based on total product weight should not be treated as proof that the duty does not apply.","The archived Dutch wording links Article 59(1) to the measured concentration; Article 59(1) itself is about identifying the substances and the list, and the record reads it that way. The authoritative language versions and the current Candidate List were not checked. Consumer requests fall under Article 33(2).","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d

- inputSha256: `8ed67eab1207b6cd1378e3675af9d1578ed8beffd699f41dcd3e902f4450cfc6`
- dependencyDigests: `{"lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234": "da7ce5079815c3bfd35acb65c4fa47f9cf45cc990cea1d9581cdf98053753aa2"}`
- passages: eu-reach-regulation-1907-2006/p-3ab8c8c096a20fac97f8fd66 (cited), eu-reach-regulation-1907-2006/p-e571e655b5e613a0a76d0342 (cited), eu-reach-regulation-1907-2006/p-687c240e00982f442c81be8f (cited), eu-reach-regulation-1907-2006/p-f4a2eef3daa1605daeeef493 (cited), eu-reach-regulation-1907-2006/p-190658e8f7d7a0c97aad37f7 (context), eu-reach-regulation-1907-2006/p-773fac9bd20bf4bbeb911b74 (context), eu-reach-regulation-1907-2006/p-e5eba2ac8f73340b35fe4a69 (cited), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (cited), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (cited), eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d","kind":"obligation","title":"REACH Article 38(1): downstream users report to the Agency before starting or continuing certain uses of a registered substance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e571e655b5e613a0a76d0342","quote":"Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e571e655b5e613a0a76d0342","quote":"overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e571e655b5e613a0a76d0342","quote":"een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f)."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-687c240e00982f442c81be8f","quote":"in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c)."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4a2eef3daa1605daeeef493","quote":"Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e5eba2ac8f73340b35fe4a69","quote":"De downstreamgebruiker van een stof, als zodanig of in een ►M3 mengsel ◄ , stelt een chemischeveiligheidsrapport overeenkomstig bijlage XII op voor elk gebruik dat niet overeenkomt met de voorwaarden die beschreven zijn in een blootstellingsscenario dat, of in voorkomend geval in een gebruiks- en blootstellingscategorie die, hem in een veiligheidsinformatieblad is verstrekt of voor elk gebruik dat hem door zijn leverancier is afgeraden."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e5eba2ac8f73340b35fe4a69","quote":"de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3ab8c8c096a20fac97f8fd66","quote":"de downstreamgebruiker gebruikt de stof voor onderzoek en ontwikkeling gericht op producten en procedés, en de risico's voor de gezondheid van de mens en voor het milieu worden afdoende beheerst, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"De bepalingen van de titels II, V, VI en VII zijn niet van toepassing voor zover een stof wordt gebruikt:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"in geneesmiddelen voor menselijk of diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor diergeneeskundig gebruik ( 6 ) en Richtlijn 2001/83/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor menselijk gebruik ( 7 ) vallen;"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"in levensmiddelen of diervoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:"},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"Vrijgesteld van de titels II, V en VI zijn:"},{"id":"e14","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"de in bijlage IV opgenomen stoffen, omdat vanwege hun intrinsieke eigenschappen de risico's die ze veroorzaken op grond van toereikende informatie minimaal worden geacht;"},{"id":"e15","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"de onder bijlage V vallende stoffen, omdat registratie van deze stoffen ongeschikt of onnodig wordt geacht en omdat het feit dat zij van deze titels zijn vrijgesteld, de doelstellingen van deze verordening onverlet laat;"},{"id":"e16","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b1dde55bfca38f7c8047a24c","quote":"overeenkomstig titel II geregistreerde stoffen, als zodanig of in ►M3 mengsels ◄ , die uit de Gemeenschap worden uitgevoerd door een actor in de toeleveringsketen en in de Gemeenschap worden wederingevoerd door dezelfde of een andere actor in dezelfde toeleveringsketen die aantoont:"},{"id":"e17","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b1dde55bfca38f7c8047a24c","quote":"stoffen, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, die zijn geregistreerd overeenkomstig titel II en die in de Gemeenschap worden teruggewonnen indien:"}],"actor":{"text":"Downstream user of a substance registered upstream under Article 6 or 18.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must report the information listed in Article 38(2) to the Agency before commencing or continuing a particular use of the substance, where one of the reporting triggers applies.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Trigger (a): the downstream user has to prepare a chemical safety report under Article 37(4), that is, for any use outside the conditions described in an exposure scenario, or where appropriate a use and exposure category, communicated in a safety data sheet, or for any use the supplier advises against, unless an Article 37(4) exemption applies.","evidenceIds":["e1","e2","e7"]},{"text":"Trigger (b): the downstream user relies on the exemption in Article 37(4)(c) (use of less than 1 tonne per year in total) or (f) (use for product and process orientated research and development with risks adequately controlled).","evidenceIds":["e1","e3","e8","e9"]}],"exceptions":[{"text":"Article 38(5): reporting under paragraphs 1–4 is not required for a substance, on its own or in a mixture, used in quantities strictly below one tonne per year for the particular use, unless the downstream user relies on Article 37(4)(c). This exception does not itself create a reporting trigger.","evidenceIds":["e4","e5"]},{"text":"Title V, which contains Articles 37 to 39, does not apply to the extent that a substance is used in medicinal products for human or veterinary use, or in food or feedingstuffs, within the scope of the legislation named in Article 2(5).","evidenceIds":["e10","e11","e12"]},{"text":"Article 2(7) exempts from Title V the substances in Annex IV, substances covered by Annex V, and, under the conditions listed there, registered substances that are exported and re-imported and registered substances that are recovered in the Community.","evidenceIds":["e13","e14","e15","e16","e17"]}],"timing":[{"text":"Article 38(1): the report is made before the particular use is commenced or continued.","evidenceIds":["e1"]},{"text":"Article 39(2): downstream users must comply with Article 38 within six months of receiving a registration number communicated by their suppliers in a safety data sheet. This compliance period runs from that receipt; the text does not give a new period for each later use or change.","evidenceIds":["e6"]}],"quantities":[{"text":"Less than one tonne of the substance per year for the particular use; exactly one tonne is outside this exemption. Distinguish from the total annual use test in Article 37(4)(c).","evidenceIds":["e4","e5"]}],"limitations":["Article 38(1) and Article 39(2) are both quoted; how they combine for a use that starts after the six months have ended is not stated in the archived text and is not decided here. Later changes to reported information fall under Article 38(3) (without delay). Article 38(5) is an exception, not a trigger.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234","evidenceIds":["e6"],"note":"Article 39(2) sets the six-month period for complying with Article 38."}]}
```

## lk-340d6feb-27b4-4cee-8b60-813c207649ad

- inputSha256: `257e9536cd7ddcc97d3b9e99c80b4cbae509338dedae362422940570160cd92a`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-7f6ff00a4480a3f58230b268 (context), eu-construction-products-regulation-2024-3110/p-8901699a91abd21595c31ecf (cited), eu-construction-products-regulation-2024-3110/p-2bbadfcf835818d2d10f8eb1 (context), eu-construction-products-regulation-2024-3110/p-06b0e81a3f5c756883303ca1 (context), eu-construction-products-regulation-2024-3110/p-218c780402d675e28306fef8 (cited), eu-construction-products-regulation-2024-3110/p-d27db463c9c43826ba194f26 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-340d6feb-27b4-4cee-8b60-813c207649ad","kind":"obligation","title":"CPR Article 16: the manufacturer provides the declaration of performance and conformity electronically and in the languages required by each Member State","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"De fabrikant verstrekt langs elektronische weg een kopie van de prestatie- en conformiteitsverklaring van elk product dat op de markt wordt aangeboden, tenzij de verklaring is opgenomen in een digitaal productpaspoort dat voldoet aan de voorwaarden van artikel 76 en beschikbaar is via het overeenkomstig artikel 75 opgezette systeem voor een digitaal productpaspoort voor de bouw."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"Indien echter een partij van hetzelfde product aan een enkele gebruiker wordt geleverd, mag die vergezeld gaan van één enkel exemplaar van de prestatie- en conformiteitsverklaring."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"In afwijking van lid 1 van dit artikel mag een fabrikant de in artikel 13, lid 1, bedoelde prestatie- en conformiteitsverklaring beschikbaar stellen op een website, mits de fabrikant aan alle volgende voorwaarden voldoet:"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"hij zorgt ervoor dat de inhoud van de prestatie- en conformiteitsverklaring op de website beschikbaar wordt gesteld in een elektronisch formaat dat niet kan worden gewijzigd;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"hij verstrekt de prestatie- en conformiteitsverklaring in een voor mensen leesbaar en machineleesbaar formaat en hij biedt de mogelijkheid aan om een exemplaar te downloaden in een algemeen leesbaar formaat;"},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"hij zorgt ervoor dat de website waar de prestatie- en conformiteitsverklaring ter beschikking wordt gesteld, wordt gecontroleerd en onderhouden, zodat de website en de prestatie- en conformiteitsverklaringen continu beschikbaar zijn voor ontvangers van het bouwproduct;"},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"hij zorgt ervoor dat de afnemers van bouwproducten kosteloos toegang hebben tot de prestatie- en conformiteitsverklaring;"},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"hij verstrekt instructies aan de afnemers van bouwproducten over de manier om toegang te krijgen tot de website en tot de prestatie- en conformiteitsverklaringen voor dergelijke producten die op die website beschikbaar zijn;"},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"hij voorziet in een link tussen het product en de prestatie- en conformiteitsverklaring ervoor, via de unieke identificatiecode van het producttype; fabrikanten mogen gebruikmaken van een gegevensdrager, met inbegrip van een permalink, om de link te verstrekken, mits aan punt a) is voldaan."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"4. De fabrikant verstrekt de prestatie- en conformiteitsverklaring, of maakt die beschikbaar in een productpaspoort overeenkomstig lid 1 of op een website overeenkomstig lid 2, in de taal of talen zoals vereist door elk van de lidstaten waar de fabrikant voornemens is het product op de markt aan te bieden."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-8901699a91abd21595c31ecf","quote":"Een andere marktdeelnemer die het product van die fabrikant aanbiedt in om het even welke andere lidstaat, zorgt voor de beschikbaarheid van een vertaling of vertalingen van de prestatie- en conformiteitsverklaring in de door de andere lidstaat vereiste talen, samen met het originele exemplaar."},{"id":"e12","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-218c780402d675e28306fef8","quote":"1. Wanneer een product onder een overeenkomstig de artikelen 5 of 6 vastgestelde geharmoniseerde technische specificatie valt, wordt de fabrikant onderworpen aan het toepasselijke beoordelings- en controlesysteem van bijlage IX en stelt hij een prestatie- en conformiteitsverklaring op voordat een dergelijk product in de handel wordt gebracht."},{"id":"e13","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-218c780402d675e28306fef8","quote":"De fabrikant van een product dat niet onder een geharmoniseerde technische specificatie valt, kan een prestatie- en conformiteitsverklaring afgeven overeenkomstig het desbetreffende Europese beoordelingsdocument en de Europese technische beoordeling."}],"actor":{"text":"Manufacturer","evidenceIds":["e1","e2"]},"action":{"text":"Must provide an electronic copy of the declaration of performance and conformity for each product made available on the market, in the language or languages required by each Member State where the manufacturer intends to make the product available.","evidenceIds":["e1","e2","e10"]},"conditions":[{"text":"Declaration concerned (Article 13(1)): the manufacturer must draw it up before placing on the market a product covered by a harmonised technical specification adopted under Article 5 or 6; for a product not covered by such a specification the manufacturer may issue one under the relevant European assessment document and European technical assessment.","evidenceIds":["e12","e13"]},{"text":"Language (Article 16(4)): the same language requirement applies whether the manufacturer provides the declaration as an electronic copy, makes it available in a product passport under paragraph 1 or on a website under paragraph 2. This duty is limited to the Member States where the manufacturer intends to make the product available; another economic operator that makes it available in any other Member State ensures the translations required there, together with the original.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Compliant digital product passport under Articles 75–76; one copy may accompany a batch of the same product delivered to a single user.","evidenceIds":["e1","e2"]},{"text":"By way of derogation from paragraph 1, the manufacturer may make the Article 13(1) declaration available on a website instead, if all of these conditions are met: (a) its content is available there in an electronic format that cannot be altered; (b) it is in a human-readable and machine-readable format and a copy can be downloaded in a commonly readable format; (c) the website is monitored and maintained so that the website and the declarations are continuously available to recipients of the product; (d) recipients have access to the declaration free of charge; (e) the manufacturer gives recipients instructions on how to access the website and the declarations; (f) the manufacturer provides a link between the product and its declaration through the unique identification code of the product type. A data carrier, including a permalink, may be used for that link only if point (a) is met.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule.","The translation duty of other economic operators in the second sentence of Article 16(4) is mentioned only to mark the boundary; it is not part of this manufacturer rule. The languages that each Member State requires are not stated in Article 16 and are not established here. The conditions for a digital product passport (Articles 75 and 76) and the exemptions from drawing up a declaration (Article 14) are separate provisions."]}
```

## lk-442912f8-44e1-429a-9dc0-af77221fec81

- inputSha256: `6d735e89bea5742400f390dc5ee11a3da94212e1f5ed0527b8f3bb36694e590e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-cb2becad2c0a1f877a0eb532 (context), eu-reach-regulation-1907-2006/p-d551cd1f36c9232f749b1a78 (cited), eu-reach-regulation-1907-2006/p-db1344ddf3a428cd05580779 (context), eu-reach-regulation-1907-2006/p-78d4d2b4df4ebddfb46e03bc (context), eu-reach-regulation-1907-2006/p-7d95b8eb8cf9320e142e1339 (cited), eu-reach-regulation-1907-2006/p-757e5bb6dc1bc47834d23ac2 (context), eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context), eu-reach-regulation-1907-2006/p-4f617aa86353f6ff4884692a (cited), eu-reach-regulation-1907-2006/p-4a30529ddeccbbec885d2272 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-442912f8-44e1-429a-9dc0-af77221fec81","kind":"obligation","title":"REACH Article 33(2): article suppliers answer a consumer request on listed substances above 0.1% free of charge within 45 days","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d551cd1f36c9232f749b1a78","quote":"Op verzoek van een consument verstrekt elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, de consument voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d551cd1f36c9232f749b1a78","quote":"De desbetreffende informatie wordt gratis verstrekt binnen 45 dagen na ontvangst van het verzoek."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7d95b8eb8cf9320e142e1339","quote":"De procedure van de leden 2 tot en met 10 van dit artikel wordt toegepast voor de vaststelling van stoffen die aan de criteria van artikel 57 voldoen en voor de opstelling van een lijst van stoffen die in aanmerking komen om uiteindelijk in bijlage XIV te worden opgenomen."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4f617aa86353f6ff4884692a","quote":"„voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door de chemische samenstelling;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;"}],"actor":{"text":"Supplier of an article: a producer or importer of an article, a distributor or another actor in the supply chain placing an article on the market.","evidenceIds":["e1","e5"]},"action":{"text":"Must, on request of a consumer, provide the consumer with sufficient information, available to the supplier, to allow safe use of the article, including at least the name of the substance, free of charge.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The article contains a substance that meets the criteria of Article 57 and is identified in accordance with Article 59(1), the procedure for identifying such substances and establishing the candidate list for Annex XIV.","evidenceIds":["e1","e3"]},{"text":"Article means an object which during production is given a special shape, surface or design which determines its function to a greater degree than its chemical composition.","evidenceIds":["e4"]},{"text":"A consumer requests the information. Consumers are not recipients of an article under Article 3(35); the duty towards industrial or professional users and distributors is in Article 33(1).","evidenceIds":["e1","e6"]}],"timing":[{"text":"Within 45 days of receipt of the request.","evidenceIds":["e2"]}],"quantities":[{"text":"Concentration above 0.1% weight by weight (w/w); exactly 0.1% does not meet this threshold.","evidenceIds":["e1"]}],"limitations":["Denominator not settled here: the archived text does not say whether, for a complex product assembled from several articles, the 0.1% is measured per constituent article or on the whole product. An independent reviewer reports that the Court of Justice (C-106/14, 10 September 2015) decided for each constituent article that keeps its status as an article. That judgment is not in the archive, so this record does not state it as a verified rule; until it is archived and checked, a result based on total product weight should not be treated as proof that the duty does not apply.","The archived Dutch wording links Article 59(1) to the measured concentration; Article 59(1) itself is about identifying the substances and the list, and the record reads it that way. The authoritative language versions and the current Candidate List were not checked. Article 33(1) imposes a separate supply-chain duty.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840

- inputSha256: `eb795a7a0d0ba5415b51ae09e216e5304149cf1e860b0267e77a9e8524ba51e1`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context), eu-reach-regulation-1907-2006/p-f70fd7dd5ed4571056025155 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (cited), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (context), eu-reach-regulation-1907-2006/p-f7d0ff5a24ec10770444ee74 (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (cited), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840","kind":"prohibition","title":"REACH Article 67(1): restricted substances may be manufactured, marketed or used only under the Annex XVII conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„onderzoek en ontwikkeling gericht op producten en procedés”: elke wetenschappelijke ontwikkeling in verband met de ontwikkeling van een product, de verdere ontwikkeling van een stof, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, waarbij proefinstallaties of productie-experimenten worden gebruikt om het productieprocedé te ontwikkelen en/of de toepassingsgebieden van de stof te testen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"Deze verordening is niet van toepassing op:"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"radioactieve stoffen die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996 tot vaststelling van de basisnormen voor de bescherming van de gezondheid der bevolking en der werkers tegen de aan ioniserende straling verbonden gevaren ( 1 ) vallen;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, die onder douanetoezicht vallen, tenzij zij worden bewerkt of verwerkt, en stoffen die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"niet-geïsoleerde tussenproducten;"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"het vervoer van gevaarlijke stoffen en gevaarlijke stoffen in gevaarlijke ►M3 mengsels ◄ per spoor, over de weg, over de binnenwateren, over zee of door de lucht."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a07f77b8a62028b95d18ec41","quote":"Afvalstoffen, als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad ( 2 ), zijn geen stof, ►M3 mengsel ◄ of voorwerp in de zin van artikel 3 van deze verordening."}],"actor":{"text":"Actor manufacturing, placing on the market or using a substance, mixture or article covered by Annex XVII.","evidenceIds":["e1","e2"]},"action":{"text":"Must not manufacture, place on the market or use a substance on its own, in a mixture or in an article for which Annex XVII contains a restriction, unless the conditions of that restriction are met.","evidenceIds":["e1"]},"conditions":[{"text":"An Annex XVII restriction covers the substance, mixture or article and activity.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Scientific research and development: the prohibition does not apply to the manufacture, placing on the market or use of a substance in scientific research and development, defined in Article 3(23) as scientific experimentation, analysis or chemical research carried out under controlled conditions in a volume of less than 1 tonne per year. Exactly 1 tonne or more is outside the definition.","evidenceIds":["e2","e3"]},{"text":"Product and process orientated research and development (Article 3(22)) is a different category: it is exempt only if Annex XVII says so for the restriction, and up to the maximum exempted quantity specified there.","evidenceIds":["e4","e5"]},{"text":"Cosmetic products (Article 67(2)): paragraph 1 does not apply to the use of substances in cosmetic products as defined in Directive 76/768/EEC, with regard to restrictions addressing risks to human health within the scope of that directive. Other restrictions still apply.","evidenceIds":["e6"]},{"text":"The Regulation as a whole does not apply to radioactive substances within the scope of Directive 96/29/Euratom, substances under customs supervision under the conditions of Article 2(1)(b), non-isolated intermediates, and the carriage of dangerous substances; waste is not a substance, mixture or article under Article 3.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"limitations":["Not a universal ban: the scope, concentration limits, dates and derogations of the individual Annex XVII entry decide what is allowed and must be read for each case. Article 67(3), on stricter national restrictions until 1 June 2013, is historical and not a current permission. Directives 76/768/EEC, 96/29/Euratom and 2006/12/EC are cited as in the archived text; whether later acts replace these references is not established here.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-a6b0f73e-d5a8-4efb-9480-5b271b139872

- inputSha256: `4a394de345f5a03b67acd7ab28c80e377bd27a3ad0d226a8f7a5879ed2e97407`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (cited), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a6b0f73e-d5a8-4efb-9480-5b271b139872","kind":"obligation","title":"REACH Article 31(1)(a): the supplier provides a safety data sheet for a hazardous substance or mixture","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"Het bepaalde in titel IV is niet van toepassing op de volgende voor de eindgebruiker bestemde ►M3 mengsels ◄ in afgewerkte vorm:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"geneesmiddelen voor menselijk en diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004 en Richtlijn 2001/82/EG vallen en die gedefinieerd zijn in Richtlijn 2001/83/EG;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"medische hulpmiddelen die binnendringend zijn of in direct contact komen met het lichaam, voor zover er communautaire voorschriften voor de indeling en kenmerking van gevaarlijke stoffen en ►M3 mengsels ◄ voorhanden zijn die eenzelfde niveau van informatie en bescherming verzekeren als Richtlijn 1999/45/EG;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"in levensmiddelen of veevoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:"}],"actor":{"text":"Supplier of a substance or mixture classified as hazardous under CLP.","evidenceIds":["e1","e2"]},"action":{"text":"Must provide the recipient of the substance or mixture with a safety data sheet compiled in accordance with Annex II.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Substance or mixture meets CLP hazardous classification criteria.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Article 2(6): Title IV, which contains Articles 31 to 36, does not apply to the following mixtures in the finished state intended for the final user: medicinal products for human or veterinary use; cosmetic products; medical devices that are invasive or used in direct contact with the body, in so far as Community rules on classification and labelling ensure the same level of information and protection; and food or feedingstuffs, each within the legislation named there.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Article 31(4): no SDS need be supplied for hazardous substances or mixtures offered or sold to the general public when sufficient accompanying information enables necessary protection of health, safety and the environment, unless a downstream user or distributor requests the SDS.","evidenceIds":["e3"]}],"limitations":["Do not infer that a construction company must receive an SDS automatically when the public-sale exception applies; a request by a downstream user or distributor defeats that exception. CLP classification must be checked. Article 31(1)(b) and (c) and the request-based Article 31(3) are separate triggers with their own records and are not limited by this record. The Article 2(6) list covers finished mixtures for the final user only, not substances on their own.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-ba2598b6-b294-4b12-9abc-4eb3898f0998

- inputSha256: `46478b3a080ae00a0b87fd6d2c1775c05e5dd3e117ee734f0f714af0f300631e`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-b51110300108b88e191cda95 (context), eu-construction-products-regulation-2024-3110/p-1167034017daba6ff7f9da2e (cited), eu-construction-products-regulation-2024-3110/p-382b163229d5d7197d89d29b (context), eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context), eu-construction-products-regulation-2024-3110/p-418f9e14c191e83b8c4fbe7b (context), eu-construction-products-regulation-2024-3110/p-a45c6a694aaa9c18704fec33 (cited), eu-construction-products-regulation-2024-3110/p-9f2e520caaf4f4752866a3d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ba2598b6-b294-4b12-9abc-4eb3898f0998","kind":"obligation","title":"CPR Article 91(2): electronic information, digital product passport route and free paper copies for the end user on request at purchase","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1167034017daba6ff7f9da2e","quote":"2. Tenzij anders is vermeld, kan langs elektronische weg worden voldaan aan alle informatieverplichtingen uit hoofde van deze verordening. Indien de informatie langs elektronische weg wordt verstrekt, wordt die verstrekt in een algemeen leesbaar elektronisch formaat dat de ontvanger in staat stelt de informatie te downloaden en af te drukken."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1167034017daba6ff7f9da2e","quote":"De prestatie- en conformiteitsverklaring, alsook de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie worden kosteloos op papier verstrekt indien de eindgebruiker daarom op het moment van aankoop verzoekt."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-1167034017daba6ff7f9da2e","quote":"Indien de verplichting overeenkomstig artikel 22, lid 7, wordt vastgesteld, komen marktdeelnemers de informatieverplichtingen met betrekking tot de in artikel 76, lid 2, bedoelde documenten na door het digitale productpaspoort te verstrekken."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"7. Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g)."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a45c6a694aaa9c18704fec33","quote":"de in artikel 15 bedoelde prestatie- en conformiteitsverklaring, met inbegrip van de in artikel 15, lid 6, bedoelde informatie die kan worden opgenomen via een verbinding met andere databanken van de Unie indien die beschikbaar is, en de overeenkomstig bijlage V samen daarmee verstrekte documentatie;"},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a45c6a694aaa9c18704fec33","quote":"de algemene productinformatie, de gebruiksaanwijzing en de veiligheidsinformatie zoals bedoeld in artikel 22, lid 6;"},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a45c6a694aaa9c18704fec33","quote":"de in artikel 22, lid 3, bedoelde technische documentatie, met inbegrip van de op grond van de artikelen 59 tot en met 61 vereiste specifieke delen;"},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a45c6a694aaa9c18704fec33","quote":"de etikettering overeenkomstig artikel 22, lid 9;"}],"actor":{"text":"Economic operator with applicable information duties","evidenceIds":["e1","e2"]},"action":{"text":"May meet the information obligations of the Regulation electronically unless otherwise stated, in a commonly readable electronic format that lets the recipient download and print the information. Must supply the declaration of performance and conformity, the general product information, the instructions for use and the safety information on paper free of charge if the end user asks for this at the moment of purchase.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Paper copies: only at the request of the end user, made at the moment of purchase, and only for the four named document categories. Article 91(2) gives no paper right to every recipient or at any later time.","evidenceIds":["e2"]},{"text":"Digital product passport: where the obligation under Article 22(7) is established, economic operators meet the information obligations for the documents referred to in Article 76(2) by providing the digital product passport. Those documents include the declaration of performance and conformity with its accompanying documentation, the general product information, instructions for use and safety information, the technical documentation and the labelling.","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"timing":[{"text":"The passport route depends on Article 22(7): the manufacturer makes the passport available at the latest 18 months after the entry into force of the delegated act referred to in Article 75(1). The Regulation gives no calendar date for it.","evidenceIds":["e4"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions.","No delegated act under Article 75(1) was read, so it is unknown whether one is in force and when the 18 months of Article 22(7) end. The passport route must not be treated as operative on the basis of this record. Article 22(7) addresses the manufacturer; Article 91(2) speaks of economic operators."]}
```

## lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b

- inputSha256: `d28af52f920f9444841847bbe1a597ff9d76c461adb1c58cbebb371694eaf0ad`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4676111a529899e1412e58ea (context), eu-construction-products-regulation-2024-3110/p-72d6e65c487b00ab20cc3034 (cited), eu-construction-products-regulation-2024-3110/p-9c3f5c07c3631fd46730dc3a (context), eu-construction-products-regulation-2024-3110/p-218c780402d675e28306fef8 (context), eu-construction-products-regulation-2024-3110/p-d27db463c9c43826ba194f26 (cited), eu-construction-products-regulation-2024-3110/p-7f6ff00a4480a3f58230b268 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b","kind":"exception","title":"CPR Article 61: for a bespoke non-series product the manufacturer may replace the performance assessment by specific technical documentation","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-72d6e65c487b00ab20cc3034","quote":"1. Als alternatief voor de vrijstelling in artikel 14, punt a), kan een fabrikant van een product dat voldoet aan de voorwaarden van artikel 14, punt a), de prestatiebeoordeling van het product vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waaruit blijkt dat het product aan de toepasselijke eisen voldoet, waarbij de fabrikant gegevens verstrekt die gelijkwaardig zijn aan de gegevens die vereist zijn door deze verordening en de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"het product is afzonderlijk of als maatwerk vervaardigd en voldoet aan alle volgende voorwaarden:"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"het is vervaardigd in een niet-seriematig productieproces;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"het is geproduceerd in verband met een specifieke bestelling;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"het is in één enkel geïdentificeerd bouwwerk geïnstalleerd door een fabrikant die ook verantwoordelijk is voor de veilige verwerking van het product in het bouwwerk, en"},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"het voldoet aan de toepasselijke nationale regels en het staat onder het toezicht van diegenen die uit hoofde van die regels als verantwoordelijken voor de veilige uitvoering van de bouwwerken zijn aangewezen;"},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-72d6e65c487b00ab20cc3034","quote":"2. Indien het toepasselijke beoordelings- en verificatiesysteem een prestatiebeoordeling door een aangemelde instantie zoals bedoeld in bijlage IX omvat, beoordeelt en certificeert een aangemelde instantie of TBI, in plaats van de prestaties van het product te beoordelen zoals beschreven in bijlage IX, of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen."}],"actor":{"text":"Manufacturer","evidenceIds":["e1"]},"action":{"text":"May, as an alternative to the exemption in Article 14(a), replace the performance assessment of the product by a specific part of the technical documentation referred to in Article 22(3) that shows that the product meets the applicable requirements, while providing data equivalent to those required by the Regulation and by the applicable harmonised technical specifications or the European assessment document.","evidenceIds":["e1"]},"conditions":[{"text":"The product satisfies Article 14(a): it is individually manufactured or custom-made and meets all of these conditions: (i) it is made in a non-series process; (ii) it is made in response to a specific order; (iii) it is installed in a single identified construction works by a manufacturer who is also responsible for its safe incorporation; and (iv) it complies with the applicable national rules and is under the supervision of those designated under those rules as responsible for the safe execution of the works.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Where the applicable assessment and verification system includes an assessment of performance by a notified body as referred to in Annex IX, a notified body or TAB assesses and certifies whether the obligations of Article 61(1) were correctly met, instead of assessing the performance as described in Annex IX. In that case the manufacturer's own documentation is not enough.","evidenceIds":["e7"]}],"limitations":["Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.","Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions.","Article 61(1) replaces only the performance assessment; it does not say that the declaration of performance and conformity is waived. The separate exemption is in Article 14(a). Article 61(2) is a conditional requirement, not a third-party duty for every bespoke product; it is recorded separately in lk-f8a39f8e-9f2d-4836-b58a-0052140d573c. Which system applies to a given product is not established here."]}
```

## lk-ea7b0dc8-230e-45c1-bc60-2372517faf32

- inputSha256: `23fcd6d1800883908799f0d18fabf873d884354f68711fce05274dadccf499e5`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3322fd2f0a6771672b0a6645 (context), eu-reach-regulation-1907-2006/p-87a45f3b3b6510e099eb0a9e (cited), eu-reach-regulation-1907-2006/p-cb2becad2c0a1f877a0eb532 (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (cited), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea7b0dc8-230e-45c1-bc60-2372517faf32","kind":"obligation","title":"REACH Article 32(1)(c) and (d): the supplier informs the recipient of restrictions and risk management when no safety data sheet is required","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"die geen veiligheidsinformatieblad overeenkomstig artikel 31 hoeft in te dienen, verstrekt de afnemer de volgende informatie:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"de bijzonderheden van eventuele krachtens titel VIII opgelegde beperkingen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"andere beschikbare toepasselijke informatie over de stof die nodig is voor de vaststelling en toepassing van passende risicobeheersmaatregelen"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"inclusief de specifieke omstandigheden die uit de toepassing van bijlage XI, punt 3, voortvloeien."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"De in lid 1 bedoelde informatie wordt gratis op papier of elektronisch verstrekt uiterlijk bij de eerste levering"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-87a45f3b3b6510e099eb0a9e","quote":"na 1 juni 2007."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"Het bepaalde in titel IV is niet van toepassing op de volgende voor de eindgebruiker bestemde ►M3 mengsels ◄ in afgewerkte vorm:"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"geneesmiddelen voor menselijk en diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004 en Richtlijn 2001/82/EG vallen en die gedefinieerd zijn in Richtlijn 2001/83/EG;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG;"},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"medische hulpmiddelen die binnendringend zijn of in direct contact komen met het lichaam, voor zover er communautaire voorschriften voor de indeling en kenmerking van gevaarlijke stoffen en ►M3 mengsels ◄ voorhanden zijn die eenzelfde niveau van informatie en bescherming verzekeren als Richtlijn 1999/45/EG;"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-21c708815638de2519f21b00","quote":"in levensmiddelen of veevoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:"},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"„afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;"}],"actor":{"text":"Supplier of a substance on its own or in a mixture not required to provide a safety data sheet under Article 31.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must provide the recipient with the details of any restriction imposed under Title VIII and with other available and relevant information about the substance that is necessary to enable appropriate risk management measures to be identified and applied, including specific conditions resulting from the application of Annex XI, section 3; free of charge, on paper or electronically.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"No safety data sheet required under Article 31.","evidenceIds":["e1","e2","e3"]},{"text":"Recipient of a substance or mixture means a downstream user or distributor to whom it is supplied.","evidenceIds":["e12"]}],"exceptions":[{"text":"Article 2(6): Title IV, which contains Articles 31 to 36, does not apply to the following mixtures in the finished state intended for the final user: medicinal products for human or veterinary use; cosmetic products; medical devices that are invasive or used in direct contact with the body, in so far as Community rules on classification and labelling ensure the same level of information and protection; and food or feedingstuffs, each within the legislation named there.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"No later than the first delivery of the substance on its own or in a mixture after 1 June 2007.","evidenceIds":["e5","e6"]}],"limitations":["Article 32(1)(a) and (b) specify additional information. Article 32(3) separately requires updating and providing revised information to prior recipients supplied within the preceding twelve months; that distinct obligation is not represented by this first-delivery record.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-cb2becad2c0a1f877a0eb532 (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
c)
zodra een beperking is opgelegd.
Voorts wordt de bijgewerkte informatie gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
```

### eu-reach-regulation-1907-2006 p-d551cd1f36c9232f749b1a78 (cited by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
Artikel 33
Verplichting om informatie door te geven over stoffen in voorwerpen
1.
Elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, verstrekt de afnemer van het voorwerp voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
2.
Op verzoek van een consument verstrekt elke leverancier van een voorwerp dat een stof bevat die aan de criteria van artikel 57 voldoet en overeenkomstig artikel 59, lid 1, in een concentratie van meer dan 0,1 gewichtsprocent (g/g) is gemeten, de consument voldoende aan de leverancier bekende informatie om een veilig gebruik van dat voorwerp mogelijk te maken, waaronder ten minste de naam van de stof.
De desbetreffende informatie wordt gratis verstrekt binnen 45 dagen na ontvangst van het verzoek.
```

### eu-reach-regulation-1907-2006 p-db1344ddf3a428cd05580779 (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
Artikel 34
Verplichting om hogerop in de toeleveringsketen informatie door te geven over stoffen en ►M3 mengsels ◄
Alle actoren in de toeleveringsketen van een stof of ►M3 mengsel ◄ geven aan de vorige actor of distributeur in de toeleveringsketen de volgende informatie door:
a)
nieuwe informatie over gevaarlijke eigenschappen, ongeacht het betrokken gebruik;
b)
alle overige informatie die twijfel kan doen ontstaan over de geschiktheid van de risicobeheersmaatregelen die in een aan hen verstrekt veiligheidsinformatieblad zijn vermeld, zulks uitsluitend voor geïdentificeerd gebruik.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen.
```

### eu-reach-regulation-1907-2006 p-78d4d2b4df4ebddfb46e03bc (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
3.
Voordat een besluit wordt genomen over de opname van stoffen in bijlage XIV, doet het Agentschap, met inachtneming van het advies van het Comité lidstaten, aanbevelingen voor stoffen die met voorrang moeten worden opgenomen, waarbij voor elke stof de in lid 1 genoemde gegevens worden vermeld. Normaliter wordt voorrang gegeven aan stoffen met:
a)
PBT- of zPzB-eigenschappen; of
b)
sterk verspreid gebruik; of
c)
grote hoeveelheden.
Bij de vaststelling van het aantal stoffen dat in bijlage XIV wordt opgenomen en de in lid 1 vermelde data wordt ook rekening gehouden met de capaciteit van het Agentschap om de aanvragen binnen de gestelde termijn te behandelen. Het Agentschap doet zijn eerste aanbeveling inzake stoffen die met voorrang in bijlage XIV moeten worden opgenomen, uiterlijk op 1 juni 2009. Het Agentschap doet ten minste om de twee jaar verdere aanbevelingen om additionele stoffen in bijlage XIV op te nemen.
4.
Alvorens zijn aanbevelingen aan de Commissie te zenden, publiceert het Agentschap die op zijn website, onder duidelijke vermelding van de publicatiedatum en met inachtneming van de artikelen 118 en 119 inzake toegang tot informatie. Het Agentschap roept alle belanghebbende partijen op binnen drie maanden na de publicatiedatum opmerkingen te maken, in het bijzonder over vormen van gebruik die van de autorisatieplicht moeten worden vrijgesteld.
Het Agentschap past zijn aanbevelingen aan en houdt daarbij rekening met de ontvangen opmerkingen.
5.
Behoudens lid 6 worden, nadat een stof in bijlage XIV is opgenomen, aan die stof geen nieuwe beperkingen gesteld volgens de procedure van titel VIII die betrekking heeft op de risico's voor de gezondheid van de mens of voor het milieu waarmee het gebruik van de stof als zodanig, in een ►M3 mengsel ◄ of in een voorwerp gepaard gaat, als gevolg van de in bijlage XIV vermelde intrinsieke eigenschappen.
6.
Nadat een stof in bijlage XIV is opgenomen, kunnen aan die stof nieuwe beperkingen worden gesteld volgens de procedure van titel VIII betreffende de risico's voor de gezondheid van de mens of voor het milieu als gevolg van de aanwezigheid van die stof in een voorwerp of voorwerpen.
7.
Stoffen waarvan elk gebruik krachtens titel VIII of krachtens andere Gemeenschapswetgeving verboden is, worden niet in bijlage XIV opgenomen of worden daaruit geschrapt.
8.
Stoffen die op grond van nieuwe informatie niet meer voldoen aan de criteria van artikel 57, worden uit bijlage XIV geschrapt volgens de in artikel 133, lid 4 bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-7d95b8eb8cf9320e142e1339 (cited by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
Artikel 59
Vaststelling van de in artikel 57 bedoelde stoffen
1.
De procedure van de leden 2 tot en met 10 van dit artikel wordt toegepast voor de vaststelling van stoffen die aan de criteria van artikel 57 voldoen en voor de opstelling van een lijst van stoffen die in aanmerking komen om uiteindelijk in bijlage XIV te worden opgenomen. Het Agentschap vermeldt op deze lijst de stoffen die volgens artikel 83, lid 3, onder e), deel uitmaken van zijn werkprogramma.
2.
De Commissie kan het Agentschap verzoeken een dossier overeenkomstig de desbetreffende punten van bijlage XV op te stellen voor stoffen die naar haar oordeel aan de criteria van artikel 57 voldoen. ►M3 Het dossier kan, indien opportuun, beperkt blijven tot een verwijzing naar een vermelding in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008. ◄ Het Agentschap stelt dit dossier ter beschikking van de lidstaten.
3.
Elke lidstaat kan een dossier overeenkomstig bijlage XV opstellen voor stoffen die naar zijn oordeel aan de criteria van artikel 57 voldoen en dat dossier naar het Agentschap zenden. ►M3 Het dossier kan, indien opportuun, beperkt blijven tot een verwijzing naar een vermelding in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008. ◄ Het Agentschap stelt dit dossier binnen 30 dagen na ontvangst ter beschikking van de overige lidstaten.
4.
Het Agentschap plaatst op haar website een bericht dat voor een stof een dossier overeenkomstig bijlage XV is opgesteld. Het Agentschap nodigt alle belanghebbende partijen uit om binnen een vastgestelde termijn hun opmerkingen aan het Agentschap te doen toekomen.
5.
De overige lidstaten of het Agentschap kunnen binnen 60 dagen na de verspreiding opmerkingen over de identificatie van de stof met betrekking tot de criteria van artikel 57 in het dossier aan het Agentschap doen toekomen.
6.
Indien het Agentschap geen opmerkingen ontvangt of maakt, neemt het de stof in de in lid 1 bedoelde lijst op. Het Agentschap kan die stof opnemen in zijn aanbevelingen, als bedoeld in artikel 58, lid 3.
7.
Wanneer opmerkingen worden ontvangen of gemaakt, legt het Agentschap het dossier binnen 15 dagen na het verstrijken van de in lid 5 bedoelde termijn van 60 dagen aan het Comité lidstaten voor.
8.
Indien het Comité lidstaten binnen 30 dagen na de voorlegging met eenparigheid van stemmen overeenstemming bereikt over de identificatie, neemt het Agentschap de stof in de in lid 1 bedoelde lijst op. Het Agentschap kan die stof opnemen in zijn aanbevelingen, als bedoeld in artikel 58, lid 3.
9.
Indien het Comité lidstaten geen overeenstemming met eenparigheid van stemmen bereikt, stelt de Commissie binnen drie maanden na ontvangst van het advies van het Comité lidstaten een ontwerp-voorstel op over de identificatie van de stof. Het uiteindelijke besluit over de identificatie van de stof wordt genomen volgens de in artikel 133, lid 3, bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-757e5bb6dc1bc47834d23ac2 (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
10.
Het Agentschap publiceert en actualiseert de in lid 1 bedoelde lijst onverwijld op zijn website nadat er een besluit over de opneming van een stof is genomen.
HOOFDSTUK 2
Verlening van autorisaties
```

### eu-reach-regulation-1907-2006 p-7aa36d398496eabfc51cc42e (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
HOOFDSTUK 2
Definities en algemene bepaling
```

### eu-reach-regulation-1907-2006 p-4f617aa86353f6ff4884692a (cited by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
Artikel 3
Definities
In deze verordening wordt verstaan onder:
1.
„stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder dat de stabiliteit van de stof wordt aangetast of de samenstelling ervan wordt gewijzigd;
2.
„ ►M3 mengsel ◄ ”: een mengsel of oplossing bestaande uit twee of meer stoffen;
3.
„voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door de chemische samenstelling;
4.
„producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
5.
„polymeer”: een stof die bestaat uit moleculen die worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a)
een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b)
minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
6.
„monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-reach-regulation-1907-2006 p-4a30529ddeccbbec885d2272 (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81)

```text
7.
„registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient;
8.
„vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
9.
„fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
10.
„invoer”: het binnen het douanegebied van de Gemeenschap brengen;
11.
„importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
12.
„in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
13.
„downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, niet zijnde een fabrikant of importeur, die een stof, hetzij als zodanig, hetzij in een ►M3 mengsel ◄ , gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die krachtens artikel 2, lid 7, onder c), zijn vrijgesteld, worden als downstreamgebruikers beschouwd;
14.
„distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een ►M3 mengsel ◄ , uitsluitend bewaart en in de handel brengt ten behoeve van derden;
15.
„tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd):
a)
„niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
```

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (cited by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81, lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
de stof is in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, in de handel gebracht door de fabrikant of importeur vóór de inwerkingtreding van deze verordening en zij werd beschouwd als een stof waarvan kennisgeving was gedaan overeenkomstig het eerste streepje van artikel 8, lid 1, van Richtlijn 67/548/EEG, in de versie van artikel 8, lid 1, die voortvloeit uit de wijziging aangebracht bij Richtlijn 79/831/EEG, maar de stof voldoet niet aan de definitie van een polymeer zoals bepaald in de onderhavige verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd, waaronder bewijsstukken waaruit blijkt dat de stof door enige fabrikant of importeur in de handel is gebracht tussen 18 september 1981 en 31 oktober 1993 (laatste dag inbegrepen);
▼C1
21.
„aangemelde stof”: een stof waarvan kennisgeving is gedaan en die in de handel kan worden gebracht overeenkomstig Richtlijn 67/548/EEG;
22.
„onderzoek en ontwikkeling gericht op producten en procedés”: elke wetenschappelijke ontwikkeling in verband met de ontwikkeling van een product, de verdere ontwikkeling van een stof, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, waarbij proefinstallaties of productie-experimenten worden gebruikt om het productieprocedé te ontwikkelen en/of de toepassingsgebieden van de stof te testen;
23.
„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;
24.
„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;
25.
„eigen gebruik van de registrant”: industrieel of beroepsmatig gebruik door de registrant;
26.
„geïdentificeerd gebruik”: gebruik van een stof als zodanig of in een ►M3 mengsel ◄ , of gebruik van een ►M3 mengsel ◄ , dat door een actor in de toeleveringsketen wordt beoogd, met inbegrip van zijn eigen gebruik, of waarvan hij door een directe downstreamgebruiker schriftelijk op de hoogte is gesteld;
27.
„volledig onderzoeksverslag”: een volledige, alomvattende beschrijving van de wijze waarop de gegevens zijn verkregen. Dit omvat het volledige wetenschappelijke artikel, zoals in de literatuur gepubliceerd, waarin het uitgevoerde onderzoek wordt beschreven, of het volledige door het testlaboratorium opgestelde verslag waarin het uitgevoerde onderzoek wordt beschreven;
28.
„uitgebreide onderzoekssamenvatting”: een gedetailleerde samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag waarin voldoende informatie wordt gegeven om een onafhankelijke beoordeling van de studie mogelijk te maken, waarbij de noodzaak om het volledige onderzoeksverslag te raadplegen tot een minimum wordt beperkt;
29.
„onderzoekssamenvatting”: een samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag die voldoende informatie verstrekt voor beoordeling van de relevantie van de bij het onderzoek behorende studie;
```

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (cited by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81, lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
30.
„per jaar”: per kalenderjaar, tenzij anders is bepaald. Voor geleidelijk geïntegreerde stoffen die al ten minste drie opeenvolgende jaren zijn geïmporteerd of gefabriceerd, worden de hoeveelheden per jaar berekend op basis van de gemiddelde productie- of invoervolumes gedurende de drie voorafgaande kalenderjaren;
31.
„beperking”: elke voorwaarde voor of elk verbod op de vervaardiging, het gebruik of het in de handel brengen;
32.
„leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;
33.
„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;
34.
„afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;
35.
„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;
36.
„kleine en middelgrote ondernemingen”: kleine en middelgrote ondernemingen volgens de definitie in de Aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 13 );
37.
„blootstellingsscenario”: de reeks voorwaarden, met inbegrip van operationele voorwaarden en risicobeheersmaatregelen, waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze blootstellingsscenario's kunnen, naargelang het geval, één specifiek proces of gebruik, dan wel meerdere processen of gebruiken betreffen;
38.
„gebruiks- en blootstellingscategorie”: blootstellingsscenario dat een groot aantal verschillende processen of gebruiken omvat, waarbij tenminste een korte, algemene gebruiksbeschrijving van de processen of toepassingen wordt gegeven;
39.
„stof die in de natuur voorkomt”: van nature voorkomende stof als zodanig, onbewerkt of enkel bewerkt met de hand, met mechanische hulpmiddelen of met behulp van de zwaartekracht; door oplossing in water, door extractie met water, door stoomdistillatie, door flotatie of door verhitting uitsluitend om water te onttrekken, of die met enig hulpmiddel aan de lucht wordt onttrokken;
```

### eu-reach-regulation-1907-2006 p-676667944185de7107e5e85a (context by lk-0987a06b-f5bc-4e19-9b48-d8c19774aa94, lk-442912f8-44e1-429a-9dc0-af77221fec81, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
40.
„niet chemisch gewijzigde stof”: stof waarvan de chemische structuur ongewijzigd blijft ook al heeft hij een chemisch proces, een chemische behandeling of een fysische mineralogische transformatie ondergaan, bijvoorbeeld ter verwijdering van onzuiverheden;
41.
„metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden.
```

### eu-reach-regulation-1907-2006 p-3ab8c8c096a20fac97f8fd66 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
d)
door de downstreamgebruiker wordt een blootstellingsscenario toegepast of aanbevolen dat ten minste de voorwaarden omvat die beschreven zijn in het aan hem in het veiligheidsinformatieblad verstrekte blootstellingsscenario;
e)
de stof komt in een ►M3 mengsel ◄ voor in een lagere concentratie dan de concentraties die zijn vermeld in artikel 14, lid 2;
f)
de downstreamgebruiker gebruikt de stof voor onderzoek en ontwikkeling gericht op producten en procedés, en de risico's voor de gezondheid van de mens en voor het milieu worden afdoende beheerst, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu.
5.
Door elke downstreamgebruiker worden passende maatregelen vastgesteld, toegepast en, indien passend, aanbevolen om de risico's afdoende te beheersen die zijn vastgesteld in:
a)
de aan hem verstrekte veiligheidsinformatiebladen; of
b)
zijn eigen chemischeveiligheidsbeoordeling;
c)
enige informatie over risicobeheersmaatregelen die hem overeenkomstig artikel 32 is verstrekt.
6.
Wanneer een downstreamgebruiker geen chemischeveiligheidsrapport overeenkomstig lid 4, onder c), opstelt beoordeelt hij het gebruik van de stof, en treft hij passende risicobeheersmaatregelen om ervoor te zorgen dat de risico's voor de gezondheid van de mens en voor het milieu afdoende worden beheerst. Deze informatie wordt opgenomen in de door hem opgestelde veiligheidsinformatiebladen.
7.
Downstreamgebruikers zorgen ervoor dat hun chemischeveiligheidsrapporten steeds worden bijgewerkt en beschikbaar zijn.
8.
Het overeenkomstig lid 4 van dit artikel opgestelde chemischeveiligheidsrapport hoeft geen betrekking te hebben op de risico's voor de gezondheid van de mens die voortvloeien uit de in artikel 14, lid 5, vermelde vormen van eindgebruik.
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
Artikel 38
Verplichting voor downstreamgebruikers om informatie te melden
1.
Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:
a)
overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of
b)
een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f).
2.
De downstreamgebruiker vermeldt de volgende informatie:
a)
zijn identiteit en contactgegevens overeenkomstig punt 1.1 van bijlage VI;
b)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI;
d)
de identiteit van de fabrikant(en), de importeur(s), of andere leverancier(s) overeenkomstig punt 1.1 van bijlage VI;
e)
een beknopte algemene beschrijving van de vormen van gebruik overeenkomstig punt 3.5 van bijlage VI, alsmede van de voorwaarden voor de vormen van gebruik;
```

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
f)
tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c), een voorstel voor aanvullende proeven op gewervelde dieren, indien hij die nodig acht om zijn chemischeveiligheidsbeoordeling aan te vullen.
3.
Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan.
4.
Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap.
5.
De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een ►M3 mengsel ◄ in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c).
```

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
Artikel 39
Toepassing van de verplichtingen voor downstreamgebruikers
1.
Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen.
2.
Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen.
TITEL VI
BEOORDELING
HOOFDSTUK 1
Dossierbeoordeling
```

### eu-reach-regulation-1907-2006 p-190658e8f7d7a0c97aad37f7 (context by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
Artikel 40
Onderzoek van testvoorstellen
▼M3
1.
Het Agentschap onderzoekt elk testvoorstel uiteengezet in een registratie of een rapport van een downstreamgebruiker ten behoeve van de verstrekking van de in de bijlagen IX en X vermelde informatie voor een stof. Prioriteit wordt gegeven aan de registratie van stoffen die PBT-, zPzB-, sensibiliserende en/of kankerverwekkende, mutagene en voor de voortplanting giftige (CMR) eigenschappen hebben of kunnen hebben, en van stoffen in hoeveelheden van meer dan 100 ton per jaar met gebruik dat resulteert in wijdverspreide en diffuse blootstelling, mits zij voldoen aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1.
▼C1
2.
Informatie in verband met testvoorstellen waarin testen met gewervelde dieren voorkomen, worden gepubliceerd op de website van het Agentschap. Het Agentschap publiceert op zijn website de naam van de stof, het gevaarseindpunt waarvoor de test met gewervelde dieren wordt voorgesteld, en de uiterste datum waarop eventuele informatie van derde partijen is vereist. Het Agentschap verzoekt derde partijen om, in de door het Agentschap voorgeschreven vorm, wetenschappelijk valide informatie en studies met betrekking tot de toepasselijke stof en het eindpunt naar graad van gevaarlijkheid waarop het testvoorstel betrekking heeft binnen 45 dagen na de publicatiedatum in te dienen. Bij de vaststelling van zijn besluit overeenkomstig lid 3 houdt het Agentschap rekening met alle ontvangen wetenschappelijk valide informatie en studies.
3.
Het Agentschap stelt op basis van het in lid 1 bedoelde onderzoek een ontwerp op van een van de volgende besluiten, dat volgens de procedure van de artikelen 50 en 51 wordt vastgesteld:
a)
een besluit waarbij de betrokken registranten of downstreamgebruikers worden verplicht de voorgestelde test uit te voeren en waarbij een uiterste termijn wordt gesteld voor de indiening van de samenvatting van de testresultaten, of de uitgebreide onderzoekssamenvatting, indien vereist overeenkomstig bijlage I;
```

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (context by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
Artikel 36
Verplichting om informatie te bewaren
1.
Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het ►M3 mengsel ◄ voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
2.
Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het ►M3 mengsel ◄ in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
TITEL V
DOWNSTREAMGEBRUIKERS
```

### eu-reach-regulation-1907-2006 p-e5eba2ac8f73340b35fe4a69 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d)

```text
Artikel 37
Beoordeling van de chemische veiligheid door downstreamgebruikers en verplichting om risicobeperkende maatregelen vast te stellen, toe te passen en aan te bevelen
1.
Downstreamgebruikers of distributeurs mogen informatie verstrekken om te helpen bij de opstelling van een registratie.
2.
Elke downstreamgebruiker heeft het recht een bepaald gebruik, minimaal in de vorm van de beknopte algemene beschrijving van het gebruik, schriftelijk (op papier of elektronisch) aan de fabrikant, importeur, downstreamgebruiker of distributeur die hem een stof als zodanig of in een ►M3 mengsel ◄ levert, mee te delen teneinde er een geïdentificeerd gebruik van te maken. Bij het meedelen van een gebruik verstrekt hij voldoende informatie om de fabrikant, importeur of downstreamgebruiker die de stof heeft geleverd, in staat te stellen een blootstellingsscenario of in voorkomend geval een gebruiks- en blootstellingscategorie, voor dit gebruik op te stellen in het kader van de chemischeveiligheidsbeoordeling door de fabrikant, importeur of downstreamgebruiker.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen. Downstreamgebruikers die deze informatie ontvangen, kunnen een blootstellingsscenario voor de geïdentificeerde vorm(en) van gebruik opstellen, of de informatie doorgeven aan de vorige actor in de toeleveringsketen.
3.
Voor geregistreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan de verplichtingen van artikel 14 voordat hij de stof als zodanig of in een ►M3 mengsel ◄ levert aan de downstreamgebruiker die het in lid 2 van dit artikel bedoelde verzoek doet, mits het verzoek ten minste een maand voor de levering is gedaan, of binnen een maand na het verzoek indien dat later is.
Voor geleidelijk geïntegreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan dit verzoek en aan de verplichtingen van artikel 14 voor het verstrijken van de toepasselijke in artikel 23 gestelde termijn, mits de downstreamgebruiker zijn verzoek ten minste twaalf maanden voor die uiterste termijn doet.
Indien de fabrikant, importeur of downstreamgebruiker na beoordeling van het gebruik overeenkomstig artikel 14 niet in staat is het om redenen van bescherming van de gezondheid van de mens of van het milieu als een geïdentificeerd gebruik op te nemen, deelt hij onverwijld schriftelijk aan het Agentschap en de downstreamgebruiker de reden(en) voor dat besluit mee en verstrekt hij downstreamgebruikers de stof niet zonder de redenen op te nemen in de in artikel 31 of 32 bedoelde informatie. De fabrikant of importeur vermeldt dit gebruik in bijlage VI, punt 3.7, in zijn bijwerking van de registratie overeenkomstig artikel 22, lid 1, onder d).
4.
De downstreamgebruiker van een stof, als zodanig of in een ►M3 mengsel ◄ , stelt een chemischeveiligheidsrapport overeenkomstig bijlage XII op voor elk gebruik dat niet overeenkomt met de voorwaarden die beschreven zijn in een blootstellingsscenario dat, of in voorkomend geval in een gebruiks- en blootstellingscategorie die, hem in een veiligheidsinformatieblad is verstrekt of voor elk gebruik dat hem door zijn leverancier is afgeraden.
De downstreamgebruiker hoeft geen chemischeveiligheidsrapport op te stellen in de volgende gevallen:
a)
het is niet verplicht, overeenkomstig artikel 31, bij de stof of het ►M3 mengsel ◄ een veiligheidsinformatieblad te verstrekken;
b)
zijn leverancier is niet verplicht, overeenkomstig artikel 14, een chemischeveiligheidsrapport op te stellen;
c)
de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar;
```

### eu-reach-regulation-1907-2006 p-a07f77b8a62028b95d18ec41 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-a6b0f73e-d5a8-4efb-9480-5b271b139872, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
Artikel 2
Toepassing
1.
Deze verordening is niet van toepassing op:
a)
radioactieve stoffen die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996 tot vaststelling van de basisnormen voor de bescherming van de gezondheid der bevolking en der werkers tegen de aan ioniserende straling verbonden gevaren ( 1 ) vallen;
b)
stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, die onder douanetoezicht vallen, tenzij zij worden bewerkt of verwerkt, en stoffen die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;
c)
niet-geïsoleerde tussenproducten;
d)
het vervoer van gevaarlijke stoffen en gevaarlijke stoffen in gevaarlijke ►M3 mengsels ◄ per spoor, over de weg, over de binnenwateren, over zee of door de lucht.
2.
Afvalstoffen, als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad ( 2 ), zijn geen stof, ►M3 mengsel ◄ of voorwerp in de zin van artikel 3 van deze verordening.
3.
De lidstaten kunnen in specifieke gevallen bepaalde stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, van de toepassing van deze verordening vrijstellen wanneer zulks noodzakelijk is in het belang van de defensie.
4.
Deze verordening is van toepassing onverminderd:
a)
de communautaire wetgeving inzake de arbeidsplaats en het milieu, met inbegrip van Richtlijn 89/391/EEG van de Raad van 12 juni 1989 betreffende de tenuitvoerlegging van maatregelen ter bevordering van de verbetering van de veiligheid en de gezondheid van de werknemers op het werk ( 3 ), Richtlijn 96/61/EG van de Raad van 24 september 1996 inzake geïntegreerde preventie en bestrijding van verontreiniging ( 4 ), Richtlijn 98/24/EG, Richtlijn 2000/60/EG van het Europees Parlement en de Raad van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid ( 5 ) en Richtlijn 2004/37/EG;
```

### eu-reach-regulation-1907-2006 p-a7ea385996f766e3e8ff88ef (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840, lk-a6b0f73e-d5a8-4efb-9480-5b271b139872, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
b)
Richtlijn 76/768/EEG ten aanzien van proeven met gewervelde dieren die onder het toepassingsgebied van deze richtlijn vallen.
5.
De bepalingen van de titels II, V, VI en VII zijn niet van toepassing voor zover een stof wordt gebruikt:
a)
in geneesmiddelen voor menselijk of diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor diergeneeskundig gebruik ( 6 ) en Richtlijn 2001/83/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor menselijk gebruik ( 7 ) vallen;
b)
in levensmiddelen of diervoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:
i)
als levensmiddelenadditief in voor menselijke voeding bestemde waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wetgevingen der lidstaten inzake levensmiddelenadditieven die in voor menselijke voeding bestemde waren mogen worden gebruikt ( 8 ) vallen;
ii)
als aromastof in levensmiddelen die binnen het toepassingsgebied van Richtlijn 88/388/EEG van de Raad van 22 juni 1988 betreffende de onderlinge aanpassing van de wetgevingen der lidstaten inzake aroma's voor gebruik in levensmiddelen en de uitgangsmaterialen voor de bereiding van die aroma's ( 9 ) en Beschikking 1999/217/EG van de Commissie van 23 februari 1999 tot vaststelling van een repertorium van in levensmiddelen gebruikte aromastoffen, dat is samengesteld in toepassing van Verordening (EG) nr. 2232/96 van het Europees Parlement en de Raad ( 10 ) vallen;
iii)
als toevoegingsmiddel in veevoeding die binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad van 22 september 2003 betreffende toevoegingsmiddelen voor diervoeding ( 11 ) valt;
iv)
in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG van de Raad van 30 juni 1982 betreffende bepaalde in diervoeding gebruikte producten ( 12 ) valt.
6.
Het bepaalde in titel IV is niet van toepassing op de volgende voor de eindgebruiker bestemde ►M3 mengsels ◄ in afgewerkte vorm:
a)
geneesmiddelen voor menselijk en diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004 en Richtlijn 2001/82/EG vallen en die gedefinieerd zijn in Richtlijn 2001/83/EG;
```

### eu-reach-regulation-1907-2006 p-21c708815638de2519f21b00 (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-a6b0f73e-d5a8-4efb-9480-5b271b139872, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
b)
cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG;
c)
medische hulpmiddelen die binnendringend zijn of in direct contact komen met het lichaam, voor zover er communautaire voorschriften voor de indeling en kenmerking van gevaarlijke stoffen en ►M3 mengsels ◄ voorhanden zijn die eenzelfde niveau van informatie en bescherming verzekeren als Richtlijn 1999/45/EG;
d)
in levensmiddelen of veevoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:
i)
als levensmiddelenadditief in voor menselijke voeding bestemde waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG vallen;
ii)
als aroma in levensmiddelen die binnen het toepassingsgebied van Richtlijn 88/388/EEG en Beschikking 1999/217/EG vallen;
iii)
als toevoegingsmiddel voor diervoeding die binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 valt;
iv)
in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG valt.
7.
Vrijgesteld van de titels II, V en VI zijn:
a)
de in bijlage IV opgenomen stoffen, omdat vanwege hun intrinsieke eigenschappen de risico's die ze veroorzaken op grond van toereikende informatie minimaal worden geacht;
b)
de onder bijlage V vallende stoffen, omdat registratie van deze stoffen ongeschikt of onnodig wordt geacht en omdat het feit dat zij van deze titels zijn vrijgesteld, de doelstellingen van deze verordening onverlet laat;
```

### eu-reach-regulation-1907-2006 p-b1dde55bfca38f7c8047a24c (cited by lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d, lk-a6b0f73e-d5a8-4efb-9480-5b271b139872, lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
c)
overeenkomstig titel II geregistreerde stoffen, als zodanig of in ►M3 mengsels ◄ , die uit de Gemeenschap worden uitgevoerd door een actor in de toeleveringsketen en in de Gemeenschap worden wederingevoerd door dezelfde of een andere actor in dezelfde toeleveringsketen die aantoont:
i)
dat de wederingevoerde stof dezelfde is als de uitgevoerde stof;
ii)
dat hij overeenkomstig de artikelen 31 of 32 informatie over de uitgevoerde stof heeft ontvangen;
d)
stoffen, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, die zijn geregistreerd overeenkomstig titel II en die in de Gemeenschap worden teruggewonnen indien:
i)
de stof die resulteert uit het terugwinningsproces dezelfde is als de stof die is geregistreerd overeenkomstig titel II; en
ii)
bij de inrichting die de terugwinning verricht, de krachtens de artikelen 31 en 32 vereiste informatie over de overeenkomstig titel II geregistreerde stof beschikbaar is.
8.
Locatiegebonden geïsoleerde tussenproducten en vervoerde geïsoleerde tussenproducten zijn vrijgesteld van:
a)
titel II, hoofdstuk 1, uitgezonderd de artikelen 8 en 9; en
b)
titel VII.
9.
De bepalingen van titel II en titel VI zijn niet van toepassing op polymeren.
```

### eu-construction-products-regulation-2024-3110 p-7f6ff00a4480a3f58230b268 (context by lk-340d6feb-27b4-4cee-8b60-813c207649ad, lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b)

```text
Artikel 15
Inhoud van de prestatie- en conformiteitsverklaring
1. De prestatie- en conformiteitsverklaring wordt opgesteld volgens het model in bijlage V. In de prestatie- en conformiteitsverklaring worden de prestaties van producten geformuleerd met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
Wanneer overeenkomstig artikel 7 gespecificeerde productvereisten van toepassing zijn, wordt in de prestatie- en conformiteitsverklaring vermeld dat is aangetoond dat aan die eisen is voldaan.
2. De prestatie- en conformiteitsverklaring bevat de prestaties inzake ecologische duurzaamheid van het product gedurende de levenscyclus met betrekking tot de in bijlage II vermelde vooraf bepaalde essentiële milieukenmerken voor de aangegeven kenmerken. De prestaties omvatten de gebruikte of waarschijnlijk te gebruiken verpakking en worden berekend aan de hand van de meest recente versie van de software die gratis beschikbaar is op de website van de Commissie.
Updates van de in de eerste alinea bedoelde software worden één jaar na de bekendmaking ervan verplicht voor de toepassing van deze verordening. Dergelijke software-updates kunnen vanaf de datum van bekendmaking vrijwillig worden toegepast.
3. De prestatie- en conformiteitsverklaring heeft ten minste betrekking op de prestaties van een product gedurende de levenscyclus met betrekking tot de volgende essentiële kenmerken:
a)
de essentiële kenmerken in de punten a) tot en met d) van bijlage II, vanaf 8 januari 2026;
b)
de essentiële kenmerken in de punten e) tot en met m) van bijlage II, vanaf 9 januari 2030;
c)
de essentiële kenmerken in de punten n) tot en met s) van bijlage II, vanaf 9 januari 2032.
De prestatie- en conformiteitsverklaring heeft ook betrekking op de essentiële kenmerken die altijd moeten worden aangegeven, zoals bepaald in de overeenkomstig artikel 5, lid 5, vastgestelde gedelegeerde handelingen.
4. Op de prestatie- en conformiteitsverklaring mag geen andere markering dan de CE-markering worden aangebracht.
5. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om het model in bijlage V te wijzigen teneinde het aan te passen aan de technische vooruitgang met betrekking tot nieuwe informatiebehoeften, de naleving van de in de artikelen 76 en 77 vastgestelde vereisten inzake digitale productpaspoorten te vergemakkelijken en interoperabiliteit en correcte integratie met het systeem voor een digitaal productpaspoort voor de bouw overeenkomstig artikel 75 te waarborgen.
6. De informatie zoals bedoeld in artikel 31 of in voorkomend geval, in artikel 33 van Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad (27), wordt samen met de prestatie- en conformiteitsverklaring verstrekt.
```

### eu-construction-products-regulation-2024-3110 p-8901699a91abd21595c31ecf (cited by lk-340d6feb-27b4-4cee-8b60-813c207649ad)

```text
Artikel 16
Verstrekken van de prestatie- en conformiteitsverklaring
1. De fabrikant verstrekt langs elektronische weg een kopie van de prestatie- en conformiteitsverklaring van elk product dat op de markt wordt aangeboden, tenzij de verklaring is opgenomen in een digitaal productpaspoort dat voldoet aan de voorwaarden van artikel 76 en beschikbaar is via het overeenkomstig artikel 75 opgezette systeem voor een digitaal productpaspoort voor de bouw.
Indien echter een partij van hetzelfde product aan een enkele gebruiker wordt geleverd, mag die vergezeld gaan van één enkel exemplaar van de prestatie- en conformiteitsverklaring.
2. In afwijking van lid 1 van dit artikel mag een fabrikant de in artikel 13, lid 1, bedoelde prestatie- en conformiteitsverklaring beschikbaar stellen op een website, mits de fabrikant aan alle volgende voorwaarden voldoet:
a)
hij zorgt ervoor dat de inhoud van de prestatie- en conformiteitsverklaring op de website beschikbaar wordt gesteld in een elektronisch formaat dat niet kan worden gewijzigd;
b)
hij verstrekt de prestatie- en conformiteitsverklaring in een voor mensen leesbaar en machineleesbaar formaat en hij biedt de mogelijkheid aan om een exemplaar te downloaden in een algemeen leesbaar formaat;
c)
hij zorgt ervoor dat de website waar de prestatie- en conformiteitsverklaring ter beschikking wordt gesteld, wordt gecontroleerd en onderhouden, zodat de website en de prestatie- en conformiteitsverklaringen continu beschikbaar zijn voor ontvangers van het bouwproduct;
d)
hij zorgt ervoor dat de afnemers van bouwproducten kosteloos toegang hebben tot de prestatie- en conformiteitsverklaring;
e)
hij verstrekt instructies aan de afnemers van bouwproducten over de manier om toegang te krijgen tot de website en tot de prestatie- en conformiteitsverklaringen voor dergelijke producten die op die website beschikbaar zijn;
f)
hij voorziet in een link tussen het product en de prestatie- en conformiteitsverklaring ervoor, via de unieke identificatiecode van het producttype; fabrikanten mogen gebruikmaken van een gegevensdrager, met inbegrip van een permalink, om de link te verstrekken, mits aan punt a) is voldaan.
3. In het kader van het in artikel 5, lid 2, bedoelde normalisatieverzoek kan de Commissie de Europese normalisatieorganisatie ook verzoeken richtsnoeren uit te vaardigen om te zorgen voor interoperabiliteit tussen de voor mensen leesbare en machineleesbare formaten zoals bedoeld in lid 2, punt b), van dit artikel.
4. De fabrikant verstrekt de prestatie- en conformiteitsverklaring, of maakt die beschikbaar in een productpaspoort overeenkomstig lid 1 of op een website overeenkomstig lid 2, in de taal of talen zoals vereist door elk van de lidstaten waar de fabrikant voornemens is het product op de markt aan te bieden. Een andere marktdeelnemer die het product van die fabrikant aanbiedt in om het even welke andere lidstaat, zorgt voor de beschikbaarheid van een vertaling of vertalingen van de prestatie- en conformiteitsverklaring in de door de andere lidstaat vereiste talen, samen met het originele exemplaar.
```

### eu-construction-products-regulation-2024-3110 p-2bbadfcf835818d2d10f8eb1 (context by lk-340d6feb-27b4-4cee-8b60-813c207649ad)

```text
Artikel 17
Algemene beginselen en gebruik van de CE-markering
1. De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
2. De CE-markering wordt alleen aangebracht op die producten waarvoor de fabrikant een prestatie- en conformiteitsverklaring overeenkomstig de artikelen 13 en 15 heeft opgesteld. De CE-markering wordt aangebracht op belangrijke onderdelen.
3. Door de CE-markering op het product aan te brengen of aan te laten brengen, geeft de marktdeelnemer aan de verantwoordelijkheid op zich te hebben genomen voor de conformiteit van het product met de aangegeven prestaties en de toepasselijke productvereisten die overeenkomstig deze verordening zijn vastgesteld. Door het aanbrengen van de CE-markering wordt de marktdeelnemer aansprakelijk voor de aangegeven prestaties en de naleving van die eisen overeenkomstig het nationale recht inzake contractuele en niet-contractuele aansprakelijkheid.
4. De CE-markering is de enige markering die de prestaties van het product met betrekking tot de beoordeelde essentiële kenmerken overeenkomstig deze verordening en met betrekking tot de conformiteit van het product met deze verordening bevestigt.
```

### eu-construction-products-regulation-2024-3110 p-06b0e81a3f5c756883303ca1 (context by lk-340d6feb-27b4-4cee-8b60-813c207649ad)

```text
Artikel 12
Verband met ander Unierecht
1. Om dubbele beoordeling van dezelfde aspecten van de gezondheid en veiligheid van personen of de bescherming van het milieu met betrekking tot producten te voorkomen, is de Commissie bevoegd deze verordening aan te vullen door middel van overeenkomstig artikel 89 vastgestelde gedelegeerde handelingen door de voorwaarden vast te stellen waaronder de verplichtingen in verband met de beoordeling van de prestaties van een product of de naleving van bepaalde productvereisten, met inbegrip van de gelijkwaardigheid van de uit hoofde van deze verordening vereiste beoordelings- en verificatiesystemen en de verplichtingen met betrekking tot de algemene productinformatie, de gebruiksaanwijzingen en de eisen inzake veiligheidsinformatie, kunnen worden vervuld door te voldoen aan verplichtingen uit hoofde van ander Unierecht.
De in de eerste alinea bedoelde voorwaarden staan niet toe dat productveiligheidsniveaus worden vastgesteld die minder streng zijn dan die welke overeenkomstig deze verordening zijn vastgesteld.
2. In geval van strijdigheid tussen deze verordening en Verordening (EU) 2024/1781, alsook Verordening (EU) nr. 1025/2012, hebben de relevante bepalingen van deze verordening voorrang.
HOOFDSTUK II
PROCEDURE, VERKLARINGEN EN MARKERINGEN
```

### eu-construction-products-regulation-2024-3110 p-218c780402d675e28306fef8 (cited by lk-340d6feb-27b4-4cee-8b60-813c207649ad, lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b)

```text
Artikel 13
Prestatie- en conformiteitsverklaring
1. Wanneer een product onder een overeenkomstig de artikelen 5 of 6 vastgestelde geharmoniseerde technische specificatie valt, wordt de fabrikant onderworpen aan het toepasselijke beoordelings- en controlesysteem van bijlage IX en stelt hij een prestatie- en conformiteitsverklaring op voordat een dergelijk product in de handel wordt gebracht. Wanneer een product onder een overeenkomstig artikel 7 vastgestelde geharmoniseerde technische specificatie valt, controleert de fabrikant ook of het product voldoet aan de toepasselijke productvereisten die in gedelegeerde handelingen zijn gespecificeerd. De fabrikant van een product dat niet onder een geharmoniseerde technische specificatie valt, kan een prestatie- en conformiteitsverklaring afgeven overeenkomstig het desbetreffende Europese beoordelingsdocument en de Europese technische beoordeling.
2. Door de prestatie- en conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de conformiteit van het product met de aangegeven prestaties ervan en met alle toepasselijke productvereisten en wordt hij aansprakelijk overeenkomstig de Uniewetgeving en de nationale wetgeving inzake contractuele en niet-contractuele aansprakelijkheid. Zonder objectieve aanwijzingen voor het tegendeel gaan de lidstaten ervan uit dat de door de fabrikant opgestelde prestatie- en conformiteitsverklaring nauwkeurig en betrouwbaar is.
In geval van non-conformiteit of het ontbreken van een prestatie- en conformiteitsverklaring wanneer een dergelijke verklaring vereist is, mag het product niet op de markt worden aangeboden.
```

### eu-construction-products-regulation-2024-3110 p-d27db463c9c43826ba194f26 (cited by lk-340d6feb-27b4-4cee-8b60-813c207649ad, lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b)

```text
Artikel 14
Vrijstellingen van het opstellen van een prestatie- en conformiteitsverklaring
In afwijking van artikel 13, lid 1, mag een fabrikant besluiten de toepasselijke beoordeling en verificatie van de conformiteit van het product met de toepasselijke productvereisten niet te ondergaan en een prestatie- en conformiteitsverklaring niet op te stellen wanneer een van de volgende situaties van toepassing is:
a)
het product is afzonderlijk of als maatwerk vervaardigd en voldoet aan alle volgende voorwaarden:
i)
het is vervaardigd in een niet-seriematig productieproces;
ii)
het is geproduceerd in verband met een specifieke bestelling;
iii)
het is in één enkel geïdentificeerd bouwwerk geïnstalleerd door een fabrikant die ook verantwoordelijk is voor de veilige verwerking van het product in het bouwwerk, en
iv)
het voldoet aan de toepasselijke nationale regels en het staat onder het toezicht van diegenen die uit hoofde van die regels als verantwoordelijken voor de veilige uitvoering van de bouwwerken zijn aangewezen;
b)
het product is vervaardigd op een uitsluitend voor monumentenzorg geschikte manier in een niet-seriematig productieproces voor de deugdelijke renovatie van bouwwerken die als onderdeel van een als waardevol aangemerkt gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn, overeenkomstig de toepasselijke nationale regels.
```

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840)

```text
Artikel 66
Downstreamgebruikers
1.
Downstreamgebruikers die een stof overeenkomstig artikel 56, lid 2, gebruiken, stellen het Agentschap daarvan binnen drie maanden na de eerste levering van de stof op de hoogte.
2.
Het Agentschap stelt een register op van de downstreamgebruikers die overeenkomstig lid 1 een mededeling hebben gedaan en houdt dit bij. Het Agentschap verleent de bevoegde instanties van de lidstaten toegang tot dit register.
TITEL VIII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN EN ►M3 MENGSELS ◄
HOOFDSTUK 1
Algemene aspecten
```

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (cited by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840)

```text
Artikel 67
Algemene bepalingen
1.
Een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
2.
Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn.
3.
Tot 1 juni 2013 kan een lidstaat bestaande en strengere met bijlage XVII verband houdende beperkingen van de vervaardiging, het in de handel brengen en het gebruik van een stof handhaven, mits van die beperkingen kennis is gegeven overeenkomstig het Verdrag. De Commissie stelt een overzicht van deze beperkingen op publiceert dit uiterlijk op 1 juni 2009.
HOOFDSTUK 2
Procedure voor beperkingen
```

### eu-reach-regulation-1907-2006 p-c36173b0c84fdfb4754a2c3a (context by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840)

```text
Artikel 68
Invoering van nieuwe beperkingen en wijziging van bestaande beperkingen
1.
Wanneer aan de vervaardiging, het gebruik of het in de handel brengen van stoffen een onaanvaardbaar risico voor de gezondheid van de mens of voor het milieu is verbonden dat een aanpak op Gemeenschapsniveau vereist, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure zodanig gewijzigd dat aan de vervaardiging, het gebruik of het in de handel brengen van de stoffen, als zodanig of in ►M3 mengsels ◄ of voorwerpen, nieuwe beperkingen worden gesteld of bestaande beperkingen van die bijlage worden gewijzigd volgens de procedure van de artikelen 69 tot en met 73. Voor een dergelijk besluit wordt rekening gehouden met het sociaaleconomische effect van de beperking, met inbegrip van de beschikbaarheid van alternatieven.
De eerste alinea is niet van toepassing op het gebruik van een stof als locatiegebonden geïsoleerd tussenproduct.
▼M3
2.
Voor een stof als zodanig, in een mengsel of in een voorwerp, die aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of giftig voor de voortplanting, categorie 1A of 1B, voldoet en die door consumenten zou kunnen worden gebruikt, en waarvoor de Commissie beperkingen op het gebruik door consumenten voorstelt, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure gewijzigd. De artikelen 69 tot en met 73 zijn niet van toepassing.
▼C1
```

### eu-reach-regulation-1907-2006 p-f70fd7dd5ed4571056025155 (context by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840)

```text
b)
„locatiegebonden geïsoleerd tussenproduct”: een tussenproduct dat niet aan de criteria van een niet-geïsoleerd tussenproduct voldoet en dat wordt vervaardigd op de locatie waar een of meer andere stoffen uit dat tussenproduct worden gesynthetiseerd, door een of meer rechtspersonen;
c)
„vervoerd geïsoleerd tussenproduct”: een tussenproduct dat niet aan de criteria van een niet-geïsoleerd tussenproduct voldoet en dat wordt vervoerd tussen of wordt geleverd aan andere locaties;
16.
„locatie”: één plaats waar, indien er meer dan een fabrikant is van een of meer stoffen, bepaalde infrastructuur en faciliteiten worden gedeeld;
17.
„actoren in de toeleveringsketen”: alle fabrikanten en/of importeurs en/of downstreamgebruikers in een toeleveringsketen;
18.
„Agentschap”: het bij deze verordening opgerichte Europees Agentschap;
19.
„bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
20.
„geleidelijk geïntegreerde stof”: een stof die ten minste aan een van de volgende criteria voldoet:
a)
de stof is in de Europese inventaris van bestaande chemische handelsstoffen (EINECS) opgenomen;
▼M23
b)
de stof is vervaardigd in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, maar niet door de fabrikant of de importeur ten minste eenmaal in de handel gebracht in de 15 jaar vóór de inwerkingtreding van deze verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd;
c)
```

### eu-reach-regulation-1907-2006 p-f7d0ff5a24ec10770444ee74 (context by lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840)

```text
Artikel 1
Doel en toepassingsgebied
1.
Het doel van deze verordening is een hoog niveau van bescherming van de gezondheid van de mens en het milieu, inclusief de bevordering van alternatieve beoordelingsmethoden voor gevaren van stoffen, alsmede het vrije verkeer van stoffen op de interne markt te waarborgen en tegelijkertijd het concurrentievermogen en de innovatie te vergroten.
2.
In deze verordening worden bepalingen vastgesteld voor stoffen en ►M3 mengsels ◄ in de zin van artikel 3. Deze bepalingen zijn van toepassing op de vervaardiging, het in de handel brengen of het gebruik van die stoffen als zodanig of in ►M3 mengsels ◄ of voorwerpen, alsmede op het in de handel brengen van ►M3 mengsels ◄ .
3.
Deze verordening is gebaseerd op het beginsel dat fabrikanten, importeurs en downstreamgebruikers ervoor moeten zorgen dat zij stoffen vervaardigen, in de handel brengen of gebruiken die niet schadelijk zijn voor de gezondheid van de mens of voor het milieu. Zij is gebaseerd op het voorzorgsbeginsel.
```

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
Artikel 30
Gezamenlijk gebruik van gegevens
1.
Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is. Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek. Indien binnen het SIEF een relevant onderzoek beschikbaar is waarbij geen proeven op gewervelde dieren zijn verricht, kan een SIEF-deelnemer om het verslag van dat onderzoek verzoeken.
Binnen één maand na het verzoek verstrekt de eigenaar van het onderzoek de deelnemers die een verzoek hebben ingediend een bewijs van de gemaakte kosten. De deelnemer(s) en de eigenaar stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiervoor kunnen richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Indien zij daarover geen overeenstemming bereiken, worden de kosten gelijkelijk gedeeld. De eigenaar geeft binnen twee weken na ontvangst van de betaling toestemming om voor de registratie naar het volledige onderzoeksverslag te verwijzen. Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
2.
Indien een relevant op proeven gebaseerd onderzoek niet in het SIEF beschikbaar is, wordt er in elk SIEF slechts één onderzoek per informatie-eis uitgevoerd door een van zijn deelnemers, die namens de anderen optreedt. Zij nemen alle redelijke stappen om binnen de door het Agentschap gestelde termijn overeen te komen wie namens de andere deelnemers de proef moet uitvoeren en bij het Agentschap een onderzoekssamenvatting of uitgebreide onderzoekssamenvatting moet indienen. Indien er geen overeenstemming wordt bereikt bepaalt het Agentschap welke registrant of downstreamgebruiker de proef moet uitvoeren. Alle deelnemers aan het SIEF die een onderzoek behoeven, dragen bij aan de kosten van het onderzoek naar rato van het aantal deelnemende potentiële registranten. Deelnemers die het onderzoek niet zelf uitvoeren, hebben er recht op het volledige onderzoeksverslag te ontvangen binnen twee weken na betaling aan de deelnemer die het onderzoek heeft uitgevoerd.
3.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, op basis van proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, kan hij zijn registratie niet verder afwikkelen totdat hij de informatie aan de andere deelnemer(s) verstrekt. De andere deelnemer(s) wikkelen de registratie verder af zonder aan de betrokken informatie-eis te voldoen, met vermelding van de reden hiervoor in het registratiedossier. Het onderzoek wordt niet herhaald, tenzij de eigenaar van die informatie dit niet aan hen heeft verstrekt binnen twaalf maanden na de datum van registratie van de andere deelnemer(s), en het Agentschap besluit dat de proef door hen moet worden herhaald. Indien een registratie met deze informatie echter al door een andere registrant is ingediend, geeft het Agentschap de andere deelnemer(s) de toestemming naar de informatie in diens registratiedossier(s) te verwijzen. De andere registrant kan een gelijk deel van de kosten eisen van de andere deelnemer(s), mits hij hen het volledige onderzoeksverslag ter beschikking stelt; het betrokken bedrag kan voor de nationale rechter worden gevorderd.
4.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, dat niet is gebaseerd op proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, wikkelen de andere deelnemers van het SIEF de registratie verder af alsof er geen desbetreffend onderzoek in het SIEF beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig de leden 2 en 3 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Aan de eigenaar van het onderzoek die heeft geweigerd de kosten op te geven of het onderzoeksverslag te verstrekken, als bedoeld in lid 3 of lid 4, wordt een sanctie opgelegd overeenkomstig artikel 126.
TITEL IV
INFORMATIE IN DE TOELEVERINGSKETEN
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-a6b0f73e-d5a8-4efb-9480-5b271b139872)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

### eu-construction-products-regulation-2024-3110 p-b51110300108b88e191cda95 (context by lk-ba2598b6-b294-4b12-9abc-4eb3898f0998)

```text
Artikel 90
Comitéprocedure
1. De Commissie wordt bijgestaan door het comité voor bouwproducten. Dat comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2. Wanneer naar dit lid wordt verwezen, is artikel 4 van Verordening (EU) nr. 182/2011 van toepassing.
3. Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
4. Wanneer naar dit lid wordt verwezen, is artikel 8 van Verordening (EU) nr. 182/2011, in samenhang met artikel 5 daarvan, van toepassing.
```

### eu-construction-products-regulation-2024-3110 p-1167034017daba6ff7f9da2e (cited by lk-ba2598b6-b294-4b12-9abc-4eb3898f0998)

```text
Artikel 91
Elektronische aanvragen, besluiten, documentatie en informatie
1. Alle aanvragen van of bij aangemelde instanties of TBI’s en besluiten van die instanties die overeenkomstig deze verordening worden genomen, kunnen op papier of in een algemeen gebruikt elektronisch formaat worden ingediend, mits de handtekening voldoet aan de eisen van Verordening (EU) nr. 910/2014 en de ondertekenaar is belast met de taak van het vertegenwoordigen van de instantie of de marktdeelnemer, in overeenstemming met respectievelijk het recht van de lidstaten of het Unierecht.
2. Tenzij anders is vermeld, kan langs elektronische weg worden voldaan aan alle informatieverplichtingen uit hoofde van deze verordening. Indien de informatie langs elektronische weg wordt verstrekt, wordt die verstrekt in een algemeen leesbaar elektronisch formaat dat de ontvanger in staat stelt de informatie te downloaden en af te drukken.
Indien de verplichting overeenkomstig artikel 22, lid 7, wordt vastgesteld, komen marktdeelnemers de informatieverplichtingen met betrekking tot de in artikel 76, lid 2, bedoelde documenten na door het digitale productpaspoort te verstrekken.
De prestatie- en conformiteitsverklaring, alsook de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie worden kosteloos op papier verstrekt indien de eindgebruiker daarom op het moment van aankoop verzoekt.
```

### eu-construction-products-regulation-2024-3110 p-382b163229d5d7197d89d29b (context by lk-ba2598b6-b294-4b12-9abc-4eb3898f0998)

```text
Artikel 92
Sancties
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op gevallen van non-conformiteit met deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die voorschriften worden uitgevoerd. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie uiterlijk op 8 december 2026 in kennis van die voorschriften en maatregelen en stellen haar vervolgens onverwijld in kennis van alle latere wijzigingen daarvan.
```

### eu-construction-products-regulation-2024-3110 p-4a5f43c6d8d146dc04d6abe7 (context by lk-ba2598b6-b294-4b12-9abc-4eb3898f0998)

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

### eu-construction-products-regulation-2024-3110 p-7b6fac3248b1310607b1d59e (cited by lk-ba2598b6-b294-4b12-9abc-4eb3898f0998)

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

### eu-construction-products-regulation-2024-3110 p-1124c7816862a4b1c03d93b1 (context by lk-ba2598b6-b294-4b12-9abc-4eb3898f0998)

```text
de wijze waarop het etiket moet worden getoond aan klanten, ook in het geval van verkoop op afstand;
d)
indien passend, de elektronische middelen die moeten worden gebruikt om etiketten te genereren.
11. Een fabrikant die van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan de eisen van deze verordening voldoet, neemt onmiddellijk de nodige corrigerende maatregelen om ervoor te zorgen dat dat wel het geval is of het product zo nodig uit de handel te nemen of terug te roepen. Wanneer het probleem verband houdt met een geleverde component of een extern verleende dienst, stelt de fabrikant de leverancier of dienstverlener en de bevoegde nationale autoriteit van de fabrikant daarvan in kennis.
12. Indien het product een risico vormt, stelt de fabrikant alle gemachtigden, importeurs, distributeurs, fulfilmentdienstverleners en onlinemarktplaatsen die bij de distributie betrokken zijn, alsook de bevoegde nationale autoriteiten van de lidstaten waar de fabrikant of — voor zover hem bekend — andere marktdeelnemers het product op de markt hebben aangeboden zonder onnodige vertraging en ten laatste binnen drie werkdagen daarvan in kennis. De fabrikant verstrekt daartoe alle nuttige details en specificeert met name het type non-conformiteit, de frequentie van de ongevallen of incidenten en de genomen of aanbevolen corrigerende maatregelen. In geval van risico’s die worden veroorzaakt door producten die al in handen zijn van een eindgebruiker of consument die niet rechtstreeks kan worden geïdentificeerd of benaderd, verspreidt de fabrikant informatie over passende maatregelen om de risico’s weg te nemen of, indien dat niet mogelijk is, te beperken, via de media en andere passende kanalen, waarbij een zo breed mogelijk bereik wordt gewaarborgd. In geval van een ernstig risico moet de fabrikant het product op eigen kosten uit de handel nemen en terugroepen.
```

### eu-construction-products-regulation-2024-3110 p-418f9e14c191e83b8c4fbe7b (context by lk-ba2598b6-b294-4b12-9abc-4eb3898f0998)

```text
i)
zorgt ervoor dat het systeem toegankelijk is gedurende een periode van 25 jaar nadat het laatste product dat overeenkomt met het producttype in de handel is gebracht, en dat de marktdeelnemer het digitale productpaspoort ten minste 10 jaar beschikbaar stelt, zonder, in het geval van een langere periode, onevenredige kosten en lasten voor de marktdeelnemers te creëren;
j)
houdt rekening met de noodzaak om de beschikbaarheid van informatie voor het hergebruik en de herproductie van producten te waarborgen.
```

### eu-construction-products-regulation-2024-3110 p-a45c6a694aaa9c18704fec33 (cited by lk-ba2598b6-b294-4b12-9abc-4eb3898f0998)

```text
Artikel 76
Digitaal productpaspoort
1. De in het digitale productpaspoort opgenomen informatie is nauwkeurig, volledig en actueel.
2. Een digitaal productpaspoort voor een product in het kader van deze verordening:
a)
bevat de volgende informatie:
i)
de in artikel 15 bedoelde prestatie- en conformiteitsverklaring, met inbegrip van de in artikel 15, lid 6, bedoelde informatie die kan worden opgenomen via een verbinding met andere databanken van de Unie indien die beschikbaar is, en de overeenkomstig bijlage V samen daarmee verstrekte documentatie;
ii)
de algemene productinformatie, de gebruiksaanwijzing en de veiligheidsinformatie zoals bedoeld in artikel 22, lid 6;
iii)
de in artikel 22, lid 3, bedoelde technische documentatie, met inbegrip van de op grond van de artikelen 59 tot en met 61 vereiste specifieke delen;
iv)
de etikettering overeenkomstig artikel 22, lid 9;
v)
de overeenkomstig artikel 79, lid 1, afgegeven unieke identificatiemiddelen;
vi)
documentatie die vereist is uit hoofde van ander Unierecht dat op het product van toepassing is;
vii)
gegevensdragers van belangrijke onderdelen waarvoor een digitaal productpaspoort beschikbaar is;
```

### eu-construction-products-regulation-2024-3110 p-9f2e520caaf4f4752866a3d3 (context by lk-ba2598b6-b294-4b12-9abc-4eb3898f0998)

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

### eu-construction-products-regulation-2024-3110 p-4676111a529899e1412e58ea (context by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b)

```text
Artikel 60
Gebruik van vereenvoudigde procedures door micro-ondernemingen
1. Een micro-onderneming kan het typeonderzoek of de typeberekening voor een essentieel kenmerk in het kader van het in bijlage IX, punt 5, beschreven beoordelings- en verificatiesysteem 3 vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waarin gegevens worden verstrekt die gelijkwaardig zijn aan de voor dat essentiële kenmerk vereiste beoordeling overeenkomstig de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
2. In plaats van de in bijlage IX beschreven beoordeling van de prestaties van het product beoordeelt en certificeert een aangemelde instantie of TBI of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen.
```

### eu-construction-products-regulation-2024-3110 p-72d6e65c487b00ab20cc3034 (cited by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b)

```text
Artikel 61
Als maatwerk vervaardigde niet-seriematige producten
1. Als alternatief voor de vrijstelling in artikel 14, punt a), kan een fabrikant van een product dat voldoet aan de voorwaarden van artikel 14, punt a), de prestatiebeoordeling van het product vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waaruit blijkt dat het product aan de toepasselijke eisen voldoet, waarbij de fabrikant gegevens verstrekt die gelijkwaardig zijn aan de gegevens die vereist zijn door deze verordening en de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
2. Indien het toepasselijke beoordelings- en verificatiesysteem een prestatiebeoordeling door een aangemelde instantie zoals bedoeld in bijlage IX omvat, beoordeelt en certificeert een aangemelde instantie of TBI, in plaats van de prestaties van het product te beoordelen zoals beschreven in bijlage IX, of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen.
```

### eu-construction-products-regulation-2024-3110 p-9c3f5c07c3631fd46730dc3a (context by lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b)

```text
Artikel 62
Erkenning van de beoordeling en verificatie door een andere aangemelde instantie
1. Wanneer een aangemelde instantie een bepaald product moet beoordelen en verifiëren overeenkomstig bijlage IX, kan zij afzien van de beoordeling en de verificatie en de beoordeling en verificatie die door een andere aangemelde instantie voor dezelfde marktdeelnemer zijn uitgevoerd, erkennen indien aan elk van de volgende voorwaarden is voldaan:
a)
het product is correct beoordeeld en geverifieerd door de andere aangemelde instantie;
b)
de beoordeelde of geverifieerde marktdeelnemer stemt ermee in alle relevante gegevens en documenten te delen met de erkennende aangemelde instantie, en
c)
de geldigheid van het certificaat is beperkt tot de geldigheid van het door de andere aangemelde instantie afgegeven certificaat.
Dit lid is ook van toepassing op valideringsverslagen en op beoordelingen van de berekening van de ecologische duurzaamheid die zijn uitgevoerd in het kader van Verordening (EU) 2024/1781.
2. Wanneer een aangemelde instantie een bepaald product moet beoordelen en verifiëren overeenkomstig bijlage IX, kan zij afzien van de beoordeling en verificatie van de onderdelen of materialen ervan en de resultaten van de beoordeling en verificatie door een andere aangemelde instantie erkennen, indien de aanbieder van die onderdelen of materialen het vereiste beoordelings- en verificatiesysteem daarop heeft toegepast en er tussen de fabrikant van het product en de aanbieder een overeenkomst bestaat die de vrije uitwisseling van alle informatie tussen hen en de aangemelde instanties waarborgt met het oog op de naleving van deze verordening.
Dit lid is ook van toepassing op beoordelingen van berekeningen van de ecologische duurzaamheid die zijn uitgevoerd in het kader van Verordening (EU) 2024/1781.
HOOFDSTUK VIII
MARKTTOEZICHT- EN VRIJWARINGSPROCEDURES
```

### eu-reach-regulation-1907-2006 p-3322fd2f0a6771672b0a6645 (context by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
De nieuwe gedagtekende versie van de informatie, voorzien van de vermelding „Herziening van ... (datum)”, wordt gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
▼M3
10.
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.
▼C1
```

### eu-reach-regulation-1907-2006 p-87a45f3b3b6510e099eb0a9e (cited by lk-ea7b0dc8-230e-45c1-bc60-2372517faf32)

```text
Artikel 32
Verplichting om aan de verdere toeleveringsketen informatie door te geven over stoffen als zodanig of in ►M3 mengsels ◄ waarvoor geen veiligheidsinformatieblad vereist is
1.
Elke leverancier van een stof als zodanig of in een ►M3 mengsel ◄ die geen veiligheidsinformatieblad overeenkomstig artikel 31 hoeft in te dienen, verstrekt de afnemer de volgende informatie:
a)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar, voor elke stof waarvoor krachtens onderdeel b), c) of d) van dit lid informatie wordt verstrekt;
b)
een vermelding of de stof autorisatieplichtig is en de bijzonderheden van eventuele in deze toeleveringsketen krachtens titel VII verleende of geweigerde autorisaties;
c)
de bijzonderheden van eventuele krachtens titel VIII opgelegde beperkingen;
d)
andere beschikbare toepasselijke informatie over de stof die nodig is voor de vaststelling en toepassing van passende risicobeheersmaatregelen, inclusief de specifieke omstandigheden die uit de toepassing van bijlage XI, punt 3, voortvloeien.
2.
De in lid 1 bedoelde informatie wordt gratis op papier of elektronisch verstrekt uiterlijk bij de eerste levering van een stof als zodanig of in een ►M3 mengsel ◄ na 1 juni 2007.
3.
De leveranciers passen deze informatie onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
```

