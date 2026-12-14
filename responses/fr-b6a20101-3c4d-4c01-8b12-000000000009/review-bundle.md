# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 8.0,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.6,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 }
]
```

## lk-5ecbc2c1-e122-4669-ac15-610ec208a24b

- inputSha256: `f5d91e9ecfb8f9530d58100f73ad59ef9937666b32f25f887222a716c4bb9828`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5ecbc2c1-e122-4669-ac15-610ec208a24b",
 "kind": "deadline",
 "title": "RSZ data from declarations of works kept at most three years after completion, proceedings or recovery (art. 30bis, § 7/1, future law)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-security-act-1969",
   "sourceSha256": "ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882",
   "passageId": "p-932230bae82cddc3a1f7442d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd."
  },
  {
   "id": "e2",
   "sourceId": "social-security-act-1969",
   "sourceSha256": "ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882",
   "passageId": "p-932230bae82cddc3a1f7442d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na be"
  },
  {
   "id": "e3",
   "sourceId": "social-security-act-1969",
   "sourceSha256": "ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882",
   "passageId": "p-932230bae82cddc3a1f7442d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "indiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16"
  }
 ],
 "actor": {
  "text": "RSZ, as controller of the data processed under § 7.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Processes identification data of principals, contractors and subcontractors, the nature of the works and the place where they are carried out, for the purposes of art. 30bis.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Data are kept at most three years after completion of the works, after the end of court proceedings for non-compliance, or after recovery of sums due under § 8.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.",
  "Future-law paragraph; project notes attribute it to art. 203 of the Act of 15 May 2024, in force on a date the King sets and at the latest 1 January 2027. The footnote naming the amending act is outside the cited passage.",
  "This governs RSZ's retention, not Flie's; Flie's retention of its own declaration records is a separate decision."
 ]
}
```

### social-security-act-1969 p-607c26f11d8a3271ab153e8c (context, excerpt; full text: grep docs/legal-knowledge/generated/sources/social-security-act-1969.md)

```text
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comit� voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comit� voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 � 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in � 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in � 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van � 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
� 4. De opdrachtgever die voor de in � 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in � 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in � 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in � 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de �� 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in Belgi� gevestigde werkgever is, die geen sociale schulden in Belgi� heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de
[... 556 more characters]
```

### social-security-act-1969 p-932230bae82cddc3a1f7442d (cited)

