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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at c0d27480b0ca29839d7b0b47fb14a5bc5466f38c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at c0d27480b0ca29839d7b0b47fb14a5bc5466f38c"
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

## lk-e77c778a-4a46-495b-9a25-6b4567d86d1e

- inputSha256: `a36c50693864f40859b961391c9194bc3299f651663400baa4442c4629be2394`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-e3ddb0a734da9870ca4be8e1 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (cited), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e77c778a-4a46-495b-9a25-6b4567d86d1e","kind":"obligation","title":"Act of 27 June 1969 art. 30bis § 7/1 (Act of 15 May 2024 art. 203): declaration-of-works data retained at most three years","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2c5f937d295b9ef02b8dfd34","quote":"heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2c5f937d295b9ef02b8dfd34","quote":"Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na be"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2c5f937d295b9ef02b8dfd34","quote":"hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."}],"actor":{"text":"RSZ as controller of the art. 30bis, § 7 declaration-of-works processing.","evidenceIds":["e1"]},"action":{"text":"Processes identification data of principals, contractors and subcontractors, the nature of the works and the place of the works, for the purposes of art. 30bis, and keeps them at most three years.","evidenceIds":["e1","e2"]},"timing":[{"text":"At most three years after completion of the works, after the end of court proceedings for non-compliance, or after recovery of sums due under § 8.","evidenceIds":["e2","e3"]},{"text":"Art. 203 is in chapter 12, in force on a date set by royal decree, at the latest 1 January 2027.","evidenceIds":["e4"]}],"quantities":[{"text":"Maximum three years.","evidenceIds":["e2"]}],"limitations":["Retention duty is RSZ's, not the company's; it does not set Flie's own retention of declarations. Quote e2 is truncated before an encoding-damaged character ('beëindiging').","Art. 203 sits in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f); the decree was not read.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments, implementing royal decrees and the actual entry-into-force date were not verified. Research proposition rejected by Opus, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Second-reader check 2026-12-08: a limitation named art. 201 where art. 203 of the Act of 15 May 2024, the article cited here, is meant; corrected."]}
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

### subcontracting-act-2024-05-15 p-e3ddb0a734da9870ca4be8e1 (context by lk-e77c778a-4a46-495b-9a25-6b4567d86d1e)

```text
Art. 202. In artikel 12 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden ", waarvan hij de verwerkingsverantwoordelijke is," ingevoegd tussen de woorden "gegevensbanken" en de woorden "ter beschikking";
2° het wordt aangevuld met een paragraaf 4, luidende:
" § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.".
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (cited by lk-e77c778a-4a46-495b-9a25-6b4567d86d1e)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-e77c778a-4a46-495b-9a25-6b4567d86d1e)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-e77c778a-4a46-495b-9a25-6b4567d86d1e)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

