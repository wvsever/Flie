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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 81f67893087b46c3f74915530f9c5ea3d0165f72"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.7,
  "detail": "run by the remote factory executor at 81f67893087b46c3f74915530f9c5ea3d0165f72"
 }
]
```

## lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c

- inputSha256: `11d72b47992177de051e8317c582f7706e410d22c9375f79b2b5a1d4010a2d06`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context), royal-decree-2007-12-27-gazette/p-af73a8d18ab29068a106cf27 (cited), royal-decree-2007-12-27-gazette/p-33c13974912b7010baa8df60 (context), royal-decree-2007-12-27-gazette/p-cf73224791fa23401e836c4a (context), royal-decree-2007-12-27-gazette/p-1d90a79dc6ea6073883c4dc6 (cited), royal-decree-2007-12-27-gazette/p-8e3ad3ac1300f77695d06d6e (context), royal-decree-2007-12-27-gazette/p-8eac12a61656e65e57edb4c5 (context), royal-decree-2007-12-27-gazette/p-a2c384e0d588b4b090f12f96 (cited), royal-decree-2007-12-27-gazette/p-36f7e321922ce8b07ca271f3 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c","kind":"obligation","title":"Historical (until 31 August 2012): documents that a natural person attached to an application for registration as a contractor (royal decree of 27 December 2007, art. 5, § 1, 1°)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"1° par les personnes physiques : 1° door natuurlijke personen :\ner\na) une attestation établissant que la condition fixée à l’article 2, § 1 , a) een bewijs waaruit blijkt dat de in artikel 2, § 1, 1°, gestelde\n1° est remplie; voorwaarde vervuld is;\nb) un extrait du casier judiciaire, ou, à défaut, un document b) een uittreksel uit het strafregister of, bij ontstentenis, een gelijk-\néquivalent délivré par une autorité judiciaire ou administrative de waardig document afgeleverd door een gerechtelijke of overheids-\nl’Etat membre de l’Espace économique européen ou de l’Etat dont les instantie van de lidstaat van de Europese Economische Ruimte of van\nentreprises doivent, conformément à un accord international, être de staat waarvan de ondernemingen ingevolge een internationaal\ntraitées en Belgique de la même façon que les entreprises belges dans akkoord in België op dezelfde manier moeten worden behandeld als de\nlequel le demandeur est établi et dont il résulte qu’il n’a pas fait l’objet Belgische ondernemingen, waar de aanvrager gevestigd is en waaruit\nd’une condamnation prononcée par un jugement ayant force de chose blijkt dat hij niet, bij een in kracht van gewijsde gegaan vonnis,\njugée portant interdiction d’exercer, personnellement ou par interposi- veroordeeld is geweest tot een verbod om persoonlijk of door een\ntion de personne, toute activité commerciale; tussenpersoon enig koopmansbedrijf uit te oefenen;"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"Art. 5. § 1er. A l’exception des pièces contenant des données dont le Art. 5. § 1. Met uitzondering van de stukken die gegevens bevatten\nguichet d’entreprises qui introduit la demande d’enregistrement confirme waarvan het ondernemingsloket dat de aanvraag indient, bevestigt dat\nqu’elles sont déjà reprises dans la Banque-Carrefour des Entreprises ou ze reeds opgenomen zijn in de Kruispuntbank van Ondernemingen of\nd’autres bases de données de services publics accessibles pour ce in enige andere voor het loket toegankelijke gegevensbank van\nguichet, les pièces suivantes doivent, sous peine de non-recevabilité, openbare diensten, moeten bij de aanvraag, op straffe van niet-\nêtre jointes à la demande : ontvankelijkheid, de navolgende stukken worden gevoegd :"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,\nun autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een\nEtat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord\ntional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de\nbelges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-\nconformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van\nde l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die\ndoivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal\nBelgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de\nsocial, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-\nd’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die\nEuropese Economische Ruimte of in die staat hebben;"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-a2c384e0d588b4b090f12f96","quote":"§ 2. Lorsque le document exigé au § 1er, 1°, b, ou 2°, d et e, n’est pas § 2. Wanneer het overeenkomstig § 1, 1°, b, of 2°, d en e, gevraagde\ndélivré dans l’Etat membre ou l’Etat concerné, il peut être remplacé par document niet wordt uitgereikt in de betrokken lidstaat of Staat, kan\nune déclaration sous serment ou par une déclaration solennelle faite het worden vervangen door een verklaring onder eed of een plechtige\npar l’intéressé devant une autorité judiciaire ou administrative, un verklaring van de betrokkene vóór een gerechtelijke of overheidsinstan-\nnotaire ou un organisme professionnel qualifié de cet Etat membre ou tie, een notaris of een bevoegde beroepsorganisatie van die lidstaat of\nEtat. Staat."},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e6","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e7","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e8","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"A natural person who applied for registration as a contractor.","evidenceIds":["e1"]},"action":{"text":"Had to attach: a) proof that the condition of art. 2, § 1, 1°, was met; b) an extract from the criminal record or, failing that, an equivalent document of a judicial or administrative authority of the state of establishment, showing that no final judgment had barred the applicant from commercial activity, in person or through an intermediary.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The condition of art. 2, § 1, 1°, for a natural person: established in Belgium, in another state of the European Economic Area, or in a state whose enterprises must under an international agreement be treated in Belgium like Belgian enterprises.","evidenceIds":["e3"]},{"text":"On pain of inadmissibility of the application.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 5, § 2: if the criminal record document was not issued in the state concerned, a declaration under oath or a solemn declaration could replace it.","evidenceIds":["e4"]},{"text":"A document did not have to be attached if it contained data of which the enterprise counter that filed the application confirmed that they were already in the Crossroads Bank for Enterprises or in another public database accessible to the counter.","evidenceIds":["e2"]}],"timing":[{"text":"Historical: art. 5 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","The enterprise counter could ask for missing documents and set the period (lk-ff882596-407a-477e-9f85-2c5ba683ca3f).","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 29 December 2026 from lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97; this record states only the documents of a natural person (art. 5, § 1, 1°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 5 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."},"relationships":[{"type":"SPLIT_FROM","target":"lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97","evidenceIds":["e1"],"note":"Atomic successor: the documents of a natural person (art. 5, § 1, 1°)."}]}
```

## lk-1891e170-3cc5-4cf2-aa63-01e51e556138

- inputSha256: `ca6a33273e259a94ed84f9bd2ba22c03df6e76e6beac0e1a572921044d6aaf7a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-51a84a939bb93ef0be6dd53e (context), flemish-vlarem-ii-1995/p-e3e2f212336cc5af7e07b22e (cited), flemish-vlarem-ii-1995/p-d19519476fa43ea7b7859d92 (context), flemish-vlarem-ii-1995/p-3242571d3cdc4d56eee8bb10 (context), flemish-vlarem-ii-1995/p-e69e5ce90cac69c18c5c68d3 (cited), flemish-vlarem-ii-1995/p-6443a96caf29a84e5a5ab3f1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-8740f1bba1a8ecca87753a48 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-24292b5f03511cb97089a07d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9b3fbbe5cbf3bdf1f9459557 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1891e170-3cc5-4cf2-aa63-01e51e556138","kind":"exception","title":"VLAREM II, art. 5.2.4.1.9, § 5: a landfill for non-hazardous waste may accept building material containing asbestos and other suitable asbestos waste without tests, under conditions for the waste and for the landfill","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :\n1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;\n2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;\n2° ze moeten voldoen aan de relevante aanvaardingscriteria;\n3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;\n4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;\n5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;\n7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e69e5ce90cac69c18c5c68d3","versionStart":"2019-10-01","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-24292b5f03511cb97089a07d","versionStart":"2019-10-01","quote":"§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort"}],"actor":{"text":"The operator of a landfill for non-hazardous waste that receives building material containing asbestos and other suitable asbestos waste.","evidenceIds":["e1","e2"]},"action":{"text":"May have that waste deposited without tests, if both the conditions for the waste and the requirements for the landfill are met.","evidenceIds":["e1","e3","e2"]},"conditions":[{"text":"All three conditions for the waste: it is stable, non-reactive hazardous waste whose leaching behaviour is equivalent to that of the acceptance criteria for landfills for non-hazardous waste; it meets the relevant acceptance criteria; and it is not deposited in cells meant for biodegradable non-hazardous waste.","evidenceIds":["e3"]},{"text":"The waste contains no hazardous substances other than bound asbestos, including asbestos fibres bound by a binding agent or packed in plastic.","evidenceIds":["e2"]},{"text":"The landfill accepts only building material containing asbestos and other suitable asbestos waste. A separate cell of a landfill for non-hazardous waste is also allowed if that cell is sufficiently isolated.","evidenceIds":["e2"]},{"text":"To prevent fibres from spreading, the deposit area is covered with suitable material every day and before each compaction, and is sprinkled regularly if the waste is not packed. The landfill or cell is finally covered completely. No work that can release fibres, such as drilling holes, is done on it.","evidenceIds":["e4"]},{"text":"After closure a plan of the site is kept that shows that asbestos waste was deposited, and suitable measures limit the possible use of the site so that people do not come into contact with the waste.","evidenceIds":["e5"]},{"text":"§ 1 lets a category 2 landfill of subheading 2.3.6, b).6), accept hazardous waste that meets this article only as far as the environmental permit for the operation expressly provides for it.","evidenceIds":["e6"]}],"timing":[{"text":"The article version applies from 1 October 2019 and is still shown in the archived copy of the Codex of 13 December 2026.","evidenceIds":["e1","e7"]}],"limitations":["Read from the archived Codex text of VLAREM II, version marked as in force from 1 October 2019. The archived copy of 13 December 2026 shows the same article version. The authentic Gazette text was not read.","A rule on what a landfill may accept and how its operator runs it. It gives a contractor no right to have the waste accepted, and it sets no rule on removal, packing or transport by the contractor.","The relevant acceptance criteria themselves are not stated here. § 5 repeats art. 6, c), iii), of Directive 1999/31/EC, which was not read.","Split on 29 December 2026 from lk-19502389-9964-4096-aa79-87a759e5f83c; this record states only the route of § 5, to a landfill for non-hazardous waste without tests.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-19502389-9964-4096-aa79-87a759e5f83c","evidenceIds":["e1"],"note":"Atomic successor: the route of § 5, to a landfill for non-hazardous waste without tests."}]}
```

## lk-2044075b-1498-41fa-9e49-218a829c8524