```text
� 5. [9 De]9 opdrachtgever die de in � 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[9 De]9 aannemer die de in � 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
� 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
� 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in � 1, 1�, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in � 1, 1�, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, � 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in � 1, 1�, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financi�n.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1�, van het Sociaal Strafwetboek]2, die er om vragen.
[16 � 7/1. De verwerking van gegevens, bedoeld in � 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na be�indiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (context)

```text
� 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van � 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van � 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
� 9. [7 De Koning kan de toepassing van de �� 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer. [14 De mogelijke beperking van toepassing van � 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De Koning kan eveneens de toepassing van de �� 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op ��n enkele onderaannemer. [14 De mogelijke beperking van toepassing van � 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in � 1, 1�, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge � 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
� 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in � 1 vermelde werken uitsluitend voor priv�-doeleinden laat uitvoeren.
� 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
```

## lk-738f76c4-b502-4347-bb4b-97fb92416140

- inputSha256: `cf6170a469142662defcf13a96975b142b4781c96e25a3194af4edc44350e74e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-738f76c4-b502-4347-bb4b-97fb92416140",
 "kind": "reference",
 "title": "Report and preamble: tax withholding on invoices to be temporarily suspended until SPF Finances can publish tax debts; decree keeps the provisions",
 "actor": {
  "text": "Government (report to the King and preamble of the royal decree of 27 December 2007).",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "States that a pending bill / programme law will temporarily suspend the fiscal withholding obligation on invoices (and related joint liability) for about one year, until SPF Finances can publish its debtors' debts in compliance with privacy law.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Despite a Council of State remark, the decree keeps the implementing provisions on withholding and joint liability because the suspension is temporary.",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "Suspension described as lasting one year, pending the tax-debt database.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.",
  "Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.",
  "Describes a planned suspension in a bill that was not adopted text at the time; whether, when and how the suspension was enacted and lifted must be verified in the adopted programme law and later legislation.",
  "Cross-check 2026-12-08: fod-withholding-construction (p-d7d838e7c02ce790e2544281) states that the withholding and joint-liability provisions took effect for construction companies on 1 January 2009 and that arts. 54 and 55 WMGI apply from 1 January 2020. The act that enacted or lifted the suspension is not archived.",
  "Difference (Fable review 2026-12-08): the two language versions of the same report sentence differ. Quote e5 is the French 'suite à l’abrogation de l’obligation de retenue et de la responsabilité solidaire', while the Dutch column of the same passage says 'door de opschorting van de verplichting tot inhouding en van de hoofdelijke aansprakelijkheid' (royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104). The claim that the suspension is temporary follows the Dutch version and the rest of the report; this is a wording difference within one source, not a conflict between sources."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-01fb4e9221323c1c0ea5c5c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "parlement prévoit de suspendre l’obligation de retenues en matière de"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-189afc8ccc76624d88bdc10b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dettes fiscales durant un an, le temps de finaliser la banque de données"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1c7f16d32d3806bef7ad35ec",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "la loi-programme en préparation prévoit de, temporairement,"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-bfdb6a02625dc0f8e2a21399",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ne seront applicables que lorsque le SPF Finances sera dans la capacité"
  },
  {
   "id": "e5",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-aae736c5d95667989f3d3104",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de"
  },
  {
   "id": "e6",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-d988675a2a09a95dca765643",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "est en tout cas temporaire, il est jugé qu’il n’est pas opportun d’enlever"
  }
 ]
}
```

### royal-decree-2007-12-27-gazette p-8587f78c7a21df03d57c618d (context)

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

### royal-decree-2007-12-27-gazette p-01fb4e9221323c1c0ea5c5c8 (cited)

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

### royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b (context)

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

### royal-decree-2007-12-27-gazette p-599b4848b7d9479eb122ba17 (context)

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

### royal-decree-2007-12-27-gazette p-519e4e20a2e6315a9192637c (context)

```text
prise commerciale ou artisanale, et la rémunération des guichets Ondernemingen als handels- of ambachtsonderneming, en de vergoe-
d’entreprises agréés, modifié par les arrêtés des 5 juin et 21 septem- ding van de erkende ondernemingsloketten, gewijzigd bij de besluiten
bre 2004 et 22 décembre 2005; van 5 juni en 21 september 2004 en 22 december 2005,
Vu l’arrêté royal du 19 juin 2003 portant sur les modalités d’accès à la Gelet op het Koninklijk besluit van 19 juni 2003 houdende de nadere
Banque-carrefour des entreprises; regelen voor de toegang tot de Kruispuntbank van Ondernemingen;
Vu les avis de l’Inspecteur des Finances, donnés les 9 mai et Gelet op de adviezen van de Inspecteur van Financiën gegeven op
22 novembre 2007; 9 mei en 22 november 2007;
Vu l’accord de Notre Ministre du Budget donné le 23 novembre 2007; Gelet op de akkoordbevinding van Onze Minister van Begroting van
23 november 2007;
Vu l’avis du Comité de gestion de l’Office national de Sécurité sociale, Gelet op het advies van het Beheerscomité van de Rijksdienst voor
donné le 27 avril 2007; Sociale Zekerheid, gegeven op 27 april 2007;
Vu l’avis du Conseil national du travail, donné le 17 juillet 2007; Gelet op het advies van de Nationale Arbeidsraad, gegeven op
17 juli 2007;
Vu l’avis 43.899/2 du Conseil d’Etat, donné le 12 décembre 2007, Gelet op advies 43.899/2 van de Raad van State, gegeven op
en application de l’article 84, § 1er, alinéa 1er, 2°, des lois coordonnées 12 december 2007, met toepassing van artikel 84, § 1, eerste lid, 2°, van
sur le Conseil d’Etat; de gecoördineerde wetten op de Raad van State;
Vu l’urgence motivée par la nécessité de faire entrer en vigueur à la Gelet op het verzoek om spoedbehandeling gemotiveerd door het feit
date prévue, soit le 1er janvier 2008, les nouvelles mesures d’exécution dat de nieuwe maatregelen tot uitvoering van artikelen 400 tot 408 van
des articles 400 à 408 du CIR/92 et 30bis de l’arrêté royal du het WIB/92 en 30bis van het koninklijk besluit van 28 november 1969
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant tot uitvoering van de wet van 27 juni 1969 tot herziening van de
```

### royal-decree-2007-12-27-gazette p-1c7f16d32d3806bef7ad35ec (cited)

```text
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des besluitwet van 28 december 1944 betreffende de maatschappelijke
travailleurs tels que modifiés par la loi-programme du 27 avril 2007 afin zekerheid der arbeiders zoals gewijzigd bij de programmawet van
de mettre lesdites dispositions en conformité avec l’arrêt rendu le 27 april 2007 op de voorziene datum, namelijk 1 januari 2008, in
9 novembre 2006 par la Cour de justice des Communautés européennes werking moeten treden om voormelde bepalingen in overeenstemming
(réf. : C-433/04); te brengen met het arrest dat het Hof van Justitie van de Europese
Gemeenschappen op 9 november 2006 heeft gewezen (ref. : C-433/04);
Qu’à défaut de mesures d’exécution nouvelles les articles 400 à 408 Dat, bij gebrek aan nieuwe uitvoeringsmaatregelen, artikelen 400
du CIR/92 et 30bis de l’arrêté royal précité du 28 novembre 1969 ne tot 408 van het WIB/92 en 30bis van voormeld koninklijk besluit van
seraient plus opérants, certaines mesures contenues dans l’arrêté 28 november 1969 niet meer uitvoerbaar zouden zijn aangezien het Hof
d’exécution du 26 décembre 1998 ayant été sanctionnées par la Cour de van Justitie bepaalde maatregelen in het uitvoeringsbesluit van 26 decem-
justice; ber 1998 heeft veroordeeld;
Qu’il n’est pas dans les intentions du gouvernement de supprimer Dat de regering niet de bedoeling heeft deze maatregelen tot
purement et simplement ces mesures visant à lutter contre la fraude bestrijding van fraude in de bouwsector zomaar in te trekken;
dans le secteur de la construction;
Que, tenant compte de la condamnation intervenue le 9 novem- Dat, rekening houdende met de veroordeling op 9 november 2006 en
bre 2006 et des délais nécessaires aux différentes administrations pour met de voor de verschillende administraties nodige termijnen om te
pouvoir disposer des applications informatiques permettant d’appli- kunnen beschikken over informatica-applicaties waarbij de reglemen-
quer la réglementation sans contrevenir à nouveau aux articles 49 CE tering kan worden toegepast zonder nieuwe overtreding van artike-
et 50 CE la loi-programme en préparation prévoit de, temporairement, len 49 EG en 50 EG, voorziet de programmawet in voorbereiding in de
suspendre les mesures fiscales obligeant les commettants et entrepre- tijdelijke opschorting van de fiscale maatregelen waarbij de opdracht-
```

### royal-decree-2007-12-27-gazette p-bfdb6a02625dc0f8e2a21399 (context)

```text
neurs à effectuer des retenues sur factures à défaut de quoi leur gevers en aannemers verplicht zijn inhoudingen op facturen te doen,
responsabilité solidaire peut être mise en cause. Les textes en question zonder dewelke ze hoofdelijk aansprakelijk kunnen worden gesteld.
ne seront applicables que lorsque le SPF Finances sera dans la capacité Bedoelde teksten zullen slechts van toepassing zijn wanneer de FOD
de faire la publicité des dettes de ses débiteurs dans le respect de la loi Financiën de schulden van zijn schuldenaars zal kunnen bekendmaken
du 8 décembre 1992 relative à la protection de la vie privée à l’égard des mits naleving van de wet van 8 december 1992 tot bescherming van de
traitements de données à caractère personnel. Cette suspension n’entrant persoonlijke levenssfeer ten opzichte van de verwerking van persoons-
pas dans les mesures transitoires que le Roi peut prendre en application gegevens. Deze opschorting maakt geen deel uit van de overgangs-
de l’article 146 de la loi-programme du 27 avril 2007; maatregelen die de Koning bij toepassing van artikel 146 van de
programmawet van 27 april 2007 kan nemen;
Sur la proposition de Notre Vice-Premier Ministre et Ministre des Op de voordracht van Onze Vice-Eerste Minister en Minister van
Finances, de Notre Ministre de l’Economie et des Indépendants, de Financiën, Onze Minister van Economie en Zelfstandigen, Onze
Notre Ministre des Affaires sociales et de Notre Ministre de l’Emploi, Minister van Sociale Zaken en Onze Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
CHAPITRE I . — Champ d’application HOOFDSTUK I. — Werkingssfeer
er
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (context)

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

### royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104 (cited)

```text
tion évoluant tout le temps, cela est aussi valable pour cette liste. En van ernstige overtredingen. Aangezien de wetgeving steeds evolueert,
outre, le groupe d’impulsion doit garantir l’uniformité des décisions, ce is dit ook het geval voor die lijst. Bovendien moet de stuurgroep toezien
qui implique qu’il doit vérifier à ce que toutes les conditions soient op de eenvormigheid van de beslissingen, wat inhoudt dat ze moet
contrôlées de la même façon. Etant donné que ce point n’a pas posé nagaan of alle voorwaarden op dezelfde wijze worden gecontroleerd.
beaucoup de critiques et que reprendre une longue liste n’augmentera Aangezien dit punt tot nog toe geen problemen heeft gegeven en
pas la lisibilité des textes, il est jugé que l’avis ne doit pas être suivi sur aangezien een lange lijst opnemen de leesbaarheid van de teksten niet
ce point. zal bevorderen, wordt geoordeeld dat het advies op dit punt niet moet
worden gevolgd;
2° la remarque concernant la publication des avis du groupe 2° de opmerking betreffende de bekendmaking van de adviezen van
d’impulsion n’est pas pertinente. Ces avis doivent être portés à la de stuurgroep is niet pertinent. Deze adviezen moet aan alle belang-
connaissance de toute personne qui est intéressée. Donc, il faut prévoir stellenden kenbaar worden gemaakt. Derhalve moet een procedure
une procédure. Dans une phase transitoire, le système actuel est worden vastgelegd. In een overgangsfase wordt het huidige systeem
maintenu ce qui implique une publication au Moniteur belge comme la behouden dat erop neerkomt dat de bekendmaking via het Belgisch
publication des décisions coulées en force de chose jugée. Une erreur de Staatsblad gebeurt zoals de bekendmaking van in kracht van gewijsde
traduction dans le texte francophone de l’article 34 qui était peut-être à gegane uitspraken. Een vertaalfout in de Franstalige tekst van artikel 34
l’origine de la remarque, est corrigée; die misschien aan de oorsprong lag van de opmerking, werd verbeterd;
3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de 3° de opmerking dat er, door de opschorting van de verplichting tot
l’obligation de retenue et de la responsabilité solidaire, de fixer des inhouding en van de hoofdelijke aansprakelijkheid, geen reden is om
mesures d’exécution pour ces règles. Etant donné que l’arrêté forme un voor die regels de nodige uitvoeringsbepalingen vast te leggen.
tout qui essaie de régler tous les aspects d’exécution et que l’abrogation Aangezien dit besluit een volledig geheel vormt dat alle aspecten van
```

### royal-decree-2007-12-27-gazette p-d988675a2a09a95dca765643 (context)

```text
est en tout cas temporaire, il est jugé qu’il n’est pas opportun d’enlever de uitvoering poogt te regelen en aangezien de opschorting hoe dan
ces dispositions des textes pour les remettre dans quelques mois. ook tijdelijk is, wordt gemeend dat het niet opportuun is die bepalingen
nu uit de teksten te verwijderen om ze binnen enkele maanden terug in
te voeren.
Le Ministre des Finances, De Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
27 DECEMBRE 2007. — Arrêté royal portant exécution des 27 DECEMBER 2007. — Koninklijk besluit tot uitvoering van de
articles 400, 401, 403, 404 et 406 du Code des impôts sur les artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
revenus 1992 et de l’article 30bis de la loi du 27 juin 1969 révisant inkomstenbelastingen 1992 en van artikel 30bis van de wet van
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
travailleurs betreffende de maatschappelijke zekerheid der arbeiders
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 Gelet op de wet van 27 juni 1969 tot herziening van de besluitwet van
```

### royal-decree-2007-12-27-gazette p-72074cc781ccf3d378c7f784 (context)

```text
concernant la sécurité sociale des travailleurs, notamment l’article 30bis, 28 december 1944 betreffende de maatschappelijke zekerheid der
```

## lk-7abe16ad-12d3-4320-8957-8c57b8fde550

- inputSha256: `941cff8787c4f53fd856d01328fb4e5c63639d406b7cbc522bbb8ee0a642766d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7abe16ad-12d3-4320-8957-8c57b8fde550",
 "kind": "obligation",
 "title": "Royal decree 27 December 2007 art. 3 §2: competent registration commission for a contractor registration application",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-b4b412cdf72881d38420fedd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. De aanvraag tot registratie wordt gericht tot de voorzitter van de"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-b4b412cdf72881d38420fedd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de aanvrager zijn woonplaats heeft, wanneer het een natuurlijk"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-b4b412cdf72881d38420fedd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de aanvrager zijn maatschappelijke zetel heeft, wanneer het een"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-b4b412cdf72881d38420fedd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden gericht tot de voorzitter van de centrale registratiecommissie."
  }
 ],
 "actor": {
  "text": "Applicant for registration as a contractor.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Address the registration application to the chair of the commission of the area of the applicant's domicile (natural person), registered seat (legal person), main establishment (temporary or silent partnership) or a partner's domicile or seat (maatschap); an applicant under art. 2 §5 (no domicile, seat or establishment in Belgium) addresses it to the chair of the central registration commission.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Applicant established outside Belgium within the meaning of art. 2 §5 goes to the central commission.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.",
  "Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. The art. 3 read here no longer exists: the consolidated text carries under art. 3 a different rule (meat sector: the contractor is treated as the principal), restored by the royal decree of 16 December 2015, in force 22 December 2015. Claims unchanged; they describe the first publication only.",
  "Follow-up 2026-12-09: in the consolidated text royal-decree-2007-12-27, art. 3 (passage p-5e7b6fdc69fb80c7804dd495) was restored by royal decree 2015-12-16/09 (in force 22 December 2015) with a different rule for the meat sector, and registration was abolished (arts. 4 to 18 repealed from 1 September 2012); no current proposition replaces this one."
 ]
}
```

### royal-decree-2007-12-27-gazette p-1970196a4b92568123f0d381 (context)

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

### royal-decree-2007-12-27-gazette p-b4b412cdf72881d38420fedd (cited)

```text
§ 2. La demande d’enregistrement est adressée au président de la § 2. De aanvraag tot registratie wordt gericht tot de voorzitter van de
commission dans le ressort de laquelle : commissie van het gebied waar :
- le demandeur a son domicile, s’il s’agit d’une personne physique; - de aanvrager zijn woonplaats heeft, wanneer het een natuurlijk
persoon betreft;
- le demandeur a son siège social, s’il s’agit d’une personne morale; - de aanvrager zijn maatschappelijke zetel heeft, wanneer het een
rechtspersoon betreft;
- le demandeur a son principal établissement, s’il s’agit d’une société - de aanvrager zijn voornaamste inrichting heeft, wanneer het een
momentanée ou d’une société interne; tijdelijke handelsvennootschap of een stille handelsvennootschap betreft;
- un des associés a son domicile ou son siège social, s’il s’agit d’une - één van de vennoten zijn woonplaats of maatschappelijke zetel
société de droit commun. heeft, wanneer het een maatschap betreft.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66279
En ce qui concerne le demandeur visé à l’article 2, § 5, la demande Wat de in artikel 2, § 5, bedoelde aanvrager betreft, moet de aanvraag
doit être adressée au président de la commission d’enregistrement worden gericht tot de voorzitter van de centrale registratiecommissie.
centrale.
```

### royal-decree-2007-12-27-gazette p-ba125c8a346a8813a4c243da (context)

```text
Art. 4. Le modèle de la demande d’enregistrement est fixé par le Art. 4. Het model van de aanvraag tot registratie wordt vastgesteld
dirigeant de l’administration en charge de l’établissement et du door de leidinggevende ambtenaar van de administratie bevoegd voor
recouvrement des impôts sur les revenus. Elle est signée par le de vestiging en de invordering van de inkomstenbelastingen. De
demandeur ou par son mandataire légal ou statutaire. aanvraag wordt ondertekend door de aanvrager of door zijn wettelijke
of statutaire lasthebber.
```

## lk-7b342a47-cede-4eee-9ed6-192d9a8ea936

- inputSha256: `80845479be9d32b3a2c5ae633facfda713235d65fd66fbad2f1c39550dfb106a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7b342a47-cede-4eee-9ed6-192d9a8ea936",
 "kind": "reference",
 "title": "Committee report: member states the self-employed withholding obligation would only be operational at the end of 2025",
 "actor": {
  "text": "Committee members Ms Vanrobaeys (Vooruit) and Ms Houtmeyers (N-VA), as recorded in the report.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Ms Vanrobaeys states, in a question, that the withholding obligation will only be operational at the end of 2025 because RSZ/ONSS still has to carry out IT developments; Ms Houtmeyers concludes the measure yields no net revenue in 2024 and 2025 and only some millions from 2026.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Operational date stated by a member as end of 2025, dependent on RSZ/ONSS IT developments.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Parliamentary committee report (Chamber DOC 55 3697/010, 14 December 2023, Social Affairs committee report on arts. 65-81 of the draft Programme Act) is preparatory work, not law. It records statements by the minister and committee members; the adopted Programme Act of 22 December 2023, its Belgian Official Gazette publication, implementing royal decrees and the current consolidated version must be checked before relying on any element.",
  "These are statements and questions by committee members; the minister's recorded answers in the report do not confirm the date. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified. (corrected after the Fable review of 2026-12-08)",
  "Do not use this proposition as a commencement date for any Flie rule.",
  "Contradiction: the member's 'end of 2025' expectation is contradicted by RSVZ guidance, which gives 30 October 2026 as the application date (rsvz-withholding p-1240245f018e3618a0ddb72c). Correction 2026-12-08: RSVZ's press release of 28 September 2026 (rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba; same text on news.belgium.be, news-rsvz-withholding-2026-09-28 p-e4615daee3c18eaa21b435ab, p-f3dcae0ec64cfe4ef12933db) does not give 30 October: it says the withholding starts 'eind oktober' 2026, with warning letters from 1 October 2026. It too contradicts the 'end of 2025' expectation; neither is law.",
  "Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (DLPA law-firm article, undated; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text) is headed 'from 1 October 2026' and its introduction says checks start then (p-a1c29d4f3fec3af9eb3cc400), but its 'Inwerkingtreding' paragraph (p-7c1d5dff22339172a4742dfb) says the system becomes operational on 1 October 2026, when RSVZ sends the first reminder letters, and that the first withholdings on invoices can be applied from 30 October 2026. securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026, also private-sector guidance; p-4b0bfbb4c81384243efc60ed, p-435f3ea6af0f4039b1f7c748) says the same. Read in full, 1 October 2026 is the start of RSVZ's reminder letters and 30 October 2026 the first withholding date, which agrees with Embuild Antwerpen (embuild-antwerpen-rsvz-withholding-2026-10-30) and RSVZ guidance; only DLPA's heading and introduction put the withholding check at 1 October. No archived legal text states either date, and whether any instrument sets them is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed), so neither date is confirmed by law. (corrected after the Fable review of 2026-12-08)",
  "Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-7c1d5dff22339172a4742dfb, private commentary, not law) says the RSVZ withholding was originally planned for 1 January 2026 and postponed to 1 October 2026 (reminder letters) with first withholdings from 30 October 2026; this also departs from the member's 'end of 2025' expectation. No archived legal text records a 1 January 2026 or 1 October 2026 date, and the archived royal-decree-38-1967 notes give art. 15/1 an entry into force of 1 July 2024 (p-d1fd1bc5f33efbce48d7361d); whether any instrument defers application is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed); the archived texts can be read together without one, because the § 6 duty arises only once the public database lists the debtor (royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c, p-128cadafd96d426933a3f9ca). (corrected after the Fable review of 2026-12-08)",
  "Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified. (corrected after the Fable review of 2026-12-08)",
  "Note (Fable review 2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-75436baed82338201ac0123a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "— L’obligation de retenue ne sera opérationnelle que"
  },
  {
   "id": "e2",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-75436baed82338201ac0123a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "fin 2025. L’ONSS doit encore effectuer les développe-"
  },
  {
   "id": "e3",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-448779aab39c9265d543089e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mme Houtmeyers en conclut que pour 2024 et 2025,"
  },
  {
   "id": "e4",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-448779aab39c9265d543089e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mais ce n’est qu’à partir de 2026 qu’elle permettra"
  }
 ]
}
```

### chamber-55-3697-010 p-a62ff239e6c55974866a86b6 (context)

```text
1) Outre l’aide financière, le ministre prévoit-il aussi de 1) Zal de minister de socialeverzekeringsfondsen
proposer des bonnes pratiques aux caisses d’assurances niet alleen financieel bijstaan, maar ook best practices
sociales afin qu’elles puissent remplir au mieux leur rôle? aanbieden over hoe ze deze rol kunnen uitoefenen met
het meeste kans op succes?
2) Il faut une cohérence avec les mesures prises par 2) Er is aansluiting nodig met de maatregelen op vlak
les entités fédérées en matière de prévention. Le ministre van preventie die de deelstaten nemen. Heeft de minister
s’est-il déjà concerté au niveau interfédéral avec les al interfederaal met de deelstaten overlegd? Zijn er fora
entités fédérées? Des accords ont-ils déjà été conclus waar daaromtrent afspraken worden gemaakt?
sur cette question?
Mme Anja Vanrobaeys (Vooruit) et son groupe sous- Mevrouw Anja Vanrobaeys (Vooruit) en haar fractie
crivent pleinement aux mesures inscrites dans la loi- staan volledig achter de maatregelen opgenomen in
programme. Ces initiatives permettront de lutter contre de programmawet. Deze initiatieven zullen de sociale
la fraude sociale et le dumping chez les travailleurs fraude en dumping bij zelfstandigen tegengaan. De cij-
indépendants. Les chiffres présentés par le ministre sont fers die voorgelegd zijn door de minister spreken voor
on ne peut plus clairs. Les infractions dans ce domaine, zich. Hierbij leiden wanpraktijken, soms georganiseerd
qui résultent parfois de carrousels internationaux, sapent door internationale carrousels, tot de ondermijning van
la sécurité sociale et entraînent une concurrence déloyale de sociale zekerheid en oneerlijke concurrentie voor
pour les travailleurs indépendants. de zelfstandigen.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
16 DOC 55 3697/010
```

### chamber-55-3697-010 p-75436baed82338201ac0123a (cited)

```text
Pour Mme Vanrobaeys, on peut encore aller un cran Voor mevrouw Vanrobaeys mag het nog een stap
plus loin. Les donneurs d’ordre devraient être soumis à verder gaan. Opdrachtgevers zouden hoofdelijk aan-
la responsabilité solidaire. Il est par ailleurs positif que sprakelijk moeten worden gesteld. Het is ook goed dat
les données relatives aux sous-traitants et à leurs dettes de gegevens over onderaannemers en hun sociale
sociales soient publiées sur le site internet https://www​ schulden via de website www.checkinhoudingsplicht​.be
.checkobligationderetenue.​ be/​ . Les donneurs d’ordre ont openbaar zijn. Opdrachtgevers kunnen nu eerst nagaan
désormais la possibilité de vérifier si leurs sous-traitants of hun onderaannemers geen sociale schulden hebben.
n’ont pas de dettes sociales.
L’intervenante pose encore deux questions: Het commissielid heeft nog twee vragen:
— L’obligation de retenue ne sera opérationnelle que — De inhoudingsplicht zal pas operationeel zijn eind
fin 2025. L’ONSS doit encore effectuer les développe- 2025. Het RSZ moet nog de nodige IT-ontwikkelingen
ments informatiques nécessaires à cette fin. L’ONSS doorvoeren. Zal het RSZ voldoende middelen hebben
disposera-t-elle de moyens suffisants pour mener à om dit zeker tegen eind 2025 te realiseren?
bien ce chantier d’ici la fin 2025?
— Pourquoi l’obligation de retenue se limite-t-elle à — Waarom wordt de inhoudingsplicht beperkt tot twee
deux secteurs? Prévoit-on d’étendre celle-ci à d’autres sectoren? Zal er een uitbreiding komen?
secteurs?
B. Réponses du ministre B. Antwoorden van de minister
M. David Clarinval, vice-premier ministre et ministre De heer David Clarinval, vice-eersteminister en
des Classes moyennes et des Indépendants, rappelle minister van Middenstand, Zelfstandigen, kmo’s en
```

### chamber-55-3697-010 p-13c703deb02a8b788fd7a325 (context)

```text
que le problème de la fraude aux associés actifs avait Landbouw, Institutionele Hervormingen en Democratische
déjà été évoqué l’année dernière, et c’est la raison pour Vernieuwing, wijst erop dat fraude met werkende venno-
laquelle il semble plus que pertinent de mettre en œuvre ten reeds vorig jaar aan bod is gekomen. Het is dan ook
les mesures en projet. meer dan relevant om de maatregelen uit het ontwerp
ten uitvoer te leggen.
Mais d’autres techniques de fraude ont été identifiées, Maar er werden ook andere fraudetechnieken bloot-
comme par exemple le recours abusif au statut de pri- gelegd, zoals het onterechte gebruik van de primo-
mo-starter, qui permet notamment de bénéficier d’une starterstatus, die recht geeft op een sociale verzekering
couverture sociale et d’un titre de séjour. Cette fraude en een verblijfstitel. Tot voor kort vormde die fraude de
était jusqu’il y a peu la principale porte d’entrée de la voornaamste toegangspoort tot de sociale fraude in ons
fraude sociale dans notre pays, il y a été mis fin en modi- land. Via een aanpassing van de relevante bepalingen
fiant les dispositions pertinentes de l’arrêté royal n° 38 van koninklijk besluit nr. 38 van 27 juli 1967 werd daar
du 27 juillet 1967: désormais, les caisses d’assurances een einde aan gemaakt. Voortaan hebben de sociale-
sociales ont une vision claire de la situation au sein de verzekeringsfondsen inzake de aansluitingen onder de
leurs diverses branches locales de même qu’au sein des primo-starterstatus duidelijk zicht op de situatie binnen
autres caisses en ce qui concerne les affiliations sous hun verscheidene lokale takken én op de situatie bij de
statut de primo-starter, ce qui permet de lutter contre andere fondsen, waardoor kan worden opgetreden tegen
les inscriptions multiples ou successives. veelvuldige of opeenvolgende inschrijvingen.
Les dispositions en projet contiennent une mesure De bepalingen over de strijd tegen de sociale fraude
supplémentaire dans cet effort de lutte contre la fraude in het ontwerp van programmawet bevatten een extra
```

### chamber-55-3697-010 p-639eca220ece6a8bcc570024 (context)

```text
taux d’emploi. België en halen de werkzaamheidsgraad naar beneden.
Selon le CGG, 40 % des travailleurs indépendants Volgens het ABC bevinden zich onder de buitenlandse
étrangers sont de faux travailleurs indépendants. Cela zelfstandigen 40 % schijnzelfstandigen. Dit komt neer
représente 30.000 individus. Ce groupe ne cotise jamais op 30.000 casussen. Deze groep draagt nooit bij aan de
à la sécurité sociale et constitue un coût direct et indirect sociale zekerheid en berokkent het socialezekerheids-
pour le système de sécurité sociale. stelsel directe en indirecte kosten.
En outre, les créances impayées de cotisations sociales Daarnaast worden openstaande vorderingen aan
et d’impôts ne sont jamais ou presque jamais recouvrées sociale bijdragen en belastingen in het buitenland nooit
à l’étranger. Dans certains cas, ces indépendants sou- of amper ingevorderd. Soms willen deze zelfstandigen
haitent obtenir des droits de séjour, en combinaison ou verblijfsrechten verkrijgen, al dan niet in combinatie met
non avec des prestations sociales. Dans d’autres cas, il sociale voordelen. Soms gaat het over schijnzelfstandig-
s’agit de faux indépendants pour qui aucune cotisation heid waarop geen RSZ-bijdrage of belasting wordt geïnd.
ONSS ou aucune taxe n’est perçue. Par cas, le montant Per case loopt de niet ingevorderde bijdrage of belasting
non perçu s’élève en moyenne à 10.000 euros. Il s’agit gemiddeld op tot 10.000 euro. Er zijn 30.000 casussen.
de 30.000 cas. Selon l’intervenante, les intéressés font De sociale zekerheid loopt dus 300 miljoen euro mis,
donc perdre 300 millions d’euros à la sécurité sociale. aldus de spreekster.
Selon le groupe N-VA, cette mesure de la loi-pro- De N-VA-fractie vindt deze maatregel uit de program-
gramme est très insuffisante. Elle ne s’appliquera qu’à mawet een druppel op de hete plaat. De maatregel
deux secteurs. En outre, s’il a déjà des dettes au titre is van toepassing op slechts twee sectoren. Als er
de l’obligation de retenue à l’égard de l’ONSS et du bovendien al schulden bestaan in het kader van de
```

### chamber-55-3697-010 p-448779aab39c9265d543089e (cited)

```text
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 9
fisc, le sous-traitant concerné ne sera pas soumis à la inhoudingsverplichting van de RSZ en de fiscus, dan zal
nouvelle obligation de retenue. de betrokken onderaannemer niet worden onderworpen
aan de nieuwe inhoudingsplicht.
Mme Houtmeyers en conclut que pour 2024 et 2025, Mevrouw Houtmeyers concludeert dat voor 2024 en
cette mesure anti-fraude ne rapportera rien. Les recettes 2025 deze maatregel tegen fraudebestrijding helemaal
suffiront à couvrir le coût de cette nouvelle procédure niets oplevert. De opbrengsten zullen genoeg zijn om
mais ce n’est qu’à partir de 2026 qu’elle permettra de kosten van deze nieuwe procedure te dekken. Pas
d’engranger quelques millions de recettes. Les actions vanaf 2026 zal het resulteren in enkele miljoenen op-
se feront donc attendre alors que le problème est très brengst. De acties laten dus op zich wachten, terwijl het
actuel. probleem zeer actueel is.
L’intervenante pose les questions suivantes à propos Het commissielid stelt volgende vragen met betrek-
de ces articles: king tot deze artikels:
1) Pourquoi cette mesure est-elle introduite dans deux 1) Waarom wordt deze maatregel in twee sectoren
secteurs? Pourquoi cette restriction? ingevoerd? Vanwaar deze beperking?
2) De quels chiffres dispose-t-on en ce qui concerne 2) Wat zijn de beschikbare cijfers van fictieve aanslui-
les affiliations fictives? Le ministre a-t-il déjà calculé le tingen? Heeft de minister al berekend wat het potentieel
manque à gagner potentiel en matière de cotisations bedrag is aan gemiste inkomsten uit de sociale bijdragen
sociales et d’impôts? en belastingen?
```

### chamber-55-3697-010 p-2038e2e8972b70182d315992 (context)

```text
3) Les dettes impayées à l’étranger sont à peine 3) De openstaande schulden in het buitenland worden
récupérées, voire pas du tout. Ces dettes impayées sont amper of niet ingevorderd. Deze openstaande schulden
plutôt présentées comme des exceptions à l’égard de worden net aangehaald als uitzondering voor de nieuwe
la nouvelle obligation de retenue. C’est contradictoire. inhoudingsplicht. Dat is contradictorisch. Waarom is
Pourquoi cette mesure a-t-elle été prévue? deze maatregel van toepassing?
4) La nouvelle procédure exige un effort de la part 4) De nieuwe procedure vraagt een inspanning van
des caisses d’assurances sociales et de l’INASTI. Ils de socialeverzekeringsfondsen en de RSVZ. Zij krijgen
recevront pour cela 3 millions d’euros en 2024. Que hiervoor 3 miljoen euro in 2024. Waarvoor staan deze
représentent ces 3 millions d’euros? S’agit-il d’un coût 3 miljoen euro? Gaat het om een arbeidskost voor het
salarial pour le recrutement de nouveaux contrôleurs? aanwerven van nieuwe controleurs? Zijn deze mensen
Ces personnes ont-elles déjà été trouvées? al gevonden?
5) Le CGG indique qu’une solution structurelle sera 5) Het ABC geeft aan dat een structurele oplossing
nécessaire pour recouvrer les cotisations et les impôts nodig is om de openstaande invorderingen aan bijdragen
impayés à l’étranger. Que va-t-on entreprendre sur le en belastingen in het buitenland te innen. Wat zal er struc-
plan structurel dans les mois à venir? tureel nog ondernomen worden de komende maanden?
Le membre de la commission conclut de ce qui pré- Het commissielid besluit dat deze maatregel niet ge-
cède que cette mesure ne témoigne pas d’une approche tuigt van een krachtdadige aanpak. Ze zal de maatregel
vigoureuse. Elle la soutiendra, mais il faudra aller plus steunen, maar er moet meer gebeuren in de toekomst.
loin à l’avenir.
En ce qui concerne le soutien de la santé mentale Wat de ondersteuning van zelfstandigen op mentaal
```

## lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea

- inputSha256: `91b30f17028246e480af26a3e54cf8770ad8fd2f2a5126e71947632b4f6270bd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea",
 "kind": "threshold",
 "title": "Royal decree 27 December 2007 art. 31 (first publication): declaration-of-works exemption below EUR 25,000 without subcontractor",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-36eec66f7039f2e84b3645d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-36eec66f7039f2e84b3645d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aannemers die geen beroep doen op een onderaannemer, voor de"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-36eec66f7039f2e84b3645d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "werken waarvoor het totaal bedrag, exclusief de belasting over de"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-36eec66f7039f2e84b3645d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "25.000,00 EUR."
  }
 ],
 "actor": {
  "text": "Contractor who does not use a subcontractor.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Art. 30bis §7 (declaration of works) does not apply.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Total amount excluding VAT of the works entrusted to the contractor is below the threshold.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Below EUR 25,000.00 excluding VAT.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "First-publication amount only. The archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) gives the current art. 31 as amended by the royal decree of 21 December 2013 (art. 3), in force 1 January 2014: no declaration for a contractor without a subcontractor below EUR 30,000.00 excluding VAT, nor for a contractor using one single subcontractor ('één enkel onderaannemer') below EUR 5,000.00 excluding VAT. Do not use EUR 25,000 as a current threshold. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: a limitation said the amending instrument was not verified in this archive and described the EUR 5,000 case as 'at least one subcontractor'. The consolidated text is archived; the limitation now cites the royal decree of 21 December 2013 and the law's wording 'one single subcontractor' (with two or more there is no exemption). Claims unchanged.",
  "Follow-up 2026-12-09: the current art. 31 (EUR 30,000 without a subcontractor, EUR 5,000 with one single subcontractor, from 1 January 2014) is stated in lk-a256f07f-419a-49f2-85e4-27c0093d0a9b, citing the consolidated text royal-decree-2007-12-27; the delegation in art. 30bis, § 9, of the Act is in lk-b916c4ee."
 ],
 "lifecycle": {
  "state": "SUPERSEDED",
  "reason": "Formally REJECTED as superseded: EUR 25,000 is the first-publication amount of royal decree of 27 December 2007 art. 31; the consolidated text, as amended by the royal decree of 21 December 2013 art. 3 with effect from 1 January 2014, has EUR 30,000 (no subcontractor) and EUR 5,000 (one single subcontractor). Kept unchanged as the historical record; do not use EUR 25,000 as a current threshold.",
  "successorIds": [
   "lk-a256f07f-419a-49f2-85e4-27c0093d0a9b"
  ]
 }
}
```

### royal-decree-2007-12-27-gazette p-2700ad5265b9272c50cc0d99 (context)

```text
§ 2. Par date de fin des travaux on entend la date à laquelle la § 2. Onder einddatum van de werken wordt verstaan : de datum
présence des entrepreneurs et sous-traitants éventuels ne se justifie plus waarop de aanwezigheid van de aannemer en de eventuele onderaan-
sur le chantier, les travaux commandés étant terminés le matériel et les nemers op de werf niet langer gerechtvaardigd is, omdat de bestelde
travailleurs de(s) l’entrepreneur(s) concerné(s) n’ayant plus de raison werken zijn beëindigd, het materiaal en de werknemers van de
d’être sur le chantier et le chantier étant nettoyé. betrokken aannemer(s) zich niet langer gerechtvaardigd op de werf
bevinden en de werf is opgekuist.
Par date de début d’intervention d’un sous-traitant on entend la date Onder begindatum van de werken van een onderaannemer wordt
à laquelle celui-ci intervient physiquement pour la première fois sur le verstaan : de datum waarop de onderaannemer voor het eerst fysiek
chantier afin de commencer à exécuter la convention conclue avec son aanwezig is op de werf om met de uitvoering van het contract met de
entrepreneur. aannemer een aanvang te nemen.
Par date de fin d’intervention d’un sous-traitant on entend la date à Onder einddatum van de werken van een onderaannemer wordt
laquelle la présence dudit sous-traitants ne se justifie plus sur le verstaan : de datum waarop de aanwezigheid van de bedoelde
chantier, les travaux commandés étant terminés le matériel et les onderaannemer op de werf niet langer gerechtvaardigd is omdat de
travailleurs de(s) l’entrepreneur(s) concerné(s) n’ayant plus de raison bestelde werken zijn beëindigd omdat de bestelde werken zijn
d’être sur le chantier et le chantier étant nettoyé. beëindigd, het materiaal en de werknemers van de betrokken aanne-
mer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf
is opgekuist.
```

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (cited)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (context)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

## lk-9baf03d0-2562-420c-ad8c-7975094cdec9

- inputSha256: `03a4c5a976f4e5e25c8705cef0506b45ae854061ca2ac9f568bdac875f11a7da`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9baf03d0-2562-420c-ad8c-7975094cdec9",
 "kind": "definition",
 "title": "Royal decree of 27 December 2007, article 1: activities covered by article 400, 1° CIR 92 and article 30bis § 1, 1° are those of article 20 § 2 of VAT royal decree no. 1",
 "actor": {
  "text": "Royal decree of 27 December 2007, chapter I (scope).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Defines the activities within article 400, 1° CIR 92 and article 30bis, § 1, 1° of the Act of 27 June 1969 as the activities in article 20, § 2 of VAT royal decree no. 1 of 29 December 1992.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.",
  "A parallel proposition may exist from the archived consolidated copy royal-decree-2007-12-27 (handled separately); reconcile before review.",
  "Text as first published. Cross-check 2026-12-08: in royal-decree-2007-12-27 (consolidated) art. 1 now designates security-services activities under art. 53, first paragraph, 1°, b WMGI and art. 30ter (text of the royal decree of 17.07.2013, in force 1 September 2013, p-e66fe06fdaeab2b70c6c0a6d, p-589fa99b71948c71da8ea551); the reference to art. 20 § 2 of VAT royal decree no. 1 now sits in the statutes (recovery-code-art-53, p-8e32324d6420a081a27645cc; social-security-act-1969 art. 30bis § 1, p-e912ae67d2080c9e4ec2ce1c). Art. 20 § 2 is archived as vat-royal-decree-1-art-20 (p-832fa2b5680f41fcc33433a2, current text from 1 January 2024). Article 38 sets a different scope for article 30bis § 7 from 1 January 2008 to 31 May 2009 (see the declarations-of-works proposition)."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181",
  "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-cf73224791fa23401e836c4a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Les activités visées à l’article 400, 1°, du Code des impôts"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-cf73224791fa23401e836c4a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-cf73224791fa23401e836c4a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer"
  }
 ]
}
```

### royal-decree-2007-12-27-gazette p-bfdb6a02625dc0f8e2a21399 (context)

```text
neurs à effectuer des retenues sur factures à défaut de quoi leur gevers en aannemers verplicht zijn inhoudingen op facturen te doen,
responsabilité solidaire peut être mise en cause. Les textes en question zonder dewelke ze hoofdelijk aansprakelijk kunnen worden gesteld.
ne seront applicables que lorsque le SPF Finances sera dans la capacité Bedoelde teksten zullen slechts van toepassing zijn wanneer de FOD
de faire la publicité des dettes de ses débiteurs dans le respect de la loi Financiën de schulden van zijn schuldenaars zal kunnen bekendmaken
du 8 décembre 1992 relative à la protection de la vie privée à l’égard des mits naleving van de wet van 8 december 1992 tot bescherming van de
traitements de données à caractère personnel. Cette suspension n’entrant persoonlijke levenssfeer ten opzichte van de verwerking van persoons-
pas dans les mesures transitoires que le Roi peut prendre en application gegevens. Deze opschorting maakt geen deel uit van de overgangs-
de l’article 146 de la loi-programme du 27 avril 2007; maatregelen die de Koning bij toepassing van artikel 146 van de
programmawet van 27 april 2007 kan nemen;
Sur la proposition de Notre Vice-Premier Ministre et Ministre des Op de voordracht van Onze Vice-Eerste Minister en Minister van
Finances, de Notre Ministre de l’Economie et des Indépendants, de Financiën, Onze Minister van Economie en Zelfstandigen, Onze
Notre Ministre des Affaires sociales et de Notre Ministre de l’Emploi, Minister van Sociale Zaken en Onze Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
CHAPITRE I . — Champ d’application HOOFDSTUK I. — Werkingssfeer
er
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (cited)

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

