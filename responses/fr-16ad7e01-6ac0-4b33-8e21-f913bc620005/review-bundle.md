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
  "seconds": 9.7,
  "detail": "run by the remote factory executor at 665059c08a9a5c5a622239690a7ac6999d54580b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 665059c08a9a5c5a622239690a7ac6999d54580b"
 }
]
```

## lk-5eb18683-842c-4bc0-a9fe-06a311b0a502

- inputSha256: `1d06fc01a67b88b4da224075ad0a0cee8a3f43444781dc20907334565c5deddf`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5eb18683-842c-4bc0-a9fe-06a311b0a502",
 "kind": "financial",
 "title": "Pay of child performers goes to an individual savings account in the child's name by the fourth working day of the next month",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-7b7b4e6eb61a3da721b2ce49",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Met loon wordt gelijkgesteld :"
  },
  {
   "id": "e2",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-7b7b4e6eb61a3da721b2ce49",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers van overeenkomstige toepassing op het in 1 bedoelde loon van het kind."
  },
  {
   "id": "e3",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-3263da25f47b8d74d8508dc5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet door de bij artikel 7.6 bedoelde aanvrager van de individuele afwijking, gestort worden op een ge"
  },
  {
   "id": "e4",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-3263da25f47b8d74d8508dc5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Elke andere betalingswijze is nietig."
  },
  {
   "id": "e5",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-3263da25f47b8d74d8508dc5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit loon moet uiterlijk uitbetaald worden op de vierde werkdag van de maand volgend op de maand waarin de werkzaamheid door het kind werd uitgevoerd."
  },
  {
   "id": "e6",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-3263da25f47b8d74d8508dc5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mag niet worden beschikt door een ander persoon dan de titularis."
  }
 ],
 "actor": {
  "text": "Applicant of an individual derogation for a child performer.",
  "evidenceIds": [
   "e3"
  ]
 },
 "action": {
  "text": "Pays the child's cash pay into an individualised savings account in the child's name with capitalised interest; any other way of payment is void; only the account holder may dispose of it (subject to royal rules on withdrawals in the child's interest).",
  "evidenceIds": [
   "e3",
   "e4",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "Money or benefits the child or a parent receives for a derogated activity, or for prohibited child work, are treated as pay, and the Wage Protection Act of 12 April 1965 applies by analogy.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "At the latest on the fourth working day of the month after the month of the activity.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).",
  "The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.",
  "Not relevant to construction work.",
  "The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions."
 ]
}
```

### labour-act-1971 p-abb8772fdeca0eb1eabd55b5 (context)

```text
Art. 7.11. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden als tussenpersoon of bemiddelaar, al dan niet tegen vergoeding, voorstellen te doen, rechtshandelingen te stellen of reclame te maken ten einde werkzaamheden bedoeld bij artikel 7.2, waarvoor geen individuele afwijking gevraagd wordt, te bevorderen of mee helpen tot stand te brengen.
Onderafdeling 4. - Loon.
```

### labour-act-1971 p-7b7b4e6eb61a3da721b2ce49 (cited)

```text
Art. 7.12. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Met loon wordt gelijkgesteld :
1.1. het geld of de in geld waardeerbare voordelen waarop het kind recht heeft of dat het kind ontvangt overeenkomstig de bepalingen van artikel 7.13.1 ingevolge het uitvoeren van een werkzaamheid bedoeld bij artikel 7.2 waarvoor een individuele afwijking werd toegestaan;
1.2. het geld of de in geld waardeerbare voordelen dat het kind, zijn vader, moeder of voogd ontvangt in strijd met de bepalingen van artikel 7.13.1 ingevolge het uitvoeren van een werkzaamheid bedoeld bij artikel 7.2 waarvoor een individuele afwijking werd toegestaan;
1.3. het geld of de in geld waardeerbare voordelen waarop het kind recht heeft of dat het kind, zijn vader, moeder of voogd ontvangt ingevolge het verrichten van arbeid door het kind, verboden op grond van artikel 7.1 of ingevolge het uitvoeren van een werkzaamheid door het kind waarvoor geen individuele afwijking, zoals bedoeld bij artikel 7.2 werd toegestaan.
2. Onverminderd de bepalingen van de artikelen 7.13 en 7.14 is de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers van overeenkomstige toepassing op het in 1 bedoelde loon van het kind.
```

