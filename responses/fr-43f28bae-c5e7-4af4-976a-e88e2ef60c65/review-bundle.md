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
  "detail": "run by the remote factory executor at c0aafd325381fbe2354763ffcefb1dba9150d8d4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at c0aafd325381fbe2354763ffcefb1dba9150d8d4"
 }
]
```

## lk-3cafab6c-90ac-4aef-88d0-c70ead473425

- inputSha256: `61812607c602c555b92984d819531a5ccc1cf73c6a6cd66e87b35563cd30e854`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-3cafab6c-90ac-4aef-88d0-c70ead473425",
 "kind": "obligation",
 "title": "VLAREM II art. 5.16.3.3, § 4 (version from 1 January 2026): on definitive decommissioning of a refrigeration installation or heat pump the refrigerant is removed within one month; on decommissioning or repairs requiring draining, competent refrigeration technicians recover it with suitable equipment into dedicated, marked containers",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4",
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-f289fe1ffb5ee0adb958e3b1",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "ART. 5.16.3.3. (vanaf 2026-01-01)"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-da4e59eb4615ddfcd60b4639",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten."
  }
 ],
 "actor": {
  "text": "Operator of the refrigeration installation or heat pump and the competent refrigeration technicians.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Removes the refrigerant within a month of definitive decommissioning and has refrigerant drained for decommissioning or repair recovered by competent technicians into dedicated marked containers.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Within one month of definitive decommissioning. Article version from 1 January 2026.",
   "evidenceIds": [
    "e2",
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, which applies to classified refrigeration installations and heat pumps (rubric 16.3 of the classification list); non-classified installations fall under chapter 6.8 (see lk-3d7bce21 and lk-14e59202), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.",
  "'Competent refrigeration technician' (bevoegde koeltechnicus) is a defined term of art. 1.1.2 (p-2a0a5d3e4559a080f3aa57ff, version 3 November 2026 to 10 December 2026, read as context): a technician designated by the operator or by the refrigeration company. For stationary installations with fluorinated greenhouse gases or ozone-depleting substances, § 1bis of the same article also requires a recognised refrigeration technician with a certificate of the matching category and a recognised refrigeration company (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c); this proposition does not repeat that requirement.",
  "Relevant for renovation and demolition works where existing installations are removed. The passage contains soft hyphens and the source spelling 'recipi­nten'; the quote keeps both.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (context)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (cited)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-407d00c046de4acd9048f66a (context)

```text
§ 5. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn van toepassing op koelinstallaties of warmtepompen met een nomi­nale koelmiddelinhoud van 3 kg of meer die gebruik maken van ozon­afbrekende stoffen en op koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van 5 ton CO2-equivalent of meer. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn niet van toepassing op hermetisch afgesloten koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van minder dan 10 ton CO2-equivalent of ozonlaagafbrekende stoffen bevatten met een nominale koelmiddelinhoud van minder dan 6 kg mits dergelijke installaties als hermetisch afgesloten zijn geëtiketteerd.
```

## lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69

- inputSha256: `6dad3452c64540350d7e24cc385c0e3c2a25183ba4b8fdbb6148398e42a1c898`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69",
 "kind": "obligation",
 "title": "Work on stationary refrigeration installations and heat pumps (VLAREM II art. 6.8.1.1, wording from 26 November 2022): installation, maintenance, repair, decommissioning, leak checks and recovery of fluorinated greenhouse gases or ozone-depleting substances may be done only by a refrigeration technician recognised under VLAREL with a certificate of the matching category, working for a company recognised as a refrigeration company; a registered trainee may work for at most two years under a certified technician's supervision",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4",
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-47b41c6dcc4cef7f7b796aea",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :\n1° installatie, onderhoud, reparatie en buitendienststelling;\n2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;\n3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-47b41c6dcc4cef7f7b796aea",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-47b41c6dcc4cef7f7b796aea",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-47b41c6dcc4cef7f7b796aea",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-47b41c6dcc4cef7f7b796aea",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-47b41c6dcc4cef7f7b796aea",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067"
  }
 ],
 "actor": {
  "text": "Persons and companies carrying out work on stationary refrigeration installations or heat pumps containing fluorinated greenhouse gases or ozone-depleting substances.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Have the listed work done only by a recognised refrigeration technician (VLAREL art. 6, 2°, e) holding a certificate of the matching category; for installation, maintenance, repair or decommissioning, the technician's employer must be recognised as a refrigeration company (VLAREL art. 6, 7°, b).",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Covered activities: installation, maintenance, repair and decommissioning; leak checks under art. 4 of Regulation (EU) No 517/2014 and art. 23 of Regulation (EC) No 1005/2009; recovery of the gases.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "For fluorinated greenhouse gases, a person registered for training towards the certificate may do the work under supervision of a certified recognised technician who bears full responsibility, for at most two years from registration; proof of registration on request.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "A person recovering ozone-depleting substances (not fluorinated gases) from installations with a nominal refrigerant charge below three kilograms, with proof of suitable training.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "A person meeting art. 3(3) of Implementing Regulation (EU) 2015/2067, for installations with fluorinated gases but no ozone-depleting substances; and manufacturing and repair at the manufacturer's sites.",
   "evidenceIds": [
    "e6",
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "Trainee exemption lasts at most two years from the date of registration for the training and ends when the person obtains recognition.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Ozone-depleting recovery exemption applies below three kilograms of nominal refrigerant charge.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "The text still cites Regulation (EU) No 517/2014, which Regulation (EU) 2024/573 repealed; how the Flemish references are read after 2024 was not verified. EU-level F-gas duties are in the eu-f-gas-regulation-2024-573 propositions.",
  "Recognition under VLAREL and its categories were not read; Flie could store a technician's certificate and category as the company's own data, not as verified recognition.",
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked.",
  "The VLAREL side (source flemish-vlarel-2010) was read later: recognition by right of refrigeration technicians per category, their registrations to the owner, the five-yearly actualisation exam, and the refrigeration company's conditions, five-year records and leak-loss notices are in lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-5911cf88-dcb7-4f65-847b-939adb14c723, lk-e42e3712-a434-4791-9bef-c9c32a96ee9d, lk-0235126e-035f-4369-bd17-710737d820c2, lk-6e64fd9e-4903-484f-84f9-84586c33aea3 and lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a."
 ]
}
```