### royal-decree-2007-12-27-gazette p-1d90a79dc6ea6073883c4dc6 (context)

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

## lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c

- inputSha256: `8e9f88380c69cf8c52ff0ae934caa76ac0aac8bca2c652662a41299d8c4acb10`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d7ba004e-0551-4aee-8c3c-6115901cfb4c",
 "kind": "definition",
 "title": "Royal decree 27 December 2007 art. 38: declaration-of-works scope limited to PC 124 activities until 31 May 2009",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-5389eafb9fed0852c2824c93",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 38. In afwijking van artikel 1, zijn, voor de periode van"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-5389eafb9fed0852c2824c93",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-5389eafb9fed0852c2824c93",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "sfeer van het Paritair Comité voor het bouwbedrijf vallen."
  }
 ],
 "actor": {
  "text": "Contractors subject to art. 30bis §7 of the Act of 27 June 1969.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "For the transitional period the activities covered by the declaration of works are those within the scope of the Joint Committee for construction (PC 124), by way of derogation from art. 1.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "From 1 January 2008 to 31 May 2009.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Expired transitional scope; from 1 June 2009 art. 1 (activities of art. 20 §2 of VAT royal decree no. 1) applies, subject to later amendments not verified. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: a limitation says that from 1 June 2009 art. 1 (activities of art. 20 § 2 of VAT royal decree no. 1) applies, 'subject to later amendments not verified'. The archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows art. 1 replaced by the royal decree of 17 July 2013 (in force 1 September 2013): it now defines the security-sector works, and art. 30 § 1 refers directly to art. 30bis § 1, 1° of the Act for construction. Art. 38 itself stands unchanged and is spent. Claims unchanged.",
  "Follow-up 2026-12-09: art. 38 is unchanged in the consolidated text royal-decree-2007-12-27 (passage p-e7c80fe78423304a83701d7e) and is spent. The works now covered by the declaration of works are defined in art. 30bis, § 1, of the Act of 27 June 1969 (lk-6c89c928); art. 1 of the decree now concerns the security sector only."
 ]
}
```

### royal-decree-2007-12-27-gazette p-3c85a0304bc33e64fc0911be (context)

```text
Art. 37. Les renseignements fournis en exécution de l’arrêté royal du Art. 37. De inlichtingen verstrekt in uitvoering van het koninklijk
12 août 1994 portant exécution de l’article 30ter, § 7, deuxième alinéa, de besluit van 12 augustus 1994 tot uitvoering van artikel 30ter, § 7,
la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 tweede lid, van de wet van 27 juni 1969 tot herziening van de
concernant la sécurité sociale des travailleurs et de l’arrêté royal du besluitwet van 28 december 1944 betreffende de maatschappelijke
26 décembre 1998 portant exécution des articles 400, 401, 403, 404 et 406 zekerheid der arbeiders en van het koninklijk besluit van 26 decem-
du Code des impôts sur les revenus 1992 et de l’article 30bis de la loi du ber 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de
sécurité sociale des travailleurs, restent encore valables pour l’applica- wet van 27 juni 1969 tot herziening van de besluitwet van 28 decem-
tion des articles 30 et 31. ber 1944 betreffende de maatschappelijke zekerheid der arbeiders,
blijven onverminderd geldig voor de toepassing van de artikelen 30
en 31.
```

### royal-decree-2007-12-27-gazette p-5389eafb9fed0852c2824c93 (cited)

```text
Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van
vier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in
loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de
la sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke
d’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-
sfeer van het Paritair Comité voor het bouwbedrijf vallen.
```

### royal-decree-2007-12-27-gazette p-78f66be892dbd91170cfacaf (context)

```text
Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft
des travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten
le 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van
de l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en
avant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover
terminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009.
CHAPITRE VII. — Dispositions modificatives HOOFDSTUK VII. — Wijzigingsbepalingen
```

## lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a

- inputSha256: `f7d5fc999f5b0ad52c966290dd2b804bb1c1862e47be5494eed4b07b63ccb11d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-df8ac719-5e87-4d95-aaa0-a832c2c29d7a",
 "kind": "deadline",
 "title": "Royal decree 27 December 2007 art. 39: catch-up declaration for works under contracts dated before 1 June 2009",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-78f66be892dbd91170cfacaf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 39. De aannemer op wie de opdrachtgever een beroep heeft"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-78f66be892dbd91170cfacaf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-78f66be892dbd91170cfacaf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-78f66be892dbd91170cfacaf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "deze werken niet zullen zijn beëindigd voor 1 oktober 2009."
  }
 ],
 "actor": {
  "text": "Contractor engaged by the principal performing works under written contracts dated before 1 June 2009 that did not need declaring under art. 38.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Provide the information of arts. 30 and 31.",
  "evidenceIds": [
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Only if the works will not be completed before 1 October 2009.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Before 1 August 2009.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Expired transitional deadline; historical only. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Follow-up 2026-12-09: art. 39 is unchanged in the consolidated text royal-decree-2007-12-27 (passage p-b10b1b65eda8deb8a7c67144) and is spent. The current declaration rule is in art. 30 of the decree (lk-03df5a3f-6303-4628-8b26-47e441be332f) and art. 30bis, § 7, of the Act (lk-8db5036b)."
 ]
}
```

### royal-decree-2007-12-27-gazette p-5389eafb9fed0852c2824c93 (context)

```text
Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van
vier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in
loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de
la sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke
d’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-
sfeer van het Paritair Comité voor het bouwbedrijf vallen.
```

### royal-decree-2007-12-27-gazette p-78f66be892dbd91170cfacaf (cited)

```text
Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft
des travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten
le 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van
de l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en
avant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover
terminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009.
CHAPITRE VII. — Dispositions modificatives HOOFDSTUK VII. — Wijzigingsbepalingen
```

### royal-decree-2007-12-27-gazette p-9674497521a564b369e80853 (context)

```text
Art. 40. Un article 2bis rédigé comme suit, est inséré dans l’arrêté Art. 40. In het koninklijk besluit van 28 mei 2003 tot vaststelling van
royal du 28 mai 2003 fixant le montant du droit d’inscription à la het bedrag van het inschrijvingsrecht voor de Kruispuntbank van
Banque-Carrefour des Entreprises en tant qu’entreprise commerciale ou Ondernemingen als handels- of ambachtsonderneming, en de vergoe-
artisanale, et la rémunération des guichets d’entreprises agréés, modifié ding van de erkende ondernemingsloketten, gewijzigd bij de besluiten
par les arrêtés des 5 juin et 21 septembre 2004 et 22 décembre 2005 : van 5 juni en 21 september 2004 en 22 december 2005, wordt een artikel
2bis ingevoegd, dat luidt als volgt :
« Art. 2bis. La rémunération perçue par le guichet d’entreprise pour « Art. 2bis. De door het ondernemingsloket geïnde vergoeding voor
introduire la demande visée à l’article 3 de l’arrêté royal du het indienen van de aanvraag bedoeld in artikel 3 van het koninklijk
27 décembre 2007 portant exécution des articles 400, 401, 403, 404 et 406 besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401,
du Code des impôts sur les revenus 1992 et de l’article 30bis de la loi du 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la van artikel 30bis van de wet van 27 juni 1969 tot herziening van de
sécurité sociale des travailleurs, est fixée à 30,00 euros, T.V.A. com- besluitwet van 28 december 1944 betreffende de maatschappelijke
prise. » zekerheid der arbeiders, wordt bepaald op 30,00 euro, BTW inbegre-
pen. »
66290 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
```

## lk-e77c778a-4a46-495b-9a25-6b4567d86d1e

- inputSha256: `a36c50693864f40859b961391c9194bc3299f651663400baa4442c4629be2394`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e77c778a-4a46-495b-9a25-6b4567d86d1e",
 "kind": "obligation",
 "title": "Act of 27 June 1969 art. 30bis § 7/1 (Act of 15 May 2024 art. 203): declaration-of-works data retained at most three years",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "subcontracting-act-2024-05-15",
   "sourceSha256": "3d7bc49c2139337b797768f0f484a16b8b9e8c343a394701951322d364d4968e",
   "passageId": "p-2c5f937d295b9ef02b8dfd34",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd."
  },
  {
   "id": "e2",
   "sourceId": "subcontracting-act-2024-05-15",
   "sourceSha256": "3d7bc49c2139337b797768f0f484a16b8b9e8c343a394701951322d364d4968e",
   "passageId": "p-2c5f937d295b9ef02b8dfd34",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na be"
  },
  {
   "id": "e3",
   "sourceId": "subcontracting-act-2024-05-15",
   "sourceSha256": "3d7bc49c2139337b797768f0f484a16b8b9e8c343a394701951322d364d4968e",
   "passageId": "p-2c5f937d295b9ef02b8dfd34",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8."
  },
  {
   "id": "e4",
   "sourceId": "subcontracting-act-2024-05-15",
   "sourceSha256": "3d7bc49c2139337b797768f0f484a16b8b9e8c343a394701951322d364d4968e",
   "passageId": "p-2d116f1cb6561a70e0193a9f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."
  }
 ],
 "actor": {
  "text": "RSZ as controller of the art. 30bis, § 7 declaration-of-works processing.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Processes identification data of principals, contractors and subcontractors, the nature of the works and the place of the works, for the purposes of art. 30bis, and keeps them at most three years.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At most three years after completion of the works, after the end of court proceedings for non-compliance, or after recovery of sums due under § 8.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "Art. 203 is in chapter 12, in force on a date set by royal decree, at the latest 1 January 2027.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Maximum three years.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Retention duty is RSZ's, not the company's; it does not set Flie's own retention of declarations. Quote e2 is truncated before an encoding-damaged character ('beëindiging').",
  "Art. 203 sits in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f); the decree was not read.",
  "Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments, implementing royal decrees and the actual entry-into-force date were not verified. Research proposition rejected by Opus, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.",
  "Second-reader check 2026-12-08: a limitation named art. 201 where art. 203 of the Act of 15 May 2024, the article cited here, is meant; corrected."
 ]
}
```