- inputSha256: `fd828cba3b41a4f93621d495dd09d3be1b9f548f85acdc646e3a9e56032a24bd`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (context), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (cited), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (context), royal-decree-2007-12-27-gazette/p-49959e7566ca8f49d9bbd226 (context), royal-decree-2007-12-27-gazette/p-95b9dd2baf6dec2ae331e522 (cited), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), recovery-code-art-54/p-2972ee5f2782dd611601d0cd (context), recovery-code-art-54/p-db38d9a6a5ee242177fc6071 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2044075b-1498-41fa-9e49-218a829c8524","kind":"reference","title":"Historical: the report to the King of 2007 on joint liability only for the direct co-contractor who did not withhold correctly; its statement that chain liability was abandoned no longer describes the law","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"La responsabilité solidaire est seulement maintenue dans le chef du De hoofdelijke aansprakelijkheid wordt enkel weerhouden in hoofde\ncocontractant de l’entrepreneur ou du sous-traitant lorsque les retenues van de medecontractant van de aannemer of de onderaannemer\nn’ont pas été effectuées correctement. La responsabilité solidaire en wanneer de inhoudingen niet correct werden uitgevoerd. De hoofde-\nchaîne est donc purement et simplement abandonnée. lijke aansprakelijkheid binnen een keten wordt dus klaar en duidelijk\nopgeheven."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"La responsabilité solidaire pourra être appliquée dans le chef du De hoofdelijke aansprakelijkheid kan worden toegepast in hoofde\ncommettant ou de l’entrepreneur lorsque celui-ci aura contracté avec van de medecontractant of de aannemer wanneer die een beroep heeft\nun entrepreneur ou un sous-traitant qui avait des dettes à la conclusion gedaan op een aannemer of een onderaannemer die schulden heeft op\ndu contrat et pour lequel malgré les dettes au moment du paiement des het ogenblik van het afsluiten van de overeenkomst en voor wie er\nfactures les retenues n’ont pas été faites. ondanks de schulden op het ogenblik van de betaling van de facturen\ngeen inhouding is gebeurd."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"66274 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn."},{"id":"e6","sourceId":"recovery-code-art-54","passageId":"p-db38d9a6a5ee242177fc6071","quote":"§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn."}],"actor":{"text":"The principal or contractor who had contracted with a contractor or subcontractor with debts, as described in the report to the King.","evidenceIds":["e1","e2"]},"action":{"text":"According to the report, could be held jointly liable only as the direct co-contractor and only if the withholdings had not been made correctly.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Both conditions in the report: the contractor or subcontractor had debts when the contract was concluded, and no withholding was made although there were debts when the invoices were paid.","evidenceIds":["e2"]}],"timing":[{"text":"The report was published with the decree on 31 December 2007 and describes the system as intended from 1 January 2008.","evidenceIds":["e3","e4"]},{"text":"The report says that joint liability along the chain was abandoned. That is no longer so: under the archived present texts the principal, the contractor and each intervening subcontractor are jointly liable for amounts claimed from a subcontractor under the joint liability and not or not fully paid.","evidenceIds":["e1","e5","e6"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The report to the King explains the decree and lays down no rule. The operative texts of 2008, art. 30bis of the Act of 27 June 1969 and arts. 400 to 408 of the Income Tax Code 1992 in the wording of that time, were not read and stay UNKNOWN.","Not a present liability rule. For present questions use art. 30bis, §§ 3 to 4, of the Act of 27 June 1969 and art. 54 of the recovery code. Art. 30bis, § 3, also covers social debts that arise during the performance of the contract, which the conditions in the report do not mention.","When stepped liability was introduced for tax debts was not examined here and stays UNKNOWN.","Split on 29 December 2026 from lk-808a60a3-1118-45db-b903-5757fb793623; this record states only what the report says on joint liability.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Explanation of the system as intended in 2007. Stepped liability along the chain now stands in art. 30bis, § 3/2, of the Act of 27 June 1969 and in art. 54, § 8, of the recovery code."},"relationships":[{"type":"SPLIT_FROM","target":"lk-808a60a3-1118-45db-b903-5757fb793623","evidenceIds":["e1"],"note":"Atomic successor: what the report says on joint liability."}]}
```

## lk-2499fdf6-827d-479a-81c1-34b121d6b260

- inputSha256: `cbf40abb71e9d9a8752d202531b23cf29eae16782e8d5bb23ff9ff17d7aff1a3`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context), royal-decree-2007-12-27-gazette/p-af73a8d18ab29068a106cf27 (cited), royal-decree-2007-12-27-gazette/p-33c13974912b7010baa8df60 (cited), royal-decree-2007-12-27-gazette/p-6dbd796f4e58768db2d5db8b (context), royal-decree-2007-12-27-gazette/p-cf73224791fa23401e836c4a (context), royal-decree-2007-12-27-gazette/p-1d90a79dc6ea6073883c4dc6 (cited), royal-decree-2007-12-27-gazette/p-8e3ad3ac1300f77695d06d6e (context), royal-decree-2007-12-27-gazette/p-8eac12a61656e65e57edb4c5 (context), royal-decree-2007-12-27-gazette/p-a2c384e0d588b4b090f12f96 (cited), royal-decree-2007-12-27-gazette/p-36f7e321922ce8b07ca271f3 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2499fdf6-827d-479a-81c1-34b121d6b260","kind":"obligation","title":"Historical (until 31 August 2012): documents that a legal person attached to an application for registration as a contractor (royal decree of 27 December 2007, art. 5, § 1, 2°)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"2° par les personnes morales : 2° door rechtspersonen :"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-33c13974912b7010baa8df60","quote":"a) une copie de l’acte de constitution tel que celui-ci a été modifié a) een afschrift van de oprichtingsakte zoals die tot op de datum van\njusqu’à la date de la demande ou une copie des statuts coordonnés; de aanvraag is gewijzigd of een afschrift van de gecoördineerde\nstatuten;\nb) tout document établissant que la condition fixée à l’article 2, § 1er, b) enig document waaruit blijkt dat de in artikel 2, § 1, 1°, gestelde\n1°, est remplie; voorwaarde vervuld is;\nc) la liste nominative des administrateurs, gérants et personnes ayant c) een lijst met de namen van de bestuurders, de zaakvoerders en de\nle pouvoir d’engager la personne morale; personen die bevoegd zijn om de rechtspersoon te verbinden;"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-33c13974912b7010baa8df60","quote":"d) pour chacune des personnes visées au c, un extrait du casier d) voor de ten name van de in c bedoelde personen, een uittreksel uit\njudiciaire ou, à défaut, un document équivalent délivré par une autorité het strafregister of, bij ontstentenis, een gelijkwaardig document\njudiciaire ou administrative de l’Etat dans lequel ces dernières sont afgeleverd door een gerechtelijke of overheidsinstantie van de Staat\nétablies et dont il résulte qu’elles n’ont pas fait l’objet d’une condam- waar die personen gevestigd zijn en waaruit blijkt dat zij niet, bij een in\nnation prononcée par un jugement ayant force de chose jugée portant kracht van gewijsde gegaan vonnis, veroordeeld zijn geweest tot een\ninterdiction d’exercer, personnellement ou par interposition de per- verbod om persoonlijk of door een tussenpersoon enig koopmansbe-\nsonne, toute activité commerciale; drijf uit te oefenen;"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-33c13974912b7010baa8df60","quote":"e) un extrait du casier judiciaire de la personne morale ou, à défaut, e) een uittreksel uit het strafregister van de rechtspersonen of, bij\nun document équivalent délivré par une autorité judiciaire ou admi- ontstentenis, een gelijkwaardig document afgeleverd door een gerech-\nnistrative de l’Etat membre de l’Espace économique européen ou de telijke of overheidsinstantie van de lidstaat van de Europese Economi-\nl’Etat dont les entreprises doivent, conformément à un accord interna- sche Ruimte of van de staat waarvan de ondernemingen ingevolge een\ntional, être traitées en Belgique de la même façon que les entreprises internationaal akkoord in België op dezelfde manier moeten worden\nbelges dans lequel le demandeur est établi;"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"Art. 5. § 1er. A l’exception des pièces contenant des données dont le Art. 5. § 1. Met uitzondering van de stukken die gegevens bevatten\nguichet d’entreprises qui introduit la demande d’enregistrement confirme waarvan het ondernemingsloket dat de aanvraag indient, bevestigt dat\nqu’elles sont déjà reprises dans la Banque-Carrefour des Entreprises ou ze reeds opgenomen zijn in de Kruispuntbank van Ondernemingen of\nd’autres bases de données de services publics accessibles pour ce in enige andere voor het loket toegankelijke gegevensbank van\nguichet, les pièces suivantes doivent, sous peine de non-recevabilité, openbare diensten, moeten bij de aanvraag, op straffe van niet-\nêtre jointes à la demande : ontvankelijkheid, de navolgende stukken worden gevoegd :"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-1d90a79dc6ea6073883c4dc6","quote":"1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,\nun autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een\nEtat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord\ntional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de\nbelges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-\nconformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van\nde l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die\ndoivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal\nBelgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de\nsocial, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-\nd’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die\nEuropese Economische Ruimte of in die staat hebben;"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-a2c384e0d588b4b090f12f96","quote":"§ 2. Lorsque le document exigé au § 1er, 1°, b, ou 2°, d et e, n’est pas § 2. Wanneer het overeenkomstig § 1, 1°, b, of 2°, d en e, gevraagde\ndélivré dans l’Etat membre ou l’Etat concerné, il peut être remplacé par document niet wordt uitgereikt in de betrokken lidstaat of Staat, kan\nune déclaration sous serment ou par une déclaration solennelle faite het worden vervangen door een verklaring onder eed of een plechtige\npar l’intéressé devant une autorité judiciaire ou administrative, un verklaring van de betrokkene vóór een gerechtelijke of overheidsinstan-\nnotaire ou un organisme professionnel qualifié de cet Etat membre ou tie, een notaris of een bevoegde beroepsorganisatie van die lidstaat of\nEtat. Staat."},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e9","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e10","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e11","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"A legal person that applied for registration as a contractor.","evidenceIds":["e1"]},"action":{"text":"Had to attach: a) a copy of the deed of incorporation as amended up to the date of the application, or of the coordinated articles of association; b) a document proving that the condition of art. 2, § 1, 1°, was met; c) a list of the names of the directors, managers and persons with power to bind the legal person; d) for each of those persons an extract from the criminal record or, failing that, an equivalent document of an authority of the state where they were established, showing that no final judgment had barred them from commercial activity; e) an extract from the criminal record of the legal person itself or, failing that, an equivalent document.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The condition of art. 2, § 1, 1°, for a legal person: formed under the law of Belgium, of another state of the European Economic Area or of a state whose enterprises must under an international agreement be treated like Belgian ones, and with its registered office, principal establishment or seat of management in the European Economic Area or in that state.","evidenceIds":["e6"]},{"text":"On pain of inadmissibility of the application.","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 5, § 2: if the criminal record document was not issued in the state concerned, a declaration under oath or a solemn declaration could replace it.","evidenceIds":["e7"]},{"text":"A document did not have to be attached if it contained data of which the enterprise counter that filed the application confirmed that they were already in the Crossroads Bank for Enterprises or in another public database accessible to the counter.","evidenceIds":["e5"]}],"timing":[{"text":"Historical: art. 5 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","The enterprise counter could ask for missing documents and set the period (lk-ff882596-407a-477e-9f85-2c5ba683ca3f).","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 29 December 2026 from lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97; this record states only the documents of a legal person (art. 5, § 1, 2°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 5 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."},"relationships":[{"type":"SPLIT_FROM","target":"lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97","evidenceIds":["e1"],"note":"Atomic successor: the documents of a legal person (art. 5, § 1, 2°)."}]}
```

## lk-2c91089f-1947-4be3-8667-51d588b2b992

- inputSha256: `575154fd3e5567d510ffe71a20426f8e32557c6f33cc2dc7b1361dda41c666a1`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-8eac12a61656e65e57edb4c5 (context), royal-decree-2007-12-27-gazette/p-a2c384e0d588b4b090f12f96 (cited), royal-decree-2007-12-27-gazette/p-36f7e321922ce8b07ca271f3 (context), royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context), royal-decree-2007-12-27-gazette/p-af73a8d18ab29068a106cf27 (cited), royal-decree-2007-12-27-gazette/p-33c13974912b7010baa8df60 (cited), royal-decree-2007-12-27-gazette/p-6dbd796f4e58768db2d5db8b (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c91089f-1947-4be3-8667-51d588b2b992","kind":"exception","title":"Historical (until 31 August 2012): a declaration under oath or a solemn declaration could replace a criminal record document that the state concerned did not issue, in an application for registration as a contractor (royal decree of 27 December 2007, art. 5, § 2)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-a2c384e0d588b4b090f12f96","quote":"§ 2. Lorsque le document exigé au § 1er, 1°, b, ou 2°, d et e, n’est pas § 2. Wanneer het overeenkomstig § 1, 1°, b, of 2°, d en e, gevraagde\ndélivré dans l’Etat membre ou l’Etat concerné, il peut être remplacé par document niet wordt uitgereikt in de betrokken lidstaat of Staat, kan\nune déclaration sous serment ou par une déclaration solennelle faite het worden vervangen door een verklaring onder eed of een plechtige\npar l’intéressé devant une autorité judiciaire ou administrative, un verklaring van de betrokkene vóór een gerechtelijke of overheidsinstan-\nnotaire ou un organisme professionnel qualifié de cet Etat membre ou tie, een notaris of een bevoegde beroepsorganisatie van die lidstaat of\nEtat. Staat."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"1° par les personnes physiques : 1° door natuurlijke personen :\ner\na) une attestation établissant que la condition fixée à l’article 2, § 1 , a) een bewijs waaruit blijkt dat de in artikel 2, § 1, 1°, gestelde\n1° est remplie; voorwaarde vervuld is;\nb) un extrait du casier judiciaire, ou, à défaut, un document b) een uittreksel uit het strafregister of, bij ontstentenis, een gelijk-\néquivalent délivré par une autorité judiciaire ou administrative de waardig document afgeleverd door een gerechtelijke of overheids-\nl’Etat membre de l’Espace économique européen ou de l’Etat dont les instantie van de lidstaat van de Europese Economische Ruimte of van\nentreprises doivent, conformément à un accord international, être de staat waarvan de ondernemingen ingevolge een internationaal\ntraitées en Belgique de la même façon que les entreprises belges dans akkoord in België op dezelfde manier moeten worden behandeld als de\nlequel le demandeur est établi et dont il résulte qu’il n’a pas fait l’objet Belgische ondernemingen, waar de aanvrager gevestigd is en waaruit\nd’une condamnation prononcée par un jugement ayant force de chose blijkt dat hij niet, bij een in kracht van gewijsde gegaan vonnis,\njugée portant interdiction d’exercer, personnellement ou par interposi- veroordeeld is geweest tot een verbod om persoonlijk of door een\ntion de personne, toute activité commerciale; tussenpersoon enig koopmansbedrijf uit te oefenen;"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-33c13974912b7010baa8df60","quote":"d) pour chacune des personnes visées au c, un extrait du casier d) voor de ten name van de in c bedoelde personen, een uittreksel uit\njudiciaire ou, à défaut, un document équivalent délivré par une autorité het strafregister of, bij ontstentenis, een gelijkwaardig document\njudiciaire ou administrative de l’Etat dans lequel ces dernières sont afgeleverd door een gerechtelijke of overheidsinstantie van de Staat\nétablies et dont il résulte qu’elles n’ont pas fait l’objet d’une condam- waar die personen gevestigd zijn en waaruit blijkt dat zij niet, bij een in\nnation prononcée par un jugement ayant force de chose jugée portant kracht van gewijsde gegaan vonnis, veroordeeld zijn geweest tot een\ninterdiction d’exercer, personnellement ou par interposition de per- verbod om persoonlijk of door een tussenpersoon enig koopmansbe-\nsonne, toute activité commerciale; drijf uit te oefenen;"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-33c13974912b7010baa8df60","quote":"e) un extrait du casier judiciaire de la personne morale ou, à défaut, e) een uittreksel uit het strafregister van de rechtspersonen of, bij\nun document équivalent délivré par une autorité judiciaire ou admi- ontstentenis, een gelijkwaardig document afgeleverd door een gerech-\nnistrative de l’Etat membre de l’Espace économique européen ou de telijke of overheidsinstantie van de lidstaat van de Europese Economi-\nl’Etat dont les entreprises doivent, conformément à un accord interna- sche Ruimte of van de staat waarvan de ondernemingen ingevolge een\ntional, être traitées en Belgique de la même façon que les entreprises internationaal akkoord in België op dezelfde manier moeten worden\nbelges dans lequel le demandeur est établi;"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e6","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e7","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e8","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"An applicant for registration as a contractor, or another person whose criminal record document was required.","evidenceIds":["e1"]},"action":{"text":"Could replace the document by a declaration under oath or by a solemn declaration, made by the person concerned before a judicial or administrative authority, a notary or a qualified professional body of the state concerned.","evidenceIds":["e1"]},"conditions":[{"text":"Only for the documents of § 1, 1°, b, and 2°, d and e, that is the criminal record documents of a natural person, of the directors, managers and persons with power to bind a legal person, and of the legal person itself.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Only if the state concerned did not issue the document.","evidenceIds":["e1"]}],"timing":[{"text":"Historical: art. 5 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","The enterprise counter could ask for missing documents and set the period (lk-ff882596-407a-477e-9f85-2c5ba683ca3f).","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 29 December 2026 from lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97; this record states only the replacement of criminal record documents (art. 5, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 5 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."},"relationships":[{"type":"SPLIT_FROM","target":"lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97","evidenceIds":["e1"],"note":"Atomic successor: the replacement of criminal record documents (art. 5, § 2)."}]}
```

## lk-327f46a0-c219-40a8-8c84-c0351192c6f3

- inputSha256: `bdbd0eb8c0f7451c31ffe2f76f113505ed60eaffab7a5cbee6932aab27869241`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-33c13974912b7010baa8df60 (context), royal-decree-2007-12-27-gazette/p-6dbd796f4e58768db2d5db8b (cited), royal-decree-2007-12-27-gazette/p-b04df1aafecf56af98f92134 (context), royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context), royal-decree-2007-12-27-gazette/p-af73a8d18ab29068a106cf27 (cited), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-327f46a0-c219-40a8-8c84-c0351192c6f3","kind":"obligation","title":"Historical (until 31 August 2012): copy of the entry in the professional register from every applicant, and two proofs from an applicant who was an employer, with an application for registration as a contractor (royal decree of 27 December 2007, art. 5, § 1, 3° and 4°)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-6dbd796f4e58768db2d5db8b","quote":"3° par chaque demandeur : une copie de l’inscription au registre 3° door iedere aanvrager : een afschrift van de inschrijving in het\nprofessionnel dans les conditions prévues par la législation du pays où beroepsregister volgens de eisen van de wetgeving van het land waar\nil est établi; hij gevestigd is;"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-6dbd796f4e58768db2d5db8b","quote":"4° par le demandeur-employeur : 4° door de aanvrager-werkgever :\na) une attestation certifiant son inscription en tant qu’employeur a) een bewijs van de inschrijving als werkgever bij de bevoegde\nauprès de l’autorité compétente, suivant les prescriptions de la overheid volgens de eisen van de wetgeving van het land waar hij\nlégislation du pays où il est établi; gevestigd is;\nb) une attestation certifiant son affiliation à un organisme d’assuran- b) een bewijs van aansluiting bij een verzekeringsorganisme voor de\nces sur la responsabilité de l’employeur en matière d’accidents de aansprakelijkheid van de werkgever inzake arbeidsongevallen;\ntravail;"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"Art. 5. § 1er. A l’exception des pièces contenant des données dont le Art. 5. § 1. Met uitzondering van de stukken die gegevens bevatten\nguichet d’entreprises qui introduit la demande d’enregistrement confirme waarvan het ondernemingsloket dat de aanvraag indient, bevestigt dat\nqu’elles sont déjà reprises dans la Banque-Carrefour des Entreprises ou ze reeds opgenomen zijn in de Kruispuntbank van Ondernemingen of\nd’autres bases de données de services publics accessibles pour ce in enige andere voor het loket toegankelijke gegevensbank van\nguichet, les pièces suivantes doivent, sous peine de non-recevabilité, openbare diensten, moeten bij de aanvraag, op straffe van niet-\nêtre jointes à la demande : ontvankelijkheid, de navolgende stukken worden gevoegd :"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e5","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e6","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e7","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"Every applicant for registration as a contractor; for the proofs of point 4° only an applicant who was an employer.","evidenceIds":["e1","e2"]},"action":{"text":"Every applicant had to attach a copy of the entry in the professional register as required by the law of the country of establishment (3°). An applicant who was an employer also had to attach proof of registration as an employer with the competent authority under the law of the country of establishment, and proof of affiliation with an insurer for the employer's liability for accidents at work (4°).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"On pain of inadmissibility of the application.","evidenceIds":["e3"]}],"exceptions":[{"text":"A document did not have to be attached if it contained data of which the enterprise counter that filed the application confirmed that they were already in the Crossroads Bank for Enterprises or in another public database accessible to the counter.","evidenceIds":["e3"]}],"timing":[{"text":"Historical: art. 5 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","The enterprise counter could ask for missing documents and set the period (lk-ff882596-407a-477e-9f85-2c5ba683ca3f).","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 29 December 2026 from lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97; this record states only the professional register of every applicant and the proofs of an employer (art. 5, § 1, 3° and 4°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 5 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."},"relationships":[{"type":"SPLIT_FROM","target":"lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97","evidenceIds":["e1"],"note":"Atomic successor: the professional register of every applicant and the proofs of an employer (art. 5, § 1, 3° and 4°)."}]}
```

## lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa

- inputSha256: `cd9dc5d1e11db1a5b5da008c7ce52317399ca6334925f2ff9582f69689a8db5a`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (cited), constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (cited), constructiv-statutes-cao-2016/p-0bc241575d9fb22fe64f77c7 (context), constructiv-statutes-cao-2016/p-2604ffbd347a3f34a0b33579 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa","kind":"deadline","title":"Constructiv: the board presents an annual report with the annual accounts to the joint committee for construction within six months after the financial year (statutes, art. 19, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a62d7939690b0942b74c087a","quote":"De raad van bestuur legt ten laatste zes maanden Au plus tard 6 mois après la fin de l'année\nna het einde van het boekjaar een jaarverslag met comptable, le conseil d'administration dépose un\ninbegrip van de jaarrekening voor aan het Paritair rapport annuel incluant les comptes annuels devant\nComité voor het bouwbedrijf. la Commission paritaire de la construction."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2999446db74927468ba49ef2","quote":"Artikel19 - Bevoegdheden van de raad van"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"}],"actor":{"text":"The board of directors of Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"Presents an annual report, including the annual accounts, to the joint committee for the construction industry.","evidenceIds":["e1"]},"timing":[{"text":"At the latest six months after the end of the financial year.","evidenceIds":["e1"]},{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Six months.","evidenceIds":["e1"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","Internal governance of the sector fund Constructiv. It places no duty on a construction company.","The archive index labels this passage as art. 18. In the document itself the paragraph stands under the heading of art. 19 (powers of the board).","Split on 29 December 2026 from lk-6f01be40-3fd2-43b2-96db-1c0e479338fe; this record states only the annual report with the annual accounts (art. 19, § 1, second paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","evidenceIds":["e1"],"note":"Atomic successor: the annual report with the annual accounts (art. 19, § 1, second paragraph)."}]}
```

## lk-61ad9763-27e3-46fd-a415-61baebb743cd

- inputSha256: `64949948200792ca950c014b53f12378a959146517ad639375d44746d1db2305`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-49959e7566ca8f49d9bbd226 (context), royal-decree-2007-12-27-gazette/p-95b9dd2baf6dec2ae331e522 (cited), royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (context), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (cited), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (cited), royal-decree-2007-12-27-gazette/p-599b4848b7d9479eb122ba17 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61ad9763-27e3-46fd-a415-61baebb743cd","kind":"reference","title":"Historical: the report to the King of 2007 on withholding from payments only where the co-contractor has social or tax debts, limited to the debt and to 35% or 15%","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"Le nouveau mécanisme mis en place trouve sa pierre angulaire dans Het nieuw opgezette mechanisme heeft als hoeksteen de verplichting\nl’obligation pour le commettant ou l’entrepreneur d’effectuer une voor de opdrachtgever of de aannemer om de inhouding slechts uit te\nretenue uniquement en cas d’existence de dettes sociales et/ou fiscales voeren in het geval van het bestaan van sociale en/of belastingschulden\ndans le chef de l’entrepreneur ou du sous-traitant cocontractant, la in hoofde van de aannemer of de onderaannemer medecontractant, en\nretenue étant limitée au montant de la dette avec un maximum de 35 % deze inhouding wordt beperkt tot het bedrag van de schuld met een\n(en matière de dettes sociales) ou de 15 % (en matière de dettes fiscales) maximum van 35 % (inzake sociale schulden) of 15 % (inzake fiscale\ndu montant dont le commettant ou l’entrepreneur est redevable. schulden) van het bedrag waarvan de opdrachtgever of de aannemer"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"L’obligation de faire ou non des retenues et la responsabilité solidaire De verplichting om al dan niet inhoudingen te verrichten en de\nen cas d’absence de retenues ont été modifiées suite à l’arrêt de la hoofdelijke aansprakelijkheid bij afwezigheid van inhoudingen zijn\nC.J.C.E. du 9 novembre 2006. gewijzigd ingevolge het arrest van het H.J.E.G. van 9 november 2006.\nLe critère de l’enregistrement n’intervient plus dans l’appréciation de Het criterium van de registratie heeft geen invloed meer op de\nl’obligation. beoordeling van de verplichting."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-01fb4e9221323c1c0ea5c5c8","quote":"Un projet de loi portant des dispositions diverses déposé au Een wetsontwerp houdende diverse bepalingen dat is neergelegd in\nparlement prévoit de suspendre l’obligation de retenues en matière de het parlement, bepaalt dat de verplichting tot inhouding inzake fiscale"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-189afc8ccc76624d88bdc10b","quote":"dettes fiscales durant un an, le temps de finaliser la banque de données schulden gedurende een jaar is opgeschort, zijnde de tijd die nodig is\nnécessaire à l’appréciation de l’existence ou non d’une dette fiscale. om de gegevensbank die noodzakelijk is om het al dan niet bestaan van\neen fiscale schuld te beoordelen, op punt te stellen."},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-95b9dd2baf6dec2ae331e522","quote":"66274 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"}],"actor":{"text":"The principal or contractor who paid a contractor or subcontractor, as described in the report to the King.","evidenceIds":["e1"]},"action":{"text":"According to the report, had to withhold only if the co-contracting contractor or subcontractor had social debts, tax debts or both. Registration as a contractor no longer played a part in that duty.","evidenceIds":["e2","e1"]},"conditions":[{"text":"The report announced a bill that would suspend the withholding for tax debts for one year, the time needed to complete the database of tax debts. The report does not show that the bill became law.","evidenceIds":["e3","e4"]}],"timing":[{"text":"The report was published with the decree on 31 December 2007 and describes the system as intended from 1 January 2008.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Withholding limited to the amount of the debt, with a maximum of 35% for social debts and 15% for tax debts of the amount that the principal or contractor owed.","evidenceIds":["e1"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The report to the King explains the decree and lays down no rule. The operative texts of 2008, art. 30bis of the Act of 27 June 1969 and arts. 400 to 408 of the Income Tax Code 1992 in the wording of that time, were not read and stay UNKNOWN.","Whether and until when the withholding for tax debts was suspended stays UNKNOWN.","Not a present payment rule. For present questions use art. 30bis, § 4, of the Act of 27 June 1969 and art. 55 of the recovery code. They set 35% and 15% of the amount owed excluding VAT, limited to the debts at the time of payment, with a certificate procedure for invoices of EUR 7,143.00 or more and an exception in art. 30bis, § 4, for certain employers not established in Belgium.","Split on 29 December 2026 from lk-808a60a3-1118-45db-b903-5757fb793623; this record states only what the report says on withholding on invoices.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Explanation of the system as intended in 2007. The present withholding duties stand in art. 30bis, § 4, of the Act of 27 June 1969 and in art. 55 of the recovery code."},"relationships":[{"type":"SPLIT_FROM","target":"lk-808a60a3-1118-45db-b903-5757fb793623","evidenceIds":["e2"],"note":"Atomic successor: what the report says on withholding on invoices."}]}
```