### flemish-vlarem-ii-1995 p-81b6bad31d0cf4cf49f9650f (context)

```text
ART. 5.60.2. (vanaf 2022-11-26)
Groeven, graverijen, uitgravingen of andere putten mogen geheel of gedeeltelijk opgevuld worden met niet-verontreinigde bodemmaterialen, meer bepaald bodemmaterialen die een fysische scheiding hebben ondergaan en gereinigde bodemmaterialen die voor de fysische samenstelling voldoen aan de voorwaarden, vermeld in artikel 162 van het VLAREBO-besluit van 14 december 2007. In den droge wordt er opgevuld met steekvaste bodemmaterialen.
Wat de chemische samenstelling betreft, voldoen de bodematerialen aan de waarden voor vrij gebruik van bodemmaterialen, vermeld in bijlage V van het VLAREBO-besluit van 14 december 2007.
Behalve voor de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit van de waarden, vermeld in het tweede lid, afgeweken worden :
1° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype I, II en III, tot maximaal 80 % van de overeenstemmende bodemsaneringsnormen van het overeenkomstige bestemmingstype, vermeld in bijlage IV van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
2° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype IV en V, tot maximaal de waarden voor bestemmingstype III, vermeld in bijlage IV van hetzelfde besluit.
Voor elke opvulling levert de bouwheer via een studie, die een bodemsaneringsdeskundige volgens de standaardprocedure uitgevoerd heeft, het bewijs van de volgende elementen:
1° het gebruik van de bodemmaterialen als bodem heeft geen negatieve effecten op het watersysteem en kan geen bijkomende verontreiniging van het grondwater veroorzaken;
2° mogelijke blootstelling aan de verontreinigde stoffen levert geen extra risico op.
In die studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond.
Tevens kunnen op basis van de geologische en hy­dro­geolo­gische gegevens van de inplantingsplaats of op basis van de kwetsbaarheid van het grondwater in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit strengere waarden worden be­paald.
In functie van de plaatselijke omstandigheden en de beoogde vegetatie kan in de vergunning de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, tot 2 meter uitgebreid worden.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (cited)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (context)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

## lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e

- inputSha256: `0716c0041fca43823573cbb7ec887d6083b2b06744b2cf4c8449c50526da5771`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e",
 "kind": "obligation",
 "title": "VLAREM II art. 5.2.2.5bis.2: when waste electrical and electronic equipment is treated, ozone-depleting gases and gases with a global warming potential above 15 (insulation foam, cooling circuits) are properly removed; fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations may only be recovered by a refrigeration technician recognised under VLAREL art. 6, 2°, e) holding a certificate of the matching category, except a trainee enrolled for that certificate working under a recognised technician's supervision for at most two years, a person meeting art. 3(3) of Implementing Regulation (EU) 2015/2067, a trained person recovering only ozone-depleting substances from installations with less than 3 kg of refrigerant, and manufacturing and repair at the manufacturer's sites",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-16c9e0023593f4500d38f76d",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "De gassen uit apparatuur die de ozonlaag aantasten of een aardopwarmingspotentieel van meer dan 15 GWP hebben, zoals in isolatieschuim en koelcircuits, worden adequaat verwijderd en behandeld."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-16c9e0023593f4500d38f76d",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire koelinstallaties mogen alleen teruggewonnen worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-16c9e0023593f4500d38f76d",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is vaneen certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de terugwinning. Die vrijstelling van de erkenningsverplichting is gedurende maximaal twee jaar, vanaf de datum van de inschrijving voor de opleiding, toegestaan en vervalt als de persoon een erkenning als koeltechnicus voor de overeenkomstige categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een inschrijvingsbewijs voor."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-16c9e0023593f4500d38f76d",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon voldoet aan de voorwaarden, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-16c9e0023593f4500d38f76d",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Het derde lid is niet van toepassing als de persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties met een nominale koelmiddelinhoud van minder dan drie kilogram op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-16c9e0023593f4500d38f76d",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "Het derde lid is niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties met gefluoreerde broeikasgassen."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-cc02c977cf5ad294cfc2ca20",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:"
  }
 ],
 "actor": {
  "text": "Person recovering fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations, in the context of the treatment of waste electrical and electronic equipment (subsection 5.2.2.5bis).",
  "evidenceIds": [
   "e2",
   "e7"
  ]
 },
 "action": {
  "text": "Recover the gases only as a recognised refrigeration technician with a certificate of the matching category, and remove and treat ozone-depleting and high-GWP gases properly.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The recovery concerns fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "A person enrolled in a training for the certificate (VLAREL art. 17/1, 2°) who works under the supervision and full responsibility of a recognised, certified technician, for at most two years from enrolment; proof of enrolment is shown on request.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "A person meeting the conditions of art. 3(3) of Implementing Regulation (EU) 2015/2067.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "A person recovering only ozone-depleting substances, not fluorinated greenhouse gases, from installations with a nominal refrigerant charge below three kilograms, with proof of suitable training.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "Manufacturing and repair activities at the manufacturer's sites for stationary refrigeration installations with fluorinated greenhouse gases.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "The trainee exemption lasts at most two years from the date of enrolment and ends when the person obtains recognition.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Gases with a global warming potential of more than 15; ozone-depleting-substance exemption below three kilograms of nominal refrigerant charge.",
   "evidenceIds": [
    "e1",
    "e5"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.",
  "The article sits in subsection 5.2.2.5bis (installations storing and treating waste electrical and electronic equipment, batteries and accumulators); whether the same recognition rule applies to refrigeration technicians working on customers' installations follows from chapter 6.8 of VLAREM II and from VLAREL, which were not read in this batch.",
  "The cross-reference to Regulation (EU) No 517/2014 and Implementing Regulation (EU) 2015/2067 may be outdated after Regulation (EU) 2024/573; the current EU certification rules and the current VLAREL article numbers were not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarem-ii-1995 p-e1bce604a095c9d9da21b6d6 (context)

```text
11) uitwendige elektrische kabels;
12) onderdelen die vuurvaste keramische vezels bevatten;
13) alle onderdelen die radioactieve stoffen bevatten;
14) alle vloeistoffen;
b) de volgende onderdelen worden als volgt behandeld:
1) beeldbuizen: de fluorescerende laag wordt afgezonderd;
2) gasontladingslampen: het kwik wordt afgezonderd.
```

### flemish-vlarem-ii-1995 p-16c9e0023593f4500d38f76d (cited)

```text
ART 5.2.2.5bis.2. (vanaf 2019-10-01)
De gassen uit apparatuur die de ozonlaag aantasten of een aardopwarmingspotentieel van meer dan 15 GWP hebben, zoals in isolatieschuim en koelcircuits, worden adequaat verwijderd en behandeld. Gassen die de ozonlaag aantasten, worden behandeld conform verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen.
Het isolatiemateriaal dat ozonlaagafbrekende stoffen of gefluoreerde broeikasgassen bevat, wordt met een gesloten ontgassingssysteem ontdaan van die stoffen in een inrichting, die daarvoor vergund is.
Gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire koelinstallaties mogen alleen teruggewonnen worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie.
Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is vaneen certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de terugwinning. Die vrijstelling van de erkenningsverplichting is gedurende maximaal twee jaar, vanaf de datum van de inschrijving voor de opleiding, toegestaan en vervalt als de persoon een erkenning als koeltechnicus voor de overeenkomstige categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een inschrijvingsbewijs voor.
Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon voldoet aan de voorwaarden, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het derde lid is niet van toepassing als de persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties met een nominale koelmiddelinhoud van minder dan drie kilogram op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. Die opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij de voormelde uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het derde lid is niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-1c8b3578ede7a198e7bdfb3b (context)