### subcontracting-act-2024-05-15 p-e3ddb0a734da9870ca4be8e1 (context)

```text
Art. 202. In artikel 12 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden volgende wijzigingen aangebracht:
1� in paragraaf 2 worden de woorden ", waarvan hij de verwerkingsverantwoordelijke is," ingevoegd tussen de woorden "gegevensbanken" en de woorden "ter beschikking";
2� het wordt aangevuld met een paragraaf 4, luidende:
" � 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in Belgi� toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor priv�doeleinden doet uitvoeren of overweegt te doen uitvoeren.".
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (cited)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" � 7/1. De verwerking van gegevens, bedoeld in � 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na be�indiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (context)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context)

```text
Art. 205. In artikel 30bis, � 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in � 1, 1�, a), bedoelde werken voor eigen rekening uitvoert";
2� de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, � 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

## lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb

- inputSha256: `bd73be210bcb0330c4714c56263673308c32e4da45528d3dd47f4ebcc012151e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f7956d6b-7d00-445e-8ab8-c5feb7f447eb",
 "kind": "obligation",
 "title": "Report to the King: declarations of works extended to all works on immovable property from 1 June 2009, electronic, by the main contractor, for sites from EUR 25,000",
 "actor": {
  "text": "Main contractor (entrepreneur principal / hoofdaannemer), not the client; subcontractors keep their written notice duty towards the main contractor.",
  "evidenceIds": [
   "e4",
   "e7",
   "e8"
  ]
 },
 "action": {
  "text": "Declare works on the site, stating the nature of the works, the place(s), the expected start and end of the site and each firm's intervention dates, and the amount of the works.",
  "evidenceIds": [
   "e1",
   "e9",
   "e10",
   "e11",
   "e12"
  ]
 },
 "conditions": [
  {
   "text": "Only for sites with a total invoice amount of at least EUR 25,000.",
   "evidenceIds": [
    "e6"
   ]
  },
  {
   "text": "Works on immovable property and immovable by destination (extension from 1 June 2009).",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "A private individual (for their own private dwelling) bears no declaration duty or co-liability; the main contractor still declares.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "Operative article 38: from 1 January 2008 to 31 May 2009 the activities under article 30bis, § 7 are those within the construction joint committee's scope.",
   "evidenceIds": [
    "e13",
    "e14"
   ]
  }
 ],
 "timing": [
  {
   "text": "Extension to all immovable works and electronic declarations from 1 June 2009.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Threshold EUR 25,000 total invoice amount.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "limitations": [
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.",
  "Report to the King: explanatory text, not operative provisions. Read the operative articles of the royal decree and the statute (article 30bis of the Act of 27 June 1969; articles 400-408 CIR/WIB 1992) in their applicable versions.",
  "A parallel proposition may exist from the archived consolidated copy royal-decree-2007-12-27 (handled separately); reconcile before review.",
  "Mostly explanatory report; operative declaration rules are in articles 30-31 and 38-39 of the decree and article 30bis, § 7 of the Act of 27 June 1969. Current declaration-of-works (Checkinatwork) thresholds, scope and content must be verified in force; the 2009 transitional article 39 (information before 1 August 2009) is not covered here.",
  "Contradiction: the EUR 25,000 threshold described in the report differs from the consolidated royal-decree-2007-12-27 art. 31 (p-2846003fe10ab52a8ea7e457), which exempts contractors without a subcontractor below EUR 30,000 and those with a single subcontractor below EUR 5,000 (amounts as amended by the royal decree of 21.12.2013, in force 1 January 2014); the report simplifies the 2007 text: original art. 31 as published in the same gazette (p-36eec66f7039f2e84b3645d6) already limited the EUR 25,000 exemption to contractors who use no subcontractor, on the amount excluding VAT. This is a historical difference, not a live conflict (corrected after the Fable review of 2026-12-08).",
  "Cross-check 2026-12-08: consolidated art. 38 (p-e7c80fe78423304a83701d7e) limited art. 30bis § 7 to PC 124 works from 1 January 2008 to 31 May 2009 and art. 39 (p-b10b1b65eda8deb8a7c67144) required information before 1 August 2009 for older contracts; art. 30bis § 7 itself is archived in social-security-act-1969 (p-d256381376ae461ceb970f84). Current Checkinatwork thresholds, scope and content must still be verified.",
  "Cross-check 2026-12-08: rsz-catena-chain-declaration-faq (RSZ guidance, not law; p-85f26ca7ca897d3fea272a0f, p-c1c796e0317a5ad8f77d655e) describes the current practice: electronic declaration by the contractor engaged by the principal before the works start, exemption only below EUR 30,000 without subcontractor or EUR 5,000 with a single subcontractor 'from 1 January 2014', and declaration always required with more than one subcontractor (p-b6db50a680cb8d09b84670a7). This agrees with the consolidated art. 31 and confirms that the EUR 25,000 described in this report is no longer the threshold applied. The FAQ also says chain declaration moves to the online service Catena from 1 April 2027 (p-1955a1c739da6f80118266e8); see the declaration-of-works proposition on art. 30 for the conflict with the 1 January 2027 date in checkinatwork-amendment-royal-decree-2026-09-16 art. 8.",
  "Correction (Fable review 2026-12-08): the condition 'Only for sites with a total invoice amount of at least EUR 25,000' repeats the report ('Les déclarations doivent seulement se faire pour les chantiers à partir d’un montant total de la facture de 25.000 EUR', royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b); the operative original art. 31 in the same gazette says 'L’article 30bis, § 7, précité, n’est pas applicable aux entrepreneurs qui ne font pas appel à un sous-traitant, pour les travaux pour lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui leurs sont concédés est inférieur à 25.000,00 EUR' (royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6). Even in 2007 a site under EUR 25,000 with a subcontractor had to be declared, and the amount excluded VAT."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-189afc8ccc76624d88bdc10b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "6. Déclarations de travaux sur le chantier."
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-189afc8ccc76624d88bdc10b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "immobiliers et immobilisés par destination à partir du 1er juin 2009."
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-189afc8ccc76624d88bdc10b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- Les déclarations se feront par voie électronique à partir du"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-189afc8ccc76624d88bdc10b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- L’obligation de déclaration repose toujours sur l’entrepreneur"
  },
  {
   "id": "e5",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-189afc8ccc76624d88bdc10b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- Le particulier (pour les besoins de sa propre habitation privée) ne se"
  },
  {
   "id": "e6",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-189afc8ccc76624d88bdc10b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "partir d’un montant total de la facture de 25.000 EUR."
  },
  {
   "id": "e7",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-599b4848b7d9479eb122ba17",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "principal et non sur le commanditaire. L’entrepreneur principal doit"
  },
  {
   "id": "e8",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-599b4848b7d9479eb122ba17",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- L’obligation de déclaration écrite des sous-traitants à l’entrepreneur"
  },
  {
   "id": "e9",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-599b4848b7d9479eb122ba17",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- Nature des travaux. - Aard van de werkzaamheden."
  },
  {
   "id": "e10",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-599b4848b7d9479eb122ba17",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- Lieu(x) des travaux."
  },
  {
   "id": "e11",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-599b4848b7d9479eb122ba17",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- La durée des travaux : début et fin supposés du chantier ainsi que"
  },
  {
   "id": "e12",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-599b4848b7d9479eb122ba17",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- Le montant des travaux."
  },
  {
   "id": "e13",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-5389eafb9fed0852c2824c93",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la"
  },
  {
   "id": "e14",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-5389eafb9fed0852c2824c93",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "d’application de la Commission paritaire de la construction."
  }
 ]
}
```

