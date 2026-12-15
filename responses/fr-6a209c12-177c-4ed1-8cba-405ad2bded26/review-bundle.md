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
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 07412150da6eedf441df513a0ea0d3acdf70775d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 07412150da6eedf441df513a0ea0d3acdf70775d"
 }
]
```

## lk-4d57f015-b827-4c2c-b7fa-37762747843c

- inputSha256: `f348ea7c6d881e7698812f9eae510538b0a50c23a5b9224a2bb900a43f702a72`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4d57f015-b827-4c2c-b7fa-37762747843c",
 "kind": "reference",
 "title": "Training plan for temporary unemployment: form and content to be set by the King (entry into force undetermined)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-9de24ea6979143c8b227761a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Koning bepaalt de vorm en de inhoud van het opleidingsplan"
  },
  {
   "id": "e2",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-9de24ea6979143c8b227761a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >"
  }
 ],
 "actor": {
  "text": "The King.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Sets the form, content and storage or transmission of the training plan referred to in arts. 49, 50 and 51, and the types of training.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Inserted by the Act of 27 December 2012 with undetermined entry into force.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.",
  "Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.",
  "Not in force on the archived text; no obligation to model.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978 p-9de24ea6979143c8b227761a (cited)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, � 2, tweede lid, 50, vierde lid, en 51, � 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-d9c9e135144d2300a0293d37 (context)

```text
Art. 52.� 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste ��n maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anci�nniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
� 2. Het in � 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij � 1 voorgeschreven loon.
Het in � 1 bedoelde loon is echter verschuldigd:
1� voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij � 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2� wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
� 3. Het in � 1 bedoelde loon is niet verschuldigd aan de werkman :
1� die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2� wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
� 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in � 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 � 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, � 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 � 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 � 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

## lk-5d00c73c-8c45-4903-be37-16048a905d2f