```text
ART 5.2.2.5bis.3. (vanaf 2019-10-01)
De selectieve behandeling, vermeld in artikel 5.2.2.5bis.1 en 5.2.2.5bis.2, van materialen en onderdelen van afgedankte elektrische of elektronische apparatuur wordt, rekening houdend met milieuoverwegingen en de wenselijkheid van voorbereiding voor hergebruik en recyclage, zo toegepast dat het op milieuverantwoorde wijze voorbereiden voor hergebruik en recycleren van onderdelen van complete apparaten niet bemoeilijkt wordt.
```

### flemish-vlarem-ii-1995 p-dc0441e31a57ebdf7cfb59b3 (context)

```text
§ 7. De exploitant beschikt over een voldoende uitgebouwde waterzuiveringsinstallatie die het afvalwater zuivert om in alle omstandigheden te voldoen aan lozingsnormen geldend voor het lozen in oppervlaktewater. Afvalwater dat niet kan behandeld worden in de afvalwaterbehandelingsinstallatie wordt afgevoerd naar een geschikte verwerkingsinrichting.
```

### flemish-vlarem-ii-1995 p-cc02c977cf5ad294cfc2ca20 (cited)

```text
ART 5.2.2.5bis.1. (vanaf 2019-10-01)
Met behoud van de toepassing van subafdeling 5.2.2.5 wat betreft de aanvaarding en uitbating van de afvalstoffen, en artikel 5.2.5.3/1, § 1 en § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:
1° de apparaten worden ontdaan van de verschillende schadelijke onderdelen, inzonderheid de onderdelen die gevaarlijke stoffen of componenten bevatten;
2° a) uit gescheiden ingezamelde afgedankte elektrische of elektronische apparatuur worden ten minste de volgende stoffen, mengsels en onderdelen afgezonderd:
1) condensatoren:
i) pcb/pct-houdende condensatoren en andere componenten die pcb's bevatten;
ii) elektrolytische condensatoren die stoffen bevatten die aanleiding geven tot bezorgdheid aanleiding gevende stoffen bevatten (hoogte > 25 mm, diameter > 25 mm, of met een naar verhouding vergelijkbaar volume);
2) onderdelen die kwik bevatten;
3) alle batterijen en accumulatoren;
4) printplaten:
i) printplaten van mobiele telefoons;
ii) printplaten van andere apparaten als de oppervlakte van de printplaat meer dan 10 cm2 bedraagt;
5) alle tonercassettes en inkthoudende recipiënten (al of niet leeg, droge, pasteuze of vloeibare inkt) en inktlinten;
6) kunststoffen die gebromeerde brandvertragers bevatten;
7) asbesthoudende onderdelen;
8) beeldschermen:
i) beeldbuizen: kathodestraalbuizen;
ii) lcd-schermen (in voorkomend geval met toebehoren) met een oppervlak van meer dan 100 cm2 en schermen met een achtergrondverlichting met behulp van gasontladingslampen;
9) chloorfluorkoolwaterstoffen ('cfk's en hcfk's) of fluorkoolwaterstoffen (hfk's), koolwaterstoffen (hc's);
10) gasontladingslampen;
```