### royal-decree-2007-12-27-gazette p-01fb4e9221323c1c0ea5c5c8 (context)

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

### royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b (cited)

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

### royal-decree-2007-12-27-gazette p-599b4848b7d9479eb122ba17 (context)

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

### royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104 (context)

```text
tion évoluant tout le temps, cela est aussi valable pour cette liste. En van ernstige overtredingen. Aangezien de wetgeving steeds evolueert,
outre, le groupe d’impulsion doit garantir l’uniformité des décisions, ce is dit ook het geval voor die lijst. Bovendien moet de stuurgroep toezien
qui implique qu’il doit vérifier à ce que toutes les conditions soient op de eenvormigheid van de beslissingen, wat inhoudt dat ze moet
contrôlées de la même façon. Etant donné que ce point n’a pas posé nagaan of alle voorwaarden op dezelfde wijze worden gecontroleerd.
beaucoup de critiques et que reprendre une longue liste n’augmentera Aangezien dit punt tot nog toe geen problemen heeft gegeven en
pas la lisibilité des textes, il est jugé que l’avis ne doit pas être suivi sur aangezien een lange lijst opnemen de leesbaarheid van de teksten niet
ce point. zal bevorderen, wordt geoordeeld dat het advies op dit punt niet moet
worden gevolgd;
2° la remarque concernant la publication des avis du groupe 2° de opmerking betreffende de bekendmaking van de adviezen van
d’impulsion n’est pas pertinente. Ces avis doivent être portés à la de stuurgroep is niet pertinent. Deze adviezen moet aan alle belang-
connaissance de toute personne qui est intéressée. Donc, il faut prévoir stellenden kenbaar worden gemaakt. Derhalve moet een procedure
une procédure. Dans une phase transitoire, le système actuel est worden vastgelegd. In een overgangsfase wordt het huidige systeem
maintenu ce qui implique une publication au Moniteur belge comme la behouden dat erop neerkomt dat de bekendmaking via het Belgisch
publication des décisions coulées en force de chose jugée. Une erreur de Staatsblad gebeurt zoals de bekendmaking van in kracht van gewijsde
traduction dans le texte francophone de l’article 34 qui était peut-être à gegane uitspraken. Een vertaalfout in de Franstalige tekst van artikel 34
l’origine de la remarque, est corrigée; die misschien aan de oorsprong lag van de opmerking, werd verbeterd;
3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de 3° de opmerking dat er, door de opschorting van de verplichting tot
l’obligation de retenue et de la responsabilité solidaire, de fixer des inhouding en van de hoofdelijke aansprakelijkheid, geen reden is om
mesures d’exécution pour ces règles. Etant donné que l’arrêté forme un voor die regels de nodige uitvoeringsbepalingen vast te leggen.
tout qui essaie de régler tous les aspects d’exécution et que l’abrogation Aangezien dit besluit een volledig geheel vormt dat alle aspecten van
```

