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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 665059c08a9a5c5a622239690a7ac6999d54580b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 665059c08a9a5c5a622239690a7ac6999d54580b"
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

## lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18

- inputSha256: `ca1ec4bfc358d0fb938268cb315a47668e0d499c1bb618a425b28d92443165d8`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18",
 "kind": "obligation",
 "title": "Temporary Work Act art. 8: the temporary agency contract must be in writing (or qualifying e-signature) by the start; electronically signed contracts archived five years",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt."
  },
  {
   "id": "e2",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel"
  },
  {
   "id": "e3",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."
  },
  {
   "id": "e4",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten."
  },
  {
   "id": "e5",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht"
  },
  {
   "id": "e6",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst"
  },
  {
   "id": "e7",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat."
  },
  {
   "id": "e8",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken."
  },
  {
   "id": "e9",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-004a668fe9eaa50f9aba4cb3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>"
  },
  {
   "id": "e10",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7,"
  },
  {
   "id": "e11",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren."
  },
  {
   "id": "e12",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst."
  },
  {
   "id": "e13",
   "sourceId": "labour-act-2026-05-18",
   "sourceSha256": "0ce6e433680781543e3b2572df924956d0786eef7401280037275ebeaeb90303",
   "passageId": "p-ddac4ba095c1cfb9a5c6b7ed",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a) in paragraaf 2 wordt het eerste lid opgeheven;\nb) in paragraaf 2, derde lid, worden de woorden \"de vorige twee leden\" vervangen door de woorden \"het eerste lid\";\nc) in paragraaf 3, tweede lid, wordt de bepaling onder 1"
  },
  {
   "id": "e14",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-e04a92885deedab6ceea2b3f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:"
  }
 ],
 "actor": {
  "text": "Temporary work agency employing an agency worker.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Records the agency contract in writing at the latest when the agency worker starts; an electronic signature counts if it is qualified or otherwise ensures identity, consent and integrity, which the agency must prove if disputed.",
  "evidenceIds": [
   "e1",
   "e2",
   "e11",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "The agency contract is irrebuttably presumed to be an employment contract.",
   "evidenceIds": [
    "e10"
   ]
  },
  {
   "text": "Without a writing, open-ended contract rules apply (the agency worker may leave within seven days without notice or indemnity).",
   "evidenceIds": [
    "e4",
    "e12"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The open-ended consequence does not apply when, cumulatively, the agency sent an electronic draft before the start, the worker started at the user at the time in the draft without signing, and the agency made the Dimona declaration at the latest when work started.",
   "evidenceIds": [
    "e5",
    "e6",
    "e7"
   ]
  }
 ],
 "timing": [
  {
   "text": "Electronically signed agency contracts are archived free of charge for at least five years after the contract ends.",
   "evidenceIds": [
    "e8"
   ]
  },
  {
   "text": "Art. 26 of the Act of 18 May 2026 (in force 11 June 2026 according to Justel) repealed the first paragraph of § 2 and item 1° of the cumulative conditions in § 3, second paragraph, and adjusted a cross-reference. The archived consolidated text already shows these changes (the repealed parts appear as '[2 ...]2'), so the exception list recorded here is the current one, with three remaining cumulative conditions.",
   "evidenceIds": [
    "e9",
    "e13",
    "e14"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-01ebf463cc33d7775baa532330acd88d (p-e04a92885deedab6ceea2b3f). Context passage: p-004a668fe9eaa50f9aba4cb3 (footnote of art. 8).",
  "Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.",
  "The obligation rests on the agency, not the user; for Flie it matters only as onboarding evidence that an agency worker on site has a valid contract.",
  "9 December 2026 follow-up: the Act of 18 May 2026 is archived (source labour-act-2026-05-18, art. 26) and was compared with the consolidated art. 8; the consolidation includes it. What the repealed first paragraph of § 2 and item 1° said is not in the archive (an earlier Justel version of art. 8 would show it); it no longer applies.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### temporary-work-act-1987 p-0bd06f56040565c07efd725f (context)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1� uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2� arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3� uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van ��n of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987 p-e04a92885deedab6ceea2b3f (cited)

```text
Art. 8.[1 � 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2�, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
� 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
� 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1� [2 ...]2
2� het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3� de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2�;
4� het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
� 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17� en 18�, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987 p-004a668fe9eaa50f9aba4cb3 (context)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987 p-e5de4690e307dfe89bd5fd83 (context)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### labour-act-2026-05-18 p-ba1bc6233da001780d4fc2d0 (context)

```text
Art. 25. Deze afdeling treedt in werking op 1 juni 2026.
Afdeling 6. - Uitzendarbeid
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (cited)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1� opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (context)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

## lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2

- inputSha256: `207a783dd8a3e4c9f85f4d90de1ec5570aaf0dea3fabc929c3c65934c0d13b6f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2",
 "kind": "obligation",
 "title": "Temporary Work Act art. 9: the agency contract must state the user, reason, duration, qualification, workplace, working-time schedule, agreed wage, allowances and trial period",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-136acb4e7fc0f1e45e27952e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De arbeidsovereenkomst voor uitzendarbeid moet melding maken van de naam van de gebruiker, de reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging"
  },
  {
   "id": "e2",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-136acb4e7fc0f1e45e27952e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de beroepskwalificatie van de uitzendkracht, de plaats van tewerkstelling en de arbeidstijdregeling, het bedongen loon en de vergoedingen waarop de uitzendkracht recht heeft."
  },
  {
   "id": "e3",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-136acb4e7fc0f1e45e27952e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd."
  },
  {
   "id": "e4",
   "sourceId": "temporary-work-act-1987",
   "sourceSha256": "feedfa2337f1a985519df4ac40e61252e20cc47cb000a46e7e92a20cda0a9323",
   "passageId": "p-136acb4e7fc0f1e45e27952e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2022-10-07/09, art. 12, 032; Inwerkingtreding : 10-11-2022>"
  }
 ],
 "actor": {
  "text": "Temporary work agency.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "States in the agency contract the user's name, the reason and, where applicable, duration and replacement reason, the agency worker's qualification, the place of work, the working-time schedule, the agreed wage and allowances, and the trial period's duration and rules.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Trial-period statement from 10 November 2022.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-01ebf463cc33d7775baa532330acd88d (p-136acb4e7fc0f1e45e27952e).",
  "Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.",
  "The user supplies much of this information under art. 17; Flie's site and schedule data could feed that exchange.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### temporary-work-act-1987 p-1be59d853ac438320f9e79d5 (context)

```text
Art. 8ter. [1 � 1. Een uitzendbureau kan met een uitzendkracht een arbeidsovereenkomst voor onbepaalde tijd afsluiten met het oog op het uitvoeren van opeenvolgende uitzendopdrachten bij een of meer gebruikers. Onder "uitzendopdrachten" verstaat men de periodes gedurende dewelke de uitzendkracht door het uitzendbureau ter beschikking wordt gesteld van een gebruiker met het oog op het uitvoeren van een bij of krachtens hoofdstuk I toegelaten tijdelijke arbeid.
De uitzendarbeidsovereenkomst voor onbepaalde tijd moet melding maken van de algemene voorwaarden met betrekking tot de uitvoering van de uitzendopdrachten en de arbeidsduur van de uitzendkracht, alsook een beschrijving bevatten van de betrekkingen waarvoor de uitzendkracht kan worden ingezet en die in overeenstemming zijn met zijn beroepskwalificatie.
Bij iedere uitzendopdracht die wordt uitgevoerd in het raam van een arbeidsovereenkomst voor onbepaalde tijd moet :
1� de bij artikel 17 bedoelde overeenkomst worden afgesloten tussen het uitzendbureau en de gebruiker;
2� door het uitzendbureau aan de uitzendkracht een zendingsbrief worden overhandigd, die de vermeldingen bevat die worden voorgeschreven door artikel 9 en, in voorkomend geval, door artikel 9bis. Deze zendingsbrief moet uiterlijk bij de aanvang van de uitzendopdracht aan de uitzendkracht worden bezorgd.
� 2. De in paragraaf 1 bedoelde arbeidsovereenkomst is onderworpen aan de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten, ingesteld door de algemene wetgeving betreffende de arbeidsovereenkomsten, onder voorbehoud van hetgeen waarin door dit artikel is voorzien.
Deze arbeidsovereenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt van het uitzendbureau, volgens het model dat door het Paritair Comit� voor de uitzendarbeid wordt bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Voor de toepassing van het tweede lid wordt de elektronisch ondertekende arbeidsovereenkomst beschouwd als een schriftelijke overeenkomst, onder dezelfde voorwaarden als bepaald bij artikel 8.
Een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst kan voor de uitzendkrachten afwijkingen bepalen van de algemene regels inzake opzegging van arbeidsovereenkomsten voor onbepaalde tijd.
� 3. De in paragraaf 1 bedoelde arbeidsovereenkomst kan voorzien in periodes van onderbreking tussen twee uitzendopdrachten, die "periodes zonder uitzendopdracht" worden genoemd. Deze periodes worden gelijkgesteld met periodes van activiteit voor de vaststelling van de rechten inzake jaarlijkse vakantie, de berekening van de ancienniteit en de toepassing van de bepalingen van de wetten en overeenkomsten die rekening houden met de anci�nniteit van de werknemer in de onderneming.
Tijdens periodes zonder uitzendopdracht heeft de uitzendkracht recht op een minimum gewaarborgd uurloon voor elk uur van een voltijdse werkdag of -week dat hij niet wordt ter beschikking gesteld van een gebruiker. Het bedrag van dit uurloon, alsook de voltijdse dagelijkse en wekelijkse arbeidsduur die als referentie dient voor de berekening van het gewaarborgd loon, wordt door het Paritair Comit� voor de uitzendarbeid vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Tijdens periodes zonder uitzendopdracht kan de uitvoering van de arbeidsovereenkomst niet worden geschorst omwille van gebrek aan werk wegens economische oorzaken.
Het Paritair Comit� voor de uitzendarbeid legt in een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst de nadere regels vast met betrekking tot de wijze waarop de uitzendkracht wordt verwittigd van iedere nieuwe uitzendopdracht die zich aandient op het einde van een periode zonder uitzendopdracht.
� 4. Tijdens periodes waarin de uitzendkracht, die met het uitzendbureau is verbonden door een arbeidsovereenkomst voor onbepaalde tijd, wordt ter beschikking gesteld van een gebruiker gelden de bepalingen van dit hoofdstuk, met dien verstande dat in artikel 9 en 9bis de woorden "arbeidsovereenkomst voor uitzendarbeid" worden begrepen als "zendingsbrief".
� 5. De mogelijkheid om een arbeidsovereenkomst voor onbepaalde tijd te sluiten, zoals bepaald bij dit artikel, kan slechts worden toegepast voor zover de in de paragrafen 2 en 3 bedoelde en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomsten zijn vastgesteld.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 32, 027; Inwerkingtreding : 01-02-2017>
```

### temporary-work-act-1987 p-136acb4e7fc0f1e45e27952e (cited)

```text
Art. 9.De arbeidsovereenkomst voor uitzendarbeid moet melding maken van de naam van de gebruiker, de reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging, de beroepskwalificatie van de uitzendkracht, de plaats van tewerkstelling en de arbeidstijdregeling, het bedongen loon en de vergoedingen waarop de uitzendkracht recht heeft. [1 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]1
----------
(1)<W 2022-10-07/09, art. 12, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-7a9fc93e6cefcc431efdb4f3 (context)

```text
Art. 9bis. [1 Indien de arbeidsovereenkomst voor uitzendarbeid wordt aangegaan voor de reden bedoeld in artikel 1, � 1bis, deelt de gebruiker aan het uitzendbureau het aantal uitzendkrachten mee, berekend overeenkomstig een in de Nationale Arbeidsraad afgesloten en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, die voorheen reeds te zijner beschikking werden gesteld met het oog op de invulling van de betrokken vacante betrekking. Deze informatie wordt door het uitzendbureau opgenomen in de arbeidsovereenkomst voor uitzendarbeid.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 4, 018; Inwerkingtreding : 01-09-2013>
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