- inputSha256: `5b160dbdc3161d4b43c361f44d967dd0f7103ba83c1f3f7bb2cfb02edb166700`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5d00c73c-8c45-4903-be37-16048a905d2f",
 "kind": "financial",
 "title": "Supplement on top of unemployment benefit for each day a white-collar employee is not working under article 77/4: at least EUR 5 absent an agreement",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1ea0384af18cd8360f326108",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst."
  },
  {
   "id": "e2",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1ea0384af18cd8360f326108",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever"
  },
  {
   "id": "e3",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1ea0384af18cd8360f326108",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk"
  },
  {
   "id": "e4",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1ea0384af18cd8360f326108",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."
  },
  {
   "id": "e5",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1ea0384af18cd8360f326108",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag"
  },
  {
   "id": "e6",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1ea0384af18cd8360f326108",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >"
  },
  {
   "id": "e7",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-2844a3f9a986b4692d4b41ee",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >"
  }
 ],
 "actor": {
  "text": "Employer applying article 77/4.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Pays a supplement on top of the unemployment benefit for every day not worked under the scheme.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Amount set by the collective agreement or company plan, at least equal to the supplement paid to the same employer's manual workers on temporary unemployment, or the reference agreement, or the art. 51 minimum.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "A binding collective agreement may charge the supplement to a subsistence security fund.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Minimum EUR 5 per day absent a collective agreement (unless the Commission allowed a derogation).",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "At least double the minimum for days on which the employee had no right to training under the art. 77/8 training plan; this rule and art. 77/8 were inserted by the Act of 27 December 2012 with entry into force 'onbepaald' (undetermined).",
   "evidenceIds": [
    "e5",
    "e6",
    "e7"
   ]
  }
 ],
 "limitations": [
  "Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.",
  "Article 77/4 § 7 and article 77/8. The doubling rule may not be in force. Applicable sector supplements (e.g. PC 200 or PC 124) were not read.",
  "Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."
 ]
}
```

### employment-contracts-act-1978 p-1821d77703706ca86a182768 (context)

```text
Art. 77/4.[1 � 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1� naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2� het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [5 , 3� en 4�]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 � 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, � 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
� 2. Dezelfde dag van de bij � 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
� 3. [4 ...]4
� 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van � 1 van dit artikel na te leven.
� 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de be�indiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij � 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
� 6. De werkgever die zich niet gedraagt naar de bepalingen van � 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij � 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van � 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, � 7, derde lid.
```

### employment-contracts-act-1978 p-1ea0384af18cd8360f326108 (cited)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, � 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
� 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, � 6, door de Commissie bedoeld in artikel 77/1, � 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-686e0d4654cc8d01c4c7e3dc (context)

```text
Art. 77/5. [1 � 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, � 3, en 8, � 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
� 2. De in � 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-ec8dff3b18adb7a8e4c803ab (context)

```text
Art. 77/7. [1 De bij artikel 77/4 bedoelde regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid, kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar.
Elke kennisgeving moet betrekking hebben op ��n kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week.
Ingeval over eenzelfde jaar de regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid met mekaar gecombineerd worden, vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 24, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-2844a3f9a986b4692d4b41ee (cited)

```text
Art. 77/8. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in artikel 77/4, � 1/1, tweede lid, evenals de nadere regels van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening krachtens artikel 51ter, eerste lid.
Het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan wordt vastgesteld volgens de door de Koning krachtens artikel 51ter, tweede lid, bepaalde nadere regelen.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >
HOOFDSTUK III. _ Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 45, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-3bd98fad43191818a3e25264 (context)

```text
Art. 78.
<Opgeheven bij W 2013-12-26/08, art. 46, 080; Inwerkingtreding : 01-01-2014>
```

## lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7

- inputSha256: `b6490469353368a71176a04ebe142b4e58ad64298dbc059faf2a750df2f00713`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-82ec12e6-02c4-4fa3-9109-c4fef915a7e7",
 "kind": "exception",
 "title": "Economic suspension of a white-collar employee waits until all full catch-up rest days are granted and average weekly working time is respected",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-686e0d4654cc8d01c4c7e3dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft"
  },
  {
   "id": "e2",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-686e0d4654cc8d01c4c7e3dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De in � 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden."
  },
  {
   "id": "e3",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-686e0d4654cc8d01c4c7e3dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven."
  }
 ],
 "actor": {
  "text": "Employer applying article 77/4.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May suspend only once the employee has received all full catch-up rest days owed (Labour Act arts. 16 and 26bis, public holidays law arts. 11 and 12), and must postpone the suspension while hours worked exceed the average weekly working time under art. 20bis of the Labour Act.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "The employer may grant full rest days to bring hours back to the average.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.",
  "Article 77/5 (in force 1 January 2012). Relevant to Flie's working-time balance: a positive catch-up-rest or overtime balance blocks this scheme. The Labour Act provisions were not re-read for this proposition.",
  "Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."
 ]
}
```

### employment-contracts-act-1978 p-1ea0384af18cd8360f326108 (context)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, � 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
� 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, � 6, door de Commissie bedoeld in artikel 77/1, � 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-686e0d4654cc8d01c4c7e3dc (cited)

```text
Art. 77/5. [1 � 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, � 3, en 8, � 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
� 2. De in � 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-8858110aa775d2c61cb167d5 (context)

```text
Art. 77/6.
<Opgeheven bij W 2013-12-26/08, art. 44, 080; Inwerkingtreding : 01-01-2014>
```

## lk-90154822-981e-45d2-9d0f-77e692284e3f

- inputSha256: `02585d36844d32e7183200a9f48fbd05df046c69cce53b460b7e5c40729cc345`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-90154822-981e-45d2-9d0f-77e692284e3f",
 "kind": "obligation",
 "title": "Economic suspension for white-collar employees only in undertakings in difficulty bound by a collective agreement or approved company plan",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-54af684b8b726a4b28a82c59",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in � 4 die gebonden zijn door :"
  },
  {
   "id": "e2",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-54af684b8b726a4b28a82c59",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;"
  },
  {
   "id": "e3",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-54af684b8b726a4b28a82c59",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- maatregelen bevatten tot maximaal behoud van de tewerkstelling;"
  },
  {
   "id": "e4",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-54af684b8b726a4b28a82c59",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden."
  },
  {
   "id": "e5",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-54af684b8b726a4b28a82c59",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :"
  },
  {
   "id": "e6",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-54af684b8b726a4b28a82c59",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal"
  },
  {
   "id": "e7",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-b626b711710a1c2f2d0d2670",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever waarvan de onderneming voldoet aan ��n van de voorwaarden bedoeld in artikel 77/1, � 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling."
  },
  {
   "id": "e8",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-f63bd577f538984da202973d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn."
  }
 ],
 "actor": {
  "text": "Employer of white-collar employees within the scope of the 1968 collective agreements law.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May use the economic suspension or partial-work scheme for employees only if the undertaking is in difficulty and bound by a sector agreement, or failing that a company-level agreement or a company plan approved by the 'Company plans' Commission.",
  "evidenceIds": [
   "e1",
   "e7"
  ]
 },
 "conditions": [
  {
   "text": "Agreement or plan expressly refers to this chapter, is filed with the collective labour relations directorate, contains job-retention measures, states the supplement amount and the duration within the article 77/7 maxima.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4"
   ]
  },
  {
   "text": "A company plan is sent with a reasoned request by registered letter to the Director-General; the Commission decides within two weeks.",
   "evidenceIds": [
    "e6",
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The Commission may allow a lower supplement under § 6, never below EUR 2.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "timing": [
  {
   "text": "Commission decision within two weeks of receipt of the plan.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Supplement floor under a derogation: EUR 2.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "limitations": [
  "Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.",
  "Articles 77/1 (§§ 1-3, 6) and 77/2, inserted by the Act of 12 April 2011, in force 1 January 2012. Relevant only to white-collar staff; manual workers' economic unemployment is article 51 (not in this package). Approval forms and Commission practice not read.",
  "Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."
 ]
}
```

### employment-contracts-act-1978 p-ebcc86185fdf1645bbd7ddd7 (context)

```text
Art. 77. Het commissieloon waarop de bediende recht heeft, wordt berekend op grond van het maandgemiddelde der commissielonen die hem zijn toegekend gedurende de twaalf maanden v��r de in artikel 28, 2�, bedoelde arbeidsonderbreking en de in de artikelen 70, 71 en 72 bedoelde arbeidsongeschiktheid of in voorkomend geval gedurende het gedeelte van die twaalf maanden tijdens hetwelk hij in dienst was.
HOOFDSTUK II/1. - [1 Regeling van schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 15, 071; Inwerkingtreding : 01-01-2012>
Afdeling 1. - [1 Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 16, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-54af684b8b726a4b28a82c59 (cited)

```text
Art. 77/1.[1 � 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s.
� 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in � 4 die gebonden zijn door :
1� een collectieve arbeidsovereenkomst, gesloten in het paritair comit� en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
3� bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
4� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2� en 3� bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1� tot 4� moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, � 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
� 3. Het ondernemingsplan bedoeld in � 2, eerste lid, 2� en 3�, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van � 4;
- het ondernemingsplan voldoet aan de bepalingen van � 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978 p-d2283e975524e2307e200a4a (context)

```text
� 4. Onder onderneming in moeilijkheden wordt begrepen :
1� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van minimum 10 % van de omzet of de productie in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substanti�le daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2� de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van de bestellingen van minimum 10 % in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4� de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substanti�le daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substanti�le daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
� 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan ��n van de criteria van onderneming in moeilijkheden zoals bepaald in � 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in � 4, eerste lid, 2�, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in � 3.
� 6. De Commissie bedoeld in � 3, staat voor de ondernemingsplannen bedoeld in � 2, eerste lid, 3�, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, � 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978 p-f63bd577f538984da202973d (context)

```text
1� de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2� de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in � 3, kan voor de ondernemingsplannen bedoeld in � 2, eerste lid, 2� en 3�, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, � 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>
(2)<KB 2015-12-13/01, art. 1, 081; Inwerkingtreding : 01-01-2016>
(3)<W 2016-05-16/01, art. 28, 082; Inwerkingtreding : 02-06-2016>
(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>
(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>
Afdeling 2. - [1 Regeling van volledige schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-b626b711710a1c2f2d0d2670 (cited)

```text
Art. 77/2. [1 De werkgever waarvan de onderneming voldoet aan ��n van de voorwaarden bedoeld in artikel 77/1, � 4, en die gebonden is door een collectieve arbeidsovereenkomst of een ondernemingsplan bedoeld in afdeling 1 van dit hoofdstuk, kan gebruik maken van de bepalingen van deze afdeling.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 19, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-5effa6e734fa5c29ae711643 (context)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, � 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

## lk-a01e8745-ac82-4101-b703-db2c69ea38d9

- inputSha256: `de8017d498843781965ef1182c507be28b2a00a28c8d14d64da5b9027e2eea28`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a01e8745-ac82-4101-b703-db2c69ea38d9",
 "kind": "financial",
 "title": "RVA E21 guidance: wage sanction for a late monthly first-effective-day communication",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "rva-infoblad-e21-construction-economic",
   "sourceSha256": "23d57823be74b63700322bec99299854c908ee0e8170541bf1ee9d5fb318d3bf",
   "passageId": "p-6f52595bd97801c2af40b214",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag laattijdig verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag die voorafgaat aan de dag van verzending van de laattijdige mededeling."
  },
  {
   "id": "e2",
   "sourceId": "rva-infoblad-e21-construction-economic",
   "sourceSha256": "23d57823be74b63700322bec99299854c908ee0e8170541bf1ee9d5fb318d3bf",
   "passageId": "p-6f52595bd97801c2af40b214",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In dergelijk geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan het begin van de tijdelijke werkloosheid aanvaard door de RVA."
  },
  {
   "id": "e3",
   "sourceId": "rva-infoblad-e21-construction-economic",
   "sourceSha256": "23d57823be74b63700322bec99299854c908ee0e8170541bf1ee9d5fb318d3bf",
   "passageId": "p-6f52595bd97801c2af40b214",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen is dat een begrensd loon (*)."
  },
  {
   "id": "e4",
   "sourceId": "rva-infoblad-e21-construction-economic",
   "sourceSha256": "23d57823be74b63700322bec99299854c908ee0e8170541bf1ee9d5fb318d3bf",
   "passageId": "p-6f52595bd97801c2af40b214",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen."
  },
  {
   "id": "e5",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-d3080e58279770367262458f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."
  },
  {
   "id": "e6",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1b253d1764db47c90e70bbce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."
  },
  {
   "id": "e7",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1b253d1764db47c90e70bbce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Leeft de werkgever de in "
  },
  {
   "id": "e8",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1b253d1764db47c90e70bbce",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon."
  },
  {
   "id": "e9",
   "sourceId": "rva-infosheet-t66-temporary-unemployment-benefit-amount",
   "sourceSha256": "32927fcac0e18598a1b8e298a7494034efd6bef41520bd879109f0cb83d57eb8",
   "passageId": "p-4d16087473c60ef80c6e9091",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Laatste update : 1.09.2026"
  },
  {
   "id": "e10",
   "sourceId": "rva-infosheet-t66-temporary-unemployment-benefit-amount",
   "sourceSha256": "32927fcac0e18598a1b8e298a7494034efd6bef41520bd879109f0cb83d57eb8",
   "passageId": "p-96f2fd1f660ca49c6a139648",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026)"
  },
  {
   "id": "e11",
   "sourceId": "rva-t66-temporary-unemployment-amount-archive-2025-06-13",
   "sourceSha256": "b826c9f2eec98dbabaf62bf24a7fbe79b42660476f6edb67f2188a9ca149ae2c",
   "passageId": "p-e1284fecd2c3c20e13fb78f6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Laatste update : 01.02.2025"
  },
  {
   "id": "e12",
   "sourceId": "rva-t66-temporary-unemployment-amount-archive-2025-06-13",
   "sourceSha256": "b826c9f2eec98dbabaf62bf24a7fbe79b42660476f6edb67f2188a9ca149ae2c",
   "passageId": "p-f43e47e11619447b8acc12d6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "er wordt rekening gehouden met een bedrag van hoogstens 3.432,38 euro per maand"
  }
 ],
 "actor": {
  "text": "Construction employer that sent the monthly first-effective-day communication late (RVA guidance).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "According to the RVA guidance (INSTRUCTION), the RVA accepts the unemployment only from the working day before the late sending, and the employer must pay wage from the first actual suspension day until the day before that accepted start.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Legal basis (law): art. 51, § 3quater and § 7, third paragraph, of the Act of 3 July 1978: the employer must communicate the first day of actual suspension each calendar month immediately and electronically to the RVA; failing that it pays the normal wage for the days actually suspended, and if it complies late, only for the period before the communication; the King defines 'normaal loon' for this paragraph.",
   "evidenceIds": [
    "e5",
    "e6",
    "e7",
    "e8"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Normal wage for the first 7 days, capped wage for the following unemployment days.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Capped wage: at most EUR 3,500.99 gross per month, equal to the ceiling for calculating unemployment benefits (amount as stated in the archived leaflet).",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Current figure (guidance, RVA sheet T66, update of 1 September 2026): the ceiling used to calculate unemployment benefits, which the leaflet says the capped wage equals, is EUR 3,571.18 a month, indexed on 1 September 2026; T66 in its version of 1 February 2025 gave EUR 3,432.38. Neither equals the leaflet's EUR 3,500.99.",
   "evidenceIds": [
    "e4",
    "e9",
    "e10",
    "e11",
    "e12"
   ]
  }
 ],
 "limitations": [
  "INSTRUCTION source: RVA/ONEM employer information leaflet E21 on temporary unemployment for economic reasons in construction (archived page, update of 18 March 2025). It is administrative guidance describing RVA practice, not legislation; it does not override the underlying law (Art. 51 of the Employment Contracts Act of 3 July 1978, the royal decree of 25 November 1991 and the PC 124 royal decree of 30 July 2010). Of these, art. 51, § 3quater and § 7 of the Act was read on 9 December 2026 and is cited (see the follow-ups below); the royal decrees of 25 November 1991 and 30 July 2010 were not re-read for this proposition.",
  "The capped-wage amount is indexed; the current figure in RVA guidance is EUR 3,571.18 a month from 1 September 2026 (T66). No legislation in the archive states a euro amount.",
  "The current version of the leaflet, later RVA updates, effective dates and the current consolidated legal provisions were not verified.",
  "Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.",
  "Follow-up 2026-12-09: legal basis added as evidence: art. 51, § 3quater and § 7, third paragraph, of the Act of 3 July 1978 (employment-contracts-act-1978, archived). The Act is read in the archived Justel consolidated text (employment-contracts-act-1978, updated to 15 June 2026); section signs are damaged in the extraction, so quotes start after them. The Act says the wage duty for a late communication covers only the period before the communication; the leaflet's start 'from the working day before the sending', the split into seven days of normal wage and a capped wage afterwards, and the EUR 3,500.99 cap are not in the Act and come from the King's definition of 'normaal loon' (the royal decree of 3 May 1999, archived as normal-wage-economic-unemployment-royal-decree-1999-05-03; see the next limitation) or RVA practice. Documentation only; the leaflet remains guidance.",
  "Follow-up 2026-12-09: the royal decree of 3 May 1999 is archived as `normal-wage-economic-unemployment-royal-decree-1999-05-03` and was read now. Its art. 1 defines the normal wage for art. 51, § 7, third and fourth paragraphs, as the normal wage (art. 56) for seven days from the first day of actual suspension and, in the following period, the normal wage capped at the wage ceiling used to calculate unemployment benefits. This confirms the leaflet's split into seven days of normal wage and a capped wage afterwards. The decree gives no euro amount and does not set the start 'from the working day before the sending', which stays the leaflet's statement. Differs, for a reviewer: the EUR 3,500.99 in the quantity is the amount of the archived E21 leaflet (update of 18 March 2025); RVA leaflet T66 (`rva-temporary-unemployment-wage-ceiling-t66`, guidance, update of 1 September 2026) gives the ceiling as EUR 3,571.18 a month, indexed on 1 September 2026. The quantity was not changed.",
  "Follow-up 2026-12-10: RVA sheet T66 (rva-infosheet-t66-temporary-unemployment-benefit-amount, guidance, update of 1 September 2026) and its archive copy of 13 June 2025 (rva-t66-temporary-unemployment-amount-archive-2025-06-13, update of 1 February 2025) are now archived and read. They give the wage ceiling for unemployment benefits as EUR 3,571.18 a month (indexed on 1 September 2026) and EUR 3,432.38 a month before that; neither gives EUR 3,500.99, whose source stays unknown (register row 36; row 46 compares T66 with the RVA amounts page). All three figures are guidance; the royal decree of 3 May 1999 caps the wage at that ceiling without a euro amount.",
  "Fable review 2026-12-10: the first limitation still said the underlying law was not re-read, although art. 51 of the Act of 3 July 1978 is cited since 9 December 2026; it now says which texts were read. Claims unchanged. The difference between the Act (wage only for the period before the communication) and the leaflet (unemployment accepted from the working day before the sending) is row 37 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d and is not resolved."
 ]
}
```

### rva-infoblad-e21-construction-economic p-c36f097ca6fb5f13213b3db0 (context)

```text
Laattijdige mededeling van de 1ste effectieve werkloosheidsdag (en tijdige voorafgaandelijke mededeling) of geen mededeling van de 1ste effectieve werkloosheidsdag?
```

### rva-infoblad-e21-construction-economic p-6f52595bd97801c2af40b214 (cited)

```text
Laattijdige mededeling van de 1ste effectieve werkloosheidsdag?
Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag laattijdig verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag die voorafgaat aan de dag van verzending van de laattijdige mededeling.
In dergelijk geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan het begin van de tijdelijke werkloosheid aanvaard door de RVA.
Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen is dat een begrensd loon (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Voorbeeld: u verstuurt op vrijdag 28 februari een mededeling voor een eerste effectieve werkloosheidsdag op maandag 24 februari. Deze mededeling is laattijdig. De RVA aanvaardt de tijdelijke werkloosheid vanaf donderdag 27 februari en u moet loon betalen van maandag 24 februari tot en met woensdag 26 februari.
```

### rva-infoblad-e21-construction-economic p-01cf067b73faa0c2a08d2e3b (context)

```text
Voortijdige mededeling of geen mededelingvan de 1ste effectieve werkloosheidsdag?
Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag niet verstuurt, moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot aan het einde van de lopende maand. Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen (beperkt tot de lopende maand) is dat een begrensd loon (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Deze loonsanctie geldt voor elke maand waarin u deze verplichting niet naleeft.
Een voortijdige mededeling wordt gelijkgesteld met geen mededeling. Indien u per vergissing een voortijdige mededeling hebt verstuurd, moet u die annuleren. Een mededeling wordt beschouwd als voortijdig indien ze meer dan 5 werkdagen vóór de eerste effectieve werkloosheidsdag plaatsvindt (zie hierboven ‘Wanneer moet de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag gebeuren?’).
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (context)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited, excerpt; full text: grep docs/legal-knowledge/generated/sources/employment-contracts-act-1978.md)

```text
[... 2908 characters before]
an de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving
[... 1191 characters after]
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (context)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-24ff689884090c6293b2da58 (context)

```text
Hoeveel bedraagt uw uitkering bij tijdelijke werkloosheid?
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-4d16087473c60ef80c6e9091 (cited)

```text
Inhoud van deze pagina
T66
Laatste update : 1.09.2026
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-96f2fd1f660ca49c6a139648 (context)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026). Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32).
Als u zich in een van de laatste 2 situaties bevindt, wordt de aanvraag automatisch ingediend door uw uitbetalingsinstelling (vakbond of Hulpkas voor Werkloosheidsuitkeringen) en moet u zelf geen uitkeringsaanvraag indienen.
Als u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Als u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-524144880a6043c368bc9a6a (context)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-c3624729bfc897cf1b9fdc2a (context)

```text
Hoeveel bedraagt uw uitkering bij tijdelijke werkloosheid?
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-e1284fecd2c3c20e13fb78f6 (cited)

```text
Inhoud van deze pagina
T66
Laatste update : 01.02.2025
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-f43e47e11619447b8acc12d6 (context)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3.432,38 euro per maand. Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32). Dit infoblad kunt u krijgen bij uw uitbetalingsinstelling of bij het werkloosheidsbureau van de RVA of downloaden van de website www.rva.be). Indien u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling (de vakbond of de Hulpkas voor werkloosheidsuitkeringen) nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Indien u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-6ae2e016edb0232bc65faaac (context)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

## lk-ac81ed72-edfd-432d-9177-a8d669016410

- inputSha256: `0e769fabb37f283bbbe41f4e871317c9594c959481ae9d20caf744129fb4ca97`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ac81ed72-edfd-432d-9177-a8d669016410",
 "kind": "financial",
 "title": "Temporary-unemployment supplement of EUR 5 per day (index-linked) paid by the employer unless a fund or agreement covers it",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-eca1716041c4fb19970a9bd4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht"
  },
  {
   "id": "e2",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-eca1716041c4fb19970a9bd4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro"
  },
  {
   "id": "e3",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-eca1716041c4fb19970a9bd4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "meer dan 26 dagen tijdelijke werkloosheid telt"
  },
  {
   "id": "e4",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-eca1716041c4fb19970a9bd4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024"
  },
  {
   "id": "e5",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-eca1716041c4fb19970a9bd4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."
  },
  {
   "id": "e6",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-eca1716041c4fb19970a9bd4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst"
  },
  {
   "id": "e7",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-eca1716041c4fb19970a9bd4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>"
  }
 ],
 "actor": {
  "text": "Employer of a worker whose contract is suspended with temporary-unemployment benefits.",
  "evidenceIds": [
   "e5"
  ]
 },
 "action": {
  "text": "Must pay a supplement per day covered by a temporary-unemployment benefit.",
  "evidenceIds": [
   "e2",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "Monthly wage up to EUR 4,000: from the first day. Above EUR 4,000: from the 27th day once the worker has more than 26 days of temporary unemployment with the same employer in the year (force-majeure days not counted).",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Not for suspension due to force majeure.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Not due by the employer if a generally binding agreement charges it to the subsistence-security fund, or if an agreement guarantees a percentage of wage at least equivalent.",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "Current wording in force 1 January 2024.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "quantities": [
  {
   "text": "EUR 5 per day, linked to the pivot index of 1 January 2024 (indexed amount not shown).",
   "evidenceIds": [
    "e2",
    "e4"
   ]
  }
 ],
 "limitations": [
  "Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.",
  "Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.",
  "For PC 124: whether Constructiv pays this supplement for bad-weather or economic unemployment under a generally binding agreement is not verified here; the PC 126 notice of 2026 lists a sectoral takeover for that sector only.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### employment-contracts-act-1978 p-082e6dc951e2d2aeb52b2e28 (context)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1� de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2� (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2�bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3� (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4� gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, � 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5� gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (cited)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (context)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

## lk-b17259fe-1183-4441-9840-0b82273009de

- inputSha256: `cf1d2c45b1e6b586904a434f090387837dd1774829e65f4b57c3640be19fdf94`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b17259fe-1183-4441-9840-0b82273009de",
 "kind": "definition",
 "title": "Undertaking in difficulty for white-collar economic suspension: 10% fall in turnover, production or orders, 10% blue-collar economic unemployment days, or ministerial recognition",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-d2283e975524e2307e200a4a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met een substanti�le daling van minimum 10 % van de omzet of de productie in ��n van de vier kwartalen voorafgaand aan de aanvraag"
  },
  {
   "id": "e2",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-d2283e975524e2307e200a4a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;"
  },
  {
   "id": "e3",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-d2283e975524e2307e200a4a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met een substanti�le daling van de bestellingen van minimum 10 % in ��n van de vier kwartalen voorafgaand aan de aanvraag"
  },
  {
   "id": "e4",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-d2283e975524e2307e200a4a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden"
  },
  {
   "id": "e5",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-d2283e975524e2307e200a4a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd."
  },
  {
   "id": "e6",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-d2283e975524e2307e200a4a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften."
  }
 ],
 "actor": {
  "text": "Undertaking seeking to apply the white-collar economic suspension scheme.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Qualifies as an undertaking in difficulty if it meets one of the four criteria in article 77/1 § 4.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "10% fall in turnover or production in one of the four quarters before the request compared with the same quarter of one of the two preceding calendar years, with a confirmed downward trend; proven by VAT returns.",
   "evidenceIds": [
    "e1",
    "e5"
   ]
  },
  {
   "text": "Or: economic temporary-unemployment days for manual workers of at least 10% of all days declared to the RSZ in the quarter before notification.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Or: 10% fall in orders on the same comparison.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "Or: recognition by the Minister of Work for unforeseen circumstances causing a sharp short-term fall.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Undertakings not subject to VAT may prove the fall with other accounting documents.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Threshold: 10%.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.",
  "Article 77/1 § 4 (amended several times; last footnote Act of 5 November 2023 in force 3 December 2023). The King may change the criteria and reference year by decree; such decrees were not checked.",
  "Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."
 ]
}
```

### employment-contracts-act-1978 p-54af684b8b726a4b28a82c59 (context)

```text
Art. 77/1.[1 � 1. Dit hoofdstuk is van toepassing op de bedienden en de werkgevers die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s.
� 2. De toepassing van de regeling voorzien in dit hoofdstuk is evenwel beperkt tot de ondernemingen in moeilijkheden bedoeld in � 4 die gebonden zijn door :
1� een collectieve arbeidsovereenkomst, gesloten in het paritair comit� en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
2� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen met een vakbondsafvaardiging, een collectieve arbeidsovereenkomst gesloten op het niveau van de onderneming. Indien binnen de twee weken na het opstarten van de onderhandelingen, via de formele uitnodiging van de vakbondsafvaardiging, om te komen tot het sluiten van een collectieve arbeidsovereenkomst op het niveau van de onderneming, geen resultaten worden bereikt, kan de werkgever de regeling bedoeld in dit hoofdstuk vooralsnog toepassen voor zover hij gebonden is door een ondernemingsplan bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
3� bij ontstentenis van een collectieve arbeidsovereenkomst als bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een ondernemingsplan als bedoeld in dit artikel, dat is goedgekeurd overeenkomstig de procedure voorzien in � 3;
4� bij ontstentenis van een collectieve arbeidsovereenkomst bedoeld in 1�, voor de ondernemingen zonder vakbondsafvaardiging, een collectieve arbeidsovereenkomst.
Het bij 2� en 3� bepaalde ondernemingsplan heeft bindende kracht ten aanzien van de bedienden en de werkgever in de onderneming.
De collectieve arbeidsovereenkomsten en de ondernemingsplannen bepaald in de punten 1� tot 4� moeten :
- uitdrukkelijk vermelden dat ze gesloten zijn in het kader van dit hoofdstuk;
- worden neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg;
- maatregelen bevatten tot maximaal behoud van de tewerkstelling;
- het bedrag van het supplement bedoeld in artikel 77/4, � 7 vermelden;
- de duurtijd van de volledige schorsing van de overeenkomst of van de regeling van de gedeeltelijke arbeid bepalen, zonder dat die duurtijd de maximale duurtijd bepaald in artikel 77/7 mag overschrijden.
� 3. Het ondernemingsplan bedoeld in � 2, eerste lid, 2� en 3�, moet door de onderneming samen met een gemotiveerde aanvraag bij aangetekend schrijven worden overgemaakt aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De Directeur-generaal legt het betrokken ondernemingsplan onmiddellijk ter beslissing voor aan de Commissie " Ondernemingsplannen " bedoeld in het hoofdstuk 3 van Titel 1 van de wet van 1 februari 2011 houdende verlenging van de crisismaatregelen en uitvoering van het interprofessioneel akkoord.
De Commissie neemt binnen de twee weken na ontvangst van het ondernemingsplan een gemotiveerde beslissing op basis van volgende criteria :
- de onderneming voldoet aan de voorwaarden tot erkenning als onderneming in moeilijkheden overeenkomstig de bepalingen van � 4;
- het ondernemingsplan voldoet aan de bepalingen van � 2;
- er wordt aangetoond dat de toepassing van de regeling voorzien in het ondernemingsplan leidt tot het vermijden van ontslagen.
De gemotiveerde beslissingen van deze Commissie worden door de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg overgemaakt aan de betrokken ondernemingen [4 en aan de Rijksdienst voor Arbeidsvoorziening]4.
```

### employment-contracts-act-1978 p-d2283e975524e2307e200a4a (cited)

```text
� 4. Onder onderneming in moeilijkheden wordt begrepen :
1� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van minimum 10 % van de omzet of de productie in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en), voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk. Als bewijs van de daling in de omzetcijfers wordt de btw-aangifte van de betreffende kwartalen als bijlage toegevoegd.
De substanti�le daling van 10 % van de productie moet :
- betrekking hebben op de volledige productie van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse producten in het productieproces en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast de btw-aangiften van alle betreffende kwartalen, ook documenten bevat die de vereiste daling inzake productie aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad;
2� de onderneming, in de zin van de technische bedrijfseenheid bedoeld bij artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven, of van de juridische entiteit of van de vestigingseenheid in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, die, tijdens het kwartaal voorafgaand aan het kwartaal tijdens het welke het formulier bedoeld bij artikel 77/3 wordt betekend, een aantal dagen tijdelijke werkloosheid wegens economische redenen voor werklieden kent van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen;
3� de onderneming, in de zin van de juridische entiteit, met een substanti�le daling van de bestellingen van minimum 10 % in ��n van de vier kwartalen voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, vergeleken met hetzelfde kwartaal [2 [3 [4 ...]4 van een van de twee kalenderjaren die de aanvraag voorafgaat]3 ]2; als deze daling niet voortvloeit uit het laatste kwartaal voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk, dan moet de dalende trend worden bevestigd in het of de daaropvolgende kwarta(a)l(en) voorafgaand aan de aanvraag tot invoering van de regeling bedoeld in dit hoofdstuk.
[3 4� de onderneming die door de minister van Werk wordt erkend als onderneming in moeilijkheden op basis van onvoorziene omstandigheden die op korte termijn een substanti�le daling van de omzet, de productie of het aantal bestellingen tot gevolg hebben.]3
De substanti�le daling van 10 % van de bestellingen moet :
- betrekking hebben op alle bestellingen van de onderneming;
- bekomen worden door een weging in functie van de belangrijkheid van de diverse bestellingen en aanleiding geven tot een daaraan gerelateerde daling van de productieve arbeidsuren van de werknemers;
- bewezen worden door de indiening van een dossier dat, naast ten indicatieve titel de btw-aangiften van alle betreffende kwartalen, ook alle documenten bevat die de vereiste daling inzake bestellingen aantonen en die de gevolgde berekeningswijze toelichten, zoals boekhoudkundige stukken en verslagen overgemaakt aan de ondernemingsraad.
[5 In afwijking op het algemene principe voorzien in deze paragraaf, kan een onderneming die niet onderworpen is aan de btw het bewijs leveren dat haar omzet, productie of bestellingen zijn gedaald op basis van alle documenten of rechtvaardigingsstukken van boekhoudkundige aard, andere dan btw-aangiften.]5
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de criteria tot erkenning van onderneming in moeilijkheden bedoeld in deze paragraaf wijzigen.
De Koning kan eveneens, bij een besluit vastgesteld na overleg in de Ministerraad, het referentiejaar bedoeld in deze paragraaf wijzigen.
� 5. Wanneer de onderneming haar ondernemingsplan overmaakt bij aangetekend schrijven aan de Directeur-generaal van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, moet zij het bewijs leveren dat zij voldoet aan ��n van de criteria van onderneming in moeilijkheden zoals bepaald in � 4, daarbij gebruik makend van het formulier en zijn bijlagen als bedoeld in artikel 77/3.
Wanneer de onderneming voor de periode bepaald in � 4, eerste lid, 2�, de toepassing van de regelingen voorzien in artikel 51 voor werklieden van ten minste 10 % van het globaal aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen inroept, moet zij het bewijs daarvan leveren door een verklaring op eer, daarbij gebruik makend van het formulier en zijn bijlagen, als bedoeld in artikel 77/3.
De bovenvermelde documenten en formulieren moeten gevoegd worden bij de aanvraag bepaald in � 3.
� 6. De Commissie bedoeld in � 3, staat voor de ondernemingsplannen bedoeld in � 2, eerste lid, 3�, een afwijking toe op het bedrag van het supplement bedoeld in artikel 77/4, � 7, indien aan volgende voorwaarden is voldaan :
```

### employment-contracts-act-1978 p-f63bd577f538984da202973d (context)

```text
1� de onderneming heeft daartoe een akkoord gesloten met alle bedienden uit de onderneming;
2� de onderneming toont aan dat er effectief overleg geweest is met alle bedienden uit de onderneming.
De Commissie bedoeld in � 3, kan voor de ondernemingsplannen bedoeld in � 2, eerste lid, 2� en 3�, een afwijking toestaan op het bedrag bedoeld in artikel 77/4, � 7, indien de Commissie dit verantwoord acht. Deze beslissing moet bij unanimiteit genomen worden.
Het bedrag van het supplement vastgesteld in toepassing van deze paragraaf mag niet minder dan 2 euro zijn.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 17, 071; Inwerkingtreding : 01-01-2012>
(2)<KB 2015-12-13/01, art. 1, 081; Inwerkingtreding : 01-01-2016>
(3)<W 2016-05-16/01, art. 28, 082; Inwerkingtreding : 02-06-2016>
(4)<W 2020-03-06/04, art. 25, 096; Inwerkingtreding : 01-05-2020>
(5)<W 2023-11-05/04, art. 15, 113; Inwerkingtreding : 03-12-2023>
Afdeling 2. - [1 Regeling van volledige schorsing van de uitvoering van de overeenkomst en regeling van gedeeltelijke arbeid]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 18, 071; Inwerkingtreding : 01-01-2012>
```

## lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42

- inputSha256: `dee75e46ec24e94cf3dcd11ebb7ace3bccfcfcb7dc75ae3c254b5d2f15d1f6ee`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c9ff8169-3b29-4874-bd8d-1ceee0d67c42",
 "kind": "threshold",
 "title": "White-collar economic suspension capped at sixteen weeks of full suspension or twenty-six weeks of partial work per calendar year",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-ec8dff3b18adb7a8e4c803ab",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar"
  },
  {
   "id": "e2",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-ec8dff3b18adb7a8e4c803ab",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Elke kennisgeving moet betrekking hebben op ��n kalenderweek of meerdere kalenderweken"
  },
  {
   "id": "e3",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-ec8dff3b18adb7a8e4c803ab",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst"
  }
 ],
 "actor": {
  "text": "Employer applying article 77/4.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May apply full suspension or partial work only for the periods in the agreement or plan and within the yearly maxima.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Each notice covers one or more whole calendar weeks.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Maximum 16 calendar weeks of full suspension or 26 calendar weeks of partial work per calendar year; when combined, two weeks of partial work equal one week of full suspension.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.",
  "Article 77/7 (in force 1 January 2012).",
  "Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."
 ]
}
```

### employment-contracts-act-1978 p-8858110aa775d2c61cb167d5 (context)

```text
Art. 77/6.
<Opgeheven bij W 2013-12-26/08, art. 44, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-ec8dff3b18adb7a8e4c803ab (cited)