## lk-7652fffd-a599-469c-b382-fc7e7e444d9c

- inputSha256: `11ed3aecb36bc7260b2ebb22ef57472f62730b3ee635924e1e323164b01d9e3f`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-8cfaf4d326b64a8ab2249be1 (context), constructiv-statutes-cao-2016/p-ae7f7f5f33cf77491354c470 (cited), constructiv-statutes-cao-2016/p-f35ca299bec949dfb44e811c (context), constructiv-statutes-cao-2016/p-2604ffbd347a3f34a0b33579 (context), constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (cited), constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (context), constructiv-statutes-cao-2016/p-4e760f84d31eee6fec111c8f (context), constructiv-statutes-cao-2016/p-8712b4af1e41b5d595271098 (cited), constructiv-statutes-cao-2016/p-fb47622dbaaab64ba3b39fc7 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7652fffd-a599-469c-b382-fc7e7e444d9c","kind":"obligation","title":"Constructiv: the board draws up internal rules, approved by unanimous vote (statutes, arts. 19, § 4, and 20, § 6)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ae7f7f5f33cf77491354c470","quote":"§ 4. De raad van bestuur maakt een huishoudelijk § 4. Le conseil d'administration établit un règlement\nreglement op dat goedgekeurd moet worden d'ordre intérieur qui doit être approuvé selon les\nvolgens de regels bepaald in artikel 20 §6. règles fixées à l'article 20 §6."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2999446db74927468ba49ef2","quote":"Artikel19 - Bevoegdheden van de raad van"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ae7f7f5f33cf77491354c470","quote":"Het huishoudelijk reglement beschrijft de Le règlement d'ordre intérieur décrit les\nbevoegdheden van de bestuursorganen van compétences des organes de gestion de\nConstructiv, het dagelijks bestuur door de CEO en Constructiv, la gestion journalière exercée par le\nde directeurs-generaal en de rol en opdrachten van CEO et les directeurs généraux et le rôle et les\nde interne auditor. missions de l'auditeur interne."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-8712b4af1e41b5d595271098","quote":"§ 6. De beslissingen worden met eenparigheid van § 6. Les décisions sont prises à l'unanimité des\nstemmen genomen."},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e6","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"}],"actor":{"text":"The board of directors of Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"Draws up internal rules. They describe the powers of the management bodies, the daily management by the CEO and the directors-general, and the role and tasks of the internal auditor.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The internal rules must be approved under the rules of art. 20, § 6: decisions are taken by unanimous vote.","evidenceIds":["e1","e4"]}],"timing":[{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e5","e6"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","Internal governance of the sector fund Constructiv. It places no duty on a construction company.","The archive index labels this passage as art. 18. In the document itself the paragraph stands under the heading of art. 19 (powers of the board).","Split on 29 December 2026 from lk-6f01be40-3fd2-43b2-96db-1c0e479338fe; this record states only the internal rules (art. 19, § 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","evidenceIds":["e1"],"note":"Atomic successor: the internal rules (art. 19, § 4)."}]}
```

## lk-792fda42-011d-4e36-a83b-c628c5f914b9

- inputSha256: `e4079212e6c4330f540e9177b5b78975027402395f3c99423eb3779ae68486b8`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (cited), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (context), rsz-royal-decree-1969/p-81785aebd5657f284a4458bd (context), rsz-royal-decree-1969/p-a31b80c8576f1c54205383e2 (cited), rsz-royal-decree-1969/p-a4b2e4589ad8434ae82641f6 (context), social-security-act-1969/p-0d03a62e11b84cf0289c75f8 (context), social-security-act-1969/p-58cc8af3febf3c6524c54455 (cited), social-security-act-1969/p-a5d29f41a79dbbed065ad32a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-792fda42-011d-4e36-a83b-c628c5f914b9","kind":"obligation","title":"Dimona for occasional workers in horticulture, agriculture, funeral undertakings and agency work: start and end time per day (royal decree of 5 November 2002, art. 5bis, § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :\n1° het tijdstip van het begin van de prestatie;\n2° het tijdstip van het einde van de prestatie."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"In de zin van dit artikel wordt als gelegenheidsarbeider beschouwd :"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"de handarbeider tewerkgesteld gedurende maximaal [16 100 dagen]16 per kalenderjaar, tenzij de tewerkstelling bestaat uit het aanplanten en onderhouden van parken en tuinen;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"de handarbeider tewerkgesteld aan werken op de eigen gronden van de werkgever of de gebruiker van diensten, gedurende maximaal [16 50 dagen]16 per kalenderjaar;"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"3° wat de handarbeiders betreft die onder het Paritair Comité voor de uitzendarbeid ressorteren"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"bij een gebruiker die onder het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van het aanplanten en onderhouden van parken en tuinen ressorteert en de handarbeider tewerkgesteld aan werken op de eigen gronden van de gebruiker die onder het Paritair Comité voor de landbouw ressorteert, gedurende maximaal [16 50 dagen]16 per kalenderjaar;"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-58cc8af3febf3c6524c54455","quote":"Worden in de zin van dit artikel als gelegenheidswerknemers beschouwd : de werknemers die in de sector van de begrafenisondernemingen ter gelegenheid van een overlijden, occasioneel in dienst genomen worden en verbonden zijn door een arbeidsovereenkomst van bepaalde duur of voor een duidelijk omschreven werk. Het gaat daarbij uitsluitend om de werknemers die :"},{"id":"e9","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren."},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :\n1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;\n2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok."},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>"},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"An employer under the joint committee for horticulture, for agriculture, for funeral undertakings or for agency work, for the occasional workers whom it employs.","evidenceIds":["e1"]},"action":{"text":"Declares per day, at the same time as the data of art. 4, the time at which the work starts and the time at which it ends.","evidenceIds":["e1"]},"conditions":[{"text":"The worker must be an occasional worker within the meaning of art. 5bis, § 1. That paragraph refers to art. 2/4 of the Act of 27 June 1969 and to arts. 8bis and 31ter, first paragraph, of the royal decree of 28 November 1969.","evidenceIds":["e2"]},{"text":"Art. 8bis covers manual workers. Horticulture: up to 100 days per calendar year, not for laying out and maintaining parks and gardens. Agriculture: work on the own land of the employer or user, up to 50 days per calendar year. Agency workers: with a user in horticulture (up to 100 days, same exclusion) or, on the own land of the user, in agriculture (up to 50 days). Art. 8bis has further rules, among others for mushroom growing and, until 31 December 2026, for animal breeding.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"Art. 2/4 covers workers taken on occasionally by a funeral undertaking on the occasion of a death, with a contract for a fixed term or for clearly defined work, and only for the tasks that the article lists.","evidenceIds":["e8"]}],"exceptions":[{"text":"The King may extend or restrict art. 5bis to occasional workers and their employers in sectors that he specifies, only by a decree deliberated in the Council of Ministers (§ 4).","evidenceIds":["e9"]},{"text":"Agency work with a user in the hotel sector has its own rule in § 3.","evidenceIds":["e10"]}],"timing":[{"text":"Per day, together with the data of art. 4. Art. 5bis applies from 1 July 2007. The joint committee for funeral undertakings, the reference to art. 2/4 and § 4 were added from 1 April 2019.","evidenceIds":["e1","e11","e12"]}],"limitations":["Read from the Justel consolidated text of the royal decree of 5 November 2002 in the archive copy of December 2026. Whether the King used the power of § 4 stays UNKNOWN. The instructions and the technical specifications of the National Social Security Office for Dimona were not read.","Construction (PC 124) is not among the sectors named in the article, so it places no duty on a PC 124 employer for its own construction workers. Never report a Dimona as accepted without the positive confirmation of the institution.","Art. 2/4 names only workers of employers under the joint committee for funeral undertakings. The conditions of art. 8bis are summarised as in the archived consolidation; its full rules on numbers of days and on mushroom growing and animal breeding are not stated here.","Split on 29 December 2026 from lk-1533ed81-cab7-43d6-82eb-049ba1443ba9; this record states only the daily start and end time under art. 5bis, § 2 (horticulture, agriculture, funeral undertakings and agency work).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1533ed81-cab7-43d6-82eb-049ba1443ba9","evidenceIds":["e1"],"note":"Atomic successor: the daily start and end time under art. 5bis, § 2 (horticulture, agriculture, funeral undertakings and agency work)."}]}
```

## lk-7a540b78-0841-412c-868b-6131b7c4fa19

- inputSha256: `c6f1a64b51d0004302d4e07990d487bc16f64404c6914a512cb88e2f3eb6474a`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (cited), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (context), rsz-royal-decree-1969/p-c3838846774bf0249ff59135 (context), rsz-royal-decree-1969/p-8995a7bce270b7d6df18d9f5 (cited), rsz-royal-decree-1969/p-aa6341f32d1482045762955d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7a540b78-0841-412c-868b-6131b7c4fa19","kind":"obligation","title":"Dimona for occasional workers in the hotel sector: start and end time, or only the start time for a day block; an agency also states the user's enterprise number and joint committee (royal decree of 5 November 2002, art. 5bis, § 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :\n1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;\n2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-8995a7bce270b7d6df18d9f5","quote":"Een werknemer die wordt tewerkgesteld bij een werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het Hotelbedrijf wordt, voor de toepassing van dit artikel, beschouwd als een gelegenheidswerknemer indien de werkgever en de werknemer een arbeidsovereenkomst van bepaalde duur of voor een duidelijk omschreven werk sluiten van maximaal 2 opeenvolgende dagen."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>"},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"Een dagblok stemt overeen met prestaties van 6 uur en meer."}],"actor":{"text":"An employer under the joint committee for the hotel sector, or under the joint committee for agency work if the user is under the joint committee for the hotel sector, for the occasional workers within the meaning of art. 31ter of the royal decree of 28 November 1969 whom it employs.","evidenceIds":["e1"]},"action":{"text":"Declares per day, at the same time as the data of art. 4, either the start time and the end time of the work, or only the start time in the case of a day block.","evidenceIds":["e1"]},"conditions":[{"text":"The worker is an occasional worker only if employer and worker conclude a contract for a fixed term or for clearly defined work of at most two consecutive days (art. 31ter, first paragraph).","evidenceIds":["e2"]},{"text":"An agency that employs occasional workers with a hotel-sector user must also state the enterprise number and the joint committee of the user.","evidenceIds":["e3"]}],"exceptions":[{"text":"The King may extend or restrict art. 5bis to occasional workers and their employers in sectors that he specifies, only by a decree deliberated in the Council of Ministers (§ 4).","evidenceIds":["e4"]}],"timing":[{"text":"Per day, together with the data of art. 4. Art. 5bis applies from 1 July 2007; the present § 3 applies from 1 October 2013.","evidenceIds":["e1","e5","e6"]}],"quantities":[{"text":"A day block corresponds to work of 6 hours and more.","evidenceIds":["e7"]}],"limitations":["Read from the Justel consolidated text of the royal decree of 5 November 2002 in the archive copy of December 2026. Whether the King used the power of § 4 stays UNKNOWN. The instructions and the technical specifications of the National Social Security Office for Dimona were not read.","Construction (PC 124) is not among the sectors named in the article, so it places no duty on a PC 124 employer for its own construction workers. Never report a Dimona as accepted without the positive confirmation of the institution.","The day block is a form of declaration. How contributions are calculated on it (art. 31ter) and the limits of 50 and 200 days are not stated here.","Split on 29 December 2026 from lk-1533ed81-cab7-43d6-82eb-049ba1443ba9; this record states only the hotel-sector data under art. 5bis, § 3, with the day block and the data on the user.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1533ed81-cab7-43d6-82eb-049ba1443ba9","evidenceIds":["e1"],"note":"Atomic successor: the hotel-sector data under art. 5bis, § 3, with the day block and the data on the user."}]}
```

## lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec

- inputSha256: `f7c9ed3540ec9ffe4885b5a5a632e5cd60fdf0e03cc5e07b792c5944283c5d5e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3e2f212336cc5af7e07b22e (context), flemish-vlarem-ii-1995/p-d19519476fa43ea7b7859d92 (cited), flemish-vlarem-ii-1995/p-14f68a05ebbfc4eda9101c12 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-24292b5f03511cb97089a07d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9b3fbbe5cbf3bdf1f9459557 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d068d903097e2479e2759400 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec","kind":"exception","title":"VLAREM II, art. 5.2.4.1.9, § 6: building material with bound asbestos on a category 1 landfill whose conditions for fitting-out and finishing the permit may relax; the category 3 conditions always apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;\n6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;\n8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d19519476fa43ea7b7859d92","versionStart":"2019-10-01","quote":"als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9b3fbbe5cbf3bdf1f9459557","versionStart":"2019-10-01","quote":"§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort"}],"actor":{"text":"The operator of a landfill, or part of a landfill, that receives waste consisting of building material in which asbestos fibres are present in bound form.","evidenceIds":["e1"]},"action":{"text":"May have that waste deposited on a landfill or part of a landfill that meets the provisions for category 1 landfills. The environmental permit for the operation may relax the conditions for fitting-out and finishing, including the financial security (arts. 5.2.4.3.3, 5.2.4.5.2 and 5.2.4.7.1).","evidenceIds":["e1"]},"conditions":[{"text":"The conditions for fitting-out and finishing of category 3 landfills must be met in every case.","evidenceIds":["e2"]},{"text":"The waste contains no hazardous substances other than bound asbestos: asbestos cement such as roof slates, corrugated sheets and pipes, or other building material in which asbestos is present in bound form.","evidenceIds":["e3"]},{"text":"The waste meets the category 3 criteria of art. 5.2.4.1.7, § 4. Asbestos cement is acceptable without tests as meant in art. 5.2.4.1.7, § 3. Other material containing asbestos must go through the procedure of point A of the subsection to determine whether it meets those criteria.","evidenceIds":["e4"]},{"text":"The landfill accepts only building material containing asbestos. A separate cell is also allowed if it is sufficiently isolated.","evidenceIds":["e5"]},{"text":"The deposit area is covered with suitable material every day and before each compaction, and is sprinkled regularly if the waste is not packed. For the daily cover suitable inert waste is preferred; if it is not available, soil materials are used. The work plan sets the use of waste as cover.","evidenceIds":["e6"]},{"text":"The landfill or cell is finally covered completely, and no work that can release fibres, such as drilling holes, is done on it.","evidenceIds":["e7"]},{"text":"After closure a plan of the site is kept that shows where asbestos waste was deposited, and suitable measures limit the possible use of the site so that people do not come into contact with the waste.","evidenceIds":["e8"]}],"exceptions":[{"text":"Plastic packaging: by way of exception to the ban on depositing plastics used in construction on a landfill for inert waste, both asbestos cement and other building material containing asbestos may be accepted in plastic packaging. The packaging must allow an easy check of the contents.","evidenceIds":["e9"]}],"timing":[{"text":"The article version applies from 1 October 2019 and is still shown in the archived copy of the Codex of 13 December 2026.","evidenceIds":["e1","e10"]}],"limitations":["Read from the archived Codex text of VLAREM II, version marked as in force from 1 October 2019. The archived copy of 13 December 2026 shows the same article version. The authentic Gazette text was not read.","A rule on what a landfill may accept and how its operator runs it. It gives a contractor no right to have the waste accepted, and it sets no rule on removal, packing or transport by the contractor.","The limit values of art. 5.2.4.1.7, § 4, the procedure of point A and the category 1 and 3 conditions for fitting-out and finishing are not restated here.","Split on 29 December 2026 from lk-19502389-9964-4096-aa79-87a759e5f83c; this record states only the route of § 6, for building material with bound asbestos under relaxed category 1 conditions.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-19502389-9964-4096-aa79-87a759e5f83c","evidenceIds":["e1"],"note":"Atomic successor: the route of § 6, for building material with bound asbestos under relaxed category 1 conditions."}]}
```

## lk-8cff0119-5622-4d09-a410-c9bcf904ebf4

- inputSha256: `72412ed14e9aab1f4644a5c579562f7f4edb619f43c482c7d01a985552d6da93`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-516f81b37479cb85a29547f7 (context), constructiv-statutes-cao-2016/p-4e760f84d31eee6fec111c8f (cited), constructiv-statutes-cao-2016/p-8712b4af1e41b5d595271098 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cff0119-5622-4d09-a410-c9bcf904ebf4","kind":"exception","title":"Constructiv: a director may be represented at a board meeting by another director with a written proxy, given to the chair at the start of the meeting at the latest (statutes, art. 20, § 5)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4e760f84d31eee6fec111c8f","quote":"§ 5. Elke bestuurder mag zich voor een vergadering § 5. Chaque administrateur peut se faire\nvan de raad van bestuur laten vertegenwoordigen représenter par un autre administrateur. A cet effet,\ndoor een andere bestuurder. Daartoe moet een une procuration écrite valable doit être fournie au\ngeldige schriftelijke volmacht bezorgd worden aan"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4e760f84d31eee6fec111c8f","quote":"de voorzitter van de vergadering ten laatste bij het réunion. Les procurations peuvent être\nbegin van de vergadering. De volmachten mogen communiquées par courrier ou par voie\nper post of elektronisch gegeven worden."},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"}],"actor":{"text":"A director of Constructiv.","evidenceIds":["e1"]},"action":{"text":"May be represented at a meeting of the board of directors by another director.","evidenceIds":["e1"]},"conditions":[{"text":"A valid written proxy must be given to the chair of the meeting. Proxies may be given by post or electronically.","evidenceIds":["e1","e2"]}],"timing":[{"text":"At the latest at the start of the meeting.","evidenceIds":["e2"]},{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e3","e4"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","Internal governance of the sector fund Constructiv. It places no duty on a construction company.","Split on 29 December 2026 from lk-6f01be40-3fd2-43b2-96db-1c0e479338fe; this record states only the proxy between directors for a board meeting (art. 20, § 5).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","evidenceIds":["e1"],"note":"Atomic successor: the proxy between directors for a board meeting (art. 20, § 5)."}]}
```

## lk-a8b9c286-03a5-4977-850d-16c48b4952c5

- inputSha256: `4c9db0be0ba272572c5df98aa395dd0bee58f2af1471a610a552557d1cfc2518`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-33c13974912b7010baa8df60 (context), royal-decree-2007-12-27-gazette/p-6dbd796f4e58768db2d5db8b (cited), royal-decree-2007-12-27-gazette/p-b04df1aafecf56af98f92134 (cited), royal-decree-2007-12-27-gazette/p-8eac12a61656e65e57edb4c5 (context), royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context), royal-decree-2007-12-27-gazette/p-af73a8d18ab29068a106cf27 (cited), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8b9c286-03a5-4977-850d-16c48b4952c5","kind":"obligation","title":"Historical (until 31 August 2012): proof of recognition from recognised social economy enterprises and recognised construction temporary-work agencies, with an application for registration as a contractor (royal decree of 27 December 2007, art. 5, § 1, 6° and 8°)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-6dbd796f4e58768db2d5db8b","quote":"6° par les entreprises d’économie sociale agréées : la preuve de leur 6° door erkende sociale economie-ondernemingen : het bewijs van\nagrément par les instances compétentes; hun erkenning door de bevoegde instanties;"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b04df1aafecf56af98f92134","quote":"8° par les agences d’intérim construction agréées : la preuve de leur 8° door de uitzendkantoren erkend voor activiteiten in de bouwsec-\nagrément par les instances compétentes. tor : het bewijs van hun erkenning door de bevoegde instanties."},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"Art. 5. § 1er. A l’exception des pièces contenant des données dont le Art. 5. § 1. Met uitzondering van de stukken die gegevens bevatten\nguichet d’entreprises qui introduit la demande d’enregistrement confirme waarvan het ondernemingsloket dat de aanvraag indient, bevestigt dat\nqu’elles sont déjà reprises dans la Banque-Carrefour des Entreprises ou ze reeds opgenomen zijn in de Kruispuntbank van Ondernemingen of\nd’autres bases de données de services publics accessibles pour ce in enige andere voor het loket toegankelijke gegevensbank van\nguichet, les pièces suivantes doivent, sous peine de non-recevabilité, openbare diensten, moeten bij de aanvraag, op straffe van niet-\nêtre jointes à la demande : ontvankelijkheid, de navolgende stukken worden gevoegd :"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e5","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e6","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e7","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"A recognised social economy enterprise, or a temporary-work agency recognised for construction, that applied for registration as a contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Had to attach the proof of its recognition by the competent bodies.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"On pain of inadmissibility of the application.","evidenceIds":["e3"]}],"exceptions":[{"text":"A document did not have to be attached if it contained data of which the enterprise counter that filed the application confirmed that they were already in the Crossroads Bank for Enterprises or in another public database accessible to the counter.","evidenceIds":["e3"]}],"timing":[{"text":"Historical: art. 5 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","The enterprise counter could ask for missing documents and set the period (lk-ff882596-407a-477e-9f85-2c5ba683ca3f).","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 29 December 2026 from lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97; this record states only the proof of recognition of social economy enterprises and construction temporary-work agencies (art. 5, § 1, 6° and 8°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 5 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."},"relationships":[{"type":"SPLIT_FROM","target":"lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97","evidenceIds":["e1"],"note":"Atomic successor: the proof of recognition of social economy enterprises and construction temporary-work agencies (art. 5, § 1, 6° and 8°)."}]}
```

## lk-b04b649a-3e7c-4406-9146-eb99191ca6db

- inputSha256: `c65be2909f7f087347390f469e1d6f47553a2e24ae9e8029207f159c9536842a`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-33c13974912b7010baa8df60 (context), royal-decree-2007-12-27-gazette/p-6dbd796f4e58768db2d5db8b (cited), royal-decree-2007-12-27-gazette/p-b04df1aafecf56af98f92134 (cited), royal-decree-2007-12-27-gazette/p-8eac12a61656e65e57edb4c5 (context), royal-decree-2007-12-27-gazette/p-1e042a3fb934e2d5665145cc (context), royal-decree-2007-12-27-gazette/p-4c9f2d89aa0822ffe7376690 (cited), royal-decree-2007-12-27-gazette/p-1970196a4b92568123f0d381 (context), royal-decree-2007-12-27-gazette/p-ba125c8a346a8813a4c243da (context), royal-decree-2007-12-27-gazette/p-af73a8d18ab29068a106cf27 (cited), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b04b649a-3e7c-4406-9146-eb99191ca6db","kind":"obligation","title":"Historical (until 31 August 2012): attestations on tax, social contributions and VAT from an applicant without a seat in Belgium, with an application for registration as a contractor (royal decree of 27 December 2007, art. 5, § 1, 5° and 7°)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-6dbd796f4e58768db2d5db8b","quote":"5° par le demandeur visé à l’article 2, § 5, des attestations délivrées 5° door de in artikel 2, § 5, bedoelde aanvrager : attesten afgeleverd\npar l’autorité compétente de l’Etat membre de l’Espace économique door de bevoegde overheid van de lidstaat van de Europese Economi-\neuropéen ou de l’Etat dont les entreprises doivent, conformément à un sche Ruimte of van een staat waarvan de ondernemingen ingevolge een\naccord international, être traitées en Belgique de la même façon que les internationaal akkoord in België op dezelfde manier moeten worden\nentreprises belges dans lequel il est établi et certifiant qu’il n’est pas behandeld als de Belgische ondernemingen, waar hij gevestigd is en\nredevable d’arriérés d’impôts ou de cotisations sociales dans cet Etat waaruit blijkt dat hij in die lidstaat geen achterstallige belastingen of\nmembre; sociale bijdragen verschuldigd is;"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b04df1aafecf56af98f92134","quote":"7° par le demandeur visé à l’article 2, § 5, qui ne dispose pas d’un 7° door de in artikel 2, § 5, vermelde aanvrager die niet beschikt over\nnuméro d’entreprise attribué par la Banque-Carrefour des Entreprises een identificatienummer toegekend door de Kruispuntbank van Onder-\nqui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de\najoutée : une attestation d’assujettissement à la taxe sur la valeur toegevoegde waarde is geactiveerd : een attest afgeleverd door de\najoutée délivrée par l’administration fiscale de l’Etat membre de fiscale administratie van de lidstaat van de Europese Economische\nl’Espace économique européen ou de l’Etat dont les entreprises doivent, Ruimte of van een staat waarvan de ondernemingen ingevolge een\nconformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden\nmême façon que les entreprises belges dans lequel il est établi et behandeld als de Belgische ondernemingen, waar hij is gevestigd,\nreprenant son numéro d’identification à cette taxe;"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-4c9f2d89aa0822ffe7376690","quote":"§ 5. Le demandeur qui n’a pas en Belgique son domicile, son siège § 5. De aanvrager die zijn woonplaats, zijn maatschappelijke zetel,\nsocial, son principal établissement ou son siège de direction ou zijn voornaamste inrichting of zijn zetel van bestuur of beheer niet in\nd’administration, doit élire domicile en Belgique pour autant qu’il n’ait België heeft, moet in België woonplaats kiezen voorzover hij geen\npas mandaté un guichet d’entreprises visé à l’article 2, 7°, de la loi du mandaat heeft verleend aan een ondernemingsloket als bedoeld in"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-af73a8d18ab29068a106cf27","quote":"Art. 5. § 1er. A l’exception des pièces contenant des données dont le Art. 5. § 1. Met uitzondering van de stukken die gegevens bevatten\nguichet d’entreprises qui introduit la demande d’enregistrement confirme waarvan het ondernemingsloket dat de aanvraag indient, bevestigt dat\nqu’elles sont déjà reprises dans la Banque-Carrefour des Entreprises ou ze reeds opgenomen zijn in de Kruispuntbank van Ondernemingen of\nd’autres bases de données de services publics accessibles pour ce in enige andere voor het loket toegankelijke gegevensbank van\nguichet, les pièces suivantes doivent, sous peine de non-recevabilité, openbare diensten, moeten bij de aanvraag, op straffe van niet-\nêtre jointes à la demande : ontvankelijkheid, de navolgende stukken worden gevoegd :"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e6","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e7","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e8","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die\nqui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend\nla date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als\nà l’article 9, § 1er, dernier alinéa."}],"actor":{"text":"An applicant for registration under art. 2, § 5, that is one without a domicile, registered office, principal establishment or seat of management in Belgium.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Had to attach attestations of the competent authority of the state of establishment that no arrears of tax or social contributions were owed in that state (5°). An applicant without an enterprise number activated as a VAT identification number also had to attach an attestation of the tax administration of that state on its status as a taxable person, with its VAT identification number (7°).","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The state of establishment was a state of the European Economic Area or a state whose enterprises must under an international agreement be treated in Belgium like Belgian enterprises.","evidenceIds":["e1","e2"]},{"text":"On pain of inadmissibility of the application.","evidenceIds":["e4"]}],"exceptions":[{"text":"A document did not have to be attached if it contained data of which the enterprise counter that filed the application confirmed that they were already in the Crossroads Bank for Enterprises or in another public database accessible to the counter.","evidenceIds":["e4"]}],"timing":[{"text":"Historical: art. 5 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e5","e6","e7","e8"]},{"text":"The rules for applicants under art. 2, § 5, applied only to applications filed from the creation of the central registration commission (art. 43).","evidenceIds":["e9"]}],"limitations":["The date on which the central registration commission was created was not found and stays UNKNOWN.","Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","The enterprise counter could ask for missing documents and set the period (lk-ff882596-407a-477e-9f85-2c5ba683ca3f).","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 29 December 2026 from lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97; this record states only the attestations of an applicant without a seat in Belgium (art. 5, § 1, 5° and 7°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 5 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."},"relationships":[{"type":"SPLIT_FROM","target":"lk-b8f4f1dd-1473-4992-8a03-fc57f4b2ae97","evidenceIds":["e1"],"note":"Atomic successor: the attestations of an applicant without a seat in Belgium (art. 5, § 1, 5° and 7°)."}]}
```

## lk-bdb7ad54-7818-4532-ab1c-34e6171641c1

- inputSha256: `59fce8a3c84375f823fb657f1ab9b0382609eca42431a30f6dfb3748fa8e675c`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (context), constructiv-statutes-cao-2016/p-0bc241575d9fb22fe64f77c7 (cited), constructiv-statutes-cao-2016/p-0840674d6d8bc128d2805534 (context), constructiv-statutes-cao-2016/p-2604ffbd347a3f34a0b33579 (context), constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (cited), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bdb7ad54-7818-4532-ab1c-34e6171641c1","kind":"definition","title":"Constructiv: the board is competent for general policy, except for acts expressly reserved to the joint committee (statutes, art. 19, § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-0bc241575d9fb22fe64f77c7","quote":"§ 2. De raad van bestuur is bevoegd voor het § 2. Le conseil d'administration est compétent pour\nalgemeen beleid van Constructiv en kan alle la gestion générale de Constructivet peut poser\nhandelingen stellen die nodig of dienstig zijn voor tous les actes nécessaires ou utiles à la réalisation\nde verwezenlijking van het doel van Constructiv, de l'objet de Constructiv, à l'exception de ceux\nmet uitzondering van deze die uitdrukkelijk réservés expressément par la loi ou les présents\nvoorbehouden zijn bij wet of door deze statuten aan statuts à la Commission paritaire de la construction.\nhet Paritair Comité voor het bouwbedrijf."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2999446db74927468ba49ef2","quote":"Artikel19 - Bevoegdheden van de raad van"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"}],"actor":{"text":"The board of directors of Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"Is competent for the general policy of Constructiv and may perform all acts necessary or useful to achieve its purpose.","evidenceIds":["e1"]},"exceptions":[{"text":"Not the acts that the law or the statutes expressly reserve to the joint committee for the construction industry.","evidenceIds":["e1"]}],"timing":[{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e3","e4"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","Internal governance of the sector fund Constructiv. It places no duty on a construction company.","The archive index labels this passage as art. 18. In the document itself the paragraph stands under the heading of art. 19 (powers of the board).","Delegation and special powers under other paragraphs of art. 19 are not stated here.","Split on 29 December 2026 from lk-6f01be40-3fd2-43b2-96db-1c0e479338fe; this record states only the powers of the board for general policy (art. 19, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","evidenceIds":["e1"],"note":"Atomic successor: the powers of the board for general policy (art. 19, § 2)."}]}
```

## lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2

- inputSha256: `1758a8aeee03a91bfcb58f1747b9635590b09fcb39fdfed11e6e26399c3827d8`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (cited), constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (cited), constructiv-statutes-cao-2016/p-0bc241575d9fb22fe64f77c7 (context), constructiv-statutes-cao-2016/p-2604ffbd347a3f34a0b33579 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2","kind":"obligation","title":"Constructiv: the board carries out the directives of the joint committee for construction and answers to it (statutes, art. 19, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a62d7939690b0942b74c087a","quote":"§ 1. De raad van bestuur is belast met de uitvoering § 1. Le conseil d'administration est chargé de\nvan de richtlijnen van het Paritair Comité voor het l'exécution des directives de la Commission\nbouwbedrijf en is verantwoordelijk voor zijn paritaire de la construction et est responsable de\nactiviteiten tegenover deze laatste. son activité vis-à-vis de cette dernière."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2999446db74927468ba49ef2","quote":"Artikel19 - Bevoegdheden van de raad van"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"}],"actor":{"text":"The board of directors of Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"Is charged with carrying out the directives of the joint committee for the construction industry and is responsible to that committee for its activity.","evidenceIds":["e1"]},"timing":[{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e3","e4"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","Internal governance of the sector fund Constructiv. It places no duty on a construction company.","The archive index labels this passage as art. 18. In the document itself the paragraph stands under the heading of art. 19 (powers of the board).","Split on 29 December 2026 from lk-6f01be40-3fd2-43b2-96db-1c0e479338fe; this record states only the execution of the directives and the responsibility towards the joint committee (art. 19, § 1, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","evidenceIds":["e1"],"note":"Atomic successor: the execution of the directives and the responsibility towards the joint committee (art. 19, § 1, first paragraph)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2007-12-27-gazette p-ba125c8a346a8813a4c243da (context by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
Art. 4. Le modèle de la demande d’enregistrement est fixé par le Art. 4. Het model van de aanvraag tot registratie wordt vastgesteld
dirigeant de l’administration en charge de l’établissement et du door de leidinggevende ambtenaar van de administratie bevoegd voor
recouvrement des impôts sur les revenus. Elle est signée par le de vestiging en de invordering van de inkomstenbelastingen. De
demandeur ou par son mandataire légal ou statutaire. aanvraag wordt ondertekend door de aanvrager of door zijn wettelijke
of statutaire lasthebber.
```

### royal-decree-2007-12-27-gazette p-af73a8d18ab29068a106cf27 (cited by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
Art. 5. § 1er. A l’exception des pièces contenant des données dont le Art. 5. § 1. Met uitzondering van de stukken die gegevens bevatten
guichet d’entreprises qui introduit la demande d’enregistrement confirme waarvan het ondernemingsloket dat de aanvraag indient, bevestigt dat
qu’elles sont déjà reprises dans la Banque-Carrefour des Entreprises ou ze reeds opgenomen zijn in de Kruispuntbank van Ondernemingen of
d’autres bases de données de services publics accessibles pour ce in enige andere voor het loket toegankelijke gegevensbank van
guichet, les pièces suivantes doivent, sous peine de non-recevabilité, openbare diensten, moeten bij de aanvraag, op straffe van niet-
être jointes à la demande : ontvankelijkheid, de navolgende stukken worden gevoegd :
1° par les personnes physiques : 1° door natuurlijke personen :
er
a) une attestation établissant que la condition fixée à l’article 2, § 1 , a) een bewijs waaruit blijkt dat de in artikel 2, § 1, 1°, gestelde
1° est remplie; voorwaarde vervuld is;
b) un extrait du casier judiciaire, ou, à défaut, un document b) een uittreksel uit het strafregister of, bij ontstentenis, een gelijk-
équivalent délivré par une autorité judiciaire ou administrative de waardig document afgeleverd door een gerechtelijke of overheids-
l’Etat membre de l’Espace économique européen ou de l’Etat dont les instantie van de lidstaat van de Europese Economische Ruimte of van
entreprises doivent, conformément à un accord international, être de staat waarvan de ondernemingen ingevolge een internationaal
traitées en Belgique de la même façon que les entreprises belges dans akkoord in België op dezelfde manier moeten worden behandeld als de
lequel le demandeur est établi et dont il résulte qu’il n’a pas fait l’objet Belgische ondernemingen, waar de aanvrager gevestigd is en waaruit
d’une condamnation prononcée par un jugement ayant force de chose blijkt dat hij niet, bij een in kracht van gewijsde gegaan vonnis,
jugée portant interdiction d’exercer, personnellement ou par interposi- veroordeeld is geweest tot een verbod om persoonlijk of door een
tion de personne, toute activité commerciale; tussenpersoon enig koopmansbedrijf uit te oefenen;
2° par les personnes morales : 2° door rechtspersonen :
```

### royal-decree-2007-12-27-gazette p-33c13974912b7010baa8df60 (cited by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
a) une copie de l’acte de constitution tel que celui-ci a été modifié a) een afschrift van de oprichtingsakte zoals die tot op de datum van
jusqu’à la date de la demande ou une copie des statuts coordonnés; de aanvraag is gewijzigd of een afschrift van de gecoördineerde
statuten;
b) tout document établissant que la condition fixée à l’article 2, § 1er, b) enig document waaruit blijkt dat de in artikel 2, § 1, 1°, gestelde
1°, est remplie; voorwaarde vervuld is;
c) la liste nominative des administrateurs, gérants et personnes ayant c) een lijst met de namen van de bestuurders, de zaakvoerders en de
le pouvoir d’engager la personne morale; personen die bevoegd zijn om de rechtspersoon te verbinden;
d) pour chacune des personnes visées au c, un extrait du casier d) voor de ten name van de in c bedoelde personen, een uittreksel uit
judiciaire ou, à défaut, un document équivalent délivré par une autorité het strafregister of, bij ontstentenis, een gelijkwaardig document
judiciaire ou administrative de l’Etat dans lequel ces dernières sont afgeleverd door een gerechtelijke of overheidsinstantie van de Staat
établies et dont il résulte qu’elles n’ont pas fait l’objet d’une condam- waar die personen gevestigd zijn en waaruit blijkt dat zij niet, bij een in
nation prononcée par un jugement ayant force de chose jugée portant kracht van gewijsde gegaan vonnis, veroordeeld zijn geweest tot een
interdiction d’exercer, personnellement ou par interposition de per- verbod om persoonlijk of door een tussenpersoon enig koopmansbe-
sonne, toute activité commerciale; drijf uit te oefenen;
e) un extrait du casier judiciaire de la personne morale ou, à défaut, e) een uittreksel uit het strafregister van de rechtspersonen of, bij
un document équivalent délivré par une autorité judiciaire ou admi- ontstentenis, een gelijkwaardig document afgeleverd door een gerech-
nistrative de l’Etat membre de l’Espace économique européen ou de telijke of overheidsinstantie van de lidstaat van de Europese Economi-
l’Etat dont les entreprises doivent, conformément à un accord interna- sche Ruimte of van de staat waarvan de ondernemingen ingevolge een
tional, être traitées en Belgique de la même façon que les entreprises internationaal akkoord in België op dezelfde manier moeten worden
belges dans lequel le demandeur est établi; behandeld als de Belgische ondernemingen, waar de aanvrager geves-
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (context by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260)

```text
Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-
sur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969
révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de
des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden
royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het
le paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde
waarde.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66277
CHAPITRE II. — Enregistrement comme entrepreneur HOOFDSTUK II. — Registratie als aannemer
re
Section 1 . — Conditions à remplir pour pouvoir être enregistré Afdeling 1. — Voorwaarden waaraan moet worden voldaan
comme entrepreneur om als aannemer te kunnen worden geregistreerd
```

### royal-decree-2007-12-27-gazette p-1d90a79dc6ea6073883c4dc6 (cited by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260)

```text
Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé Art. 2. § 1. De registratie als aannemer wordt slechts verleend aan
qu’aux entrepreneurs qui, au moment de la décision de la commission aannemers die op het ogenblik van de beslissing van de in afdeling 5
d’enregistrement visée à la section 5, remplissent les conditions hierna bedoelde registratiecommissie voldoen aan de navolgende
suivantes : voorwaarden :
1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,
un autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een
Etat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord
tional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de
belges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-
conformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van
de l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die
doivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal
Belgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de
social, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-
d’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die
Europese Economische Ruimte of in die staat hebben;
2° pour une activité visée à l’article 1er, être inscrit, soit dans la 2° voor een in artikel 1 bedoelde werkzaamheid, ofwel ingeschreven
Banque-carrefour des Entreprises en qualité d’entreprise commerciale zijn in de Kruispuntbank van Ondernemingen in de hoedanigheid van
ou artisanale, soit au registre du commerce ou au registre professionnel een handels- of ambachtonderneming, ofwel in het handelsregister of
conformément aux exigences de la législation de l’Etat membre de in het beroepsregister volgens de eisen van de wetgeving van de
```

### royal-decree-2007-12-27-gazette p-8e3ad3ac1300f77695d06d6e (context by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260)

```text
l’Espace économique européen où ils sont établis ou de l’Etat dont les lidstaat van de Europese Economische Ruimte of van de staat waarvan
entreprises doivent, conformément à un accord international, être de ondernemingen ingevolge een internationaal akkoord in België op
traitées en Belgique de la même façon que les entreprises belges; dezelfde manier moeten worden behandeld als de Belgische onderne-
mingen, waar zij zijn gevestigd;
3° a. soit disposer d’un numéro d’entreprise attribué par la Banque- 3° a. ofwel, beschikken over een ondernemingsnummer toegekend
carrefour des Entreprises qui est activé comme numéro d’identification door de Kruispuntbank van Ondernemingen dat als inschrijvingsnum-
à la taxe sur la valeur ajoutée; mer inzake de belasting over de toegevoegde waarde is geactiveerd;
b. soit, pour un demandeur visé au § 5, qui ne dispose pas d’un b. ofwel, voor een in § 5 vermelde aanvrager, die niet beschikt over
numéro d’identification attribué par la Banque-carrefour des Entrepri- een identificatienummer toegekend door de Kruispuntbank van Onder-
ses qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée, disposer, pour autant qu’il existe, d’un numéro d’identification toegevoegde waarde is geactiveerd, beschikken, voorzover het bestaat,
à la taxe sur la valeur ajoutée dans l’Etat membre de l’Espace over een inschrijvingsnummer inzake de belasting over de toegevoegde
économique européen dans lequel il est établi ou dans l’Etat dont les waarde in de lidstaat van de Europese Economische Ruimte of in de
entreprises doivent, conformément à un accord international, être staat waarvan de ondernemingen ingevolge een internationaal akkoord
traitées en Belgique de la même façon que les entreprises belges; in België op dezelfde manier moeten worden behandeld als de
Belgische ondernemingen, waar hij is gevestigd;
4° le cas échéant, être identifié comme employeur conformément aux 4° in voorkomend geval, geïdentificeerd zijn als werkgever volgens
exigences de la législation de l’Etat membre de l’Espace économique de eisen van de wetgeving van de lidstaat van de Europese Economi-
européen où ils sont établis ou de l’Etat dont les entreprises doivent, sche Ruimte of van de staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
```

### royal-decree-2007-12-27-gazette p-8eac12a61656e65e57edb4c5 (context by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
doivent être produites. stukken moeten worden voorgelegd.
```

