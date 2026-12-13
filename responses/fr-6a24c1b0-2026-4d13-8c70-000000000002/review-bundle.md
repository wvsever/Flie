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
  "seconds": 16.0,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.0,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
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