## lk-68f85964-85b2-47c2-a1dc-4609a8572c8a

- inputSha256: `00514b6eab804165a44aaa869ae4c03811645b3846b826be3fc64c94510b181b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-68f85964-85b2-47c2-a1dc-4609a8572c8a",
 "kind": "obligation",
 "title": "VLAREM II art. 5.16.3.3, §§ 5-6 (version from 1 January 2026): for installations with 3 kg or more of ozone-depleting refrigerant or 5 t CO2-eq or more of F-gases (hermetic labelled systems under 10 t CO2-eq or 6 kg excluded), the relative leak loss is limited to at most 5 % per calendar year and recorded after each refill; a leak is traced and sealed within fourteen days, refilling only after repair and a leak-tightness check, with a new check within a month; above 10 % in two consecutive calendar years the installation is decommissioned within twelve months and the enforcement division notified within fourteen days",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4",
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-f289fe1ffb5ee0adb958e3b1",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "ART. 5.16.3.3. (vanaf 2026-01-01)"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-407d00c046de4acd9048f66a",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "§ 5. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn van toepassing op koelinstallaties of warmtepompen met een nomi­nale koelmiddelinhoud van 3 kg of meer die gebruik maken van ozon­afbrekende stoffen en op koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van 5 ton CO2-equivalent of meer."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-407d00c046de4acd9048f66a",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De bepalingen van de hiernavolgende paragrafen van dit artikel zijn niet van toepassing op hermetisch afgesloten koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van minder dan 10 ton CO2-equivalent of ozonlaagafbrekende stoffen bevatten met een nominale koelmiddelinhoud van minder dan 6 kg mits dergelijke installaties als hermetisch afgesloten zijn geëtiketteerd."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b4a8094789e5e467549ffc86",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Alle maatregelen die overeenkomstig de beste beschikbare technieken haalbaar zijn, worden genomen om het relatief lekverlies zoveel mogelijk en in elk geval tot maximaal 5% per kalenderjaar te beperken. Het relatief lekverlies wordt na elke bijvulling van een koelinstallatie of warmtepomp berekend en genoteerd in het installatiegebonden logboek."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b4a8094789e5e467549ffc86",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Bij vaststelling van lekkage worden zo snel mogelijk en uiterlijk binnen de veertien dagen na de vaststelling de nodige maatregelen genomen die overeenkomstig de beste beschikbare technieken haalbaar zijn, om het lek op te sporen en te dichten. Nieuw koelmiddel mag pas bijgevuld worden nadat het defect verholpen is en een bevoegde koeltechnicus een controle op lekdichtheid heeft uitgevoerd. Een nieuwe controle op lekdichtheid wordt uitgevoerd binnen een maand na de herstelling maar niet op de dag van de herstelling zelf."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b4a8094789e5e467549ffc86",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Als het relatief lekverlies gedurende twee opeenvolgende kalenderjaren telkens meer dan 10% bedraagt, wordt de installatie binnen twaalf maanden na de vaststelling buiten bedrijf gesteld en wordt dat binnen de veertien dagen na de vaststelling schriftelijk per brief of per e-mail gemeld aan de afdeling, bevoegd voor milieuhandhaving."
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b4a8094789e5e467549ffc86",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Op basis van een gemotiveerde aanvraag kan de afdeling, bevoegd voor milieuhandhaving, een afwijking op de buitenbedrijfstelling van de koelinstallatie of de warmtepomp goedkeuren. Die aanvraag bevat minstens een rapport van een bevoegde koeltechnicus waaruit blijkt dat de lekkage niet te wijten is aan de ouderdom of aan een verkeerde werking van de installatie."
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b4a8094789e5e467549ffc86",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Als aan koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van meer dan 30 kg het relatief lekverlies meer dan 100% bedraagt, wordt dat binnen de veertien dagen na de vaststelling schriftelijk per brief of per e-mail gemeld aan de afdeling, bevoegd voor milieuhandhaving."
  }
 ],
 "actor": {
  "text": "Operator of a refrigeration installation or heat pump above the § 5 thresholds.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Limits relative leak loss to at most 5 % per calendar year, records it after each refill, traces and seals leaks within fourteen days, refills only after repair and a leak-tightness check, and decommissions the installation after two years above 10 %.",
  "evidenceIds": [
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "Applies to installations with 3 kg or more nominal charge of ozone-depleting substances and to installations with F-gases of 5 t CO2-eq or more.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Installations above 30 kg with a relative leak loss above 100 % are notified in writing to the enforcement division within fourteen days.",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Not applicable to hermetically sealed installations labelled as such with under 10 t CO2-eq of F-gases or under 6 kg of ozone-depleting substances.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The enforcement division may approve a derogation from decommissioning on a reasoned request with a technician's report showing the leak is not due to age or malfunction.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "timing": [
  {
   "text": "Leak measures within fourteen days of detection; new leak-tightness check within one month after repair but not on the repair day; decommissioning within twelve months and notification within fourteen days. Article version from 1 January 2026.",
   "evidenceIds": [
    "e5",
    "e6",
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Thresholds: 3 kg ODS; 5 t CO2-eq F-gas; hermetic exclusion under 10 t CO2-eq or 6 kg; maximum leak loss 5 % per calendar year; decommissioning above 10 % in two consecutive years; notification above 100 % for more than 30 kg.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4",
    "e6",
    "e8"
   ]
  }
 ],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, which applies to classified refrigeration installations and heat pumps (rubric 16.3 of the classification list); non-classified installations fall under chapter 6.8 (see lk-3d7bce21 and lk-14e59202), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.",
  "Leak-check frequencies themselves are set by Regulation (EU) 517/2014 (now replaced by Regulation (EU) 2024/573) and not by this article; that interaction was not reviewed.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-407d00c046de4acd9048f66a (cited)

```text
§ 5. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn van toepassing op koelinstallaties of warmtepompen met een nomi­nale koelmiddelinhoud van 3 kg of meer die gebruik maken van ozon­afbrekende stoffen en op koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van 5 ton CO2-equivalent of meer. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn niet van toepassing op hermetisch afgesloten koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van minder dan 10 ton CO2-equivalent of ozonlaagafbrekende stoffen bevatten met een nominale koelmiddelinhoud van minder dan 6 kg mits dergelijke installaties als hermetisch afgesloten zijn geëtiketteerd.
```

### flemish-vlarem-ii-1995 p-b4a8094789e5e467549ffc86 (context)

```text
§6. Relatief lekverlies
Alle maatregelen die overeenkomstig de beste beschikbare technieken haalbaar zijn, worden genomen om het relatief lekverlies zoveel mogelijk en in elk geval tot maximaal 5% per kalenderjaar te beperken. Het relatief lekverlies wordt na elke bijvulling van een koelinstallatie of warmtepomp berekend en genoteerd in het installatiegebonden logboek.
Bij vaststelling van lekkage worden zo snel mogelijk en uiterlijk binnen de veertien dagen na de vaststelling de nodige maatregelen genomen die overeenkomstig de beste beschikbare technieken haalbaar zijn, om het lek op te sporen en te dichten. Nieuw koelmiddel mag pas bijgevuld worden nadat het defect verholpen is en een bevoegde koeltechnicus een controle op lekdichtheid heeft uitgevoerd. Een nieuwe controle op lekdichtheid wordt uitgevoerd binnen een maand na de herstelling maar niet op de dag van de herstelling zelf.
Als het relatief lekverlies gedurende twee opeenvolgende kalenderjaren telkens meer dan 10% bedraagt, wordt de installatie binnen twaalf maanden na de vaststelling buiten bedrijf gesteld en wordt dat binnen de veertien dagen na de vaststelling schriftelijk per brief of per e-mail gemeld aan de afdeling, bevoegd voor milieuhandhaving. Op basis van een gemotiveerde aanvraag kan de afdeling, bevoegd voor milieuhandhaving, een afwijking op de buitenbedrijfstelling van de koelinstallatie of de warmtepomp goedkeuren. Die aanvraag bevat minstens een rapport van een bevoegde koeltechnicus waaruit blijkt dat de lekkage niet te wijten is aan de ouderdom of aan een verkeerde werking van de installatie. In het voormelde rapport worden de maatregelen beschreven die genomen werden om de lekken op te sporen en te dichten. Als om redenen van technische complexiteit die vervanging binnen twaalf maanden niet mogelijk is, wordt de termijn voor vervanging zo kort mogelijk gehouden. De eventuele verlenging van de termijn moet goedgekeurd worden door de afdeling, bevoegd voor milieuhandhaving.
Als aan koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van meer dan 30 kg het relatief lekverlies meer dan 100% bedraagt, wordt dat binnen de veertien dagen na de vaststelling schriftelijk per brief of per e-mail gemeld aan de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-2f1af8e59357e6c27df43349 (context)

