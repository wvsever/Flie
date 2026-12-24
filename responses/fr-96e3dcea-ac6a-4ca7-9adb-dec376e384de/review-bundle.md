# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 15.0,
  "detail": "run by the remote factory executor at 23f7005f08fe81734bb9f8f652bdb255dcb3c611"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 23f7005f08fe81734bb9f8f652bdb255dcb3c611"
 }
]
```

## lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a

- inputSha256: `f8900ff3fb655b65f8d809e27aeb0a7c9e882bd8c63febb6bf690175eae89300`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-13348c4dcb72b2d88eddd8dc (context), programme-act-2006-limosa/p-cc5b7f2bbc1587a0ff64fce2 (cited), programme-act-2006-limosa/p-156fcbfeca561e666804f27b (cited), programme-act-2006-limosa/p-695ddfc6d721a155eae0ea4c (context), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context), programme-act-2006-12-27/p-aeeef0ced697c0a0d1007aa8 (cited), programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a","kind":"obligation","title":"Programme Act (I) 2006 art. 139, second paragraph (historical, until 30 June 2013): posted trainee or the trainee's institution declared to RSZ before the traineeship started; repealed from 1 July 2013 by the Act of 11 November 2013","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-cc5b7f2bbc1587a0ff64fce2","quote":"Voorafgaandelijk aan aanvang van zijn stage op het Belgische"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-cc5b7f2bbc1587a0ff64fce2","quote":"grondgebied, moet de gedetacheerde stagiair of de instelling waar hij"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-cc5b7f2bbc1587a0ff64fce2","quote":"zijn studies of beroepsopleiding volgt bij de Rijksdienst voor Sociale"},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-cc5b7f2bbc1587a0ff64fce2","quote":"Zekerheid een elektronische melding doen, opgemaakt overeenkomstig"},{"id":"e5","sourceId":"programme-act-2006-limosa","passageId":"p-156fcbfeca561e666804f27b","quote":"artikel 140, volgens de modaliteiten bepaald door de Koning."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>"}],"actor":{"text":"The posted trainee (gedetacheerde stagiair) or the institution where the trainee follows studies or vocational training.","evidenceIds":["e2","e3"]},"action":{"text":"Must make an electronic declaration to RSZ, drawn up in accordance with art. 140, under arrangements set by the King.","evidenceIds":["e3","e4","e5"]},"timing":[{"text":"Before the start of the traineeship on Belgian territory.","evidenceIds":["e1"]},{"text":"Repealed from 1 July 2013 (Act of 11 November 2013, art. 4).","evidenceIds":["e6"]}],"limitations":["Historical: no current obligation; Flie must not build on it. Original Gazette text of 28 December 2006 (registry status SUPERSEDED); the repeal is shown in the Justel consolidation programme-act-2006-12-27 (text to 4 June 2024).","Of limited relevance to Flie's construction employers; recorded for completeness of the assigned passages. Definitions of trainee and posted trainee are in art. 137, 4° and 5° (not cited here).","Research proposition only, not legal advice and not an executable rule; review is pending.","Second-reader check 2026-12-08: the limitation only said to verify the current wording, but the archive answers it. In the archived Justel consolidation (programme-act-2006-12-27, text to 4 June 2024) the second paragraph of art. 139 and art. 137, 4° and 5° are deleted by the Act of 11 November 2013 with effect from 1 July 2013: the trainee declaration no longer exists. This proposition is history only.","Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). Repealed text, kept as history. Posted trainees have no Limosa declaration duty under the consolidated art. 139 since 1 July 2013; the current employee rule is lk-a322e43e-741e-4047-87ae-9f13d4d84f86."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2006-limosa p-13348c4dcb72b2d88eddd8dc (context by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
Art. 139. Voorafgaandelijk aan de tewerkstelling van een werkne­ Art. 139. Préalablement à l’occupation d’un travailleur salarié déta­
mer gedetacheerd op het Belgische grondgebied moet zijn werkgever of chésur le territoire belge, son employeur, ou un préposé ou mandataire
een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale de celui-ci doit effectuer une déclaration par voie électronique, auprès
Zekerheid een elektronische melding doen, opgemaakt overeenkomstig de l’Office national de sécurité sociale, établie conformément à l’article
```

### programme-act-2006-limosa p-cc5b7f2bbc1587a0ff64fce2 (cited by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
artikel 140, volgens de modaliteiten bepaald door de Koning. 140, selon les modalités déterminées par le Roi.
Voorafgaandelijk aan aanvang van zijn stage op het Belgische Préalablement au début de son stage sur le territoire belge, le
grondgebied, moet de gedetacheerde stagiair of de instelling waar hij stagiaire étranger détaché ou l’institution auprès de laquelle il suit ses
zijn studies of beroepsopleiding volgt bij de Rijksdienst voor Sociale études ou sa formation professionnelle doit effectuer, auprès de l’Office
Zekerheid een elektronische melding doen, opgemaakt overeenkomstig national de sécurité sociale une déclaration par voie électronique,
```

### programme-act-2006-limosa p-156fcbfeca561e666804f27b (cited by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
artikel 140, volgens de modaliteiten bepaald door de Koning. établie conformément à l’article 140, selon les modalités déterminées
par le Roi.
Wanneer de werkgever of een aangestelde of zijn lasthebber of de Lorsque l’employeur, son préposé ou mandataire ou le stagiaire
gedetacheerde stagiair of de instelling waar hij zijn studies of beroep­ détaché ou l’institution auprès de laquelle il suit ses études ou sa
sopleiding volgt, in de onmogelijkheid verkeren om deze melding via formation professionnelle sont dans l’incapacité de faire cette déclara­
elektronische weg te doen, mogen zij deze zenden per fax of per brief tion par voie électronique, ils peuvent l’adresser, par fax ou par
aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten courrier, à l’Office national de sécurité sociale, selon les modalités ﬁxées
bepaald door deze Rijksdienst. par cet Office.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt Dès que la déclaration visée aux alinéas précédents est effectuée, le
de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet déclarant reçoit un accusé de réception conformément à l’article 3 de la
van 24 februari 2003 betreffende de modernisering van het beheer van loi du 24 février 2003 concernant la modernisation de la gestion de la
de sociale zekerheid en betreffende de elektronische communicatie sécurité sociale et concernant la communication électronique entre des
tussen ondernemingen en de federale overheid. Indien de melding is entreprises et l’autorité fédérale. Lorsque la déclaration a été faite par
gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid fax ou par courrier l’Office national de sécurité sociale délivre un accusé
een ontvangstmelding af per fax of per brief overeenkomstig een model de réception par fax ou par courrier suivant un modèle qu’il établit.
dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding Le Roi détermine le délai dans lequel une déclaration préalable peut
kan worden geannuleerd. être annulée.
Indien de detachering langer duurt dan de initieel gemelde duur, Lorsque le détachement se prolonge au delà de la durée initialement
moet de aangever, voorafgaand aan het einde van de gemelde duur, een déclarée, le déclarant doit procéder à une nouvelle déclaration préala­
```

### programme-act-2006-limosa p-695ddfc6d721a155eae0ea4c (context by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
nieuwe melding doen. blement à la ﬁn de la durée déclarée.
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (context by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### programme-act-2006-12-27 p-aeeef0ced697c0a0d1007aa8 (cited by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
Art. 139.Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de werkgever of een aangestelde of zijn lasthebber [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid. Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27 p-551e07b5f5dfff13ca796013 (context by lk-5f11f32e-5436-4bbc-98ec-420ad6e4d19a)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