### labour-act-1971 p-3263da25f47b8d74d8508dc5 (context)

```text
Art. 7.13. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het loon in geld van het kind, bedoeld bij artikel 7.12 moet door de bij artikel 7.6 bedoelde aanvrager van de individuele afwijking, gestort worden op een ge�ndividualiseerde spaarrekening op naam van het kind bij een financi�le instelling. De intrest wordt gekapitaliseerd. Elke andere betalingswijze is nietig.
2. Dit loon moet uiterlijk uitbetaald worden op de vierde werkdag van de maand volgend op de maand waarin de werkzaamheid door het kind werd uitgevoerd.
3. Over deze ge�ndividualiseerde spaarrekening, zowel wat de hoofdsom als de intresten betreft, mag niet worden beschikt door een ander persoon dan de titularis.
Onverminderd het bepaalde in de wet van 30 april 1958 betreffende de handelingsbekwaamheid van de minderjarige voor sommige spaarverrichtingen, kan de Koning de gevallen, de voorwaarden en nadere regelen bepalen waaronder de vader, de moeder of de voogd geld kunnen afhalen van deze ge�ndividualiseerde spaarrekening, enkel in het belang van het kind.
```

### labour-act-1971 p-9ff48c2827cfa21a54d20e86 (context)

```text
Art. 7.14. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Buiten het loon in geld of de in geld waardeerbare voordelen bedoeld bij artikel 7.12, mogen naar aanleiding van het uitvoeren van een werkzaamheid door het kind, enkel de gebruikelijke geschenken worden gegeven, mits deze aan de leeftijd, de ontwikkeling en de vorming van het kind zijn aangepast.
Onderafdeling 5. [1 Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>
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

## lk-b740989b-154d-4f4b-aef6-7ffb31326279

- inputSha256: `4e403bcd29749c0ae27323fd3fb2d5745c7f75a4714c1f0015cd0722b760b333`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b740989b-154d-4f4b-aef6-7ffb31326279",
 "kind": "prohibition",
 "title": "Intermediaries may not promote child performances for which no individual derogation is requested",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-abb8772fdeca0eb1eabd55b5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het is verboden als tussenpersoon of bemiddelaar, al dan niet tegen vergoeding, voorstellen te doen, rechtshandelingen te stellen of reclame te maken ten einde werkzaamheden bedoeld bij artikel 7.2, waarvoor geen individuele afwijking gevraagd wordt, te bevorderen of mee helpen tot stand te brengen."
  }
 ],
 "actor": {
  "text": "Any intermediary or broker, paid or not.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must not make proposals, perform legal acts or advertise to promote or help bring about art. 7.2 activities for which no individual derogation is requested.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).",
  "The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.",
  "Not relevant to construction work.",
  "The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions."
 ]
}
```

### labour-act-1971 p-0f07f6c1861030e82e10e41e (context)

```text
Art. 7.10. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> De schriftelijke individuele afwijking die de aanvrager ontvangen heeft van de bevoegde ambtenaar moet, op het ogenblik en de plaats waar het kind de werkzaamheid uitvoert, door de aanvrager of de persoon die hij daartoe aangewezen heeft aan de officieren van gerechtelijke politie of aan de bij artikel 49 bedoelde personen vertoond worden op hun verzoek.
```

### labour-act-1971 p-abb8772fdeca0eb1eabd55b5 (cited)

```text
Art. 7.11. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden als tussenpersoon of bemiddelaar, al dan niet tegen vergoeding, voorstellen te doen, rechtshandelingen te stellen of reclame te maken ten einde werkzaamheden bedoeld bij artikel 7.2, waarvoor geen individuele afwijking gevraagd wordt, te bevorderen of mee helpen tot stand te brengen.
Onderafdeling 4. - Loon.
```