```text
§ 7. De periodieke lekdichtheidscontrole moet voldoen aan de volgende vereisten :
1° als bij de controles, vermeld in artikel 23 van Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006 en Verordening (EG) nr. 1516/2007 van de Commissie van 19 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire koel-, klimaatregelings- en warmtepompapparatuur die bepaalde gefluoreerde broeikasgassen bevat, het vermoeden van lekkage bestaat, moet de controle uitgevoerd worden met lekdetectieapparatuur die geschikt is voor het betreffende koelmiddel en met een detectiegrens van ten minste 5 g per jaar, onder een lichte overdruk ten opzichte van de normale bedrijfsdruk;
2° zowel een gedetailleerde beschrijving als de resultaten en bevindingen van die controles moeten met vermelding van de datum in het logboek worden geregistreerd.
```

## lk-a39656b6-d500-42d6-a17d-cf01b3edb331

- inputSha256: `d514c48c92da02fc23b43538fcb1224e4d20cfe1eef9b6e0b5e6e24d70ea3b68`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a39656b6-d500-42d6-a17d-cf01b3edb331",
 "kind": "definition",
 "title": "VLAREM II art. 1.1.2, definitions for work on installations with fluorinated greenhouse gases or ozone-depleting substances (section 4.4.8, chapters 5.15, 5.16 and 6.8; version from 3 November 2026 to 10 December 2026): 'installation' is joining two or more pieces of equipment or circuits containing or designed for such gases to assemble a system where it will be operated, completing a circuit whether or not it is filled afterwards; maintenance, repair, decommissioning and recovery are defined; a refrigeration installation includes air-conditioning installations and heat pumps that contain a refrigeration system",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-48da6d7684e6d9148a1ac489",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-228c51de6098f1e0fd848cdf",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-228c51de6098f1e0fd848cdf",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "1° \"installatie\" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-228c51de6098f1e0fd848cdf",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "2° \"onderhoud\" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-228c51de6098f1e0fd848cdf",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "3° \"reparatie\" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;\n4° \"buitendienststelling\" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;\n5° \"terugwinning\" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-228c51de6098f1e0fd848cdf",
   "versionId": "",
   "versionStart": "2026-11-03",
   "versionEnd": "2026-12-10",
   "quote": "6° \"koelinstallatie\" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;"
  }
 ],
 "actor": {
  "text": "HVAC, refrigeration and heat-pump installers and their technicians doing installation, maintenance, repair, decommissioning or recovery on equipment with fluorinated greenhouse gases or ozone-depleting substances.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Applies the VLAREM II meaning of installation (assembling a system on the place of operation by joining gas-carrying parts to complete a circuit, filled or not), maintenance (activities opening the circuits, other than recovery and leak checks), repair, decommissioning (final shutdown) and recovery (collecting and storing the gases during maintenance or before disposal).",
  "evidenceIds": [
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "A refrigeration installation covers all parts and devices needed for a refrigeration system, including air-conditioning installations and heat pumps that contain a refrigeration system.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The archived heading shows the definitions of art. 1.1.2 in the version applicable from 3 November 2026 to 10 December 2026.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). Art. 1.1.2 is shown in its version 'vanaf 2026-11-03 tot 2026-12-10', which ends on 10 December 2026. The archive holds no later version of the article's consolidated text: this copy was saved with the versions in force on 6 December 2026. It does hold the two decrees that amend art. 1.1.2 next. Art. 1 of the Flemish government decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026 under its art. 42) replaces only the air-quality definitions headed 'LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)'. Art. 2, 4° to 14°, of the decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, in force 12 December 2026 under its art. 100) changes only the definitions on fugitive VOC emissions. Neither touches the definition quoted here, so on the archived texts its wording is expected to stay the same from 11 December 2026. That later consolidated version was not read, so re-read the definition in it before any use; other amendments were not verified.",
  "Definitions only; who may do this work (recognised refrigeration technicians and companies) is in VLAREM II art. 6.8.1.1 and VLAREL (see lk-3d7bce21-…, lk-253a81e8-…) and in Regulation (EU) 2024/573. The 'onderhoud' line is long and was quoted in full; its cross-references to Regulation (EU) No 517/2014 may be outdated after Regulation (EU) 2024/573 and were not checked.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-4a30d9fa6b37e3d2e557c4bb (context)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
45.16. | De bewerking en verwerking, behalve het uitsluitend verpakken, van de volgende grondstoffen, al dan niet eerder bewerkt of onbewerkt, voor de fabricage van levensmiddelen of voeder van :
1° | uitsluitend dierlijke grondstoffen (andere dan uitsluitend melk) met een productiecapaciteit van meer dan 75 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
2° | uitsluitend plantaardige grondstoffen met een productiecapaciteit van meer dan:
a) 300 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
b) 600 ton per dag eindproducten als de installatie gedurende een periode van niet meer dan 90 opeenvolgende dagen in om het even welk jaar in bedrijf is | 1 | M,X | A | M1 | O,S
3° | dierlijke en plantaardige grondstoffen, zowel in gecombineerde als in afzonderlijke producten. Deze rubriek is van toepassing indien de productiecapaciteit in ton per dag één van de volgende drempels overschrijdt: | 1 | X | A
- 75 als A gelijk is aan of hoger is dan 10,
- [300- (22,5 x A)] in alle andere gevallen, waarin "A" het aandeel dierlijk materiaal is (in gewichtspercentage) van de productiecapaciteit in eindproducten. De verpakking is niet inbegrepen in het eindgewicht van het product. Deze onderafdeling is niet van toepassing als de grondstof uitsluitend melk is. (voetnoot C zie achteraan bijlage 1)
45.17. | [...]
45.18. | dierlijke bijproducten als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen De bewerking en verwerking van dierlijke mest vallen onder de toepassing van rubriek 28.3. Voor de toepassing van deze subrubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011.
1° | op- en overslag van dierlijke bijproducten | 3
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,T
| b) | categorie 2-materiaal | 1 | G,M,T | B | M2
| c) | categorie 1-materiaal | 1 | G,M,T | A | M2
[RP1]Hoe verhoudt zich dit tot de installatie?
```

### flemish-vlarem-ii-1995 p-48da6d7684e6d9148a1ac489 (cited)

```text
ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995 p-1d26ed08da7f0a08e7467395 (context)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-c182050bb3640efd971fe15b (context)