### royal-decree-2007-12-27-gazette p-3c85a0304bc33e64fc0911be (context)

```text
Art. 37. Les renseignements fournis en exécution de l’arrêté royal du Art. 37. De inlichtingen verstrekt in uitvoering van het koninklijk
12 août 1994 portant exécution de l’article 30ter, § 7, deuxième alinéa, de besluit van 12 augustus 1994 tot uitvoering van artikel 30ter, § 7,
la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 tweede lid, van de wet van 27 juni 1969 tot herziening van de
concernant la sécurité sociale des travailleurs et de l’arrêté royal du besluitwet van 28 december 1944 betreffende de maatschappelijke
26 décembre 1998 portant exécution des articles 400, 401, 403, 404 et 406 zekerheid der arbeiders en van het koninklijk besluit van 26 decem-
du Code des impôts sur les revenus 1992 et de l’article 30bis de la loi du ber 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de
sécurité sociale des travailleurs, restent encore valables pour l’applica- wet van 27 juni 1969 tot herziening van de besluitwet van 28 decem-
tion des articles 30 et 31. ber 1944 betreffende de maatschappelijke zekerheid der arbeiders,
blijven onverminderd geldig voor de toepassing van de artikelen 30
en 31.
```

### royal-decree-2007-12-27-gazette p-5389eafb9fed0852c2824c93 (cited)