### royal-decree-2007-12-27-gazette p-a2c384e0d588b4b090f12f96 (cited by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992)

```text
§ 2. Lorsque le document exigé au § 1er, 1°, b, ou 2°, d et e, n’est pas § 2. Wanneer het overeenkomstig § 1, 1°, b, of 2°, d en e, gevraagde
délivré dans l’Etat membre ou l’Etat concerné, il peut être remplacé par document niet wordt uitgereikt in de betrokken lidstaat of Staat, kan
une déclaration sous serment ou par une déclaration solennelle faite het worden vervangen door een verklaring onder eed of een plechtige
par l’intéressé devant une autorité judiciaire ou administrative, un verklaring van de betrokkene vóór een gerechtelijke of overheidsinstan-
notaire ou un organisme professionnel qualifié de cet Etat membre ou tie, een notaris of een bevoegde beroepsorganisatie van die lidstaat of
Etat. Staat.
Section 3. — Devoirs de communication Afdeling 3. — Mededelingsplicht van de geregistreerde aannemers
incombant aux entrepreneurs enregistrés
```

### royal-decree-2007-12-27-gazette p-36f7e321922ce8b07ca271f3 (context by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992)

```text
Art. 6. § 1er. Pour autant que ces données ne soient pas déjà reprises Art. 6. § 1. Voorzover de hierna vermelde inlichtingen niet reeds zijn
dans la Banque-Carrefour des Entreprises ou d’autres bases de données opgenomen in de Kruispuntbank van Ondernemingen of in enige
de services publics accessibles pour les commissions d’enregistrement, andere voor de registratiecommissies toegankelijke gegevensbank van
tout entrepreneur enregistré est tenu de communiquer, dans les openbare diensten, is de geregistreerde aannemer verplicht de provin-
quinze jours, les données suivantes à la commission d’enregistrement ciale registratiecommissie van het gebied waar, al naargelang het geval,
dans le ressort de laquelle il a, selon le cas, son domicile, son siège social zijn woonplaats, zijn maatschappelijke zetel of zijn voornaamste
ou son principal établissement, ou à la commission d’enregistrement inrichting gelegen is, of de centrale registratiecommissie, binnen vijftien
centrale : dagen kennis te geven van de volgende inlichtingen :
1° le transfert de son domicile, de son siège social, de son principal 1° de wijziging van zijn woonplaats, zijn maatschappelijke zetel of
établissement, le transfert du domicile ou du siège social d’un des zijn voornaamste inrichting, de verplaatsing van zijn voornaamste
associés lorsqu’il s’agit d’une société de droit commun, ou la modifi- inrichting, de wijziging van de woonplaats of de maatschappelijke zetel
cation de l’adresse de son élection de domicile en Belgique conformé- van een vennoot, wat een maatschap betreft, of de wijziging van het
ment l’article 2, § 5; adres waar hij, overeenkomstig artikel 2, § 5, in België woonplaats heeft
gekozen;
2° la modification de la dénomination sous laquelle il exerce ses 2° de wijziging in de benaming waaronder hij zijn werkzaamheden
activités; verricht;
3° la cessation totale ou partielle de ses activités; 3° de gehele of gedeeltelijke stopzetting van zijn werkzaamheden;
4° s’il s’agit d’une personne morale, le transfert du pouvoir effectif de 4° ingeval het om een rechtspersoon gaat, de overdracht van de
gérer l’entreprise en d’autres mains; werkelijke bestuursbevoegdheid van de onderneming in andere han-
den;
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2044075b-1498-41fa-9e49-218a829c8524, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-61ad9763-27e3-46fd-a415-61baebb743cd, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2044075b-1498-41fa-9e49-218a829c8524, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-61ad9763-27e3-46fd-a415-61baebb743cd, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2044075b-1498-41fa-9e49-218a829c8524, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-61ad9763-27e3-46fd-a415-61baebb743cd, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
Art. 44. Notre Ministre qui a les Finances dans ses attributions, Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister
Notre Ministre qui a la Banque-Carrefour des Entreprises dans ses die bevoegd is voor de Kruispuntbank van Ondernemingen, Onze
attributions, Notre Ministre qui a les Affaires sociales dans ses Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd
attributions, Notre Ministre qui a les Guichets d’entreprises dans ses is voor de Ondernemingsloketten en Onze Minister die bevoegd is voor
attributions et Notre Ministre qui a l’Emploi dans ses attributions sont Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit
chargés, chacun en ce qui le concerne, de l’exécution du présent arrêté. besluit.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Moniteur belge, rue de Louvain 40-42, 1000 Bruxelles. − Belgisch Staatsblad, Leuvenseweg 40-42, 1000 Brussel.
Conseiller/Adviseur : A. VAN DAMME
```