```text
a) lokaal van een gebouw waar personen kunnen verblijven, zoals lokalen van woningen, scholen, crèches, ziekenhuizen, rust- en verzorgingstehuizen;
b) bedrijfsruimte waar werknemers zich regelmatig bevinden;
c) speelplaatsen van scholen;
20° enkelvoudig SAR : het specifieke absorptietempo van een vast opgestelde zendantenne. Het specifieke absorptietempo is de hoeveelheid elektromagnetische energie die per tijdseenheid en per massa wordt geabsorbeerd.
21° operator: de uitbater van de frequentie die een vaste of tijdelijk opgestelde zendantenne gebruikt;
22° straalverbindingen: point-to-point-microgolfantennes die een smalle bundel elektromagnetische straling uitzenden en ontvangen met duidelijke en onbelemmerde zichtlijnen tussen beide uiteinden van een transmissiepad of verbinding.
23° Hgem, 30 min: gemiddelde (RMS) magnetische veldsterkte over een willekeurige periode van dertig minuten, uitgedrukt in A/m;
24° kennisgeving: overzicht van de technische gegevens en locaties van de vast opgestelde zendantennes dat voldoet aan de bepalingen van artikel 6.10.2.2bis voor een operator.
DEFINITIES WINDTURBINES (afdeling 5.20.6)
1° « slagschaduw » :
schaduw die afkomstig is van een bewegende rotor van een windturbine als de intensiteit van het ingestraalde zonlicht hoger is dan 120 W/m2 op een vlak loodrecht op de invalsrichting van de zon;
2° « verwachte slagschaduw » :
het aantal uren slagschaduw dat aan de hand van de aannames, vermeld in punt F14 van de toelichtingsbijlage bij de aanvraag van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, vervat in bijlage 4B van titel I van het VLAREM, verwacht mag worden;
3° « effectieve slagschaduw » :
het aantal uur slagschaduw dat effectief ter hoogte van een relevant slagschaduwgevoelig object opgetreden is, bepaald op basis van metingen of bepaald uit het logboek van de turbines;
4° « slagschaduwgevoelig object » :
een binnenruimte waar slagschaduw van windturbines hinder kan veroorzaken;
5° « slagschaduwkalender » :
een overzicht waarin voor elke dag van een jaar de tijdsspanne met de astronomisch maximaal mogelijke slagschaduwduur weergegeven wordt;
6° "tiphoogte" : masthoogte, vermeerderd met de helft van de rotordiameter.
```