### labour-act-1971 p-7b7b4e6eb61a3da721b2ce49 (context)

```text
Art. 7.12. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Met loon wordt gelijkgesteld :
1.1. het geld of de in geld waardeerbare voordelen waarop het kind recht heeft of dat het kind ontvangt overeenkomstig de bepalingen van artikel 7.13.1 ingevolge het uitvoeren van een werkzaamheid bedoeld bij artikel 7.2 waarvoor een individuele afwijking werd toegestaan;
1.2. het geld of de in geld waardeerbare voordelen dat het kind, zijn vader, moeder of voogd ontvangt in strijd met de bepalingen van artikel 7.13.1 ingevolge het uitvoeren van een werkzaamheid bedoeld bij artikel 7.2 waarvoor een individuele afwijking werd toegestaan;
1.3. het geld of de in geld waardeerbare voordelen waarop het kind recht heeft of dat het kind, zijn vader, moeder of voogd ontvangt ingevolge het verrichten van arbeid door het kind, verboden op grond van artikel 7.1 of ingevolge het uitvoeren van een werkzaamheid door het kind waarvoor geen individuele afwijking, zoals bedoeld bij artikel 7.2 werd toegestaan.
2. Onverminderd de bepalingen van de artikelen 7.13 en 7.14 is de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers van overeenkomstige toepassing op het in 1 bedoelde loon van het kind.
```

## lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f

- inputSha256: `b95dc64e8ef47b5f3a2b45b42b7a83b8d5c189f2628e784e852590ac32c41fc5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f",
 "kind": "deadline",
 "title": "Longer working day than declared: adapt Dimona hours within eight hours after the announced end time",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-3279475c267de8638d7e6b0b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet de werkgever de gegevens aanpassen betreffende de arbeidstijd"
  },
  {
   "id": "e2",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-3279475c267de8638d7e6b0b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "uiterlijk binnen de periode van acht uur die op het in, de initi�le aangifte voorziene einduur volgt."
  },
  {
   "id": "e3",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-3279475c267de8638d7e6b0b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag."
  }
 ],
 "actor": {
  "text": "Employer whose worker (under an hour-based Dimona) works longer than announced at the start of the day.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must adapt the working-time data in the Dimona.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At the latest within eight hours after the end time in the initial declaration; if that end time is between 20:00 and 24:00, until 08:00 the next calendar day.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "8 hours; 20:00-24:00 window; 08:00 next day.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).",
  "Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.",
  "Same scope limits as art. 9ter (hour-based declarations).",
  "No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."
 ]
}
```

### dimona-royal-decree-2002 p-23ee406f7dfdf156c4475a1a (context)

```text
Art. 9quater. <ingevoegd b ij W 2005-07-20/41, art. 101 ; Inwerkingtreding : 01-07-2005> De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd.
```

### dimona-royal-decree-2002 p-3279475c267de8638d7e6b0b (cited)

```text
Art. 9quinquies.<ingevoegd bij KB 2006-07-01/62, art. 1; Inwerkingtreding : 01-07-2006> Wanneer een [2 werknemer]2 wordt tewerkgesteld voor een langere dagelijkse periode dan deze aangekondigd in de onmiddellijke aangifte van tewerkstelling die in het begin van de dag wordt gedaan, moet de werkgever de gegevens aanpassen betreffende de arbeidstijd, zoals deze worden beoogd bij [2 artikel 5bis, � 2, 2�, en � 3, eerste lid, 1�, artikel 6, 6�, 2� en artikel 7/1, tweede lid]2, uiterlijk binnen de periode van acht uur die op het in, de initi�le aangifte voorziene einduur volgt. Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag.
----------
(1)<W 2013-11-11/01, art. 4, 012; Inwerkingtreding : 01-10-2013; zie ook 2013-11-11/01, art. 7>
(2)<W 2016-12-01/13, art. 2,4�, 016; Inwerkingtreding : 16-12-2016>
```