### withholding-registration-royal-decree-2012-08-03 p-c04ea9a9b142e80d51723b61 (context by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
Tekst
```

### withholding-registration-royal-decree-2012-08-03 p-b1d1808fd998b4f680cf0380 (cited by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven.
```

### withholding-registration-royal-decree-2012-08-03 p-c367fdfbff202daaca6c5b6c (cited by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
Art. 2. Treden in werking op 1 september 2012 :
1° de artikelen 17, b), 18, 19 en 20 van de wet van 7 november 2011 houdende fiscale en diverse bepalingen;
2° dit besluit.
```

### withholding-registration-royal-decree-2012-08-03 p-b6889dbf5302aa332e107e09 (context by lk-0e385a74-4ca2-41aa-b5be-fcffb8c5e98c, lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
Art. 3. Onze Minister bevoegd voor Financiën, Onze Minister bevoegd voor Sociale Zaken en Onze Minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 3 augustus 2012.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
S. VANACKERE
De Vice-Eerste Minister en Minister van Sociale Zaken en Volksgezondheid,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
```

### flemish-vlarem-ii-1995 p-51a84a939bb93ef0be6dd53e (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 4.Als overige criteria gelden :
1° behalve aan de onder § 3, 1° vermelde grenswaarden voor uitloging dient korrelvormig afval aan de volgende aanvullende criteria te voldoen :
Parameter | Waarde
TOC (totaal organisch koolstof) | 5 % (*)
pH | Minimaal 6
ZBV (zuurbindend vermogen) | Moet worden gecontroleerd (**)
(*) Als deze waarde wordt overschreden kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een hogere grenswaarde worden toegelaten, mits voor de DOC een waarde van 800 mg/kg niet wordt overschreden bij L/S = 10 l/kg en de pH-waarde van het materiaal zelf dan wel een pH tussen 7,5 en 8.
(**) het zuurbindend vermogen van de afvalstof moet worden gecontroleerd. Meer bepaald moet het bufferend vermogen van de afvalstof voldoende zijn opdat ook in contact met het infiltrerend neerslagwater het voldoen aan de grenswaarden voor uitloging verzekerd blijft.
2° behalve aan de onder § 3, 2° vermelde grenswaarden voor uitloging, dient monolitisch afval aan het volgende aanvullende criterium te voldoen : de exploitant waakt er over dat gevaarlijke monolitische afvalstoffen stabiel en niet-reactief zijn voordat ze op stortplaatsen voor niet gevaarlijke afvalstoffen worden aanvaard; ter zake kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit nadere criteria worden vastgesteld;
3° het afval moet een voldoende fysieke stabiliteit en draagvermogen hebben; in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen ter zake nadere criteria worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-e3e2f212336cc5af7e07b22e (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138, lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :
1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;
2° ze moeten voldoen aan de relevante aanvaardingscriteria;
3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;
2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;
3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;
4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);
6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;
7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-d19519476fa43ea7b7859d92 (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138, lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt. Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan.
Voorwaarden waaronder voor de inrichting en afwerking van stortplaatsen die asbest bevattend bouwmateriaal ontvangen, de voorwaarden die gelden voor categorie 1-stortplaatsen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden afgezwakt :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;
2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4; als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;
3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;
4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;
5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);
7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;
8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-3242571d3cdc4d56eee8bb10 (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
ART. 5.2.4.1.9. (vanaf 2019-10-01)
Criteria voor gevaarlijke afvalstoffen die aanvaardbaar zijn op stortplaatsen voor niet gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-e69e5ce90cac69c18c5c68d3 (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel.
```

### flemish-vlarem-ii-1995 p-6443a96caf29a84e5a5ab3f1 (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 2. Stabiel, niet-reactief betekent dat het uitlooggedrag van het afval op lange termijn onder de ontwerpomstandigheden van de stortplaats of bij voorzienbare calamiteiten niet in ongunstige zin verandert :
1° in het afval zelf (bijvoorbeeld door biologische afbraak);
2° onder invloed van omgevingsomstandigheden op lange termijn (bijvoorbeeld water, lucht, temperatuur, mechanische invloeden);
3° onder invloed van andere afvalstoffen (met inbegrip van afvalproducten zoals percolaat en gas).
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-8740f1bba1a8ecca87753a48 (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 4.Als overige criteria gelden :
1° behalve aan de onder § 3, 1° vermelde grenswaarden voor uitloging dient korrelvormig afval aan de volgende aanvullende criteria te voldoen :
Parameter | Waarde
TOC (totaal organisch koolstof) | 5 % (*)
pH | Minimaal 6
ZBV (zuurbindend vermogen) | Moet worden gecontroleerd (**)
(*) Als deze waarde wordt overschreden kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een hogere grenswaarde worden toegelaten, mits voor de DOC een waarde van 800 mg/kg niet wordt overschreden bij L/S = 10 l/kg en de pH-waarde van het materiaal zelf dan wel een pH tussen 7,5 en 8.
(**) het zuurbindend vermogen van de afvalstof moet worden gecontroleerd. Meer bepaald moet het bufferend vermogen van de afvalstof voldoende zijn opdat ook in contact met het infiltrerend neerslagwater het voldoen aan de grenswaarden voor uitloging verzekerd blijft.
2° behalve aan de onder § 3, 2° vermelde grenswaarden voor uitloging, dient monolitisch afval aan het volgende aanvullende criterium te voldoen : de exploitant waakt er over dat gevaarlijke monolitische afvalstoffen stabiel en niet-reactief zijn voordat ze op stortplaatsen voor niet gevaarlijke afvalstoffen worden aanvaard; ter zake kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit nadere criteria worden vastgesteld;
3° het afval moet een voldoende fysieke stabiliteit en draagvermogen hebben; in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen ter zake nadere criteria worden vastgesteld.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-24292b5f03511cb97089a07d (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138, lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :
1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;
2° ze moeten voldoen aan de relevante aanvaardingscriteria;
3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;
2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;
3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;
4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);
6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;
7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9b3fbbe5cbf3bdf1f9459557 (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138, lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt. Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan.
Voorwaarden waaronder voor de inrichting en afwerking van stortplaatsen die asbest bevattend bouwmateriaal ontvangen, de voorwaarden die gelden voor categorie 1-stortplaatsen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden afgezwakt :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;
2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4; als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;
3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;
4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;
5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);
7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;
8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen.
```

### royal-decree-2007-12-27-gazette p-8587f78c7a21df03d57c618d (context by lk-2044075b-1498-41fa-9e49-218a829c8524, lk-61ad9763-27e3-46fd-a415-61baebb743cd)

```text
de belastingschuldige is.
Conformément à l’article 30bis, § 3, alinéa 7, (et non § 4, alinéa 6 Overeenkomstig artikel 30bis, § 3, zevende lid, (en niet § 4, zesde lid
comme indiqué dans le texte envoyé au Conseil d’Etat, ce qui a suscité zoals was vermeld in de tekst die naar de Raad van State was gezonden
une remarque de sa part) l’arrêté définit en son article 26 les dettes qui waardoor die Raad een opmerking heeft gemaakt) bepaalt het besluit in
sont ou non prises en compte pour déterminer si un employeur est artikel 26 de schulden die al dan niet in aanmerking worden genomen
débiteur, tenant notamment compte des exigences liées à la réglemen- om te bepalen of een werkgever schuldenaar is, inzonderheid door
tation en matière de marchés publics. rekening te houden met de vereisten verbonden aan de reglementering
inzake openbare werken.
Il s’agit en l’espèce : Het gaat terzake om :
- d’avoir transmis à l’O.N.S.S. toutes les déclarations requises jusque - aan de R.S.Z. alle geëiste aangiften toegezonden hebben tot en met
et y compris celles relatives à l’avant-dernier trimestre écoulé; de aangiften betreffende het voorlaatste verlopen kwartaal;
- de ne pas être redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd zijn als bijdragen,
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- vermeerderingen, vaste vergoedingen, nalatigheidsinteresten of gerechts-
res; kosten;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
```

### royal-decree-2007-12-27-gazette p-01fb4e9221323c1c0ea5c5c8 (cited by lk-2044075b-1498-41fa-9e49-218a829c8524, lk-61ad9763-27e3-46fd-a415-61baebb743cd)

```text
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
Cette dernière condition s’apprécie à partir du troisième travailleur Die laatste voorwaarde wordt beoordeeld vanaf de derde werknemer
qu’il occupe à la fin du mois précédent. Cette analyse est faite sur base die in dienst is op het einde van de vorige maand. Die analyse gebeurt
des DIMONA. op grond van de DIMONA.
De même les dettes à l’égard de l’O.P.O.C. sont prises en compte à De schulden ten overstaan van de PDOK worden in aanmerking
partir de 70 EUR. genomen vanaf 70 EUR.
La responsabilité solidaire est seulement maintenue dans le chef du De hoofdelijke aansprakelijkheid wordt enkel weerhouden in hoofde
cocontractant de l’entrepreneur ou du sous-traitant lorsque les retenues van de medecontractant van de aannemer of de onderaannemer
n’ont pas été effectuées correctement. La responsabilité solidaire en wanneer de inhoudingen niet correct werden uitgevoerd. De hoofde-
chaîne est donc purement et simplement abandonnée. lijke aansprakelijkheid binnen een keten wordt dus klaar en duidelijk
opgeheven.
La responsabilité solidaire pourra être appliquée dans le chef du De hoofdelijke aansprakelijkheid kan worden toegepast in hoofde
commettant ou de l’entrepreneur lorsque celui-ci aura contracté avec van de medecontractant of de aannemer wanneer die een beroep heeft
un entrepreneur ou un sous-traitant qui avait des dettes à la conclusion gedaan op een aannemer of een onderaannemer die schulden heeft op
du contrat et pour lequel malgré les dettes au moment du paiement des het ogenblik van het afsluiten van de overeenkomst en voor wie er
factures les retenues n’ont pas été faites. ondanks de schulden op het ogenblik van de betaling van de facturen
geen inhouding is gebeurd.
Un projet de loi portant des dispositions diverses déposé au Een wetsontwerp houdende diverse bepalingen dat is neergelegd in
parlement prévoit de suspendre l’obligation de retenues en matière de het parlement, bepaalt dat de verplichting tot inhouding inzake fiscale
```

### royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b (cited by lk-2044075b-1498-41fa-9e49-218a829c8524, lk-61ad9763-27e3-46fd-a415-61baebb743cd)

```text
dettes fiscales durant un an, le temps de finaliser la banque de données schulden gedurende een jaar is opgeschort, zijnde de tijd die nodig is
nécessaire à l’appréciation de l’existence ou non d’une dette fiscale. om de gegevensbank die noodzakelijk is om het al dan niet bestaan van
een fiscale schuld te beoordelen, op punt te stellen.
6. Déclarations de travaux sur le chantier. 6. Werkmeldingen op de Werf.
- Champ d’application - Toepassingsgebied
- Les déclarations de travaux telles que nous les connaissons - De werfmeldingen zoals we nu kennen blijven bestaan en zullen
actuellement sont maintenues et seront élargies à tous les travaux worden uitgebreid naar alle werken in onroerende staat en onroerend
immobiliers et immobilisés par destination à partir du 1er juin 2009. door bestemming vanaf 1 juni 2009.
- Les déclarations se feront par voie électronique à partir du - De meldingen zullen gebeuren via elektronische weg vanaf
1er juin 2009. 1 juni 2009.
- L’obligation de déclaration repose toujours sur l’entrepreneur - De meldingsplicht rust steeds op de hoofdaannemer.
principal.
- Le particulier (pour les besoins de sa propre habitation privée) ne se - Aan de particulier (ten behoeve van zijn eigen private woning)
voit pas imposer d’obligation de déclaration ou de coresponsabilité. La wordt geen meldingsplicht of medeaansprakelijkheid opgelegd. De
déclaration doit toutefois naturellement se faire par l’entrepreneur melding dient uiteraard wel te gebeuren door de hoofdaannemer.
principal.
- Les déclarations doivent seulement se faire pour les chantiers à - Meldingen dienen slechts te gebeuren voor werven vanaf een totaal
partir d’un montant total de la facture de 25.000 EUR. factuurbedrag van 25.000 EUR.
- Qui doit effectuer la déclaration ? - Wie dient de melding te verrichten ?
- L’obligation de déclaration repose uniquement sur l’entrepreneur - De meldingsplicht berust uitsluitend op de hoofdaannemer en niet
```

### royal-decree-2007-12-27-gazette p-49959e7566ca8f49d9bbd226 (context by lk-2044075b-1498-41fa-9e49-218a829c8524, lk-61ad9763-27e3-46fd-a415-61baebb743cd)

```text
décisions soit assurée par l’entremise du site internet de la Banque- bepaald dat de bekendmaking van die beslissingen zal gebeuren via de
carrefour des Entreprises. internetsite van de Kruispuntbank van Ondernemingen.
4. Radiation de l’enregistrement. 4. Schrapping van de registratie.
- L’initiative d’une proposition de radiation peut être prise par la - Het initiatief voor een schrappingsvoorstel kan door de bevoegde
commission compétente. Les critères pour déterminer quand la CEP commissie worden opgestart. De criteria om te bepalen wanneer de
(ou la CEC) peut envisager une proposition de radiation de sa propre PRC (of CRC) een schrappingsvoorstel uit eigen beweging kunnen
initiative sont déterminés dans l’arrêté. overwegen, zijn omschreven in het besluit.
- La proposition de radiation peut aussi être initiée par les - Het schrappingsvoorstel kan echter ook worden geïnitieerd door de
organisations membres de ces commissions (ex. : les partenaires ledenorganisaties van de commissies (vb. : de sociale partners), de
sociaux), les différents services d’inspection ou les services compétents verschillende inspectiediensten of bevoegde diensten (rsz, rva, BTW).
(onss, onem, T.V.A.). La commission compétente s’occupe alors de la De bevoegde commissie handelt dan dit schrappingsvoorstel verder af.
finalisation de cette proposition de radiation.
- La commission informe sans délai l’entrepreneur de l’existence - De commissie licht de ondernemer onverwijld in dat er een
d’une proposition de radiation. Si le motif de radiation est lié à schrappingsvoorstel is. Indien de reden van schrapping verband houdt
l’existence de dettes, il s’agit d’une sorte de mise en demeure, et la met het bestaan van schulden is dit een soort waarschuwing en zal in
proposition de radiation disposera explicitement que l’entrepreneur a het schrappingsvoorstel uitdrukkelijk worden bepaald dat de onderne-
la possibilité de régulariser dans un bref délai déterminé (ex. : une mer de mogelijkheid krijgt om zich binnen een korte vastgestelde
semaine). Dans ce cas, le processus de radiation n’est bien sûr pas termijn (vb. : één week) te regulariseren. Als dit gebeurt, wordt er
poursuivi. uiteraard niet verder gegaan met de schrapping.
- La commission d’enregistrement conserve dans tous les cas une - De registratiecommissie behoudt steeds een feitelijke appreciatiebe-
```

### royal-decree-2007-12-27-gazette p-95b9dd2baf6dec2ae331e522 (cited by lk-2044075b-1498-41fa-9e49-218a829c8524, lk-61ad9763-27e3-46fd-a415-61baebb743cd)

```text
compétence d’appréciation de fait, mais est tenue de suivre les voegdheid maar dient de richtlijnen omtrent de principes van de
directives du groupe directeur central relatives aux principes. centrale stuurgroep op te volgen.
- Au plus tard un mois après que l’entrepreneur a reçu la proposition - Uiterlijk één maand nadat de ondernemer het voormelde schrap-
de radiation précitée, la commission prend une décision (devoir pingsvoorstel ontving neemt de commissie een beslissing (hoorplicht !).
d’audition!).
5. Obligation de retenues sur factures et responsabilité solidaire. 5. Verplichting tot inhouding op factuur en hoofdelijke aansprake-
lijkheid.
L’obligation de faire ou non des retenues et la responsabilité solidaire De verplichting om al dan niet inhoudingen te verrichten en de
en cas d’absence de retenues ont été modifiées suite à l’arrêt de la hoofdelijke aansprakelijkheid bij afwezigheid van inhoudingen zijn
C.J.C.E. du 9 novembre 2006. gewijzigd ingevolge het arrest van het H.J.E.G. van 9 november 2006.
Le critère de l’enregistrement n’intervient plus dans l’appréciation de Het criterium van de registratie heeft geen invloed meer op de
l’obligation. beoordeling van de verplichting.
66274 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
Le nouveau mécanisme mis en place trouve sa pierre angulaire dans Het nieuw opgezette mechanisme heeft als hoeksteen de verplichting
l’obligation pour le commettant ou l’entrepreneur d’effectuer une voor de opdrachtgever of de aannemer om de inhouding slechts uit te
retenue uniquement en cas d’existence de dettes sociales et/ou fiscales voeren in het geval van het bestaan van sociale en/of belastingschulden
dans le chef de l’entrepreneur ou du sous-traitant cocontractant, la in hoofde van de aannemer of de onderaannemer medecontractant, en
retenue étant limitée au montant de la dette avec un maximum de 35 % deze inhouding wordt beperkt tot het bedrag van de schuld met een
(en matière de dettes sociales) ou de 15 % (en matière de dettes fiscales) maximum van 35 % (inzake sociale schulden) of 15 % (inzake fiscale
du montant dont le commettant ou l’entrepreneur est redevable. schulden) van het bedrag waarvan de opdrachtgever of de aannemer
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-2044075b-1498-41fa-9e49-218a829c8524)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-2044075b-1498-41fa-9e49-218a829c8524; excerpt; retrieve the complete passage with source.passages)

```text
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inho
[... 3599 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-2044075b-1498-41fa-9e49-218a829c8524)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### recovery-code-art-54 p-2972ee5f2782dd611601d0cd (context by lk-2044075b-1498-41fa-9e49-218a829c8524)

```text
§ 7. De in dit artikel bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of aannemer is niet van toepassing wanneer de in artikel 30bis, § 3, of in artikel 30ter, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, bedoelde hoofdelijke aansprakelijkheid reeds is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

### recovery-code-art-54 p-db38d9a6a5ee242177fc6071 (cited by lk-2044075b-1498-41fa-9e49-218a829c8524)

```text
§ 8. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in de paragrafen 1 en 2, niet of niet volledig werd verricht, zullen de opdrachtgever die de opdracht geeft om tegen een prijs de in artikel 53, eerste lid, 1°, a, bedoelde werken uit te voeren of te laten uitvoeren, de aannemer bedoeld in artikel 53, eerste lid, 3°, a, alsook iedere tussenkomende onderaannemer, hiervoor hoofdelijk aansprakelijk zijn.
De in het eerste lid vermelde aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van de paragrafen 1 en 2 worden gevorderd, niet of niet volledig heeft betaald.
Ze wordt in getrapte volgorde toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, en in de laatste plaats ten opzichte van de in het eerste lid bedoelde opdrachtgever, wanneer de in het tweede lid vermelde aannemer nagelaten heeft de van hem gevorderde sommen binnen dertig dagen na de betekening van een dwangbevel te vereffenen.
```

### royal-decree-2007-12-27-gazette p-6dbd796f4e58768db2d5db8b (cited by lk-2499fdf6-827d-479a-81c1-34b121d6b260, lk-2c91089f-1947-4be3-8667-51d588b2b992, lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
tigd is;
3° par chaque demandeur : une copie de l’inscription au registre 3° door iedere aanvrager : een afschrift van de inschrijving in het
professionnel dans les conditions prévues par la législation du pays où beroepsregister volgens de eisen van de wetgeving van het land waar
il est établi; hij gevestigd is;
4° par le demandeur-employeur : 4° door de aanvrager-werkgever :
a) une attestation certifiant son inscription en tant qu’employeur a) een bewijs van de inschrijving als werkgever bij de bevoegde
auprès de l’autorité compétente, suivant les prescriptions de la overheid volgens de eisen van de wetgeving van het land waar hij
législation du pays où il est établi; gevestigd is;
b) une attestation certifiant son affiliation à un organisme d’assuran- b) een bewijs van aansluiting bij een verzekeringsorganisme voor de
ces sur la responsabilité de l’employeur en matière d’accidents de aansprakelijkheid van de werkgever inzake arbeidsongevallen;
travail;
5° par le demandeur visé à l’article 2, § 5, des attestations délivrées 5° door de in artikel 2, § 5, bedoelde aanvrager : attesten afgeleverd
par l’autorité compétente de l’Etat membre de l’Espace économique door de bevoegde overheid van de lidstaat van de Europese Economi-
européen ou de l’Etat dont les entreprises doivent, conformément à un sche Ruimte of van een staat waarvan de ondernemingen ingevolge een
accord international, être traitées en Belgique de la même façon que les internationaal akkoord in België op dezelfde manier moeten worden
entreprises belges dans lequel il est établi et certifiant qu’il n’est pas behandeld als de Belgische ondernemingen, waar hij gevestigd is en
redevable d’arriérés d’impôts ou de cotisations sociales dans cet Etat waaruit blijkt dat hij in die lidstaat geen achterstallige belastingen of
membre; sociale bijdragen verschuldigd is;
6° par les entreprises d’économie sociale agréées : la preuve de leur 6° door erkende sociale economie-ondernemingen : het bewijs van
agrément par les instances compétentes; hun erkenning door de bevoegde instanties;
```

### royal-decree-2007-12-27-gazette p-b04df1aafecf56af98f92134 (cited by lk-327f46a0-c219-40a8-8c84-c0351192c6f3, lk-a8b9c286-03a5-4977-850d-16c48b4952c5, lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
7° par le demandeur visé à l’article 2, § 5, qui ne dispose pas d’un 7° door de in artikel 2, § 5, vermelde aanvrager die niet beschikt over
numéro d’entreprise attribué par la Banque-Carrefour des Entreprises een identificatienummer toegekend door de Kruispuntbank van Onder-
qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée : une attestation d’assujettissement à la taxe sur la valeur toegevoegde waarde is geactiveerd : een attest afgeleverd door de
ajoutée délivrée par l’administration fiscale de l’Etat membre de fiscale administratie van de lidstaat van de Europese Economische
l’Espace économique européen ou de l’Etat dont les entreprises doivent, Ruimte of van een staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
même façon que les entreprises belges dans lequel il est établi et behandeld als de Belgische ondernemingen, waar hij is gevestigd,
reprenant son numéro d’identification à cette taxe; waaruit blijkt dat hij de hoedanigheid van belastingplichtige inzake de
66280 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
belastingoverdetoegevoegdewaardebezitenwaaropzijninschrijvingsnum-
mer inzake die belasting voorkomt;
8° par les agences d’intérim construction agréées : la preuve de leur 8° door de uitzendkantoren erkend voor activiteiten in de bouwsec-
agrément par les instances compétentes. tor : het bewijs van hun erkenning door de bevoegde instanties.
Le cas échéant, le guichet d’entreprises réclame au demandeur les In voorkomend geval vraagt het ondernemingsloket aan de aanvra-
pièces manquantes ou celles pour lesquelles aucune information utile ger de ontbrekende stukken of de stukken waarvoor geen enkele
ne figure dans la Banque-Carrefour des Entreprises ou d’autres bases de nuttige informatie beschikbaar is in de Kruispuntbank van Onderne-
données de services publics accessibles pour ce guichet. mingen of in enige andere voor het loket toegankelijke gegevensbank
van openbare diensten.
Le guichet d’entreprises fixe le délai endéans lequel les pièces Het ondernemingsloket bepaalt de termijn binnen dewelke de
```

### constructiv-statutes-cao-2016 p-2999446db74927468ba49ef2 (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
§ 7. In afwijking van artikel 18 § 3, § 5 en § 6 gaat § 7. Par dérogation à l'article 18 § 3, § 5 et § 6 et
het Paritair Comité voor het Bouwbedrijf bij de lors de l'entrée en vigueur de la présente CCT, la
inwerkingtreding van de huidige CAO over tot de Commission paritaire de la construction procède à
aanduiding voor 3 jaar en 3 maanden van de la désignation pour 3 ans et 3 mois, des
bestuurders, de voorzitter eri de ondervoorzitters administrateurs, président et vice-présidents de
van Constructiv. Constructiv.
Artikel19 - Bevoegdheden van de raad van Article 19 - Compétences du conseil
bestuur d'administration
```

### constructiv-statutes-cao-2016 p-a62d7939690b0942b74c087a (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
§ 1. De raad van bestuur is belast met de uitvoering § 1. Le conseil d'administration est chargé de
van de richtlijnen van het Paritair Comité voor het l'exécution des directives de la Commission
bouwbedrijf en is verantwoordelijk voor zijn paritaire de la construction et est responsable de
activiteiten tegenover deze laatste. son activité vis-à-vis de cette dernière.
De raad van bestuur legt ten laatste zes maanden Au plus tard 6 mois après la fin de l'année
na het einde van het boekjaar een jaarverslag met comptable, le conseil d'administration dépose un
inbegrip van de jaarrekening voor aan het Paritair rapport annuel incluant les comptes annuels devant
Comité voor het bouwbedrijf. la Commission paritaire de la construction.
```

### constructiv-statutes-cao-2016 p-0bc241575d9fb22fe64f77c7 (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
§ 2. De raad van bestuur is bevoegd voor het § 2. Le conseil d'administration est compétent pour
algemeen beleid van Constructiv en kan alle la gestion générale de Constructivet peut poser
handelingen stellen die nodig of dienstig zijn voor tous les actes nécessaires ou utiles à la réalisation
de verwezenlijking van het doel van Constructiv, de l'objet de Constructiv, à l'exception de ceux
met uitzondering van deze die uitdrukkelijk réservés expressément par la loi ou les présents
voorbehouden zijn bij wet of door deze statuten aan statuts à la Commission paritaire de la construction.
het Paritair Comité voor het bouwbedrijf.
```

### constructiv-statutes-cao-2016 p-2604ffbd347a3f34a0b33579 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
§ 6. Het Paritair Comité voor het bouwbedrijf § 6. La Commission paritaire de la construction
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts _30.06.2016 13/23
benoemt eveneens om de drie jaar de twee nomme également tous les trois ans, les deux vice-
ondervoorzitters, die worden voorgesteld door de présidents proposés par le conseil d'administration,
raad van bestuur, de ene vanuit de groep van de l'un émanant du groupe des travailleurs et l'autre
werknemers en de andere vanuit de groep van de émanant du groupe des employeurs.
werkgevers.
Wanneer de voorzitter verhinderd is op een En cas d'empêchement du président pour une
vergadering van de raad van bestuur, neemt één réunion du conseil d'administration, un des vice-
van de ondervoorzitters zijn ambt waar. présidents exerce ses fonctions.
```

### constructiv-statutes-cao-2016 p-9038edb5d8182f1d4d83f28b (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Artikel 4. De statuten van het fonds voor Article 4. Les statuts du fonds de sécurité
bestaanszekerheid, "Fonds voor bestaanszekerheid d'existence, dénommé «Fonds de sécurité
van de werklieden uit het bouwbedrijf - fbz-fse d'existence des ouvriers de la construction - fbz-fse
Constructiv" genaamd, opgericht bij beslissing van Constructiv», institué par décision du 29 septembre
29 september 1960 van het Paritair Comité voor het 1960 de la Commission paritaire de la construction,
bouwbedrijf, algemeen verbindend verklaard bij rendue obligatoire par arrêté royal du 25 octobre
koninklijk besluit van 25 oktober 1960, zoals 1960, telle que modifiée par des décisions et
gewijzigd bij latere algemeen verbindend verklaarde conventions collectives de travail rendues obligatoires
beslissingen en collectieve arbeidsovereenkomsten, ultérieurement, sont modifiés et coordonnés tels qu'ils
worden gewijzigd en gecoördineerd zoals figurent à l'annexe 2 de la présente convention
opgenomen in bijlage 2 bij deze collectieve collective de travail.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-2fdfba92833b0ebbe21c9624 (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail
treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue
gesloten voor onbepaalde duur. pour une durée indéterminée.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Artikel 6. Deze collectieve arbeidsovereenkomst Article 6. La présente convention collective de travail
kan slechts opgezegd worden volgens de ne peut être dénoncée que selon les modalités
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 2/23
,,/
modaliteiten voorzien bij de initiële beslissing tot prévues par la décision initiale d'institution du fonds
oprichting van het fonds voor bestaanszekerheid de sécurité d'existence dénommé {( Fonds de
genaamd "Fonds voor bestaanszekerheid van de sécurité d'existence des ouvriers de la construction ».
werklieden uit het bouwbedrijf'.
***** *****
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 3/23
Bijlage 1 bij de CAO van 30 juni Annexe 1 à la CCT du 30 juin 2016
2016 houdende wijziging en portant modification et
coördinatie van de statuten van coordination des statuts du Fonds
het Fonds voor bestaanszekerheid de sécurité d'existence des
van de werklieden uit het ouvriers de la construction - fbz-
bouwbedrijf - fbz-fse Constructiv fse Constructiv dans Ie cadre de
in het kader van de integratie van l'intégration des fonds sectoriels
de sectorfondsen
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-6ee9b98ca4e33f7e140a7fb4 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-ad41b42967da3c1081679444 (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,
paritaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
des statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor
construction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
fonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-dbcd90176cb96568fdda19c1 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 11 août 2017. Gegeven te Brussel, 11 augustus 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 30 juin 2016 Collectieve arbeidsovereenkomst van 30 juni 2016
Modification et coordination des statuts du ″Fonds de sécurité d’exis- Wijziging en coördinatie van de statuten van het ″Fonds voor
tence des ouvriers de la construction - fbz-fse Constructiv″ dans le bestaanszekerheid van de werklieden uit het bouwbedrijf -
cadre de l’intégration des fonds sectoriels (Convention enregistrée le fbz-fse Constructiv″ in het kader van de integratie van de
10 août 2016 sous le numéro 134501/CO/124) sectorfondsen (Overeenkomst geregistreerd op 10 augustus 2016
onder het nummer 134501/CO/124)
```

### royal-decree-2007-12-27-gazette p-599b4848b7d9479eb122ba17 (context by lk-61ad9763-27e3-46fd-a415-61baebb743cd)

```text
principal et non sur le commanditaire. L’entrepreneur principal doit op de opdrachtgever. De hoofdaannemer moet op de hoogte zijn wie er
être au courant de qui travaille sur le chantier (tous les sous-traitants). allemaal werkt op de werf (onderaannemers).
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66275
- L’obligation de déclaration écrite des sous-traitants à l’entrepreneur - De schriftelijke meldingsplicht van de onderaannemers aan de
principal telle qu’actuellement prévue légalement est maintenue. hoofdaannemer zoals die nu wettelijk is bepaald, wordt behouden.
- Que faut-il déclarer ? - Wat moet worden gemeld ?
- Nature des travaux. - Aard van de werkzaamheden.
- Lieu(x) des travaux. - Plaats(en) van de werken.
- La durée des travaux : début et fin supposés du chantier ainsi que - De duur van de werken : vermoedelijke begin en einddatum van de
les dates de début et de fin d’intervention des différentes entreprises sur werf en de begin- en einddatum van de tussenkomst van de verschil-
le chantier. Ces notions sont définies dans l’arrêté. lende ondernemingen op de werf. Die begrippen worden in het besluit
bepaald.
- Le montant des travaux. - Het bedrag van de werken.
7. L’avis du Conseil d’Etat 7. Het advies van de Raad van State
La majorité des remarques émises par le Conseil d’Etat ont été De meeste opmerkingen van de Raad van State zijn gevolgd, met
rencontrées, à l’exception de : uitzondering van :
1° la remarque en ce qui concerne la notion ″infraction grave″. Il est 1° de opmerking in verband met het begrip ″op ernstige wijze in
très difficile de résumer cette notion en quelques règles simples. Déjà overtreding zijn″. Dit begrip is heel moeilijk in enkele eenvoudige
en 1978, lorsque la réglementation a été instaurée, les administrations regels samen te vatten. De betrokken administraties hebben reeds
concernées ont rédigé une liste avec les infractions graves. La législa- in 1978, toen de regeling is ingevoerd, een niet beperkende lijst gemaakt
```

### constructiv-statutes-cao-2016 p-8cfaf4d326b64a8ab2249be1 (context by lk-7652fffd-a599-469c-b382-fc7e7e444d9c)

```text
Deze bevoegdheden worden verder beschreven in Ces compétences sont explicitées dans le
het huishoudelijk reglement beoogd in artikel 19 § règlement d'ordre intérieur visé à l'article 19 § 4.
4.
```

### constructiv-statutes-cao-2016 p-ae7f7f5f33cf77491354c470 (cited by lk-7652fffd-a599-469c-b382-fc7e7e444d9c)

```text
§ 4. De raad van bestuur maakt een huishoudelijk § 4. Le conseil d'administration établit un règlement
reglement op dat goedgekeurd moet worden d'ordre intérieur qui doit être approuvé selon les
volgens de regels bepaald in artikel 20 §6. règles fixées à l'article 20 §6.
Het huishoudelijk reglement beschrijft de Le règlement d'ordre intérieur décrit les
bevoegdheden van de bestuursorganen van compétences des organes de gestion de
Constructiv, het dagelijks bestuur door de CEO en Constructiv, la gestion journalière exercée par le
de directeurs-generaal en de rol en opdrachten van CEO et les directeurs généraux et le rôle et les
de interne auditor. missions de l'auditeur interne.
```

### constructiv-statutes-cao-2016 p-f35ca299bec949dfb44e811c (context by lk-7652fffd-a599-469c-b382-fc7e7e444d9c)

```text
§ 5. De raad van bestuur mag een gedeelte van zijn § 5. Le conseil d'administration peut déléguer une
bevoegdheden overdragen naar en opdrachten partie de ses compétences et confier des missions
geven aan beheerscomités waarvan de à des comités de gestion dont la composition et les
samenstelling en de bevoegdheden vastgesteld compétences sont définis au Titre III, chapitre 2 des
worden in Titel III, hoofdstuk 2 van de statuten. In statuts. Dans ce cas, le comité de gestion agit au
dit geval handelt het beheerscomité in naam en nom et pour le compte du conseil d'administration.
voor rekening van de raad van bestuur.
```

### constructiv-statutes-cao-2016 p-4e760f84d31eee6fec111c8f (cited by lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4)

```text
§ 5. Elke bestuurder mag zich voor een vergadering § 5. Chaque administrateur peut se faire
van de raad van bestuur laten vertegenwoordigen représenter par un autre administrateur. A cet effet,
door een andere bestuurder. Daartoe moet een une procuration écrite valable doit être fournie au
geldige schriftelijke volmacht bezorgd worden aan président de la réunion au plus tard au début de la
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 15/23
de voorzitter van de vergadering ten laatste bij het réunion. Les procurations peuvent être
begin van de vergadering. De volmachten mogen communiquées par courrier ou par voie
per post of elektronisch gegeven worden. électronique.
```

### constructiv-statutes-cao-2016 p-8712b4af1e41b5d595271098 (cited by lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4)

```text
§ 6. De beslissingen worden met eenparigheid van § 6. Les décisions sont prises à l'unanimité des
stemmen genomen. voix.
```

### constructiv-statutes-cao-2016 p-fb47622dbaaab64ba3b39fc7 (context by lk-7652fffd-a599-469c-b382-fc7e7e444d9c)

```text
§ 7. De goedgekeurde notulen van de § 7. Les procès-verbaux approuvés des réunions
vergaderingen worden bewaard op de zetel van sont conservés au siège de Constructiv et peuvent
Constructiv en kunnen door alle bestuurders être consultés par tous les administrateurs.
geraadpleegd worden.
```

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9, lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (cited by lk-792fda42-011d-4e36-a83b-c628c5f914b9, lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 5bis.[1 § 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° het tijdstip van het begin van de prestatie;
2° het tijdstip van het einde van de prestatie.
§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden.]2 ]1
[3 § 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9, lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 6.[1 § 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :
1° de datum van aanvang van tewerkstelling bij de gebruiker;
2° de datum van het einde van de tewerkstelling bij de gebruiker;
3° het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4° het nummer van het Paritair Comité voor de uitzendarbeid;
5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1° het tijdstip van het begin van de prestaties;
2° het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 § 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### rsz-royal-decree-1969 p-81785aebd5657f284a4458bd (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 8. De toepassing van de wet wordt beperkt tot de regeling voor verplichte verzekering tegen ziekte en invaliditeit, tot de regeling voor rust- en overlevingspensioenen voor werknemers en tot de regeling voor arbeidersvoorziening en werkloosheid, wat betreft de private personen die een dienst voor school- en beroepsorientering of een psycho-medisch-sociaal centrum inrichten alsmede de leden van hun personeel die een weddetoelage (van een Gemeenschap) ontvangen. <KB 1991-02-15/31, art. 2, 035; Inwerkingtreding : 17-03-1991>
De toepassing van de wet wordt echter beperkt tot de regeling voor verplichte verzekering tegen ziekte- en invaliditeit, sector van de geneeskundige verzorging, wanneer belanghebbenden aanspraak maken op het pensioen, ingesteld bij de wet van 31 juli 1963 betreffende het pensioen van het personeel van de diensten voor scholen beroepsoriëntering en van de psycho-medisch-sociale centra, die een weddetoelage (van een Gemeenschap) ontvangen. <KB 1991-02-15/31, art. 2, 035; Inwerkingtreding : 17-03-1991>
```

### rsz-royal-decree-1969 p-a31b80c8576f1c54205383e2 (cited by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 8bis.<KB 2007-04-21/44, art. 1, 133; Inwerkingtreding : 01-01-2007 ; Opheffing : 01-01-2010 in wat betreft art. 8bis, § 1, tweede lid, 4°, § 2, tweede lid en § 3, tweede lid> §1. De toepassing van de wet wordt beperkt tot de regeling voor de verplichte verzekering tegen ziekte en invaliditeit, tot de regeling van de werkloosheid, [8 en tot de regeling voor rust- en overlevingspensioenen voor werknemers]8, wat betreft de gelegenheidsarbeiders tewerkgesteld bij een werkgever die ressorteert onder het Paritair Comité voor het tuinbouwbedrijf of het Paritair Comité voor de landbouw.
In de zin van dit artikel wordt als gelegenheidsarbeider beschouwd :
1° [12 wat de handarbeiders betreft die onder het Paritair Comité voor het tuinbouwbedrijf ressorteren [16 ...]16: de handarbeider tewerkgesteld gedurende maximaal [16 100 dagen]16 per kalenderjaar, tenzij de tewerkstelling bestaat uit het aanplanten en onderhouden van parken en tuinen;[13 ...]13]12
2° wat de handarbeiders betreft die ressorteren onder het Paritair Comité voor de landbouw ressorteren [16 , met uitzondering, voor de periode van 1 januari 2024 tot en met 31 december 2026, van de handarbeiders die tewerkgesteld zijn in een onderneming met als hoofdactiviteit, een activiteit die beantwoordt aan een omschrijving zoals opgenomen onder NACE-code 01.4 of onder NACE-code 01.5 met betrekking tot de activiteiten die het fokken van dieren betreffen]16 : de handarbeider tewerkgesteld aan werken op de eigen gronden van de werkgever of de gebruiker van diensten, gedurende maximaal [16 50 dagen]16 per kalenderjaar;
3° wat de handarbeiders betreft die onder het Paritair Comité voor de uitzendarbeid ressorteren [16 , met uitzondering, voor de periode van 1 januari 2024 tot en met 31 december 2026, van de handarbeiders die tewerkgesteld zijn in een onderneming met als hoofdactiviteit, een activiteit die beantwoordt aan een omschrijving zoals opgenomen onder NACE-code 01.4 of onder NACE-code 01.5 met betrekking tot de activiteiten die het fokken van dieren betreffen]16 : de handarbeider tewerkgesteld gedurende maximaal [16 100 dagen]16 per kalenderjaar bij een gebruiker die onder het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van het aanplanten en onderhouden van parken en tuinen ressorteert en de handarbeider tewerkgesteld aan werken op de eigen gronden van de gebruiker die onder het Paritair Comité voor de landbouw ressorteert, gedurende maximaal [16 50 dagen]16 per kalenderjaar;
4° [16 voor de periode van 1 januari 2024 tot en met 31 december 2026, wat de handarbeiders betreft die tewerkgesteld zijn in een onderneming met als hoofdactiviteit, een activiteit die beantwoordt aan een omschrijving zoals opgenomen onder NACE-code 01.4 of onder NACE-code 01.5 met betrekking tot de activiteiten die het fokken van dieren betreffen of de handarbeiders die tewerkgesteld zijn bij een gebruiker wiens onderneming met als hoofdactiviteit, een activiteit die beantwoordt aan een omschrijving zoals opgenomen onder NACE-code 01.4 of onder NACE-code 01.5 met betrekking tot de activiteiten die het fokken van dieren betreffen: de handarbeider tewerkgesteld gedurende maximaal 100 halve dagen per kalenderjaar voor de activiteiten die beantwoorden aan een omschrijving zoals opgenomen onder NACE-code 01.4 of onder NACE-code 01.5 met betrekking tot de activiteiten die het fokken van dieren betreffen. Onder "halve dag" wordt verstaan, een periode van 4 uur tussen middernacht en twaalf uur `s middags of tussen twaalf uur `s middags en middernacht. Indien het aantal uren wordt overschreden of bij overlapping over twee periodes, worden deze als twee halve dagen geteld.]16
[4 5° [16 ...]16]4
[11 6° [13 ...]13]11
[13 ...]13
[13 § 1/1. [16 ...]16]13
§ 2. De beperking van de onderwerping bedoeld in § 1, eerste lid, wordt beperkt tot maximaal [16 100 dagen]16 per handarbeider en per kalenderjaar.
[1 Voor de gelegenheidsarbeiders in de champignonteelt moet de tewerkstelling plaatsvinden bij één of meerdere werkgevers gedurende de periode van intense activiteit, beperkt per kalenderjaar tot 156 dagen per werkgever.[4 Wanneer de voorwaarden vermeld in § 2bis vervuld zijn, wordt de tewerkstelling van de werknemer niet beperkt tot de periode van intense activiteit van 156 dagen per kalenderjaar.]4]1
[16 ...]16
[13 ...]13
[13 § 2/1. [16 ...]16]13
[4 § 2bis. [16 In afwijking van § 2, eerste lid, moet, voor de gelegenheidsarbeiders in de champignonteelt, de tewerkstelling bij één of meerdere werkgevers plaatsvinden gedurende de periode van intense activiteit, beperkt tot 156 dagen per werkgever per kalenderjaar. De tewerkstelling van de werknemer wordt niet beperkt tot de periode van intense activiteit van 156 dagen per kalenderjaar voor zover gelijktijdig aan volgende voorwaarden is voldaan:]16
1° de betrokken werkgever verbindt zich ertoe het werk in zijn onderneming met eigen personeel, ingeschreven en aangegeven bij de Rijksdienst voor Sociale Zekerheid, onder het paritair comité voor het tuinbouwbedrijf uit te voeren.
2° [16 ...]16
3° de betrokken werkgever toont ieder jaar een tewerkstellingsvolume aan, uitgedrukt in voltijdse equivalent, dat minstens gelijk is aan het gemiddelde van de vier multifunctionele-aangiften bij de Rijksdienst voor Sociale zekerheid voor het kalenderjaar 2011.
4° Het paritair comité voor het tuinbouwbedrijf bekijkt jaarlijks of er voldaan is aan de voorwaarden onder 1°, 2° en 3°, evenals aan het naleven van de sectorale collectieve arbeidsovereenkomsten. Om na te gaan of de tewerkstellingsnorm bedoeld in 3° is nageleefd, vergelijkt het per werkgever het tewerkstellingsvolume van het afgelopen jaar met het tewerkstellingsvolume van het jaar 2011.
```

### rsz-royal-decree-1969 p-a4b2e4589ad8434ae82641f6 (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
5° de betrokken werkgever moet een schriftelijke aanvraag richten aan de voorzitter van het paritair comité voor het tuinbouwbedrijf, waarbij hij de cijfergegevens bedoeld onder 3° hierboven toevoegt en een verbintenis aangaat zoals vermeld onder 1°. Voor de ondernemingen waar een overlegorgaan bestaat, zoals een ondernemingsraad, een comité voor preventie en bescherming op het werk of een vakbondsafvaardiging, moet het akkoord van de werknemersvertegenwoordiging toegevoegd worden.
In het geval bedoeld in het eerste lid, 4°, bezorgt de voorzitter van het paritair comité voor het tuinbouwbedrijf het jaarlijks evaluatieverslag van voornoemd comité uiterlijk tegen 30 april aan de Minister van Sociale Zaken en de Minister van Werk.
Het jaarlijkse evaluatieverslag vermeld in de tweede lid wordt door de Minister van Werk aan de Nationale Arbeidsraad bezorgd.
De Minister van Sociale Zaken beschikt over een termijn van vijftien kalenderdagen om zich uit te spreken over het respecteren van de voorwaarden onder eerste lid 1°, 2° en 3° en van de sectorale collectieve arbeidsovereenkomsten en over het geheel of gedeeltelijk invorderen van de vrijgestelde bijdragen voor het betrokken kwartaal. Deze termijn begint te lopen vanaf het bezorgen van het verslag door de voorzitter van het paritair comité voor het tuinbouwbedrijf. Indien de Minister van Sociale Zaken binnen deze termijn geen beslissing neemt, dan wordt de beslissing geacht positief te zijn.
In het geval bedoeld in het eerste lid, 5°, moeten de schriftelijke aanvraag en verbintenis jaarlijks hernieuwd worden voor het daaropvolgende kalenderjaar, zodra de multifunctionele-aangiften van het lopende kalenderjaar gekend zijn.
De voorzitter van het paritair comité voor het tuinbouwbedrijf bezorgt de lijst van de werkgevers die een dergelijke aanvraag en verbintenis hebben bezorgd, aan de leden van de werkgroep "champignonteelt" van het paritair comité voor het tuinbouwbedrijf. De lijst wordt ter goedkeuring voorgelegd aan het paritair comité voor het tuinbouwbedrijf. De goedgekeurde lijst wordt aan de Rijksdienst voor Sociale zekerheid bezorgd.
Het paritair comité voor het tuinbouwbedrijf stelt een modeldocument op voor deze schriftelijke aanvraag en verbintenis.
De individuele bedrijfsregeling wordt jaarlijks geëvalueerd in de daartoe opgerichte werkgroep "champignonteelt" van het paritair comité voor het tuinbouwbedrijf.]4
[13 ...]13
[13 § 2bis/1. [16 ...]16]13
[11 § 2ter.[13 ...]13]11
§ 3. In geval van werkzaamheden uitgevoerd bij werkgevers of gebruikers die zowel onder het Paritair Comité voor het tuinbouwbedrijf als onder het Paritair Comité voor de landbouw ressorteren, is de toepassing van dit artikel beperkt tot [16 100 dagen]16 per arbeider en per kalenderjaar. Wanneer de gelegenheidsarbeider bedoeld in § 1, tweede lid, eveneens een gelegenheidsactiviteit uitoefent in de zin van [3 artikel 31ter]3 van dit besluit, is de cumulatie van de verschillende gelegenheidsactiviteiten beperkt tot [16 100 dagen]16 per kalenderjaar.
[16 ...]16
[16 Voor de toepassing van het eerste lid wordt één dag beschouwd als twee halve dagen voor de handarbeiders in een onderneming zoals bedoeld in § 1, tweede lid, 4°, met dien verstande dat het aantal gepresteerde dagen in deze laatste onderneming beperkt is tot maximaal 50 volledige of 100 halve dagen per handarbeider en per kalenderjaar.
In geval van werkzaamheden uitgevoerd bij werkgevers of gebruikers die onder het Paritair Comité voor de landbouw ressorteren en waarbij deels prestaties worden geleverd in een onderneming als bedoeld in § 1, tweede lid, 2°, en deels in een onderneming als bedoeld in § 1, tweede lid, 4°, wordt de toepassing van dit artikel beperkt tot maximaal 50 volledige of 100 halve dagen per handarbeider en per kalenderjaar, waarbij enkel voor wat de prestaties in een onderneming als bedoeld in § 1, tweede lid, 4° betreft, in halve dagen mag worden geteld.]16
§ 4. [1 De werkgever doet een onmiddellijke aangifte van tewerkstelling overeenkomstig artikel 5bis of 6 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
[12 Wordt niet als gelegenheidsarbeider in de zin van dit artikel beschouwd, de werknemer die in de loop van de 180 voorafgaande dagen in dezelfde onderneming heeft gewerkt met toepassing van de wet in een andere hoedanigheid dan die van gelegenheidsarbeider zoals hier omschreven.]12
Wanneer nagelaten is de gelegenheidsarbeiders in te schrijven in de ter zake opgelegde sociale documenten of wanneer de werkgever nalaat de onmiddellijke aangifte van tewerkstelling dagelijks te doen overeenkomstig artikel 5bis, § 2 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, kunnen de betrokken werknemers voor het hele kalenderjaar waarin dit werd nagelaten, niet in de hoedanigheid van gelegenheidsarbeiders bij deze werkgever bij de Rijksdienst voor Sociale Zekerheid worden aangegeven.
Voor de werknemers die nog niet in het bezit zijn van het gelegenheidsformulier, vraagt de werkgever vóór de tewerkstelling van deze werknemers het formulier voor het vaststellen van het aantal dagen tewerkstelling respectievelijk in de tuinbouwsector of de landbouwsector bij de instelling aangeduid door de Ministers van Werk en van Sociale Zaken. Deze ministers bepalen het model, de voorwaarden voor het afleveren en het bijhouden van dit formulier; in geen enkel geval wordt een duplicaat afgeleverd.
De werkgever parafeert eenmaal per week de aantekeningen van de werknemer. Indien de werkgever het gelegenheidsformulier niet parafeert, worden de aantekeningen van de werknemer als correct beschouwd tenzij het tegendeel wordt bewezen.]1
```

### social-security-act-1969 p-0d03a62e11b84cf0289c75f8 (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 2/3. [1 De toepassing van de wet wordt uitgebreid naar de personen die zijn aangeworven met een uitzendarbeidsovereenkomst voor onbepaalde duur in de zin van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers aangezien voor de bepaling van de rechten in het geheel van socialezekerheidsstelsels de periodes zonder uitzendopdracht bedoeld in paragraaf 3 van het voormelde artikel 8ter aan periodes van activiteit worden gelijkgesteld.]1
----------
(1)<Ingevoegd bij W 2017-09-30/01, art. 41, 066; Inwerkingtreding : 16-10-2017>
```

### social-security-act-1969 p-58cc8af3febf3c6524c54455 (cited by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 2/4.[1 De toepassing van de wet wordt uitgebreid naar de gelegenheidswerknemers tewerkgesteld bij een werkgever die ressorteert onder het paritair comité voor de begrafenisondernemingen.
Worden in de zin van dit artikel als gelegenheidswerknemers beschouwd : de werknemers die in de sector van de begrafenisondernemingen ter gelegenheid van een overlijden, occasioneel in dienst genomen worden en verbonden zijn door een arbeidsovereenkomst van bepaalde duur of voor een duidelijk omschreven werk. Het gaat daarbij uitsluitend om de werknemers die :
- taken als bode verrichten, transporten verzorgen, opbaringen verzorgen, een rouwkapel plaatsen, het onthaal in het rouwcentrum verzorgen en/ of bij de koffietafel helpen;
- de kist met het stoffelijk overschot of de urne met de as van de overledene dragen en in de (ceremonie)wagen plaatsen, de nabestaanden begeleiden en/of de (ceremonie)wagen besturen en net houden;
[2 - rouwdrukwerk klaarmaken voor verzending: plooien, in omslagen steken;
- kleine werkzaamheden op de begraafplaats uitvoeren, zoals accessoires plaatsen of wegnemen;
- kleine, niet-regelmatige onderhoudswerkzaamheden in en aan gebouwen in functie van bezoeken en ceremonies uitvoeren.]2
Voor deze werknemers geldt een verplichte tijdregistratie met opgave van het tijdstip van het begin en van het einde van de prestaties in de dimona.]1
----------
(1)<Ingevoegd bij W 2018-12-21/49, art. 49, 072; Inwerkingtreding : 01-04-2019>
(2)<W 2022-12-26/01, art. 50, 088; Inwerkingtreding : 01-01-2023>
```

### social-security-act-1969 p-a5d29f41a79dbbed065ad32a (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 3.Onverminderd het bepaalde in [1 Europese verordeningen of internationale overeenkomsten die onder meer betrekking hebben op de sociale zekerheid en waar België door gebonden is]1 en artikel 13, tweede lid, van de wet van 17 juli 1963 betreffende de overzeese sociale zekerheid, is deze wet van toepassing op de werknemers die in België in dienst zijn van een in België gevestigde werkgever of verbonden zijn aan een in België gevestigde exploitatiezetel.
----------
(1)<W 2022-12-05/06, art. 4, 087; Inwerkingtreding : 01-01-2021>
```

### rsz-royal-decree-1969 p-c3838846774bf0249ff59135 (context by lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
(5)<KB 2020-04-09/08, art. 3, 208; Inwerkingtreding : 01-03-2020>
(6)<KB 2020-12-28/04, art. 2, 217; Inwerkingtreding : 01-01-2021; Opheffing : 31-12-2021>
(7)<KB 2023-11-08/03, art. 2, 242; Inwerkingtreding : 01-07-2023>
(8)<KB 2023-12-17/13, art. 2, 244; Inwerkingtreding : 01-01-2024>
(9)<KB 2024-03-21/18, art. 2, 248; Inwerkingtreding : 01-01-2024>
(10)<KB 2026-04-14/05, art. 2, 259; Inwerkingtreding : 01-01-2024>
```

### rsz-royal-decree-1969 p-8995a7bce270b7d6df18d9f5 (cited by lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 31ter.[1 Een werknemer die wordt tewerkgesteld bij een werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het Hotelbedrijf wordt, voor de toepassing van dit artikel, beschouwd als een gelegenheidswerknemer indien de werkgever en de werknemer een arbeidsovereenkomst van bepaalde duur of voor een duidelijk omschreven werk sluiten van maximaal 2 opeenvolgende dagen.
Voor de werknemer die in bovenvermeld statuut zijn eerste 50 dagen per jaar presteert en voor de werkgever of, indien de werkgever ressorteert onder het paritair comité voor de uitzendarbeid, de gebruiker die dat jaar zijn eerste [3 200 dagen]3 gebruik maakt van gelegenheidswerknemers in deze sector, worden de bijdragen verschuldigd voor deze gelegenheidswerknemers ten aanzien van wie de werkgever gebruik maakt van artikel 5bis, § 3, 1° of 2°, van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, hierna gelegenheidswerknemers genoemd, berekend op een forfait van [2 ...]2 7,5 euro per begonnen uur [2 zonder meer te kunnen bedragen dan zes maal dit uurforfait of zes maal dit uurforfait per dagblok]2.
[4 Het bedrag in het vorige lid wordt aangepast overeenkomstig de bepalingen van artikel 32bis, §§ 1 en 2.]4
De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf dient, uitgezonderd indien hij een aangifte doet bedoeld in artikel 5bis, § 3, 1° van het voornoemde koninklijk besluit van 5 november 2002, een register voor werktijdregeling, bedoeld in artikel 4, § 3 van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, bij te houden waarin de gelegenheidswerknemers worden vermeld.
Onverminderd de bepalingen van het tweede lid van dit artikel, wanneer de onmiddellijke aangifte van tewerkstelling gedaan is voor een dagblok, overeenkomstig artikel 5bis, § 3, 2° van het voornoemde koninklijk besluit van 5 november 2002, terwijl het register voor werktijdregeling, bedoeld in artikel 4, § 3, van voornoemd koninklijk besluit nr. 5 van 23 oktober 1978, aangeeft, dat de werknemer meer uren heeft gepresteerd alsook wanneer de effectieve prestaties het aantal aangegeven uren overschrijden, worden de bijdragen verschuldigd voor de gelegenheidswerknemers berekend op het forfaitair dagblok van 45 euro, [4 ...]4 aangepast overeenkomstig de bepalingen van [4 artikel 32bis, §§ 1 en 2]4.
De voor de gelegenheidswerknemers verschuldigde bijdragen worden berekend op de werkelijke lonen, zonder dat deze lager kunnen zijn dan de forfaitaire daglonen bedoeld in artikel 25 voor de functie die de werknemer bekleedt, wanneer het bovengenoemde artikel op hem van toepassing zou zijn geweest :
1° wanneer de werkgever die er niet van vrijgesteld is, bij toepassing van het vierde lid, niet in het bezit is van het register voor werktijdregeling bedoeld in artikel 4, § 3, van het voornoemde koninklijk besluit nr. 5 van 23 oktober 1978 of het niet dagelijks bijhoudt;
2° wanneer de werkgever nalaat dagelijks de onmiddellijke aangifte van tewerkstelling te doen overeenkomstig artikel 5bis, § 3, van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling. "
De voor de gelegenheidswerknemer verschuldigde bijdragen worden berekend op het loon waarop de gelegenheidswerknemer recht zou hebben gehad indien hij was aangegeven conform artikel 25, onder de functie "Oberkelner(in) restaurant", met referentienummer 211B, zoals voorzien in artikel 2 van het ministerieel besluit van 30 april 2007 houdende uitvoering van artikel 25, § 1, eerste en tweede lid van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, indien het aan de werknemer toegekende contingent van 50 dagen, of het aan de werkgever toegekende contingent van [3 200 dagen]3 wordt overschreden.]1
----------
(1)<Hersteld bij KB 2013-11-12/06, art. 4, 162; Inwerkingtreding : 01-10-2013>
(2)<KB 2014-05-27/13, art. 1, 171; Inwerkingtreding : 01-04-2014>
(3)<KB 2015-10-23/08, art. 1, 179; Inwerkingtreding : 01-07-2015>
(4)<KB 2018-03-18/08, art. 3, 199; Inwerkingtreding : 01-01-2018>
```

### rsz-royal-decree-1969 p-aa6341f32d1482045762955d (context by lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 32.<KB 2007-04-21/44, art. 3, 133; Inwerkingtreding : 01-01-2007> § 1. De forfaitaire daglonen bedoeld [1 in artikel 26, § 1]1, worden gekoppeld aan de schommelingen van het prijsindexcijfer bedoeld in artikel 2 van het koninklijk besluit van 24 december 1993 tot uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen. Deze koppeling zal gebeuren overeenkomstig het bepaalde in artikel 16 van de wet met dien verstande dat voor de toepassing van dit artikel 16, door indexcijfer der consumptieprijzen moet verstaan worden, het prijsindexcijfer zoals hiervoor omschreven.
De eurogedeelten worden afgerond naar de hogere cent wanneer de derde decimaal gelijk is aan of hoger is dan vijf en naar de lagere cent wanneer de derde decimaal lager is dan vijf.
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
----------
(1)<KB 2016-07-15/03, art. 4, 184; Inwerkingtreding : 01-01-2017>
(2)<KB 2018-03-18/08, art. 4, 199; Inwerkingtreding : 01-01-2018>
```

### flemish-vlarem-ii-1995 p-14f68a05ebbfc4eda9101c12 (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.4.1.10. (vanaf 2019-10-01)
Criteria voor afval dat aanvaardbaar is op stortplaatsen voor gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d068d903097e2479e2759400 (context by lk-7cb6e1b5-b715-43a0-b41f-2317ea7e24ec)

```text
ART. 5.2.4.1.10. (vanaf 2019-10-01)
Criteria voor afval dat aanvaardbaar is op stortplaatsen voor gevaarlijke afvalstoffen
```

### constructiv-statutes-cao-2016 p-516f81b37479cb85a29547f7 (context by lk-8cff0119-5622-4d09-a410-c9bcf904ebf4)

```text
§ 4. De raad van bestuur kan slechts geldig § 4. Le conseil d'administration ne peut délibérer
beraadslagen wanneer, naast de voorzitter, ten valablement que si outre le président, un membre
minste één lid van de groep van de werkgevers en au moins du groupe des employeurs et un membre
ten minste één lid van de groep van de werknemers au moins du groupe des travailleurs sont présents.
aanwezig zijn.
```

### royal-decree-2007-12-27-gazette p-1e042a3fb934e2d5665145cc (context by lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
§ 4. L’enregistrement comme entrepreneur est accordé aux agences § 4. De registratie als aannemer wordt verleend aan uitzendkantoren
d’intérim agréées pour des activités dans le secteur de la construction die over een erkenning als uitzendkantoor beschikken voor uitzend-
qui remplissent les conditions fixées au § 1er. activiteiten in de bouwsector en voldoen aan de voorwaarden vermeld
in § 1.
```

### royal-decree-2007-12-27-gazette p-4c9f2d89aa0822ffe7376690 (cited by lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
§ 5. Le demandeur qui n’a pas en Belgique son domicile, son siège § 5. De aanvrager die zijn woonplaats, zijn maatschappelijke zetel,
social, son principal établissement ou son siège de direction ou zijn voornaamste inrichting of zijn zetel van bestuur of beheer niet in
d’administration, doit élire domicile en Belgique pour autant qu’il n’ait België heeft, moet in België woonplaats kiezen voorzover hij geen
pas mandaté un guichet d’entreprises visé à l’article 2, 7°, de la loi du mandaat heeft verleend aan een ondernemingsloket als bedoeld in
16 janvier 2003 portant création d’une Banque-Carrefour des Entrepri- artikel 2, 7°, van de wet van 16 januari 2003 tot oprichting van een
ses, modernisation du registre de commerce, création de guichets- Kruispuntbank van Ondernemingen, tot modernisering van het han-
entreprises agréés et portant diverses dispositions, pour répondre aux delsregister, tot oprichting van erkende ondernemingsloketten en
formalités administratives imposées par le présent arrêté concernant houdende diverse bepalingen, om in te staan voor het vervullen van
l’enregistrement comme entrepreneur sans préjudice des dispositions alle door dit besluit opgelegde administratieve formaliteiten met
de la loi du 5 mars 2002 transposant la Directive 96/71 du Parlement betrekking tot de registratie als aannemer, onverminderd de bepalingen
européen et du Conseil du 16 décembre 1996 concernant le détache- van de wet van 5 maart 2002 tot omzetting van de Richtlijn 96/71/EG
ment de travailleurs effectué dans le cadre d’une prestation de services van het Europees Parlement en de Raad van 16 december 1996
et instaurant un régime simplifié pour la tenue de documents sociaux betreffende de terbeschikkingstelling van werknemers met het oog op
par les entreprises qui détachent des travailleurs en Belgique. het verrichten van diensten, en tot invoering van een vereenvoudigd
stelsel betreffende het bijhouden van sociale documenten door onder-
nemingen die in België werknemers ter beschikking stellen.
Section 2. — Demande d’enregistrement Afdeling 2. — Aanvraag tot registratie
er
```

### royal-decree-2007-12-27-gazette p-1970196a4b92568123f0d381 (context by lk-b04b649a-3e7c-4406-9146-eb99191ca6db)

```text
Art. 3. § 1 . Pour être enregistré comme entrepreneur, une demande Art. 3. § 1. Om als aannemer te worden geregistreerd, moet door een
doit être introduite par un guichet d’entreprises visé à l’article 2, 7°, ondernemingsloket als bedoeld in artikel 2, 7°, van de wet van
de la loi du 16 janvier 2003 portant création d’une Banque-Carrefour 16 januari 2003 tot oprichting van een Kruispuntbank van Onderne-
des Entreprises, modernisation du registre de commerce, création de mingen, tot modernisering van het handelsregister, tot oprichting van
guichets-entreprises agréés et portant diverses dispositions, par le biais erkende ondernemingsloketten en houdende diverse bepalingen,
de la plate-forme automatisée centrale, auprès d’une commission via het centraal informaticaplatform een aanvraag worden ingediend
d’enregistrement visée à la section 5 ci-après et selon la distinction visée bij een in afdeling 5 hierna bedoelde registratiecommissie volgens het
au § 2. in § 2 vermelde onderscheid.
```

### constructiv-statutes-cao-2016 p-0840674d6d8bc128d2805534 (context by lk-bdb7ad54-7818-4532-ab1c-34e6171641c1)

```text
§ 3. De raad van bestuur beschikt over de ruimste § 3. Le conseil d'administration est investi des
bevoegdheden in verband met het bestuur van pouvoirs les plus étendus pour la gestion de
Constructiv en de verwezenlijking van zijn doel. Constructiv et pour la réalisation de son objet.
Het betreft onder andere: Cela concerne entre autres:
1° het uitzetten van de krachtlijnen en de 1° la définition des lignes de force et les priorités
prioriteiten van het sectoraal paritair beheer; de la gestion paritaire sectorielle;
2° het uitvoeren van alle wettelijke en statutaire 2° la réalisation de toutes missions légales et
opdrachten, waaronder de goedkeuring van de statutaires, dont l'approbation des comptes
jaarrekeningen en de begroting(en); annuels et du(des) budget(s);
3° het bepalen van de strategie m.b.t.: 3° la définition de la stratégie relative à:
a) het beheer van het onroerend goed; a) la gestion des biens immobiliers;
b) het beheer van de financiële reserves; b) la gestion des réserves financières;
c) de externe communicatie, ICT en andere c) la communication externe, I'ICT et les autres
ondersteunende materies; matières de support;
d) het algemeen personeelsbeleid. d) la gestion générale du personnel.
4° het bepalen van de modaliteiten in verband met 4° la définition des modalités relatives au soutien à
het ondersteunen van andere paritaire d'autres institutions paritaires dans le cadre de
instellingen voor de realisatle van hun la réalisation de leurs objectifs.
doelstellingen.
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 14/23
```