```text
Art. 38. Par dérogation à l’article 1er, pour la période du 1er jan- Art. 38. In afwijking van artikel 1, zijn, voor de periode van
vier 2008 au 31 mai 2009, les activités visées à l’article 30bis, § 7, de la 1 januari 2008 tot 31 mei 2009, de werkzaamheden bedoeld in
loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant artikel 30bis, § 7 van de wet van 27 juni 1969 tot herziening van de
la sécurité sociale des travailleurs, sont les activités relevant du champ besluitwet van 28 december 1944 betreffende de maatschappelijke
d’application de la Commission paritaire de la construction. zekerheid der arbeiders, de werkzaamheden die onder de werkings-
sfeer van het Paritair Comité voor het bouwbedrijf vallen.
```

### royal-decree-2007-12-27-gazette p-78f66be892dbd91170cfacaf (context)

```text
Art. 39. L’entrepreneur à qui le commettant a fait appel, qui effectue Art. 39. De aannemer op wie de opdrachtgever een beroep heeft
des travaux sur base de conventions conclues par écrit et datées avant gedaan en die op basis van schriftelijk afgesloten overeenkomsten
le 1er juin 2009 et qui ne devaient pas être communiquées en application gedateerd voor 1 juni 2009 werken uitvoert die met toepassing van
de l’article 38, doit fournir les renseignements visés aux articles 30 et 31 artikel 38 niet moesten worden meegedeeld, moet de in artikelen 30 en
avant le 1er août 2009 pour autant que ces travaux ne soient pas 31 bedoelde inlichtingen verstrekken voor 1 augustus 2009, voor zover
terminés avant le 1er octobre 2009. deze werken niet zullen zijn beëindigd voor 1 oktober 2009.
CHAPITRE VII. — Dispositions modificatives HOOFDSTUK VII. — Wijzigingsbepalingen
```

