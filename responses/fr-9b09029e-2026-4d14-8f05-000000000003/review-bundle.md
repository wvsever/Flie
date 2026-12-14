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
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 9e49014a40d043372274f9664f10897b1a4b6374"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 9e49014a40d043372274f9664f10897b1a4b6374"
 }
]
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

## lk-89fd86ba-7db0-45dc-901f-e6a6d189e857

- inputSha256: `3a7a7c328c602ea2d9b247b5e3b19161752ecffc6e0bf6bf93a41a2c86938c45`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-89fd86ba-7db0-45dc-901f-e6a6d189e857",
 "kind": "financial",
 "title": "Employer mandataries that breach their obligations owe RSZ a fixed fee (art. 30)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-security-act-1969",
   "sourceSha256": "ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882",
   "passageId": "p-847566d99cea4f6023123711",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd"
  },
  {
   "id": "e2",
   "sourceId": "social-security-act-1969",
   "sourceSha256": "ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882",
   "passageId": "p-c50b6145b1048f05bb01948d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>"
  }
 ],
 "actor": {
  "text": "Mandataries of employers (for example payroll service providers acting for the employer).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Owe RSZ a fixed fee, set by royal decree, when they fail to meet the obligations of their mandate or the implementing decrees.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "A future-law version amends the cross-reference to art. 28, with entry into force recorded as 1 January 2027 (Act of 30 May 2026, art. 118).",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.",
  "The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.",
  "Social secretariats (arts. 27 and 27bis) and their recognition were not analysed; Flie is not a mandatary."
 ]
}
```

### social-security-act-1969 p-424d09a327f43f5b968f6e03 (context)

```text
Art. 29bis.
<Opgeheven bij W 2015-07-20/13, art. 5, 058; Inwerkingtreding : 01-09-2015>
```

### social-security-act-1969 p-847566d99cea4f6023123711 (cited)

```text
Art. 30.<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel 28, � 1bis, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, � 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, � 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, � 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (context)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> � 1. Voor de toepassing van dit artikel wordt verstaan onder :
1� [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit� voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

## lk-a625e791-c6c6-407b-9579-a9d77fd49399

- inputSha256: `f54bd15e3c7537d7e6af105f3f264aedd7d1043e5f8827f74d227d958386d20b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a625e791-c6c6-407b-9579-a9d77fd49399",
 "kind": "financial",
 "title": "Royal decree no. 3 art. 21ter (historical, only for tax that became chargeable before 1 January 2019): a taxable person letting a building with VAT under VAT Code art. 44, § 3, 2°, d) could regularise the deduction for unused goods and services and capital goods, reduced by one fifth or one fifteenth per year, through box 71 of the periodic return, with full mention in the last 2019 return",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-de2d5b6548d8408aeefc9434",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019"
  },
  {
   "id": "e2",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-bfc8a05ec8e3e1c104e6bf5f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:"
  },
  {
   "id": "e3",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-bfc8a05ec8e3e1c104e6bf5f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9"
  },
  {
   "id": "e4",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-45f75a697a916dd686ccc6e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte"
  },
  {
   "id": "e5",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-45f75a697a916dd686ccc6e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019."
  },
  {
   "id": "e6",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-c47642cb974816a28d4d756e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019."
  },
  {
   "id": "e7",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-fb248562aa689b69141f5ab2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht."
  },
  {
   "id": "e8",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-de2d5b6548d8408aeefc9434",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "werd ingevoegd met ingang van 27.05.2019"
  }
 ],
 "actor": {
  "text": "Taxable person letting a building or part of a building with VAT under VAT Code art. 44, § 3, 2°, d).",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Could regularise the deduction of input VAT that did not give a full right to deduct when it became chargeable.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Only for tax that became chargeable before 1 January 2019.",
   "evidenceIds": [
    "e1",
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Article inserted from 27 May 2019; regularisation set against box 71; amounts not used in the first eleven monthly or three quarterly 2019 returns go in full into the twelfth monthly or fourth quarterly 2019 return.",
   "evidenceIds": [
    "e8",
    "e4",
    "e5"
   ]
  },
  {
   "text": "The Minister of Finance sets the detailed rules.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Capital goods: non-deducted tax reduced by one fifth or one fifteenth per year.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-2edab4b09f113d4dfeacf972c03d683c.",
  "Source: royal decree no. 3 of 10 December 1969 as published on FisconetPlus in Dutch (vat-royal-decree-3). The registry records no effective dates and the passages have no version ID; force on the research date (9 December 2026) was not verified against the Belgian Official Gazette.",
  "Historical transitional rule for optional VAT on building lettings; of no current effect for new operations. § 2 (inventory) is outside this package.",
  "For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### vat-royal-decree-3 p-392b49c77b42e956c50feb21 (context)

```text
§ 4. Door of vanwege de Minister van Financiën worden de toepassingsmodaliteiten van de herziening en de wijze bepaald waarop deze wordt verricht.
[Top]
```

### vat-royal-decree-3 p-de2d5b6548d8408aeefc9434 (cited)

```text
Artikel 21ter
(De tekst van KB nr. 3, artikel 21ter, werd ingevoegd met ingang van 27.05.2019 (Art. 6, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443). Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4) (*))
[historiek]
```

### vat-royal-decree-3 p-bfc8a05ec8e3e1c104e6bf5f (context)

```text
§ 1. Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:
1° de belasting geheven van de andere goederen en diensten dan bedrijfsmiddelen, die nog niet werden gebruikt of verbruikt en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, wanneer die goederen en diensten vervolgens gebruikt worden om handelingen te verrichten bedoeld in dit lid;
2° de belasting geheven van de bedrijfsmiddelen die het voorwerp uitmaken van de handelingen bedoeld in dit lid en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken;
3° de belasting geheven van de bedrijfsmiddelen waarmee de belastingplichtige handelingen verricht bedoeld in dit lid, en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken.
Voor de belasting geheven van bedrijfsmiddelen is het bedrag van de regularisatie gelijk aan de belasting die niet in aftrek kon worden gebracht, verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, per jaar, vanaf 1 januari van het jaar dat overeenkomstig de artikelen 2 en 9 in aanmerking moet worden genomen voor de berekening van de aftrek tot 31 december van het jaar dat voorafgaat aan het jaar waarin de verhuur bedoeld in het eerste lid een aanvang neemt.
Deze regularisatie gebeurt bij toepassing van de artikelen 45 tot 49 van het Wetboek en overeenkomstig de regels van artikel 3.
```

### vat-royal-decree-3 p-efd438a3e1d9b1405cd8b5fd (context)

```text
§ 2. De regularisatie is afhankelijk van de indiening bij de bevoegde dienst van de administratie belast met de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert van een inventaris van de goederen en diensten bedoeld in paragraaf 1, eerste lid.
Die inventaris wordt opgemaakt in twee exemplaren waarvan er één bestemd is voor de in het eerste lid bedoelde dienst. Hij vermeldt op gedetailleerde wijze de goederen en diensten die in aanmerking worden genomen voor de regularisatie, de datum en het nummer van de factuur van de aankoop of het invoerdocument, de maatstaf van heffing waarover ze met de belasting over de toegevoegde waarde werden belast en het te regulariseren bedrag.
```

### vat-royal-decree-3 p-45f75a697a916dd686ccc6e6 (cited)

```text
§ 3. De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte bedoeld in artikel 53, § 1, eerste lid, 2°, van het Wetboek. Wanneer het eindresultaat van deze toerekening een door de Staat verschuldigd bedrag is, wordt dat bedrag naar de volgende aangiftetijdvakken overgebracht tot passend beloop van het bedrag van de belasting in vak 71 van die aangiften. Het bedrag van de aftrekbare belasting bedoeld in paragraaf 1 dat niet kon worden toegerekend in de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019, wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019.
In afwijking van artikel 81, § 3, derde lid, van het koninklijk besluit nr. 4 van 29 december 1969 met betrekking tot de teruggaven inzake belasting over de toegevoegde waarde, geschiedt geen ordonnancering of verrichting gelijkgesteld met een betaling voor de tijdvakken waarop de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019 betrekking hebben.
```

### vat-royal-decree-3 p-c47642cb974816a28d4d756e (context)

```text
§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019.
```

### vat-royal-decree-3 p-fb248562aa689b69141f5ab2 (context)

```text
§ 5. De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht.
(*) Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4)
[Top]
```

### vat-royal-decree-3 p-3580d28231d604597bce8926 (context)

```text
Artikel 21quater
(De tekst van artikel 21quater, werd ingevoegd met ingang van 27.05.2019 (Art. 7, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443)
[historiek]
Wanneer een belastingplichtige die een gebouw of een gedeelte van een gebouw verhuurt met toepassing van artikel 44, § 3, 2°, d), van het Wetboek, dat goed overdraagt met vrijstelling van de belasting of een zakelijk recht vestigt of overdraagt op dat goed met vrijstelling van de belasting ten behoeve van een belastingplichtige, en de bestaande huurovereenkomst verder blijft lopen:
1° wordt er naar aanleiding van de overdracht van dat goed geen herziening toegepast in hoofde van de overdrager ervan;
2° worden eventuele herzieningen met betrekking tot de oorspronkelijk in aftrek gebrachte belasting met betrekking tot dat goed die voortvloeien uit gebruikswijzigingen na de overdracht van het goed of na de overdracht of wederoverdracht van een zakelijk recht op dat goed, uitsluitend verricht in hoofde van de overnemer van dat goed.
[Top]
```

## lk-ad6c7175-a808-43e7-b654-1a6c4ad37849

- inputSha256: `746756303dfc46bcfad67a5424941acb6ea55e48346021abb55f0f5ae6378261`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ad6c7175-a808-43e7-b654-1a6c4ad37849",
 "kind": "amendment",
 "title": "Historical (text in force from 1 January 1990 until 31 December 1992 per FisconetPlus): VAT Code art. 53, § 1 made the customer jointly liable with the supplier for the VAT when the invoice was not issued or had wrong names, addresses, nature or quantity, price or VAT, unless the customer proved the supplier's identity and payment of price and VAT; § 2 put supplementary VAT after an expert valuation on the person against whom it is brought; § 3 put VAT on certain services by foreign suppliers on the recipient",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De medecontractant van de leverancier of van de dienstverrichter is met deze tegenover de Staat hoofdelijk gehouden tot voldoening van de belasting wanneer de factuur of het als zodanig geldend stuk"
  },
  {
   "id": "e2",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "niet werd uitgereikt, onjuiste vermeldingen bevat ten aanzien van de naam en het adres van de bij de handeling betrokken partijen, de aard of de hoeveelheid van de geleverde goederen of verstrekte diensten, de prijs of het toebehoren ervan, of het bedrag van de op de handeling verschuldigde belasting niet of onjuist vermeldt."
  },
  {
   "id": "e3",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De medecontractant die de identiteit van zijn leverancier of dienstverrichter aantoont en bewijst hem de prijs en de bijbehorende belasting of een deel daarvan te hebben betaald, is evenwel in die mate van de hoofdelijke aansprakelijkheid ontslagen."
  },
  {
   "id": "e4",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-f472cdf9aad9d7dcca40b304",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is de aanvullende belasting verschuldigd door de persoon tegen wie de schattingsprocedure dient te worden ingesteld."
  },
  {
   "id": "e5",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-c2ca8ad68f1afd1350e766b5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De belasting is verschuldigd door de ontvanger van de dienst indien de plaats van de dienst op basis van artikel 21, § 3, 7, geacht wordt zich in België te bevinden en indien de dienstverrichter een in het buitenland gevestigde belastingplichtige is."
  },
  {
   "id": "e6",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-4b6bc511c2674667e1628ab6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))"
  },
  {
   "id": "e7",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De bepalingen van deze paragraaf zijn niet van toepassing wanneer de medecontractant, op grond van artikel 52, laatste lid, persoonlijk gehouden is tot voldoening van de belasting."
  },
  {
   "id": "e8",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-b37a8ae52a92b6d48ac3a7f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))"
  }
 ],
 "actor": {
  "text": "The customer of a supplier of goods or services (1990-1992 text).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Was jointly liable with the supplier for the VAT when the required invoice was missing or contained the listed errors.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Supplementary VAT after an expert valuation was owed by the person against whom the valuation procedure was brought; VAT on certain services located in Belgium by foreign suppliers was owed by the recipient, the supplier being jointly liable.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Released to the extent the customer proved the supplier's identity and payment of the price and VAT.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The joint liability of § 1 did not apply where the customer was personally liable for the VAT under art. 52, last paragraph.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "timing": [
  {
   "text": "Text shown as in force from 1 January 1990; replaced from 1 January 1993.",
   "evidenceIds": [
    "e6",
    "e8"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-b000b4ecfedca7f234daa26bf08ddf45. Passages cited: p-2fb2125737c8db6ba3b6075f (§ 1), p-f472cdf9aad9d7dcca40b304 (§ 2), context p-c2ca8ad68f1afd1350e766b5 (§ 3) and p-4b6bc511c2674667e1628ab6 (version heading).",
  "Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.",
  "Historical text only; it no longer applies. Whether a similar joint liability of the customer exists today (for example in VAT Code art. 51bis) was not checked and must not be inferred from this text.",
  "For Flie: no product rule.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### vat-code-art-53 p-4b6bc511c2674667e1628ab6 (context)

```text
Artikel 53
(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))
```

### vat-code-art-53 p-2fb2125737c8db6ba3b6075f (cited)

```text
§ 1. De medecontractant van de leverancier of van de dienstverrichter is met deze tegenover de Staat hoofdelijk gehouden tot voldoening van de belasting wanneer de factuur of het als zodanig geldend stuk, waarvan het uitreiken is voorgeschreven door de artikelen 50 en 52 of door de ter uitvoering ervan gegeven regelen, niet werd uitgereikt, onjuiste vermeldingen bevat ten aanzien van de naam en het adres van de bij de handeling betrokken partijen, de aard of de hoeveelheid van de geleverde goederen of verstrekte diensten, de prijs of het toebehoren ervan, of het bedrag van de op de handeling verschuldigde belasting niet of onjuist vermeldt.
De medecontractant die de identiteit van zijn leverancier of dienstverrichter aantoont en bewijst hem de prijs en de bijbehorende belasting of een deel daarvan te hebben betaald, is evenwel in die mate van de hoofdelijke aansprakelijkheid ontslagen.
De bepalingen van deze paragraaf zijn niet van toepassing wanneer de medecontractant, op grond van artikel 52, laatste lid, persoonlijk gehouden is tot voldoening van de belasting.
```

### vat-code-art-53 p-f472cdf9aad9d7dcca40b304 (context)

```text
§ 2. Wanneer ten aanzien van goederen en diensten waarvoor de in artikel 59, § 2, bedoelde deskundige schatting kan worden gevorderd bevonden wordt dat de belasting werd voldaan over een onvoldoende maatstaf, is de aanvullende belasting verschuldigd door de persoon tegen wie de schattingsprocedure dient te worden ingesteld.
```

### vat-code-art-53 p-c2ca8ad68f1afd1350e766b5 (context)

```text
§ 3. De belasting is verschuldigd door de ontvanger van de dienst indien de plaats van de dienst op basis van artikel 21, § 3, 7, geacht wordt zich in België te bevinden en indien de dienstverrichter een in het buitenland gevestigde belastingplichtige is. Deze belastingplichtige is hoofdelijk gehouden tot de betaling van de belasting.
De Koning bepaalt de toepassingsmodaliteiten voor de betaling van deze belasting.
[Top]
```

### vat-code-art-53 p-b37a8ae52a92b6d48ac3a7f7 (context)

```text
Artikel 53
(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))
Belastingplichtigen, met uitzondering van degenen die geen enkel recht op aftrek hebben, zijn gehouden :
1° een aangifte in te dienen bij de aanvang, de wijziging of de stopzetting van hun werkzaamheid;
2° een factuur of een als zodanig geldend stuk uit te reiken voor de door hen verrichte leveringen van goederen en voor de door hen verstrekte diensten;
3° iedere maand aangifte te doen van het bedrag der in dit Wetboek bedoelde handelingen die zij hebben verricht of die aan hen werden verstrekt, gedurende de vorige maand in het kader van hun economische activiteit, van het bedrag van de opeisbare belasting, van de te verrichten aftrek en van de te verrichten herzieningen, en van de gegevens die de Koning noodzakelijk acht om te voldoen aan de door de Europese Gemeenschappen uitgevaardigde reglementering inzake statistieken en om de controle op de toepassing van de belasting te verzekeren;
4° de verschuldigd geworden belasting te voldoen binnen de termijn van indiening van de bij 3° voorgeschreven aangifte.
In afwijking van het eerste lid zijn de in artikel 56, § 2, bedoelde belastingplichtigen gehouden tot de in 1° en 2° van dit lid bepaalde verplichtingen.
[Top]
```

### vat-code-art-53 p-bb38ce2692132d9bb30299fa (context)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en die hem geen enkel recht op aftrek verlenen, is ertoe gehouden een factuur uit te reiken aan zijn medecontractant of ervoor te zorgen dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt :
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een in artikel 15, §§ 4 en 5, bedoelde levering van goederen heeft verricht voor elke niet-belastingplichtige persoon;
3° wanneer hij een in artikel 39bis, eerste lid, 2°, bedoelde levering van goederen heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer, vóór de levering van een goed of vóór de voltooiing van een dienst bedoeld in 1° en 2°, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, en 22, § 2;
5° wanneer, vóór een in artikel 39bis, eerste lid, 1° tot 3°, bedoelde levering, de prijs geheel of gedeeltelijk wordt ontvangen.
De uitreiking van facturen door de medecontractant wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de goederen levert of de diensten verstrekt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur en dient te worden uitgereikt door dezelfde persoon als degene die de oorspronkelijke factuur heeft uitgereikt.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de in België verrichte leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
[Top]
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