### dimona-royal-decree-2002 p-36cadf589131f2f9fab1d2ae (context)

```text
Art. 9sexies. <ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006> Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd.
Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien.
```

## lk-ecb35ede-df15-407e-b77d-40b916fa75a4

- inputSha256: `d1b16573d3484256411a232eb025d22f76fd6097cf54d9746dc20849737291f3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ecb35ede-df15-407e-b77d-40b916fa75a4",
 "kind": "obligation",
 "title": "Individual derogations for child performers carry additional conditions on hours, supervision, schooling and consent",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-45521bacb179f4b394b39679",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In de individuele afwijking bepaalt de bevoegde ambtenaar bijkomende bijzondere voorwaarden voor het uitvoeren van de werkzaamheden bedoeld bij artikel 7.2."
  },
  {
   "id": "e2",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-45521bacb179f4b394b39679",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het geheel van de voorwaarden in verband met het aanvangs- en het einduur, de duur en de frequentie van de werkzaamheden"
  },
  {
   "id": "e3",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-45521bacb179f4b394b39679",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een individuele afwijking kan enkel worden toegestaan indien een dergelijk verzuim onontbeerlijk is om de betrokken werkzaamheid te kunnen uitvoeren en nadat daaromtrent het advies van het betrokken schoolhoofd werd ingewonnen;"
  },
  {
   "id": "e4",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-45521bacb179f4b394b39679",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het sluiten van de nodige verzekeringen;"
  },
  {
   "id": "e5",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-45521bacb179f4b394b39679",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de vaststelling van het feit of het kind al dan niet instemt met het uitvoeren van de werkzaamheid"
  }
 ],
 "actor": {
  "text": "Competent official granting an individual derogation under art. 7.2.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Sets additional specific conditions, among others on start and end times, duration and frequency (including preparation, waiting, rest and travel time), supervision and care of the child, school absence, expert examination or guidance, insurance, protective measures and whether the child consents.",
  "evidenceIds": [
   "e1",
   "e2",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "School absence may be allowed only where indispensable for the activity and after the head teacher's advice.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).",
  "The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.",
  "Not relevant to construction work.",
  "The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions."
 ]
}
```

### labour-act-1971 p-6b4a079e62415b622caf782f (context)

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

### labour-act-1971 p-45521bacb179f4b394b39679 (cited)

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

### labour-act-1971 p-0ec5088b892517cd43f0ded6 (context)

