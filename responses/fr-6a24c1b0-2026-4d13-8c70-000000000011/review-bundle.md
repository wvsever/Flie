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
  "seconds": 15.8,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.1,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 }
]
```

## lk-1533ed81-cab7-43d6-82eb-049ba1443ba9

- inputSha256: `7c76acae8c04c0a1708c108ac5aa26a0723423a25c690f01e07452e70851655c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1533ed81-cab7-43d6-82eb-049ba1443ba9",
 "kind": "obligation",
 "title": "Additional Dimona data for occasional workers in horticulture, agriculture, funeral services, agency work and hotel and catering: daily start and end times",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :"
  },
  {
   "id": "e2",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1� het tijdstip van het begin van de prestatie;"
  },
  {
   "id": "e3",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2� ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok."
  },
  {
   "id": "e4",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een dagblok stemt overeen met prestaties van 6 uur en meer."
  },
  {
   "id": "e5",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren."
  }
 ],
 "actor": {
  "text": "Employers under the joint committees for horticulture, agriculture, funeral undertakings, agency work, and hotel and catering, for occasional workers.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must declare per day, with the art. 4 data, the start and end times of the work; in hotel and catering, either start and end times or only the start time for a day block.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "The King may extend or restrict the article to specified sectors.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "A day block corresponds to work of 6 hours or more.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).",
  "Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.",
  "Not applicable to PC 124 construction on this text; recorded because it shows Dimona's hour-level declaration model and correction deadlines (arts. 9ter, 9quinquies).",
  "No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."
 ]
}
```

### dimona-royal-decree-2002 p-9da2fa795c9dced0061bb348 (context)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comit� voor het bouwbedrijf de volgende gegevens mee :
1� de nummers van de kaarten, bedoeld in artikel 137, � 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2� een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002 p-05e73db9aed7743d13a7601d (cited)

```text
Art. 5bis.[1 � 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
� 2. De werkgever die ressorteert onder het Paritair Comit� [3 voor het tuinbouwbedrijf, het paritair comit� voor de landbouw, het paritair comit� voor de begrafenisondernemingen]3 of onder het paritair comit� voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1� het tijdstip van het begin van de prestatie;
2� het tijdstip van het einde van de prestatie.
� 3. [2 De werkgever die ressorteert onder het Paritair Comit� voor het hotelbedrijf of onder het paritair comit� voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comit� voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1� ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2� ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comit� voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comit� voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comit� van de gebruiker vermelden.]2 ]1
[3 � 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002 p-64104650f21c35c487e74712 (context)

```text
Art. 6.[1 � 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comit� voor de uitzendarbeid de volgende gegevens mee :
1� de datum van aanvang van tewerkstelling bij de gebruiker;
2� de datum van het einde van de tewerkstelling bij de gebruiker;
3� het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4� het nummer van het Paritair Comit� voor de uitzendarbeid;
5� in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6� per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comit� van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1� het tijdstip van het begin van de prestaties;
2� het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 � 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comit� voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in � 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

## lk-2f15a43f-0660-4662-bfea-4ee397ed377e

- inputSha256: `2c1815f1953ad79d3bdc0099d96bdcd76e9eca99ebc5690f7b9ce713092dd08e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2f15a43f-0660-4662-bfea-4ee397ed377e",
 "kind": "reference",
 "title": "Annex 1 lists PC 124 training and employment agreements that referred to the training fund fvb-ffc Constructiv",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-bf3a333f478ab3e670d1f455",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 1. De collectieve arbeidsovereenkomsten"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-d7fce8fa962995d157d515b6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "20 cao van 25 juni 2009 betreffende de organisatie"
  },
  {
   "id": "e3",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-d7fce8fa962995d157d515b6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "95393/CO/124, koninklijk besluit van 19 mei"
  },
  {
   "id": "e4",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-d7fce8fa962995d157d515b6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "30 cao van 25 juni 2009 betreffende de toekenning"
  },
  {
   "id": "e5",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-d7fce8fa962995d157d515b6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van een opleidingspremie (registratienummer:"
  }
 ],
 "actor": {
  "text": "PC 124 social partners and readers of training-related PC 124 agreements.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Annex 1 enumerates the agreements referring to fvb-ffc Constructiv, including the agreement of 25 June 2009 on application procedures for training and employment schemes 2009-2013 (95393/CO/124, royal decree of 19 May 2010) and the agreement of 25 June 2009 on a training premium (95394/CO/124), each as amended in 2014.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).",
  "The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.",
  "Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.",
  "Listing only; the content of the listed training agreements is not researched. Read with art. 3 of the agreement, which redirects those references to fbz-fse Constructiv. The '20'/'30' prefixes are OCR renderings of 2°/3°. Passage p-bf3a333f478ab3e670d1f455 read as neighbouring context.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context)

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

### constructiv-statutes-cao-2016 p-bf3a333f478ab3e670d1f455 (cited)

```text
Artikel 1. De collectieve arbeidsovereenkomsten Article 1. Les conventions collectives de travail
afgesloten in het Paritair Comité voor het conclues au sein de la commission partiaire de la
bouwbedrijf die naar het "Fonds voor Vakopleiding construction qui renvoient vers le « Fonds de
in de Bouwnijverheid - fvb-ffc Constructiv" Formation professionnelle de la Construction - fvb-
verwijzen, zijn de volgende: ffc Constructlv », sont les suivantes:
1a cao van 25 juni 2009 betreffende de organisatie 10 cet du 25 juin 2009 relative à l'organisation des
van opleidings- en tewerkstellingsstelsels voor régimes de formation et d'emploi pour les
de jaren 2009 tot 2013 (registratienummer: années 2009 à 2013 (numéro d'enregistrement:
95392/CO/124, koninklijk besluit van 17 juni 95392/CO/124, arrêté royal du 17 juin 2010,
2010, Belgisch Staatsblad van 5 augustus Moniteur belge du 5 août 2010);
2010):
a) gewijzigd door de cao van 12 juni 2014 tot a) modifiée par la cct du 12 juin 2014 modifiant
wijziging van sommige collectieve certaines conventions collectives de travail
arbeidsovereenkomsten over tewerkstelling relatives à l'emploi et à la formation (numéro
en opleiding (registratienummer: d'enregistrement: 123031/CO/124, arrêté
123031/CO/124, koninklijk besluit van 10 royal du 10 avril 2015, Moniteur belge
april 2015, Belgisch Staatsblad van 6 mei du 6 mai 2015);
2015);
b) gewijzigd door de cao van 10 december b) modifiée par la cet du 10 décembre 2015
2015 tot wijziging van de cao van 25 juni modifiant la cet du 25 juin 2009 relative à
```

### constructiv-statutes-cao-2016 p-d7fce8fa962995d157d515b6 (context)

```text
2009 betreffende de organisatie van l'organisation des régimes de formation et
opleidings- en tewerkstellingsstelsels d'emploi (numéro d'enregistrement:
(registratienummer: 132265/CO/124). 132265/CO/124).
20 cao van 25 juni 2009 betreffende de organisatie 20 cet du 25 juin 2009 relative à l'organisation des
van toepassingsprocedures voor de opleidings- procédures d'application des régimes de
en tewerkstellingsprocedures voor werknemers formation et d'emploi des travailleurs pour les
voor de jaren 2009 tot 2013 (registratienummer: années 2009 à 2013 (numéro d'enregistrement:
95393/CO/124, koninklijk besluit van 19 mei 95393/CO/124, arrêté royal du 19 mai 2010,
2010, Belgisch Staatsblad van 2 augustus Moniteur belge du 2 août 2010), modifiée par la
2010), gewijzigd door de cao van 12 juni 2014 cet du 12 juin 2014 modifiant certaines
tot wijziging van sommige collectieve conventions collectives de travail relatives à
arbeidsovereenkomsten over tewerkstelling en l'emploi et à la formation (numéro
opleiding (registratienummer: 123031/CO/124, d'enregistrement: 123031/CO/124, arrêté royal
koninklijk besluit van 10 april 2015, Belgisch du 10 avril 2015, Moniteur belge
Staatsblad van 6 mei 2015); du 6 mai 2015);
30 cao van 25 juni 2009 betreffende de toekenning 30 cet du 25 juin 2009 relative à l'octroi d'une prime
van een opleidingspremie (registratienummer: à la formation (numéro d'enregistrement:
95394/CO/124, koninklijk besluit van 19 mei 95394/CO/124, arrêté royal du 19 mai 2010,
2010, Belgisch Staatsblad van 2 augustus Moniteur belge du 2 août 2010), modifiée par la
2010), gewijzigd door de cao van 12 juni 2014 cet du 12 juin 2014 modifiant certaines
```

### constructiv-statutes-cao-2016 p-de0686ceaa621cda1c48d079 (context)

```text
tot wijziging van sommige collectieve conventions collectives de travail relatives à
Constructiv _statuten_ 30.06.2016 Constructiv _ statuts_ 30.06.2016 4/23
arbeidsovereenkomsten over tewerkstelling en l'emploi et à la formation (numéro
opleiding (registratienummer: 123031/CO/124, d'enregistrement: 123031/CO/124, arrêté royal
koninklijk besluit van 10 april 2015, Belgisch du 10 avril 2015, Moniteur belge du 6 mai
Staatsblad van 6 mei 2015); 2015);
4° cao van 25 juni 2015 betreffende duurzame 4° cet du 25 juin 2015 concernant l'insertion
beroepsintegratie, herintegratie en opleiding van durable, la réinsertion et la formation
risicogroepen (registratienummer: professionnelle des groupes à risque (numéro
129079/CO/124, koninklijk besluit van 1 april d'enregistrement: 129079/CO/124, arrêté royal
2016, Belgisch Staatsblad van 17 mei 2016) : dut" avril 2016, Moniteur belge du 17 mai
2016) :
a) gewijzigd door de cao van 24 september a) modifiée par la cet du 24 septembre 2015
2015 tot wijziging van de cao van 25 juni modifiant la cet du 25 juin 2015 concernant
2015 betreffende de duurzame l'insertion durable, la réinsertion et la
beroepsintegratie, herintegratie en opleiding formation professionnelle des groupes à
van risicogroepen (registratienummer: risque (numéro d'enregistrement:
129814/CO/124, koninklijk besluit van 1 129814/CO/124; arrêté royal du 1er avril
,april 2016, Belgisch Staatsblad van 7 juni 2016, Moniteur belge du 7 juin 2016);
2016);
```

## lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912

- inputSha256: `22abc83be341c3225d01cc0586d5b5b85aef021b2afb14a0e01206866035c6b9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912",
 "kind": "obligation",
 "title": "Collective agreement in a joint body must be concluded by all organisations represented in it",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-a7c2d9a5af38a3a91bca6f70",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn."
  },
  {
   "id": "e2",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-a7c2d9a5af38a3a91bca6f70",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad"
  },
  {
   "id": "e3",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-a7c2d9a5af38a3a91bca6f70",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>"
  }
 ],
 "actor": {
  "text": "Organisations represented in a joint body (joint committee or subcommittee).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "An agreement in a joint body must be concluded by all represented organisations.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Without prejudice to art. 5bis, third para., of the Act of 29 May 1952 on the National Labour Council (not archived here).",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "Current wording in force 1 January 2010 per footnote.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).",
  "The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.",
  "Art. 5bis of the 1952 Act is not read.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### collective-agreements-act-1968 p-03e4b22bcc9d54648c854b1d (context)

```text
Art. 23. De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf.
AFDELING IV. _ IN EEN PARITAIR ORGAAN GESLOTEN OVEREENKOMSTEN.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (cited)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

## lk-4eb3cba7-761a-4a2d-a955-ec9241decc84

- inputSha256: `97f46d71400295ca941cf4ae2cc076240fe7d1af5be25109326dd7793a2a0d5e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4eb3cba7-761a-4a2d-a955-ec9241decc84",
 "kind": "reference",
 "title": "Deposit notices can list a final act (slotakte) bundling several agreements, whose own registration numbers lack the committee suffix",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "cao-deposit-notice-2023-12-15",
   "sourceSha256": "c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484",
   "passageId": "p-c6ac3e865a8e15f790beaacb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- onderwerp : Slotakte van 7 collectieve arbeidsovereenkomsten d.d. 19/09/2023\n- registratienummer : 183444/CS/1020200."
  },
  {
   "id": "e2",
   "sourceId": "cao-deposit-notice-2023-12-15",
   "sourceSha256": "c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484",
   "passageId": "p-c6ac3e865a8e15f790beaacb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- registratienummer : 183437/CO/ ."
  },
  {
   "id": "e3",
   "sourceId": "cao-deposit-notice-2023-12-15",
   "sourceSha256": "c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484",
   "passageId": "p-f9f8901cc7b1b4620a98716d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- onderwerp : Slotakte van 7 cao's van 19 september 2023\n- registratienummer : 183480/CS/1020400."
  },
  {
   "id": "e4",
   "sourceId": "cao-deposit-notice-2023-12-15",
   "sourceSha256": "c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484",
   "passageId": "p-f9f8901cc7b1b4620a98716d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023."
  }
 ],
 "actor": {
  "text": "Anyone parsing or recording Gazette deposit notices (for Flie: an administrator recording which agreements apply).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Recognise that a notice entry may be a final act registered with a \"/CS/\" number and followed by numbered agreements whose registration numbers end in \"/CO/ .\" without the committee code.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-44f353feb20972b07ed4793fec1931a6; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.",
  "Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).",
  "Format observation from two quarry subcommittee entries (PSC 102.02 and 102.04), not construction rules. All other entries in this package (jute bags, tailoring, technical inspection bodies, leather, printing, recovery of products, tile and brick works, quarries) are outside Flie's construction scope and were not turned into claims. Whether the CS number or the CO number is the authoritative identifier for each agreement is not verified.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### cao-deposit-notice-2023-12-15 p-b3925d9ea981598bb7f2e7c6 (context)

```text
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 18/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183715/CO/1130400.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Toekenning en wijze van uitkering van aanvullende sociale voordelen en vaststelling van het bedrag en de wijze van inning van de bijdragen van de werkgevers
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183716/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Meldingsplicht van de arbeidsovereenkomsten voor een bepaalde tijd en contracten van uitzendarbeid
- uitvoering van overeenkomst nummer 116317 van 16/07/2013
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183717/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Opleiding van risicogroepen
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
```

### cao-deposit-notice-2023-12-15 p-c6ac3e865a8e15f790beaacb (cited)

```text
- registratienummer : 183718/CO/1140000.
PARITAIR COMITE VOOR DE STEENBAKKERIJ
Collectieve arbeidsovereenkomst gesloten op 11/09/2023, neergelegd op 24/10/2023 en geregistreerd op 13/11/2023.
- onderwerp : Arbeidsvoorwaarden, tewerkstelling en arbeidsomstandigheden 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024
- registratienummer : 183719/CO/1140000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIES LUIK EN NAMEN
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Slotakte van 7 collectieve arbeidsovereenkomsten d.d. 19/09/2023
- registratienummer : 183444/CS/1020200.
1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183437/CO/ .
2 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2023-2024
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183438/CO/ .
3 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
```

### cao-deposit-notice-2023-12-15 p-b08aee5500dc9b1635cadc07 (context)

```text
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183439/CO/ .
4 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183440/CO/ .
5 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183441/CO/ .
6 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183442/CO/ .
7 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183443/CO/.
PARITAIR SUBCOMITE VOOR HET BEDRIJF VAN DE ZANDSTEEN- EN KWARTSIETGROEVEN OP HET GEHELE GRONDGEBIED VAN HET RIJK, UITGEZONDERD DE KWARTSIETGROEVEN VAN DE PROVINCIE WAALS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
```

### cao-deposit-notice-2023-12-15 p-f9f8901cc7b1b4620a98716d (cited)

```text
- onderwerp : Slotakte van 7 cao's van 19 september 2023
- registratienummer : 183480/CS/1020400.
1 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183481/CO/ .
2 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2023-2024
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183482/CO/ .
3 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183483/CO/ .
4 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183484/CO/ .
5 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
```

### cao-deposit-notice-2023-12-15 p-2e4de1cbc0aa83b344503ef5 (context)

```text
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183485/CO/ .
6 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183486/CO/ .
7 . Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 62 jaar
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183487/CO/.
```

## lk-6f01be40-3fd2-43b2-96db-1c0e479338fe

- inputSha256: `7239b705640475c56776769c6315a72ebd00e588915fcf0e9a037d5c08fd80fc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-6f01be40-3fd2-43b2-96db-1c0e479338fe",
 "kind": "deadline",
 "title": "Constructiv board executes PC 124 directives and submits an annual report with accounts within six months after the financial year",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-a62d7939690b0942b74c087a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 1. De raad van bestuur is belast met de uitvoering"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-a62d7939690b0942b74c087a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De raad van bestuur legt ten laatste zes maanden"
  },
  {
   "id": "e3",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-a62d7939690b0942b74c087a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "na het einde van het boekjaar een jaarverslag met"
  },
  {
   "id": "e4",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-0bc241575d9fb22fe64f77c7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. De raad van bestuur is bevoegd voor het"
  },
  {
   "id": "e5",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-0bc241575d9fb22fe64f77c7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met uitzondering van deze die uitdrukkelijk"
  },
  {
   "id": "e6",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-ae7f7f5f33cf77491354c470",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 4. De raad van bestuur maakt een huishoudelijk"
  },
  {
   "id": "e7",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-4e760f84d31eee6fec111c8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 5. Elke bestuurder mag zich voor een vergadering"
  },
  {
   "id": "e8",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-4e760f84d31eee6fec111c8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "per post of elektronisch gegeven worden."
  }
 ],
 "actor": {
  "text": "Constructiv's board of directors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Executes the joint committee's directives and answers to it; presents an annual report including annual accounts to the joint committee; is competent for general policy and all acts useful to Constructiv's purpose except those reserved to the joint committee; adopts internal rules approved per art. 20, § 6.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "A director may be represented at a board meeting by another director with a valid written proxy given to the chair at the latest at the start of the meeting; proxies may be sent by post or electronically.",
   "evidenceIds": [
    "e7",
    "e8"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Annual report at the latest six months after the end of the financial year.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Six months.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).",
  "The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.",
  "Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.",
  "Governance only; no effect on Flie. The extracted article label in the index is 'Art. 18' for these paragraphs, but the text heading reads 'Artikel19 - Bevoegdheden van de raad van bestuur' (art. 19); the proxy paragraph belongs to art. 20, § 5.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### constructiv-statutes-cao-2016 p-2999446db74927468ba49ef2 (context)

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

### constructiv-statutes-cao-2016 p-a62d7939690b0942b74c087a (cited)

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

### constructiv-statutes-cao-2016 p-0bc241575d9fb22fe64f77c7 (context)

```text
§ 2. De raad van bestuur is bevoegd voor het § 2. Le conseil d'administration est compétent pour
algemeen beleid van Constructiv en kan alle la gestion générale de Constructivet peut poser
handelingen stellen die nodig of dienstig zijn voor tous les actes nécessaires ou utiles à la réalisation
de verwezenlijking van het doel van Constructiv, de l'objet de Constructiv, à l'exception de ceux
met uitzondering van deze die uitdrukkelijk réservés expressément par la loi ou les présents
voorbehouden zijn bij wet of door deze statuten aan statuts à la Commission paritaire de la construction.
het Paritair Comité voor het bouwbedrijf.
```

### constructiv-statutes-cao-2016 p-0840674d6d8bc128d2805534 (context)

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

### constructiv-statutes-cao-2016 p-8cfaf4d326b64a8ab2249be1 (context)

```text
Deze bevoegdheden worden verder beschreven in Ces compétences sont explicitées dans le
het huishoudelijk reglement beoogd in artikel 19 § règlement d'ordre intérieur visé à l'article 19 § 4.
4.
```

### constructiv-statutes-cao-2016 p-ae7f7f5f33cf77491354c470 (cited)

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

### constructiv-statutes-cao-2016 p-f35ca299bec949dfb44e811c (context)

```text
§ 5. De raad van bestuur mag een gedeelte van zijn § 5. Le conseil d'administration peut déléguer une
bevoegdheden overdragen naar en opdrachten partie de ses compétences et confier des missions
geven aan beheerscomités waarvan de à des comités de gestion dont la composition et les
samenstelling en de bevoegdheden vastgesteld compétences sont définis au Titre III, chapitre 2 des
worden in Titel III, hoofdstuk 2 van de statuten. In statuts. Dans ce cas, le comité de gestion agit au
dit geval handelt het beheerscomité in naam en nom et pour le compte du conseil d'administration.
voor rekening van de raad van bestuur.
```

### constructiv-statutes-cao-2016 p-516f81b37479cb85a29547f7 (context)

```text
§ 4. De raad van bestuur kan slechts geldig § 4. Le conseil d'administration ne peut délibérer
beraadslagen wanneer, naast de voorzitter, ten valablement que si outre le président, un membre
minste één lid van de groep van de werkgevers en au moins du groupe des employeurs et un membre
ten minste één lid van de groep van de werknemers au moins du groupe des travailleurs sont présents.
aanwezig zijn.
```

### constructiv-statutes-cao-2016 p-4e760f84d31eee6fec111c8f (cited)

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

### constructiv-statutes-cao-2016 p-8712b4af1e41b5d595271098 (context)

```text
§ 6. De beslissingen worden met eenparigheid van § 6. Les décisions sont prises à l'unanimité des
stemmen genomen. voix.
```

## lk-883752e0-a43d-432d-a5b7-f221dab1f76e

- inputSha256: `d8ff0ffd5d868e7552ae1f3634bc1ccc46fc25b611b5ba83a9dfd896ac3b2297`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-883752e0-a43d-432d-a5b7-f221dab1f76e",
 "kind": "obligation",
 "title": "Child performers: written individual derogation required beforehand, answered within one month and shown on request",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-6b4a079e62415b622caf782f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een individuele afwijking kan enkel toegestaan worden nadat de schriftelijke aanvraag aan een onderzoek werd onderworpen."
  },
  {
   "id": "e2",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-6b4a079e62415b622caf782f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De individuele afwijking kan enkel schriftelijk worden toegestaan."
  },
  {
   "id": "e3",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0ec5088b892517cd43f0ded6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is verboden het kind een werkzaamheid bedoeld in artikel 7.2 te doen of laten uitvoeren vooraleer de aanvrager van de bevoegde ambtenaar daartoe een schriftelijke individuele afwijking heeft bekomen."
  },
  {
   "id": "e4",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0ec5088b892517cd43f0ded6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De bevoegde ambtenaar moet antwoorden binnen een termijn van hoogstens"
  },
  {
   "id": "e5",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0ec5088b892517cd43f0ded6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "maand, te rekenen van de indiening van de geldige aanvraag."
  },
  {
   "id": "e6",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0f07f6c1861030e82e10e41e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet, op het ogenblik en de plaats waar het kind de werkzaamheid uitvoert, door de aanvrager of de persoon die hij daartoe aangewezen heeft aan de officieren van gerechtelijke politie of aan de bij artikel 49 bedoelde personen vertoond worden op hun verzoek."
  },
  {
   "id": "e7",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-6b4a079e62415b622caf782f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij het Mininisterie van Tewerkstelling en Arbeid wordt een Adviesraad Kinderarbeid opgericht."
  },
  {
   "id": "e8",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-1c1aa5f9cdfd7bbb7db4ce61",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard"
  },
  {
   "id": "e9",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-9f7469cc6cb38d950e3de93f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De aanvraag tot het bekomen van een individuele afwijking kan enkel ingediend worden door een natuurlijke persoon die in Belgi"
  }
 ],
 "actor": {
  "text": "Applicant (the natural person resident in Belgium responsible for organising the activity) who wants a child to take part in an activity listed in art. 7.2 (cultural, artistic, media, photo or fashion performances).",
  "evidenceIds": [
   "e3",
   "e8",
   "e9"
  ]
 },
 "action": {
  "text": "Obtains a written individual derogation from the competent official before the child performs, after a written request has been examined; shows the written derogation at the time and place of the activity to judicial police officers or social inspectors on request.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "A Child Labour Advisory Council at the Ministry advises on general questions and, at the official's request, on individual requests and their follow-up.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "The official answers within at most one month from filing a valid request.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).",
  "The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.",
  "Not relevant to construction work, for which no derogation is possible under art. 7.2's list; recorded because it is in the assigned package.",
  "The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions.",
  "Second-reader check 2026-12-09: the actor description came from art. 7.6, which was not cited; added evidence e9 (art. 7.6) and corrected 'person' to 'natural person', as the text allows only a natural person domiciled in Belgium to apply. Also compared with the archived Act of 18 May 2026 (labour-act-2026-05-18, the amending Act, not a consolidation): its arts. 11 to 16 change only arts. 35 to 38 of the Labour Act, and the cited consolidation already carries those changes (version 050, in force 1 June 2026), so the cited wording is unchanged by it."
 ]
}
```

### labour-act-1971 p-9f7469cc6cb38d950e3de93f (context)

```text
Art. 7.6. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Een individuele afwijking kan enkel toegestaan worden wanneer een schriftelijke aanvraag daartoe werd ingediend.
De aanvraag tot het bekomen van een individuele afwijking kan enkel ingediend worden door een natuurlijke persoon die in Belgi� zijn woonplaats heeft en die de verantwoordelijkheid heeft voor het organiseren van een activiteit in het kader waarvan het kind een in artikel 7.2 bedoelde werkzaaheid zal uitvoeren.
```

### labour-act-1971 p-6b4a079e62415b622caf782f (cited)

```text
Art. 7.7. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Een individuele afwijking kan enkel toegestaan worden nadat de schriftelijke aanvraag aan een onderzoek werd onderworpen.
2. De individuele afwijking kan enkel schriftelijk worden toegestaan.
3. Bij het Mininisterie van Tewerkstelling en Arbeid wordt een Adviesraad Kinderarbeid opgericht.
De Koning bepaalt de samenstelling en de werkwijze van deze Raad.
4. De Adviesraad Kinderarbeid heeft tot opdracht :
4.1. aan de Minister van Tewerkstelling en Arbeid en aan de bevoegde ambtenaren, hetzij uit eigen beweging, hetzij op hun aanvraag, advies uit te brengen of voorstellen te doen inzake de algemene vraagstukken betreffende de kinderarbeid in de vorm van verslagen die de verschillende in zijn midden uiteengezette standpunten weergeven;
4.2. op vraag van de bevoegde ambtenaar hem van advies te dienen bij het onderzoek van de aanvraag en de opvolging van de naleving van de toegestane individuele afwijking;
4.3. de documentatie in verband met kinderarbeid te verzamelen;
4.4. het onderzoek op het gebied van de kinderarbeid te co�rdineren, op te volgen en te evalueren;
4.5. een jaarverslag op te stellen over zijn activiteiten en over de toepassing van de wetgeving op de kinderarbeid. Dit jaarverslag moet aan de Minister van Tewerkstelling en Arbeid en aan de Nationale Arbeidsraad worden toegezonden.
De Koning kan, bij een in Ministerraad overlegd besluit, de opdrachten van deze Adviesraad uitbreiden.
5. Bij het onderzoek van de aanvraag en de opvolging van de naleving van de toegestane individuele afwijking kan de bevoegde ambtenaar zich laten bijstaan door ��n of meer deskundigen of door de Adviesraad Kinderarbeid.
```

### labour-act-1971 p-45521bacb179f4b394b39679 (context)

```text
Art. 7.8. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> In de individuele afwijking bepaalt de bevoegde ambtenaar bijkomende bijzondere voorwaarden voor het uitvoeren van de werkzaamheden bedoeld bij artikel 7.2.
2. Deze bijkomende bijzondere voorwaarden hebben onder meer betrekking op :
2.1. het geheel van de voorwaarden in verband met het aanvangs- en het einduur, de duur en de frequentie van de werkzaamheden waarvoor een individuele afwijking kan worden toegestaan, met inbegrip van de voorbereidingen en de wacht- en rusttijden, alsmede in verband met de reistijden;
2.2. de begeleiding en de opvang van het kind tijdens deze werkzaamheden, met inbegrip van de voorbereidingen en de wacht- en rusttijden, alsmede tijdens de reistijden;
2.3. het schoolverzuim; een individuele afwijking kan enkel worden toegestaan indien een dergelijk verzuim onontbeerlijk is om de betrokken werkzaamheid te kunnen uitvoeren en nadat daaromtrent het advies van het betrokken schoolhoofd werd ingewonnen;
2.4. de verplichting om het kind een deskundigenonderzoek te laten ondergaan of een begeleiding te voorzien door een deskundige, inzonderheid wanneer de kans op het cre�ren van een zogenaamde kindster re�el is;
2.5. het sluiten van de nodige verzekeringen;
2.6. de maatregelen die de aanvrager moet treffen om te voorkomen dat het uitvoeren van de werkzaamheid waarvoor de individuele afwijking wordt toegestaan een nadelige invloed heeft op de ontwikkeling van het kind op pedagogisch, intellectueel en sociaal vlak, zijn fysieke, psychische en morele integriteit in gevaar brengt of schadelijk is voor enig aspect van zijn welzijn;
2.7. de vaststelling van het feit of het kind al dan niet instemt met het uitvoeren van de werkzaamheid waarbij aan de mening van het kind passend belang wordt gehecht in overeenstemming met zijn leeftijd en rijpheid.
```

### labour-act-1971 p-0ec5088b892517cd43f0ded6 (cited)

```text
Art. 7.9. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden het kind een werkzaamheid bedoeld in artikel 7.2 te doen of laten uitvoeren vooraleer de aanvrager van de bevoegde ambtenaar daartoe een schriftelijke individuele afwijking heeft bekomen.
De bevoegde ambtenaar moet antwoorden binnen een termijn van hoogstens ��n maand, te rekenen van de indiening van de geldige aanvraag.
```

### labour-act-1971 p-0f07f6c1861030e82e10e41e (context)

```text
Art. 7.10. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De schriftelijke individuele afwijking die de aanvrager ontvangen heeft van de bevoegde ambtenaar moet, op het ogenblik en de plaats waar het kind de werkzaamheid uitvoert, door de aanvrager of de persoon die hij daartoe aangewezen heeft aan de officieren van gerechtelijke politie of aan de bij artikel 49 bedoelde personen vertoond worden op hun verzoek.
```

### labour-act-1971 p-abb8772fdeca0eb1eabd55b5 (context)

```text
Art. 7.11. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden als tussenpersoon of bemiddelaar, al dan niet tegen vergoeding, voorstellen te doen, rechtshandelingen te stellen of reclame te maken ten einde werkzaamheden bedoeld bij artikel 7.2, waarvoor geen individuele afwijking gevraagd wordt, te bevorderen of mee helpen tot stand te brengen.
Onderafdeling 4. - Loon.
```

### labour-act-1971 p-0e1bab590e7724cb8fa67aa9 (context)

```text
Art. 7.1. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden kinderen arbeid te doen of laten verrichten of enige werkzaamheid buiten het kader van hun opvoeding of vorming te doen of laten uitvoeren.
2. Het is in ieder geval verboden kinderen enige werkzaamheid te doen of laten uitvoeren die een nadelige invloed kan hebben op de ontwikkeling van het kind op pedagogisch, intellectueel of sociaal vlak, zijn fysieke, psychische of morele integriteit in gevaar brengt of die schadelijk is voor enig aspect van zijn welzijn.
Onderafdeling 3. - Individuele afwijking.
```

### labour-act-1971 p-1c1aa5f9cdfd7bbb7db4ce61 (cited)

```text
Art. 7.2. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Individuele afwijkingen van het verbod van het doen of laten uitvoeren van werkzaamheden door kinderen kunnen enkel worden toegestaan voor de medewerking van kinderen :
1.1. als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard, zoals onder andere :
a) toneel, opera, operette, ballet of circus;
b) dans-, muziek- of zangwedstrijden of enige andere podiumwedstrijd of -activiteit;
1.2. als acteur, figurant, zanger, muzikant of model aan beeld- of klankregistraties of rechtstreekse uitzendingen voor radio of televisie, al dan niet voor reclamedoeleinden;
1.3. als figurant of model aan fotosessies, al dan niet voor reclamedoeleinden;
1.4. als model of figurant aan modeshows en voorstellingen van collecties klederen.
2. De Koning kan, bij een in Ministerraad overlegd besluit, de opsomming van de gevallen waarin individuele afwijkingen kunnen worden toegestaan beperken of uitbreiden.
```

### labour-act-1971 p-5d0a561bb84f5e46f9d4566b (context)

```text
Art. 7.3. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De bij artikel 7.2 bedoelde individuele afwijkingen kunnen enkel worden toegestaan op voorwaarde dat :
1.1. de persoon die de individuele afwijking aanvraagt zich ertoe verbindt erop toe te zien dat het uitvoeren van de bij artikel 7.2 bedoelde werkzaamheid, waarvoor de afwijking aangevraagd wordt, geen nadelige invloed heeft op de ontwikkeling van het kind op pedagogisch, intellectueel en sociaal vlak, zijn fysieke, psychische en morele integriteit niet in gevaar brengt en niet schadelijk is voor enig aspect van zijn welzijn;
1.2. de vader, moeder of de voogd, voorafgaand hun schriftelijke toelating geven voor het uitvoeren van deze werkzaamheid;
1.3. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende algemene voorwaarden die de Koning kan bepalen voor het uitvoeren van deze werkzaamheid, na te leven;
1.4. de in 1.1 bedoelde aanvrager zich ertoe verbindt de bijkomende bijzondere voorwaarden die in de individuele afwijking kunnen bepaald worden voor het uitvoeren van deze werkzaamheid, na te leven.
2. Deze individuele afwijkingen worden maar toegestaan voor een bepaalde tijd en voor een bepaalde werkzaamheid.
```

### labour-act-1971 p-89d4f0389f29a19cc1a11f78 (context)

```text
Art. 7.5. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De Koning stelt de nadere procedureregelen vast tot het verkrijgen van de in artikel 7.2 bedoelde individuele afwijking.
Hij wijst de ambtenaren aan die deze individuele afwijkingen kunnen toestaan.
```

## lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02

- inputSha256: `df436fabee5f28087948a1b19d7edbe5c15716557eba7b867a1d2c32b8a2308e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02",
 "kind": "reference",
 "title": "Deposit notice (2023) identifies PSC 106.02 (concrete industry) agreement 183476 on a supplementary allowance for landing-job time credit",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "cao-deposit-notice-2023-12-15",
   "sourceSha256": "c499593c2986f703f94f175e5ccbc38b05997362628f17eb6ad49cfc6879e484",
   "passageId": "p-2b9f5b42008d2435eb0ce256",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE\nCollectieve arbeidsovereenkomst gesloten op 22/09/2023, neergelegd op 17/10/2023 en geregistreerd op 31/10/2023.\n- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan\n- uitvoering van overeenkomst nummer 110211 van 27/06/2012\n- geldigheidsduur : van 01/07/2023 tot 30/06/2025, met opzeggingsbeding, behoudens andersluidende bepalingen\n- registratienummer : 183476/CO/1060200."
  }
 ],
 "actor": {
  "text": "PSC 106.02 joint subcommittee for the concrete industry.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The notice identifies agreement 183476 of 22 September 2023 on a supplementary allowance for landing-job time credit, implementing agreement 110211.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Valid 1 July 2023 to 30 June 2025 with termination clause (expired per stated validity).",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.",
  "Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).",
  "Concrete products industry, not PC 124 construction. Expired per stated validity.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### cao-deposit-notice-2023-12-15 p-df4c734ca63acd00e608a170 (context)

```text
- geldigheidsduur : van 01/01/2023 tot 30/06/2025
- registratienummer : 183472/CO/1280000.
PARITAIR COMITE VOOR HET HUIDEN- EN LEDERBEDRIJF EN VERVANGINGSPRODUCTEN
Collectieve arbeidsovereenkomst gesloten op 18/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - zwaar beroep 35 jaar
- uitvoering van overeenkomst nummer 059603 van 02/10/2001
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183473/CO/1280000.
PARITAIR COMITE VOOR HET GAS- EN ELEKTRICITEITSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Syndicale telling, syndicale premie en syndicaal vormingsfonds
- uitvoering van overeenkomst nummer 110237 van 28/06/2012
- geldigheidsduur : m.i.v. 28/09/2023, voor onbepaalde duur
- registratienummer : 183474/CO/3260000.
PARITAIR COMITE VOOR HET GAS- EN ELEKTRICITEITSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183475/CO/3260000.
```

### cao-deposit-notice-2023-12-15 p-2b9f5b42008d2435eb0ce256 (cited)

```text
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 22/09/2023, neergelegd op 17/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 183476/CO/1060200.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE VOEDINGSNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 02/10/2023, neergelegd op 16/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183477/CO/2200000.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE VOEDINGSNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 02/10/2023, neergelegd op 16/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Sociale programmatie 2023/2024
- geldigheidsduur : m.i.v. 01/10/2023, voor onbepaalde duur
- registratienummer : 183478/CO/2200000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF VAN DE ZANDSTEEN- EN KWARTSIETGROEVEN OP HET GEHELE GRONDGEBIED VAN HET RIJK, UITGEZONDERD DE KWARTSIETGROEVEN VAN DE PROVINCIE WAALS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Protocolakkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen
```

### cao-deposit-notice-2023-12-15 p-a7470766299776fe83ff3631 (context)

```text
- registratienummer : 183479/CO/1020400.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : m.i.v. 01/07/2023, voor onbepaalde duur
- registratienummer : 183488/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183489/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183490/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
```

## lk-aba498d3-c549-4a5c-9fc8-56987418936c

- inputSha256: `8c2cf63d7a2011001206c17bdcd14e80da1af8589d1874d863d463432a179a9d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-aba498d3-c549-4a5c-9fc8-56987418936c",
 "kind": "reference",
 "title": "Building your Benefits' contribution to part of the statutory holiday pay follows the legal provisions",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-b748051207962f862a5d7edf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 11. De tegemoetkoming van Building your"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-b748051207962f862a5d7edf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Benefits, beoogd bij artikel 4 § 3, 3°, gebeurt"
  },
  {
   "id": "e3",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-b748051207962f862a5d7edf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "conform de wettelijke bepalingen ter zake."
  },
  {
   "id": "e4",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-07bbb4237d6e59c0e094eba1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° een deel van het wettelijk vakantiegeld, zoals"
  },
  {
   "id": "e5",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-07bbb4237d6e59c0e094eba1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bepaald in artikel 65, § 2 van het koninklijk"
  }
 ],
 "actor": {
  "text": "Constructiv (Building your Benefits).",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Its contribution to financing part of the statutory holiday pay (art. 65, § 2 of the royal decree of 28 June 1971 on annual holidays) is made in accordance with the legal provisions governing it.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).",
  "The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.",
  "Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.",
  "The royal decree of 28 June 1971 art. 65 is not read here. Passage p-07bbb4237d6e59c0e094eba1 (art. 4, § 3) read as neighbouring context.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### constructiv-statutes-cao-2016 p-4fe161cb23f125011cd3ef8b (context)

```text
Artikel 10. De in artikelen 7 § 1, 8 en 9 beoogde Article 10. Les organismes visés aux articles 7 § 1,
instellingen zijn aansprakelijk voor de door 8 et 9 sont responsables des sommes avancées
Constructiv voorgeschoten bedragen en moeten de par Constructiv et doivent en justifier l'emploi.
aanwending ervan verantwoorden.
```

### constructiv-statutes-cao-2016 p-b748051207962f862a5d7edf (cited)

```text
Artikel 11. De tegemoetkoming van Building your Article 11. L'intervention de Building your Benefits
Benefits, beoogd bij artikel 4 § 3, 3°, gebeurt telle que visée par l'article 4 § 3, 3° est faite
conform de wettelijke bepalingen ter zake. conformément aux dispositions légales qui
l'organisent.
```

### constructiv-statutes-cao-2016 p-e570f880d89cfb7acc5468ff (context)

```text
Artikel 12 § 1. De controle en de administratieve, Article 12 § 1. Le contrôle et l'organisation
boekhoudkundige en financiële organisatie van de administrative, comptable et financière des
verrichtingen die betrekking, hebben op de opérations qui se rapportent aux avantages sociaux
toekenning van de bij artikel 4 § 1 en § 3 beoogde et aux interventions visés à l'article 4 § 1 et § 3,
sociale voordelen en tegemoetkomingen, worden sont confiés à « l'Office Patronal d'Organisation et
toevertrouwd aan de "Patronale Dienst voor de Contrôle des Régimes de Sécurité d'Existence »,
Organisatie en Kontrole van de association sans but lucratif, dont les statuts ont été
Bestaanszekerheidsstelsels", vereniging zonder publiés aux annexes du Moniteur belge
winstoogmerk, waarvan de statuten werden du 10 décembre 1987.
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 9/23
gepubliceerd in de bijlagen bij het Belgisch
Staatsblad van 10 december 1987.
```

### constructiv-statutes-cao-2016 p-a7ef5072fb66553f3f0b209e (context)

```text
§ 2. De uitvoering van wettelijke, reglementaire of § 2. L'exécution des dispositions légales,
conventionele opdrachten ter bestrijding van de réglementaires ou conventionnelles pour lutter
fiscale en sociale fraude en sociale dumping in de contre la fraude fiscale et sociale et contre le
sector. dumping social dans le secteur.
In dat kader kan Building your Benefits onder meer Dans ce cadre, Building your Benefits peut
overgaan tot het aanmaken en afleveren van een notamment procéder à la confection et à la
middel, al dan niet elektronisch, waarmee de délivrance d'un moyen, électronique ou non, qui
arbeiders die activiteiten uitoefenen die onder de permet d'identifier les ouvriers qui exercent des
bevoegdheid van het Paritair Comité voor het activités qui relèvent de la compétence de la
bouwbedrijf vallen, kunnen geïdentificeerd worden. Commission paritaire de la construction.
```

### constructiv-statutes-cao-2016 p-07bbb4237d6e59c0e094eba1 (cited)

```text
§ 3. De financiering van: § 3. Le financement:
1° de syndicale en socio-professionele vorming 1 ° de la formation syndicale et socio-
van de arbeiders uit de sector; professionnelle des ouvriers du secteur;
2° de vakantieaccomodatie van de arbeiders uit de 2° de l'accommodation de vacances des ouvriers
sector; du secteur;
3° een deel van het wettelijk vakantiegeld, zoals 3° d'une partie du pécule de vacances légal,
bepaald in artikel 65, § 2 van het koninklijk comme prévu par l'article 65, § 2, de l'arrêté
besluit van 28 juni 1971 houdende aanpassing royal du 28 juin 1971 adaptant et coordonnant
en coördinatie van de wetsbepalingen les dispositions légales relatives aux vacances
betreffende de jaarlijkse vakantie van de annuelles des travailleurs salariés (Moniteur
werknemers (Belgisch Staatsblad van 30 belge du 30 septembre 1971);
september 1971);
4° de informatieopdracht van werkgevers met 4° d'initiatives d'information à l'attention des
betrekking tot de toepassing van de wetten en employeurs portant sur l'application des lois et
sectorale conventies; des conventions sectorielles;
5° de bijdragen ten voordele van de inrichter van 5° les contributions en faveur de l'organisateur
sectorale pensioen- en des engagements de pension et de solidarité
solidariteitstoezeggingen op basis van de wet sectoriels pris en vertu de la loi du 28 avril
van 28 april 2003 betreffende de aanvullende 2003 relative aux pensions complémentaires et
pensioenen en het fiscaal stelsel ervan. De au régime fiscal de celles-ci. Les modalités de
```

### constructiv-statutes-cao-2016 p-316692654d636892dbb41bb8 (context)

```text
financieringsmodaliteiten van deze toezegging financement de cet engagement seront fixées
zullen vastgelegd worden in een dans une convention de gestion conclue entre
beheersovereenkomst gesloten tussen het le fonds de sécurité d'existence et
fonds voor bestaanszekerheid en de inrichter l'organisateur du régime social sectoriel de
van het sociaal sectoraal pensioenstelsel. pension.
De wijze van deelname van Constructiv in de Le mode de participation de Constructiv dans le
financiering van de onder artikel 4 § 3, 1° en 2° financement des objectifs visés sous l'article 4 § 3,
beoogde doelstellingen wordt vastgesteld in bij 1° et 2° est fixé dans des conventions collectives de
koninklijk besluit algemeen verbindend verklaarde, travail spécifiques, rendues obligatoires par arrêté
specifieke collectieve arbeidsovereenkomsten. royal.
```

## lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29

- inputSha256: `1b6faa2fb3309a28167e5cfba9825c597a0c0d70f65f236e1d52df749a549e81`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d58cbd8b-f61f-4f49-8240-fd66ff6b9d29",
 "kind": "reference",
 "title": "Deposit notice 5 August 2022: PSC 106.02 (concrete industry) agreement of 25 March 2022 on transport costs, registered 174156, valid 1 February 2022 to 31 January 2023",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "cao-deposit-notice-2022-08-05",
   "sourceSha256": "58c7612759042baf84dba5cebae04f6452b96518c7b22e58a15d2fb68836edba",
   "passageId": "p-d10f75546f2641921ece1ff6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE\nCollectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.\n- onderwerp : Vervoerkosten\n- geldigheidsduur : van 01/02/2022 tot 31/01/2023, met opzeggingsbeding"
  },
  {
   "id": "e2",
   "sourceId": "cao-deposit-notice-2022-08-05",
   "sourceSha256": "58c7612759042baf84dba5cebae04f6452b96518c7b22e58a15d2fb68836edba",
   "passageId": "p-37d9ace0c1876636354b51a3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- registratienummer : 174156/CO/1060200."
  }
 ],
 "actor": {
  "text": "Joint subcommittee for the concrete industry (registration suffix 1060200, i.e. PSC 106.02).",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Concluded a collective agreement on transport costs on 25 March 2022 (deposited 5 April 2022, registered 15 July 2022).",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Valid from 1 February 2022 to 31 January 2023, with a termination clause.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Registration number 174156/CO/1060200.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Belgian Official Gazette notice of 5 August 2022 listing deposited collective agreements (archived web page). A deposit notice only records registration of an agreement; it does not reproduce its content, does not show whether it was made generally binding by royal decree, and is not itself the agreement. Content, scope and binding status were not verified.",
  "Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.",
  "The registration number is in the next passage; pairing it with this entry follows the notice's layout. The PSC number 106.02 is inferred from the registration suffix, not stated. The concrete products industry is distinct from PC 124 construction; relevant only to companies under that subcommittee. The agreement has expired per its stated term; successors were not checked."
 ]
}
```

### cao-deposit-notice-2022-08-05 p-b02e0e80c41dec76a8f3cfec (context)

```text
- onderwerp : Functieclassificatie
- vervanging van overeenkomst nummer 125906 van 22/01/2015
- vervanging van overeenkomst nummer 151588 van 25/04/2019
- geldigheidsduur : m.i.v. 01/04/2022, voor onbepaalde duur
- registratienummer : 174150/CO/1400400.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE KLEINHANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 13/01/2022, neergelegd op 01/04/2022 en geregistreerd op 15/07/2022.
- niet van toepassing op :
- Paritair subcomit� voor de middelgrote levensmiddelenbedrijven (PSC 202.01)
- onderwerp : Lonen
- opheffing van overeenkomst nummer 154920 van 23/09/2019
- geldigheidsduur : m.i.v. 01/12/2021, voor onbepaalde duur
- registratienummer : 174151/CO/2020000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 15/02/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Landingsbanen 2023
- geldigheidsduur : van 01/01/2023 tot 30/06/2023
- registratienummer : 174152/CO/2170000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 29/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
```

### cao-deposit-notice-2022-08-05 p-d10f75546f2641921ece1ff6 (cited)

```text
- onderwerp : Cao van 29 maart 2022 in uitvoering van het protocolakkoord 2021-2022
- geldigheidsduur : van 01/01/2021 tot 31/12/2022, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 174153/CO/2170000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 15/02/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Landingsbanen 2021-2022
- geldigheidsduur : van 01/01/2021 tot 31/12/2022
- registratienummer : 174154/CO/2170000.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 30/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Vervoerskosten
- vervanging van overeenkomst nummer 142852 van 27/09/2017
- uitvoering van overeenkomst nummer 151392 van 23/04/2019
- uitvoering van overeenkomst nummer 171523 van 02/12/2021
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 174155/CO/1490100.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Vervoerkosten
- geldigheidsduur : van 01/02/2022 tot 31/01/2023, met opzeggingsbeding
```

### cao-deposit-notice-2022-08-05 p-37d9ace0c1876636354b51a3 (context)

```text
- registratienummer : 174156/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan
- geldigheidsduur : van 01/01/2022 tot 31/12/2022, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 174157/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Tijdskrediet 2021-2022
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2022 tot 31/12/2022
- registratienummer : 174158/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Tijdskrediet 2023
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2023 tot 30/06/2023
- registratienummer : 174159/CO/1060200.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
```

### cao-deposit-notice-2022-08-05 p-8f8c34828de33aa57d48b576 (context)

```text
- toepassingsgebied :
- Havenarbeiders van het algemeen contingent
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de havenarbeiders van het algemeen contingent van 6 december 2004, "Codex algemeen contingent" genaamd
- wijziging van overeenkomst nummer 073552 van 06/12/2004
- uitvoering van overeenkomst nummer 173756 van 09/03/2022
- geldigheidsduur : m.i.v. 09/03/2022, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 174160/CO/3010100.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- toepassingsgebied :
- Logistieke werknemers met veiligheidscertificaat
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de havenarbeiders van de logistieke werknemers met veiligheidscertificaat van 12 december 2017, "Codex logistiek" genaamd
- wijziging van overeenkomst nummer 145932 van 12/12/2017
- geldigheidsduur : m.i.v. 09/03/2022, voor onbepaalde duur
- registratienummer : 174161/CO/3010100.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- toepassingsgebied :
- Vaklui
- onderwerp : Wijziging van de cao betreffende de loon- en arbeidsvoorwaarden van de vaklui van 12 december 2017, "Codex vaklui" genaamd
```

## lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669

- inputSha256: `f98ff1f3f21b1a3849a3bcf132bf9544e483ae1c6142a106ae47ee240e7fe814`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669",
 "kind": "reference",
 "title": "Act of 5 December 1968 on collective labour agreements: publication, entry into force and consolidation date of the archived copy",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-0ce0a2af631d6b3b043b734b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s."
  },
  {
   "id": "e2",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-0ce0a2af631d6b3b043b734b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Publicatie: 15 januari 1969"
  },
  {
   "id": "e3",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-0ce0a2af631d6b3b043b734b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inwerkingtreding : 15 juli 1969"
  },
  {
   "id": "e4",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-0ce0a2af631d6b3b043b734b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023"
  }
 ],
 "actor": {
  "text": "Researchers and reviewers using this archived copy as the source for collective-agreement rules.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Treat the archived text as the Act of 5 December 1968 published 15 January 1969, in force 15 July 1969, consolidated by Justel with text updates up to 27 January 2023.",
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
   "text": "Publication 15 January 1969; entry into force 15 July 1969; consolidation up to 27 January 2023.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).",
  "The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.",
  "Navigation metadata only, not a substantive rule. Check whether Justel has published amendments after 27 January 2023 before relying on any article.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

## lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4

- inputSha256: `6949911e062ee6327893ea2fa12a0ac69e50acda82fb79a62441567d88dfd266`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4",
 "kind": "reference",
 "title": "Agreements of the metal-related sub-committees need no approval by the parent joint committee",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "joint-subcommittees-royal-decree-1985-03-13",
   "sourceSha256": "49e9e34c1cb87be19d4053b673a01cad7703de2b5b7902f694c2afd755442bfa",
   "passageId": "p-246b381e39651e662f3c8490",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De collectieve arbeidsovereenkomsten, gesloten in de bij artikel 1 opgerichte paritaire subcomit"
  },
  {
   "id": "e2",
   "sourceId": "joint-subcommittees-royal-decree-1985-03-13",
   "sourceSha256": "49e9e34c1cb87be19d4053b673a01cad7703de2b5b7902f694c2afd755442bfa",
   "passageId": "p-246b381e39651e662f3c8490",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moeten door het Paritair Comit"
  },
  {
   "id": "e3",
   "sourceId": "joint-subcommittees-royal-decree-1985-03-13",
   "sourceSha256": "49e9e34c1cb87be19d4053b673a01cad7703de2b5b7902f694c2afd755442bfa",
   "passageId": "p-246b381e39651e662f3c8490",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn, niet worden goedgekeurd."
  }
 ],
 "actor": {
  "text": "Collective agreements concluded in the sub-committees set up by art. 1.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Do not need to be approved by the Joint Committee for sectors related to metal, machine and electrical construction.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-10b7fb97448270846311042ef37c0929; reading of the royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction (Gazette 16 April 1985, numac 1985012194), Justel consolidated text updated to 13 December 2012.",
  "Archived metadata: entry into force 26 April 1985; latest amendment shown in force 23 December 2012. Later changes not verified; current applicability is unverified. Sub-committee numbers (such as 149.01) do not appear in the text.",
  "Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.",
  "Whether and when such agreements bind employers (Act of 5 December 1968, arts. 26 and 32) is outside this text.",
  "The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions."
 ]
}
```

### joint-subcommittees-royal-decree-1985-03-13 p-6ed01121a9eb340ab3b83468 (context)

```text
Art. 2. <KB 1985-09-05/34, art. 1, 002> Het aantal leden van de bij artikel 1 opgerichte paritaire subcomit�s wordt als volgt vastgesteld :
1. (het Paritair Subcomit� voor de elektriciens : installatie en distributie bestaat uit achttien gewone en achttien plaatsvervangende leden;) <KB 2000-03-01/34, art. 1, 005; Inwerkingtreding : 5555-55-55>
2. het Paritair Subcomit� voor het koetswerk bestaat uit veertien gewone en veertien plaatsvervangende leden;
(3. het Paritair Subcomit� voor de edele metalen bestaat uit tien gewone en tien plaatsvervangende leden;) <KB 1999-06-21/49, art. 1, 004; Inwerkingtreding : 1999-09-25>
4. het Paritair Subcomit� voor de metaalhandel bestaat uit achttien gewone en achttien plaatsvervangende leden.
```

### joint-subcommittees-royal-decree-1985-03-13 p-246b381e39651e662f3c8490 (cited)

```text
Art. 3. De collectieve arbeidsovereenkomsten, gesloten in de bij artikel 1 opgerichte paritaire subcomit�s, moeten door het Paritair Comit� voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn, niet worden goedgekeurd.
```

### joint-subcommittees-royal-decree-1985-03-13 p-5e291e932b6dd5fbb5179260 (context)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

## lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8

- inputSha256: `adc76c8070bfd511533c7058fe71cb3541019ccf07c437151b6bd4f8918065a6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8",
 "kind": "obligation",
 "title": "Bodies entrusted with paying Constructiv benefits are liable for advanced sums and must account for their use",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-4fe161cb23f125011cd3ef8b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 10. De in artikelen 7 § 1, 8 en 9 beoogde"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-4fe161cb23f125011cd3ef8b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "instellingen zijn aansprakelijk voor de door"
  },
  {
   "id": "e3",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-4fe161cb23f125011cd3ef8b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aanwending ervan verantwoorden."
  },
  {
   "id": "e4",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-eaf5f49bd1f56fee7c7cc262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aan de voor de betaling van de"
  },
  {
   "id": "e5",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-a099c09077e60a8f8d49db6b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(een deel van) de administratieve organisatie van"
  }
 ],
 "actor": {
  "text": "Institutions designated under statutes arts. 7, § 1, 8 and 9 (e.g. the recognised unemployment-benefit payment institutions paying supplementary unemployment benefits).",
  "evidenceIds": [
   "e1",
   "e4",
   "e5"
  ]
 },
 "action": {
  "text": "Are liable for the amounts Constructiv advances to them and must justify their use.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).",
  "The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.",
  "Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.",
  "Internal financing rule between Constructiv and payment bodies; no employer action. Neighbouring passages p-a099c09077e60a8f8d49db6b and p-eaf5f49bd1f56fee7c7cc262 (arts. 7 and 8) read for context.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### constructiv-statutes-cao-2016 p-562b5fb13e36a170cb07beaa (context)

```text
§ 2. Het beheerscomité van Building your Benefits § 2. Le comité de gestion de Building your Benefits
beslist over de toekenning of de intrekking van de accorde ou retire I'agréation à ces organismes.
erkenning van deze instellingen.
```

### constructiv-statutes-cao-2016 p-4fe161cb23f125011cd3ef8b (cited)

```text
Artikel 10. De in artikelen 7 § 1, 8 en 9 beoogde Article 10. Les organismes visés aux articles 7 § 1,
instellingen zijn aansprakelijk voor de door 8 et 9 sont responsables des sommes avancées
Constructiv voorgeschoten bedragen en moeten de par Constructiv et doivent en justifier l'emploi.
aanwending ervan verantwoorden.
```

### constructiv-statutes-cao-2016 p-b748051207962f862a5d7edf (context)

```text
Artikel 11. De tegemoetkoming van Building your Article 11. L'intervention de Building your Benefits
Benefits, beoogd bij artikel 4 § 3, 3°, gebeurt telle que visée par l'article 4 § 3, 3° est faite
conform de wettelijke bepalingen ter zake. conformément aux dispositions légales qui
l'organisent.
```

### constructiv-statutes-cao-2016 p-e396c3d1bcd76f7754f055d7 (context)

```text
§ 2. Het doel en de omvang van dit mandaat § 2. L'objet et la portée de ce mandat sont
worden uitsluitend vastgelegd volgens de exclusivement définis suivant les modalités et
modaliteiten en voorwaarden bepaald in onderlinge conditions arrêtées de commun accord entre les
overeenstemming tussen de voornoemde organismes précités et le comité de gestion de
instellingen en het beheerscomité van Building your Building your Benefits.
Benefits.
```

### constructiv-statutes-cao-2016 p-eaf5f49bd1f56fee7c7cc262 (cited)

```text
Artikel 8. In toepassing van artikel 7 § 1 wordt de Article 8. En application de l'article 7 § 1, la
uitbetaling van de bij artikel 4, § 1, 1° beoogde liquidation des allocations complémentaires de
aanvullende werkloosheidsuitkeringen toevertrouwd chômage visées par l'article 4 § 1, 1° est confiée
aan de voor de betaling van de aux organismes de paiement agréés des allocations
hoofdwerkloosheidsuitkeringen erkende principales de chômage.
uitbetalingsinstellingen.
```

### constructiv-statutes-cao-2016 p-3feef190a339c9627bbaf205 (context)

```text
Artikel 9 § 1. In toepassing van artikel 7 § 1 wordt Article 9 § 1. En application de l'article 7 § 1, la
de uitbetaling van de bij artikel 4, § 1, 8° beoogde liquidation de l'avantage visé par l'article 4, § 1, 8°
voordeel toevertrouwd aan de est confiée aux organismes de paiement créés par
uitbetalingsinstellingen die werden opgericht door les organisations signataires de ces conventions.
de partijen die deze overeenkomsten hebben
ondertekend.
```

### constructiv-statutes-cao-2016 p-2c46a72c1524296c596166c7 (context)

```text
Artikel 6. Het beheerscomité van Building your Article 6. Le comité de gestion de Building your
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 8/23
Benefits wordt belast met de uitvoering, de Benefits est chargé de la mise en œuvre, de
interpretatie en de toepassing van de in de artikelen l'interprétation et de l'application des conventions
4 en 5 beoogde collectieve arbeidsovereenkomsten. collectives de travail visées aux articles 4 et 5.
```

### constructiv-statutes-cao-2016 p-a099c09077e60a8f8d49db6b (cited)

```text
Artikel 7 § 1. Het Paritair Comité van het Article 7 § 1. La Commission paritaire la
bouwbedrijf kan bij collectieve arbeidsovereenkomst construction peut confier par convention collective
(een deel van) de administratieve organisatie van de travail (une partie de) l'organisation
de taken beoogd onder artikel 4 § 1 en § 2 administrative des missions visées à l'article 4 § 1
toevertrouwen aan instellingen die uitdrukkelijk et § 2 à des organismes expressément désignés à
daartoe aangeduid werden. ceteffet.
```

