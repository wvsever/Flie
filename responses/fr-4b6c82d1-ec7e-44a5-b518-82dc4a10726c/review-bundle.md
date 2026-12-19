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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at 435b0772d9c60d04eea84dd3fc3a19ad3b2718a0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 435b0772d9c60d04eea84dd3fc3a19ad3b2718a0"
 }
]
```

## lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701

- inputSha256: `b6460d05841ba632a074df75e8cff035a6b592e4a1f9445977e5439b835819fd`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-36cadf589131f2f9fab1d2ae (context), dimona-royal-decree-2002/p-416033577be867e70ff52c00 (cited), dimona-royal-decree-2002/p-df488782640fee1bf1dbb84f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701","kind":"reference","title":"RSZ evaluation reports on Dimona for occasional workers due by 15 October 2007 and 1 March 2009","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-416033577be867e70ff52c00","quote":"Tegen uiterlijk 15 oktober 2007 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over dit stelsel van DIMONA voor gelegenheidswerknemers."},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-416033577be867e70ff52c00","quote":"Tegen uiterlijk 1 maart 2009 bezorgt de Rijksdienst voor Sociale Zekerheid"}],"actor":{"text":"RSZ/ONSS.","evidenceIds":["e1"]},"action":{"text":"Had to deliver evaluation reports on Dimona for occasional workers (traceability of corrections and cancellations, feedback per employer, inspection of late corrections) to the ministers and the National Labour Council.","evidenceIds":["e1","e2"]},"timing":[{"text":"By 15 October 2007, and by 1 March 2009 for hotel and catering occasional workers.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Historical; deadlines have passed. No obligation for employers.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."]}
```

## lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4

- inputSha256: `6949911e062ee6327893ea2fa12a0ac69e50acda82fb79a62441567d88dfd266`
- dependencyDigests: `{}`
- passages: joint-subcommittees-royal-decree-1985-03-13/p-6ed01121a9eb340ab3b83468 (context), joint-subcommittees-royal-decree-1985-03-13/p-246b381e39651e662f3c8490 (cited), joint-subcommittees-royal-decree-1985-03-13/p-5e291e932b6dd5fbb5179260 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4","kind":"reference","title":"Agreements of the metal-related sub-committees need no approval by the parent joint committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-246b381e39651e662f3c8490","quote":"De collectieve arbeidsovereenkomsten, gesloten in de bij artikel 1 opgerichte paritaire subcomit"},{"id":"e2","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-246b381e39651e662f3c8490","quote":"moeten door het Paritair Comit"},{"id":"e3","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-246b381e39651e662f3c8490","quote":"voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn, niet worden goedgekeurd."}],"actor":{"text":"Collective agreements concluded in the sub-committees set up by art. 1.","evidenceIds":["e1"]},"action":{"text":"Do not need to be approved by the Joint Committee for sectors related to metal, machine and electrical construction.","evidenceIds":["e2","e3"]},"limitations":["Research package rq-10b7fb97448270846311042ef37c0929; reading of the royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction (Gazette 16 April 1985, numac 1985012194), Justel consolidated text updated to 13 December 2012.","Archived metadata: entry into force 26 April 1985; latest amendment shown in force 23 December 2012. Later changes not verified; current applicability is unverified. Sub-committee numbers (such as 149.01) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","Whether and when such agreements bind employers (Act of 5 December 1968, arts. 26 and 32) is outside this text.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dimona-royal-decree-2002 p-36cadf589131f2f9fab1d2ae (context by lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701)

```text
Art. 9sexies. <ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006> Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd.
Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien.
```

### dimona-royal-decree-2002 p-416033577be867e70ff52c00 (cited by lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701)

```text
Art. 9septies.[1 � 1. Tegen uiterlijk 15 oktober 2007 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over dit stelsel van DIMONA voor gelegenheidswerknemers.
Dit evaluatierapport moet betrekking hebben op wat volgt :
- de traceerbaarheid van de corrigerende aangiften en de annuleringen;
- de feedback per werkgever, uitgevoerd door het bestuur van de sociale zekerheid, met name over de annuleringen van de DIMONA;
- een onderzoek door de inspectiediensten van de gevallen waarin de werkgevers hun corrigerende aangifte of de annulering te laat verrichten en de redenen die de werkgevers daarvoor geven.
In dat opzicht moeten duidelijke stromen worden ge�dentificeerd om de anomalie�n en de eventuele technieken voor afspraken tussen werkgevers en werknemers aan het licht te brengen.
� 2. Tegen uiterlijk 1 maart 2009 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over het stelsel van DIMONA dat vanaf 1 juli 2007 van kracht is voor de gelegenheidswerknemers in de sector van het hotelbedrijf.
Dit evaluatierapport moet betrekking hebben op de elementen vermeld in � 1, lid 2 en 3.]1
----------
(1)<KB 2007-04-30/42, art. 6, 008; Inwerkingtreding : 01-07-2007>
```

### dimona-royal-decree-2002 p-df488782640fee1bf1dbb84f (context by lk-31d17ac8-f21a-472d-bb0b-6c8bdc745701)

```text
Art. 9octies.
<Opgeheven bij KB 2013-11-12/06, art. 7, 013; Inwerkingtreding : 01-10-2013>
```

### joint-subcommittees-royal-decree-1985-03-13 p-6ed01121a9eb340ab3b83468 (context by lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4)

```text
Art. 2. <KB 1985-09-05/34, art. 1, 002> Het aantal leden van de bij artikel 1 opgerichte paritaire subcomit�s wordt als volgt vastgesteld :
1. (het Paritair Subcomit� voor de elektriciens : installatie en distributie bestaat uit achttien gewone en achttien plaatsvervangende leden;) <KB 2000-03-01/34, art. 1, 005; Inwerkingtreding : 5555-55-55>
2. het Paritair Subcomit� voor het koetswerk bestaat uit veertien gewone en veertien plaatsvervangende leden;
(3. het Paritair Subcomit� voor de edele metalen bestaat uit tien gewone en tien plaatsvervangende leden;) <KB 1999-06-21/49, art. 1, 004; Inwerkingtreding : 1999-09-25>
4. het Paritair Subcomit� voor de metaalhandel bestaat uit achttien gewone en achttien plaatsvervangende leden.
```

### joint-subcommittees-royal-decree-1985-03-13 p-246b381e39651e662f3c8490 (cited by lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4)

```text
Art. 3. De collectieve arbeidsovereenkomsten, gesloten in de bij artikel 1 opgerichte paritaire subcomit�s, moeten door het Paritair Comit� voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn, niet worden goedgekeurd.
```

### joint-subcommittees-royal-decree-1985-03-13 p-5e291e932b6dd5fbb5179260 (context by lk-e5aed98e-4f96-49e4-9354-4e46b978a8b4)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