```text
Art. 7.9. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden het kind een werkzaamheid bedoeld in artikel 7.2 te doen of laten uitvoeren vooraleer de aanvrager van de bevoegde ambtenaar daartoe een schriftelijke individuele afwijking heeft bekomen.
De bevoegde ambtenaar moet antwoorden binnen een termijn van hoogstens ��n maand, te rekenen van de indiening van de geldige aanvraag.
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

## lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8

- inputSha256: `400d2a3235cd257df4bc26d5203272c8c9d32b3ee4f3ab5b326d2c86eab452ab`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7f42eb38-afa4-4582-9a31-1f08e5d7b8e8",
 "kind": "reference",
 "title": "King may extend or disapply the art. 3 exclusions on a joint committee proposal; National Labour Council needs quorum and unanimity",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0a57ed0212a3f3bb5ba3e222",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Koning kan op voorstel van de bevoegde paritaire comit"
  },
  {
   "id": "e2",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0a57ed0212a3f3bb5ba3e222",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."
  },
  {
   "id": "e3",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0a57ed0212a3f3bb5ba3e222",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn."
  },
  {
   "id": "e4",
   "sourceId": "labour-act-1971",
   "sourceSha256": "d63ea33f765701b15730d04b6ff6acae631b2e2d35d1b60b3f4433d73d46bcee",
   "passageId": "p-0a57ed0212a3f3bb5ba3e222",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het voorstel moet bovendien worden genomen met eenparigheid van stemmen."
  }
 ],
 "actor": {
  "text": "The King, on a proposal of the competent joint committees and after National Labour Council advice.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "May declare the provisions named in art. 3 wholly or partly applicable to the workers art. 3 names, or inapplicable to workers covered by them.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "When the National Labour Council acts in place of the joint committees, it decides validly only with at least half of the employer and half of the worker members present, only those representatives vote, and the proposal must be unanimous.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).",
  "The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.",
  "No royal decree made under art. 4 was looked up.",
  "The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.",
  "No executable rule; empty collections do not imply absence of further conditions or exceptions."
 ]
}
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (context)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comit�s en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comit�s is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1� tegen jeugdige werknemers;
2� tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3� tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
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

## lk-d8f14ba0-6748-48a0-bc0d-83084afa2366

- inputSha256: `28a36a420816f8d6573dca3baffdf10c5fcf01260884d8af058d86b48a593ac0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d8f14ba0-6748-48a0-bc0d-83084afa2366",
 "kind": "reference",
 "title": "Organisations may litigate on collective agreements; damages from organisations only where the agreement expressly provides",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-8c81dd1adf933828e5de2bb8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De organisaties mogen in rechte optreden in alle geschillen die uit de toepassing van deze wet kunnen ontstaan en ter verdediging van de rechten welke haar leden putten in de door haar gesloten overeenkomsten."
  },
  {
   "id": "e2",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-8c81dd1adf933828e5de2bb8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het optreden van de organisaties laat het recht van de leden onverkort om zelf op te treden"
  },
  {
   "id": "e3",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-8c81dd1adf933828e5de2bb8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Van de organisaties kan evenwel maar schadevergoeding wegens niet-naleving van de uit een overeenkomst voortvloeiende verplichtingen worden gevorderd in de mate waarin zulks door de overeenkomst uitdrukkelijk is geregeld."
  }
 ],
 "actor": {
  "text": "Representative organisations (employer and employee organisations) and their members.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Organisations may act in court in disputes on the Act and to defend members' rights under agreements they concluded; members keep their own right to act. Damages for non-performance may be claimed from an organisation only to the extent the agreement expressly provides.",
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
  "Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).",
  "The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.",
  "Litigation standing only; little direct effect on payroll or time recording.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### collective-agreements-act-1968 p-773bce9afb1625f27c693bdb (context)

```text
Art. 3.Voor de toepassing van deze wet worden als representatieve werknemers- en werkgeversorganisaties aangemerkt :
1. de interprofessionele organisaties van werknemers en van werkgevers, die voor het gehele land zijn opgericht en die in de Centrale Raad voor het bedrijfsleven en in de Nationale Arbeidsraad vertegenwoordigd zijn; [1 ...]1;
2. de vakorganisaties die aangesloten zijn bij of deel uitmaken van een onder 1 genoemde interprofessionele organisatie;
3. de vakorganisaties van werkgevers die de Koning, op advies van de Nationale Arbeidsraad, als representatief in een bepaalde bedrijfstak erkent.
[2 Worden bovendien als representatieve werkgeversorganisaties aangemerkt de overeenkomstig de wet van 24 april 2014 betreffende de organisatie van de vertegenwoordiging van de zelfstandigen en de kmo's erkende interprofessionele organisaties en beroepsorganisaties die representatief zijn voor de zelfstandigen, de kleine en middelgrote ondernemingen, het ambachtswezen en de vrije en intellectuele beroepen.]2
----------
(1)<W 2009-12-30/01, art. 93, 022; Inwerkingtreding : 01-01-2010>
(2)<W 2018-01-15/02, art. 3, 028; Inwerkingtreding : 15-02-2018>
```

### collective-agreements-act-1968 p-8c81dd1adf933828e5de2bb8 (cited)

```text
Art. 4. De organisaties mogen in rechte optreden in alle geschillen die uit de toepassing van deze wet kunnen ontstaan en ter verdediging van de rechten welke haar leden putten in de door haar gesloten overeenkomsten. Het optreden van de organisaties laat het recht van de leden onverkort om zelf op te treden, zich bij een vordering aan te sluiten of in het geding tussen te komen.
Van de organisaties kan evenwel maar schadevergoeding wegens niet-naleving van de uit een overeenkomst voortvloeiende verplichtingen worden gevorderd in de mate waarin zulks door de overeenkomst uitdrukkelijk is geregeld.
Tenzij de statuten het anders bepalen, worden de organisaties in rechte vertegenwoordigd door de persoon die met het dagelijks beheer van de organisatie is belast.
HOOFDSTUK II. _ COLLECTIEVE ARBEIDSOVEREENKOMST.
AFDELING I. _ BEGRIPSOMSCHRIJVING EN INHOUD.
```

### collective-agreements-act-1968 p-5cca8d4f7dd38725d79fb648 (context)

```text
Art. 5. De collectieve arbeidsovereenkomst is een akkoord dat gesloten wordt tussen ��n of meer werknemersorganisaties en ��n of meer werkgeversorganisaties of ��n of meer werkgevers en waarbij individuele en collectieve betrekkingen tussen werkgevers en werknemers in ondernemingen of in een bedrijfstak worden vastgesteld en de rechten en verplichtingen van de contracterende partijen worden geregeld.
```

## lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c

- inputSha256: `e4352844851e2948a950d2270f5dd30b67925902f1bc3b52a9e5a10c1b1a0839`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c",
 "kind": "threshold",
 "title": "Codex on well-being at work arts. VII.1-20 to VII.1-22: isolation units with patients or animals infected with group 3 or 4 agents use containment measures from annex VII.1-2 column A; laboratories and animal rooms work with a group 2, 3 or 4 agent only in zones of at least containment level 2, 3 or 4 respectively (the highest group for several agents), with at least level 2 where it is uncertain whether pathogens are present; industrial processes using group 2 to 4 agents apply the same principles with annex VII.1-3",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-5ebf4230e5610c2c0e0eaf06",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen"
  },
  {
   "id": "e2",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0ecf1865ee92b2d5d6d85987",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;"
  },
  {
   "id": "e3",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0ecf1865ee92b2d5d6d85987",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;"
  },
  {
   "id": "e4",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-0ecf1865ee92b2d5d6d85987",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dient ten minste beheersingsniveau 2 in aanmerking te worden genomen."
  },
  {
   "id": "e5",
   "sourceId": "wellbeing-at-work-code-2017",
   "sourceSha256": "797536b13b631eb350533c54abca523fb43c14aff509e1c5c47dbabf5fe9537d",
   "passageId": "p-44781ddc99bef33ea9477538",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21,"
  }
 ],
 "actor": {
  "text": "Employers running isolation units, laboratories, animal rooms or industrial processes with biological agents.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Match the containment level to the agent group.",
  "evidenceIds": [
   "e2",
   "e3",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "At least level 2 where pathogens may be present but are not deliberately handled.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Group 2, 3 or 4 agent: containment level at least 2, 3 or 4.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Research package rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-0ecf1865ee92b2d5d6d85987, p-44781ddc99bef33ea9477538, p-5ebf4230e5610c2c0e0eaf06.",
  "Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.",
  "Not a typical construction situation; recorded for completeness (for example construction work inside a hospital isolation unit or laboratory may need to respect the operator's containment). Annexes VII.1-2 and VII.1-3 were not read.",
  "Art. VII.1-26 (assigned, no proposition) concerns sharp medical instruments in health care and is not relevant to construction.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-5ebf4230e5610c2c0e0eaf06 (cited)

```text
Art. VII.1-20. In isolatieafdelingen met pati�nten of dieren die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken.
```

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (context)

```text
Art. VII.1-21. In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:
1� op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3.
Activiteiten waarbij wordt gewerkt met een biologisch agens mogen slechts worden uitgevoerd:
- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;
- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;
- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4.
Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;
2� in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;
3� in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen. Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is, tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt.
```

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (context)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (context)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