### flemish-vlarem-ii-1995 p-228c51de6098f1e0fd848cdf (cited)

```text
DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)
1° "installatie" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
2° "onderhoud" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
3° "reparatie" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
4° "buitendienststelling" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
5° "terugwinning" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
6° "koelinstallatie" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
7° "brandbeveiligingsapparatuur" : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
8° "elektrische schakelinrichtingen" : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
9° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
10° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust.
DEFINITIES HOUT (Hoofdstuk 5.19)
1° direct verwarmde droger: een droger waarbij hete gassen, afkomstig van een stookinstallatie of enige andere bron, in rechtstreeks contact staan met de te drogen deeltjes, strengen of vezels. Het drogen gebeurt door convectie;
2° indirect verwarmde droger: een droger waarbij het drogen uitsluitend wordt bereikt door stralings- en geleidingswarmte;
3° hybride verwarmde droger: indirect verwarmde droger waarbij een beperkt deel warme gassen van de verbrandingsinstallatie rechtstreeks over de deeltjes, strengen of vezels gevoerd wordt om de waterdamp af te voeren;
4° type droger: ofwel direct verwarmde, ofwel indirect verwarmde, ofwel hybride verwarmde droger;
5° bestaande droger: de som van alle types drogers van de inrichting die vóór 28 december 2002 zijn vergund en waarbij de som van de individuele capaciteiten bepalend is voor de capaciteitscategorie;
6° nieuwe droger: de individuele drooginstallatie die op of na 28 december 2002 is vergund en waarbij de individuele capaciteit bepalend is voor de capaciteitscategorie.
DEFINITIES MAGNETISCHE VELDEN VAN HOOGSPANNINGSVERBINDINGEN (hoofdstuk 2.18 en 6.14)
1° hoogspanningsverbindingen: de bovengrondse leidingen voor elektriciteit met een nominale spanning van 30 kV of hoger of de ondergrondse kabels voor elektriciteit met een nominale spanning van 30 kV of hoger.
```

### flemish-vlarem-ii-1995 p-aedfe179f8a73d4d1123c944 (context)

```text
ART. 1.2.2.2. (vanaf 2026-11-03)
```

