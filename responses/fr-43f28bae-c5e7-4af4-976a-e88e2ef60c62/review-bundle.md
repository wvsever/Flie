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
  "seconds": 8.7,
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

## lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd

- inputSha256: `0789bd73d7965ac0967bfb5b4fd42b5d063c194296ec86c261d93c64a0d0440a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd",
 "kind": "prohibition",
 "title": "Fixed refrigeration installations and heat pumps (VLAREM II art. 6.8.1.2, wording from 26 November 2022): using or holding chlorofluorocarbons and halons for refrigeration installations and heat pumps is prohibited; operations before commissioning follow EN 378 or an equivalent code of good practice; hermetically sealed systems of 500 W or less are excluded from the chapter",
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
   "passageId": "p-9d383e2397d2f6602ebad21a",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9d383e2397d2f6602ebad21a",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9d383e2397d2f6602ebad21a",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-9d383e2397d2f6602ebad21a",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel."
  }
 ],
 "actor": {
  "text": "Persons using, holding or commissioning fixed refrigeration installations and heat pumps with fluorinated greenhouse gases or ozone-depleting substances.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not use or hold CFCs and halons for refrigeration installations and heat pumps; carry out pre-commissioning operations under EN 378 or an equivalent code of good practice; apply also the conditions of art. 5.16.3.3 § 3, 1°-3°, and §§ 4-8.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Applies to fixed refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The chapter does not apply to hermetically sealed refrigeration systems with installed motive power of 500 W or less.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Exclusion threshold: 500 W installed motive power.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Article 5.16.3.3 §§ 3-8 (referred conditions) was not read in this batch.",
  "The version of EN 378 meant is not stated.",
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."
 ]
}
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (context)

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

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

## lk-229f4b3e-5c85-4d95-83c0-596c519e4a51

- inputSha256: `1c032fda639979b95314f7db87fc8bbf9954f0fb7f798892fafbb8928080727b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-229f4b3e-5c85-4d95-83c0-596c519e4a51",
 "kind": "obligation",
 "title": "VLAREM II art. 6.8.2.1: installation, maintenance, repair and decommissioning of stationary fire-protection equipment with fluorinated greenhouse gases or ozone-depleting substances, its leak checks and the recovery of those gases may only be done by a technician recognised for fire-protection equipment under VLAREL art. 6, 2°, f), working for a company recognised under VLAREL art. 6, 7°, c); a person enrolled in training may work under such a technician's supervision for at most one year",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b9c4db29fbf26b73d8432dc2",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b9c4db29fbf26b73d8432dc2",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b9c4db29fbf26b73d8432dc2",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b9c4db29fbf26b73d8432dc2",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b9c4db29fbf26b73d8432dc2",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen."
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-b9c4db29fbf26b73d8432dc2",
   "versionId": "",
   "versionStart": "2016-09-05",
   "versionEnd": "",
   "quote": "2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;"
  }
 ],
 "actor": {
  "text": "Technicians and companies working on stationary fire-protection equipment containing fluorinated greenhouse gases or ozone-depleting substances.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Have installation, maintenance, repair, decommissioning, leak checks and gas recovery done only by a recognised fire-protection technician, employed by a recognised fire-protection company for installation, maintenance, repair and decommissioning.",
  "evidenceIds": [
   "e1",
   "e6",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "For equipment with fluorinated greenhouse gases only (not ozone-depleting substances): a person holding proof of enrolment in training for the certificate of VLAREL art. 17/2, 2°, working under the supervision of a recognised fire-protection technician, for at most one year from enrolment; proof of enrolment is shown to the supervising authority on request.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Manufacturing and repair at the manufacturer's sites of containers or associated parts of stationary fire-protection equipment with fluorinated greenhouse gases.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "The trainee exemption lasts at most one year from the date of enrolment and ends when the person obtains recognition.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "The article still cites Regulation (EU) No 517/2014, which Regulation (EU) 2024/573 replaced; the saved Codex copy shows this version (from 5 September 2016) as the one in force on 6 December 2026. The saved VLAREL art. 6, 2°, f) and 7°, c) (versions up to 1 January 2027) name the fire-protection technician and company 'as stated in art. 4.4.8.1 or art. 6.8.2.1 of VLAREM II'. Art. 4.4.8.1 is the parallel rule for classified installations (lk-a245564b-46e0-4d9c-8d19-f45488971268). The recognition conditions of VLAREL are not claimed here.",
  "Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### flemish-vlarem-ii-1995 p-361c3634d533370540abf974 (context)

```text
ART 6.8.1.3. (vanaf 2016-09-05)
Voor niet-ingedeelde stationaire koelinstallaties gelden de voorwaarden, vermeld in artikel 5.16.3.3, § 3, 4°.
```

### flemish-vlarem-ii-1995 p-b9c4db29fbf26b73d8432dc2 (cited)

```text
ART 6.8.2.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL.
Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-a9cfcd2b9dbb68fb6ec57196 (context)

```text
ART 6.8.3.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° terugwinning van gefluoreerde broeikasgassen.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat de werkzaamheden uitgevoerd worden onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen.
Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan hoogspanningsschakelaars.
```

## lk-321b50e7-4590-42b1-a1cf-13bb53df0368

- inputSha256: `f5000b194ec161dfa325a58aafe2e21e2ac7df4c41f47a7c6aa730ebdd25357e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-321b50e7-4590-42b1-a1cf-13bb53df0368",
 "kind": "obligation",
 "title": "VLAREM II art. 5.16.3.3, § 3, 1°-3° (version from 1 January 2026): operations on refrigeration installations or heat pumps where refrigerant may escape are done by competent refrigeration technicians; installations are maintained to EN 378 and regularly examined by a competent technician, leaks are repaired immediately followed by a new leak-tightness check, and results are entered in a register available to the supervising official; the permit may set the frequency",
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
   "passageId": "p-96c670cf8f08b43a3ea7fe58",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-96c670cf8f08b43a3ea7fe58",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-96c670cf8f08b43a3ea7fe58",
   "versionId": "",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarem-ii-1995",
   "sourceSha256": "1acee144abbbdf63070c7b021b5b0958dd36b24d55dab42cf4325eddedbe744c",
   "passageId": "p-7f587e773f780f5c9fe9d66f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst."
  }
 ],
 "actor": {
  "text": "Operator of the refrigeration installation or heat pump and the refrigeration technicians working on it.",
  "evidenceIds": [
   "e2",
   "e3",
   "e5"
  ]
 },
 "action": {
  "text": "Has refrigerant-handling operations done by competent technicians, maintains the installation to EN 378 with regular examinations, repairs detected leaks immediately with a new leak-tightness check, and records the results in a register.",
  "evidenceIds": [
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Precautions are taken so that escaping refrigerant during repair, leak or relief-valve discharge does not hinder the neighbourhood or pollute the environment.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The environmental permit may specify the modalities and frequency of the examinations.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Leaks: repairs immediately on detection; examinations regularly depending on use. Article version from 1 January 2026.",
   "evidenceIds": [
    "e3",
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.",
  "Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, which applies to classified refrigeration installations and heat pumps (rubric 16.3 of the classification list); non-classified installations fall under chapter 6.8 (see lk-3d7bce21 and lk-14e59202), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.",
  "'Competent refrigeration technician' (bevoegde koeltechnicus) is a defined term of art. 1.1.2 (p-2a0a5d3e4559a080f3aa57ff, version 3 November 2026 to 10 December 2026, read as context): a technician designated by the operator or by the refrigeration company. For stationary installations with fluorinated greenhouse gases or ozone-depleting substances, § 1bis of the same article also requires a recognised refrigeration technician with a certificate of the matching category and a recognised refrigeration company (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c); this proposition does not repeat that requirement.",
  "For F-gas installations of 5 t CO2-eq or more, §§ 6-8 add the 14-day repair deadline, leak-loss limits and logbook (separate propositions).",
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

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited)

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

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (context)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

## lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a

- inputSha256: `e8d11154ae624a46cc4194f1ad771c602b7b09a6abc59b0acd907cf583bd7489`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a",
 "kind": "obligation",
 "title": "VLAREL art. 53/7, 4° (wording from 26 November 2022): after every top-up the recognised refrigeration company checks whether the maximum relative leak loss of VLAREM II arts. 5.16.3.3, § 6, and 6.8.1.2 was exceeded; if it was and measures are needed, it informs at least the owner or manager in writing of the leak found and proposes measures to take",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-5b20cf43ad91d55180370518",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-5b20cf43ad91d55180370518",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-5b20cf43ad91d55180370518",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "3° houdt de volgende zaken ten minste vijf jaar bij :\na) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;\nb) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;\nc) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;\nd) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;"
  }
 ],
 "actor": {
  "text": "A recognised refrigeration company (art. 6, 7°, b)).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "After each top-up, check whether the maximum relative leak loss was exceeded; if so and measures are needed, notify at least the owner or manager in writing of the leak and propose measures.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "The check is made after every top-up; the written notice is one of the records kept for at least five years.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "The maximum relative leak-loss values are in VLAREM II arts. 5.16.3.3, § 6, and 6.8.1.2, not in VLAREL; they were not read here.",
  "VLAREL sets no deadline for the written notice; 'as soon as found' is not stated.",
  "Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (context)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (cited)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (context)

```text
ART. 54. (vanaf 2022-11-26)
```

## lk-d89a8541-85ce-4798-be44-40a4ed608cc7

- inputSha256: `5c99500e22410425d92fb6eda33fef1993e7490bf8ad36065a83608e91b96eb6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d89a8541-85ce-4798-be44-40a4ed608cc7",
 "kind": "obligation",
 "title": "VLAREL art. 53/7, 5° to 9°, with annex 21 (wording from 26 November 2022 and 1 October 2019): a recognised refrigeration company shows its equipment on request, ensures that its refrigeration technicians have during recognition-bound work the needed equipment, including calibrated measuring equipment and at least the annex 21 minimum equipment per certificate category (manifold, refrigerant recovery unit, certified cylinders, two-stage vacuum pump, scale, electronic leak detector of at least 5 g/year sensitivity, and others), prevents or minimises leaks, arranges recycling, reclamation or destruction of gases, and informs its staff about new technologies and new relevant environmental legislation on refrigeration installations and heat pumps",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-5b20cf43ad91d55180370518",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-5b20cf43ad91d55180370518",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-5b20cf43ad91d55180370518",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-5b20cf43ad91d55180370518",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-5b20cf43ad91d55180370518",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-16e9d3ca9cba3292df37f583",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "manifold met soepele verbindingen | X | X | X"
  },
  {
   "id": "e7",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-16e9d3ca9cba3292df37f583",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X"
  },
  {
   "id": "e8",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-ee93d5869b05ba42c4aeac54",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X"
  },
  {
   "id": "e9",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-ee93d5869b05ba42c4aeac54",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "tweetrapsvacuümpomp | X | X"
  },
  {
   "id": "e10",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-ee93d5869b05ba42c4aeac54",
   "versionId": "",
   "versionStart": "2019-10-01",
   "versionEnd": "",
   "quote": "weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg"
  },
  {
   "id": "e11",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-2c390905117a6255981c1902",
   "versionId": "",
   "versionStart": "2022-11-26",
   "versionEnd": "",
   "quote": "Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"
  }
 ],
 "actor": {
  "text": "A recognised refrigeration company (art. 6, 7°, b)).",
  "evidenceIds": [
   "e11"
  ]
 },
 "action": {
  "text": "Show equipment on request; make sure each refrigeration technician has the needed equipment, instruments and materials during recognition-bound work, including calibrated measuring equipment and at least the annex 21 list; prevent or minimise leaks; arrange recycling, reclamation or destruction; inform staff about new technologies and relevant environmental legislation.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "Annex 21 sets the minimum equipment per certificate category in a table (columns for categories I to IV), for example a manifold with flexible connections, a refrigerant recovery unit reaching 0.5 bar absolute, a two-stage vacuum pump and an electronic leak detector.",
   "evidenceIds": [
    "e6",
    "e7",
    "e8",
    "e9"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Leak detector sensitivity at least 5 g/year; scale reading accuracy at least 0.01 kg for cylinders holding less than 30 kg of refrigerant (0.1 kg from 30 kg; 0.3% from 300 kg).",
   "evidenceIds": [
    "e8",
    "e10"
   ]
  }
 ],
 "limitations": [
  "The annex 21 table is extracted as plain text with 'X' columns; which item applies to which category must be read from the original table layout, which the extraction may not keep exactly.",
  "No frequency for informing staff is set.",
  "Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.",
  "Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (context)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (cited)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (context)

```text
ART. 54. (vanaf 2022-11-26)
```

### flemish-vlarel-2010 p-f7f08c3ed3758e785c6f3f9b (context)

```text
4) energetische aspecten van koeltechniek:
- invloed van verschillende parameters;
- met betrekking tot de verschillende onderdelen van een koelinstallatie;
- met betrekking tot de werking en regeling van een koelinstallatie;
- energiebesparing bij koelinstallaties;
- soorten koelafgiftesystemen en hun invloed op het energieverbruik;
- met betrekking tot directe en indirecte koelsystemen;
- met betrekking tot warmtepompen;
5) soorten, opbouw, werking en regeling van luchtbehandelingssystemen en hun invloed op het energieverbruik;
6) warmteafgiftesystemen: soorten warmteafgiftesystemen en hun invloed op het energieverbruik;
c) module 3: het correct uitvoeren van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM.
2° De bijscholing met het bijhorende examen van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), bestaat uit minstens 6 uren. De bijscholing bestaat uit een herhaling van de belangrijkste aspecten, vermeld in punt 1°, rekening houdend met de evolutie van de regelgeving en de technieken, en eventuele wijzigingen in de uitvoering van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel Il van het VLAREM.
BIJLAGE 16. (vanaf 2019-10-01)
Inhoud van de algemene opleiding en bijscholing, vermeld in artikel 25/3, 1°, b), en artikel 53/6, 2° en 3°
De programma's van de algemene opleiding en bijscholing beantwoorden ten minste aan de volgende voorwaarden:
1° ze zijn zo opgevat dat ze de kandidaat in staat stellen de nodige kennis en bekwaamheid te verwerven voor het vervullen van het geheel van de decretale en reglementaire taken;
2° ze omvatten ten minste:
- 16 uur theoretisch onderricht en 8 uur praktisch onderricht voor de algemene opleiding;
- 4 uur theoretisch onderricht en 4 uur praktisch onderricht voor een bijscholing.
In de algemene opleiding komen, als dat relevant is, de volgende onderwerpen aan bod:
```

### flemish-vlarel-2010 p-16e9d3ca9cba3292df37f583 (cited)

```text
1° wetgeving:
a) titel Il van het VLAREM met betrekking tot de werken, vermeld in artikel 6, 7°, a), van het VLAREL;
b) het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en de uitvoeringsbesluiten ervan met betrekking tot de werken, vermeld in artikel 6, 7°, a) van het VLAREL;
c) VLAREL met betrekking tot boorbedrijven;
2° de verschillende boortechnieken;
3° de bediening en werking van de machines;
4° (hydro)geologie;
5° geotechniek;
6° de monsternames;
7° de afwerking van pomp- en peilputten en boringen;
8° het buiten gebruik stellen van pomp- en peilputten en boringen;
9° het boorverslag;
10° informatiebronnen.
De bijscholing bestaat uit een herhaling van de belangrijkste aspecten van de algemene opleiding, rekening houdend met de evolutie van de regelgeving en de technieken, en de disciplines waarvoor het boorbedrijf erkend is.
BIJLAGE 21 (vanaf 2019-10-01)
Minimale technische uitrusting als vermeld in artikel 53/7, 6°
| cat. I | cat. II | cat. III | cat. IV
manifold met soepele verbindingen | X | X | X
recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X
koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X
```

### flemish-vlarel-2010 p-ee93d5869b05ba42c4aeac54 (context)

```text
tweetrapsvacuümpomp | X | X
weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X
vacuümmeter | X | X
elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X
zeepoplossing of een vergelijkbaar product | X | X
cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X
digitale thermometer met contactsonde of infraroodthermometer | X | X
hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X
elektrische multimeter | X | X
ampèremeter | X | X
BIJLAGE 24 (vanaf 2019-10-01)
Bijlage 24. Lijst met minimumgegevens van het certificaat als vermeld in artikel 53/9, 3°
1° de naam, het adres, het telefoonnummer en het e-mailadres van de keuringsinstelling;
2° het erkenningsnummer dat is toegekend door de Vlaamse overheid aan de keuringsinstelling;
3° het logo van de keuringsinstelling;
4° de naam van het koeltechnisch bedrijf;
5° de rechtsvorm van het bedrijf;
6° het adres van de maatschappelijke zetel van het bedrijf;
7° de voor- en achternaam en de handtekening van de directeur van de keuringsinstelling;
8° het certificaat- en erkenningsnummer die toegekend worden aan het bedrijf en de aanvangsdatum van de erkenning;
```

### flemish-vlarel-2010 p-8dd661c83759ed039a3bf548 (context)

```text
9° de activiteiten die de houder mag verrichten.
```

### flemish-vlarel-2010 p-91d68568c345d21405d3046f (context)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
```