```text
Art. 77/7. [1 De bij artikel 77/4 bedoelde regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid, kunnen worden ingevoerd voor de periodes voorzien in de in afdeling 1 bedoelde collectieve arbeidsovereenkomsten of ondernemingsplan en dit voor maximaal respectievelijk zestien of zesentwintig kalenderweken per kalenderjaar.
Elke kennisgeving moet betrekking hebben op ��n kalenderweek of meerdere kalenderweken in geval het gaat om een regeling van volledige schorsing van de uitvoering van de overeenkomst of om een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week.
Ingeval over eenzelfde jaar de regeling van volledige schorsing van de uitvoering van de overeenkomst en de regeling van gedeeltelijke arbeid met mekaar gecombineerd worden, vormen twee weken van de regelingen van gedeeltelijke arbeid het equivalent van een week volledige schorsing van de uitvoering van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 24, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-2844a3f9a986b4692d4b41ee (context)

```text
Art. 77/8. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in artikel 77/4, � 1/1, tweede lid, evenals de nadere regels van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening krachtens artikel 51ter, eerste lid.
Het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan wordt vastgesteld volgens de door de Koning krachtens artikel 51ter, tweede lid, bepaalde nadere regelen.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 50, 077; Inwerkingtreding : onbepaald >
HOOFDSTUK III. _ Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 45, 080; Inwerkingtreding : 01-01-2014>
```

## lk-d3ce7f2e-784b-4c65-9126-5a303469df53

- inputSha256: `1c141e5cc36d3f8aabedbd19e875612b79f2c787b7c216960fac79c86d204d9f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d3ce7f2e-784b-4c65-9126-5a303469df53",
 "kind": "deadline",
 "title": "White-collar economic suspension: first actual day of suspension in each month reported electronically to the RVA, with training-plan indication",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening"
  },
  {
   "id": "e2",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt."
  },
  {
   "id": "e3",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1ea0384af18cd8360f326108",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >"
  }
 ],
 "actor": {
  "text": "Employer applying article 77/4.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Reports immediately and electronically to the RVA the first day of actual suspension in each calendar month.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The communication states whether the employer has a training plan under article 77/8; this sentence was added by the Act of 27 December 2012, art. 49, with entry into force marked 'onbepaald'.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Each calendar month, immediately on the first day of actual suspension.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.",
  "Article 77/4 § 1/1 (in force 1 October 2012). The training-plan sentence comes from the Act of 27 December 2012, art. 49, whose entry into force the footnote gives as 'onbepaald' (undetermined); it may not apply.",
  "Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."
 ]
}
```

### employment-contracts-act-1978 p-5effa6e734fa5c29ae711643 (context)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, � 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-1821d77703706ca86a182768 (cited)

```text
Art. 77/4.[1 � 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1� naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2� het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [5 , 3� en 4�]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 � 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, � 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
� 2. Dezelfde dag van de bij � 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
� 3. [4 ...]4
� 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van � 1 van dit artikel na te leven.
� 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de be�indiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij � 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
� 6. De werkgever die zich niet gedraagt naar de bepalingen van � 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij � 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van � 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, � 7, derde lid.
```

### employment-contracts-act-1978 p-1ea0384af18cd8360f326108 (context)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, � 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
� 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, � 6, door de Commissie bedoeld in artikel 77/1, � 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-686e0d4654cc8d01c4c7e3dc (context)

```text
Art. 77/5. [1 � 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, � 3, en 8, � 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
� 2. De in � 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

## lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802

- inputSha256: `ad5cbf2363fc343860369822fe8ba1b38c9f547cf79c9567f9ee8f5ff7875b40`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-dddd6e0b-0229-4550-b9a4-4a9eab49c802",
 "kind": "obligation",
 "title": "White-collar economic suspension or partial work: seven days' posted or individual notice and same-day electronic communication to the RVA",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd."
  },
  {
   "id": "e2",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen."
  },
  {
   "id": "e3",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2� het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;"
  },
  {
   "id": "e4",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen."
  },
  {
   "id": "e5",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze"
  },
  {
   "id": "e6",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van � 1 van dit artikel na te leven."
  },
  {
   "id": "e7",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen"
  },
  {
   "id": "e8",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1� naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;"
  },
  {
   "id": "e9",
   "sourceId": "employment-contracts-act-1978",
   "sourceSha256": "9190020e3b9528204d6be8492c0032f1753d095482012d27518ac5cb325a1df4",
   "passageId": "p-1821d77703706ca86a182768",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;"
  }
 ],
 "actor": {
  "text": "Employer applying economic suspension or partial work to white-collar employees.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Gives notice by posting in the premises, or by individual written notice, and sends the notice to the RVA electronically on the same day; repeats this whenever days are increased or partial work becomes full suspension.",
  "evidenceIds": [
   "e2",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "Lack of work for economic causes; full suspension or partial work with at least two working days a week.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Posted notice states the employees concerned (name, first names, municipality of residence), number and dates of suspension days per employee, start and end dates, and the employer's commitment under art. 30quinquies; an individual notice states the items other than the identification.",
   "evidenceIds": [
    "e8",
    "e3",
    "e9",
    "e4"
   ]
  },
  {
   "text": "Same day: economic causes communicated to the works council or union delegation.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "At least seven days in advance, the day of posting or notice not included.",
   "evidenceIds": [
    "e2",
    "e4"
   ]
  },
  {
   "text": "Electronic communication to the RVA on the day of posting or individual notice.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.",
  "Article 77/4 §§ 1, 2 and 4. The posted notice contains personal data of employees; Flie should not publish it beyond what the law requires. Royal decrees on the electronic channel (art. 51) not read here; see the temporary-unemployment register entry.",
  "Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence."
 ]
}
```

### employment-contracts-act-1978 p-5effa6e734fa5c29ae711643 (context)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, � 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978 p-1821d77703706ca86a182768 (cited)

```text
Art. 77/4.[1 � 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1� naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2� het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [5 , 3� en 4�]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 � 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, � 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
� 2. Dezelfde dag van de bij � 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
� 3. [4 ...]4
� 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van � 1 van dit artikel na te leven.
� 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de be�indiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij � 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
� 6. De werkgever die zich niet gedraagt naar de bepalingen van � 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij � 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van � 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, � 7, derde lid.
```

### employment-contracts-act-1978 p-1ea0384af18cd8360f326108 (context)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, � 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
� 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, � 6, door de Commissie bedoeld in artikel 77/1, � 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

