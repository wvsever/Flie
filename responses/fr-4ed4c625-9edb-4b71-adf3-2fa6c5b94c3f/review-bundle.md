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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at d2bd119a8b7e1cf3eea50b1ca005c920a92ade91"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at d2bd119a8b7e1cf3eea50b1ca005c920a92ade91"
 }
]
```

## lk-577ae462-a20c-410c-817e-be20f4f4774e

- inputSha256: `9ed0f57a6376faba246e5792e19ea5a0bae2fd9018ad4827dafe2926639c21a9`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (cited), pc124-cao-2026-07-02-rest-days/p-4ac674d93e127c7d50961746 (cited), pc124-cao-2026-07-02-rest-days/p-e2a944e169d37944f68e92c7 (cited), pc124-cao-2026-07-02-rest-days/p-7bf155de1d511babb4a9e538 (cited), pc124-cao-2026-07-02-rest-days/p-540370a5781371c6cb256050 (context), pc124-cao-2026-07-02-rest-days/p-810de7150d9e4e2934dbbe79 (cited), pc124-cao-2026-07-02-rest-days/p-1b77037521bf22e20af40105 (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (cited), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited), pc124-cao-2026-07-02-rest-days/p-be7941f28631eaec1b8d4ceb (context), pc124-cao-2026-07-02-rest-days/p-5d019273b4502c41c5e01d68 (cited), pc124-cao-2026-07-02-rest-days/p-4d0dd4d632b9d618a503e4f4 (context), pc124-cao-2026-07-02-rest-days/p-28ca13532709006a4eee1ff3 (context), pc124-cao-2026-07-02-rest-days/p-cc21ec9d2c481c6a4295132d (cited), pc124-cao-2026-07-02-rest-days/p-3bd71be70e2db8797a71390b (context), pc124-cao-2026-07-02-rest-days/p-cbe1b8ae40c4ec86349a2d3b (cited), pc124-cao-2026-07-02-rest-days/p-e8be9542b1ff959dc7b5a215 (context), pc124-cao-2026-07-02-rest-days/p-484d43d3114f13e8a1ad6189 (context), pc124-cao-2026-07-02-rest-days/p-dbaf41ad8bc31479443fefae (cited), pc124-cao-2026-07-02-rest-days/p-a94bf975356e4547e441caec (cited), pc124-cao-2026-07-02-rest-days/p-ee08ed2f68b95b4bcaf935f1 (cited), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-577ae462-a20c-410c-817e-be20f4f4774e","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 9 §§ 1-3): rest days that are not worked suspend the contract and give a daily flat allowance (unemployment benefit plus Constructiv supplement) paid by Constructiv; workers dismissed within 60 days before the main period keep it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4ac674d93e127c7d50961746","quote":"de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e2a944e169d37944f68e92c7","quote":"op datum van de rustdag door een arbeids­ employeur visé à l'article 1er."},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"§ 3. In afwijking op § 2, heeft een arbeider recht § 3. Par dérogation au § 2, un ouvrier a droit à une"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"op een vergoeding voor bepaalde rustdagen die indemnité pour certains jours de repos qui se"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"ontslagen is, behalve omwille van dringende pour motif grave, par un employeur visé à"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"artikel l in de 60 dagen voorafgaand aan het de la période principale et qu'il soit encore en"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"werkloos is bij het begin van de hoofdperiode. principale."},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"arbeidsovereenkomst een einde heeft genomen. l'année calendrier dans laquelle le contrat a pris"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"neemt een aanvang op 24 december 2027 in débute le 24 décembre 2027 en 2027 et le 27"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-7bf155de1d511babb4a9e538","quote":"2027 en op 27 december 2028 in 2028. décembre 2028 en 2028."},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-810de7150d9e4e2934dbbe79","quote":"rustdagen in 2027 die verschillend zijn in het repos en 2027 qui diffèrent selon le régime A et"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."},{"id":"e18","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce"},{"id":"e19","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"arbeiders die tijdens de referteperiode ouvriers qui, pendant la période de\ngedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage\nwerkloos werden gesteld bij gebrek aan werk temporaire pour manque de travail résultant\nwegens economische oorzaken;"},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"werkloos werd gesteld, wordt hetdagbedragvan cours de la période de référence, le montant\nde rustdagen pro rata berekend volgens de journalier des jours de repos est calculé au\nvolgende formule"},{"id":"e21","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"2° De modaliteiten van terugvordering van een 2° Les modalités de récupération d'un montant\nforfaitair bedrag bij de werkgevers indien de forfaitaire auprès des employeurs si les"},{"id":"e22","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"referteperiode ten minste 50 dagen économique pendant au moins 50 jours au"},{"id":"e23","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cbe1b8ae40c4ec86349a2d3b","quote":"forfaitair bedrag van €60 terug voor elke rustdag forfaitaire de € 60 pour chaque jour de repos qui"},{"id":"e24","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-8e796c9308e33012be9f24c4","quote":"terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu\novermatig gebruik van economische une utilisation excessive du chômage"},{"id":"e25","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"Artikel 7. Het is verboden de bij artikel 1 Article 7. Il est interdit d'occuper des ouvriers"},{"id":"e26","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"bepaald bij de artikelen 3 en 6 tewerk te stellen. prévus par les articles 3 et 6."},{"id":"e27","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers"},{"id":"e28","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"van intense activiteit kennen op het ogenblik une période d'intense activité à l'époque de"},{"id":"e29","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"2° Wanneer zij belast zijn met de klantendienst 2° Lorsqu'ils sont chargés du service à la"},{"id":"e30","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"uitzondering van het vervoer; construction, à l'exclusion du transport ;"},{"id":"e31","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"toegestaan bij artikel 12 van de Arbeidswet dimanche en vertu de l'article 12 de la loi du"},{"id":"e32","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours"},{"id":"e33","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours"},{"id":"e34","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"artikel9,tweede lid, 1°; application de l'article @, alinéa 2, 1°;"},{"id":"e35","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au"},{"id":"e36","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°."},{"id":"e37","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,"},{"id":"e38","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de"},{"id":"e39","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés."},{"id":"e40","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ee08ed2f68b95b4bcaf935f1","quote":"- A l'article 8 points 1° et 2°, la référence à l'ar­ - In artikel 8, punten 1° en 2° moet de verwij­"},{"id":"e41","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ee08ed2f68b95b4bcaf935f1","quote":"(...)\". door \"artikel 7,(...)\"."},{"id":"e42","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e43","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e44","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par\novereenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par"},{"id":"e45","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages\nsectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e46","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e47","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 blue-collar worker who, on the date of a collective rest day, is bound by an employment contract to a PC 124 employer; by derogation also a worker dismissed (other than for serious cause) by such an employer within 60 days before the start of the main period and still fully unemployed at its start.","evidenceIds":["e5","e6","e8","e9","e10"]},"action":{"text":"Receives for each rest day that is not worked a daily flat allowance equal to the unemployment benefit plus Constructiv's supplementary unemployment allowance; the rest day suspends performance of the contract (for rest days on which work is allowed, see exceptions). The allowance is borne by Constructiv and paid through the signatory organisations and the employers' office (Patronale Dienst) of Constructiv, not by the employer; in the case of arts. 13, 2° and 16 to 18 Constructiv recovers a flat amount from the employer afterwards (see exceptions).","evidenceIds":["e1","e2","e3","e4","e5","e21"]},"conditions":[{"text":"For a dismissed worker the allowance covers the rest days from the first rest day of the main period up to and including the last rest day granted for the calendar year in which the contract ended.","evidenceIds":["e6","e7","e11"]}],"exceptions":[{"text":"Work allowed on a rest day (arts. 7 and 8): art. 7 prohibits employing the workers on the rest days of arts. 3 and 6, but allows it (1°) when the undertaking usually has a period of intense activity at the time the rest days are granted, (2°) when they are in charge of customer service at traders in building materials, transport excluded, and (3°) in the cases where art. 12 of the Labour Act of 16 March 1971 allows Sunday work. Workers employed on a rest day are entitled to compensatory rest: within 7 months after the day worked in case 1° and within 6 weeks in cases 2° and 3° (art. 8, as corrected on 24 November 2026); when the contract ends, the employer states the number of compensatory rest days not granted on the unemployment certificate C4. The suspension and the allowance stated in this record are for a rest day that is not worked. Art. 9 § 1 is worded for all rest days and does not say how it applies to a rest day that is worked or to the compensatory rest day (see lk-5710f24c-c262-4165-be7d-16643ad09367 and lk-98628534-b3b9-40be-a772-20a71cb5b72d).","evidenceIds":["e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e1"]},{"text":"No § 3 entitlement after dismissal for serious cause (dringende redenen).","evidenceIds":["e8"]},{"text":"By derogation from art. 9, a worker with at least 75 days of temporary unemployment for economic reasons in the reference period receives a daily amount calculated pro rata instead of the normal flat allowance (arts. 13 and 15; see lk-e503c5de-074e-4fa2-ba5c-3e01308b232d for the formula and the minimum).","evidenceIds":["e18","e19","e20"]},{"text":"Recovery from the employer: where the worker had at least 50 days of economic unemployment in the reference period, Constructiv recovers a flat amount of EUR 60 from the employer for each rest day for which the worker received the allowance (arts. 13, 2° and 16 to 18). With several employers it recovers only from those with excessive use of economic unemployment (art. 18). The reference period and the calculation are in lk-178827a3-c5fd-4003-8461-f63459daa570.","evidenceIds":["e21","e22","e23","e24"]},{"text":"Flexi-job workers: workers employed by a PC 124 undertaking under a flexi-job contract are excluded from all sectoral subsistence-security benefits (art. 6 of the PC 124 agreement of 15 October 2026 on flexi-jobs, 202768/CO/124, in force from 1 July 2026 to 30 June 2027). The rest-day allowance is charged to Constructiv, so under that agreement they do not receive it for the rest days of March or May 2027; that the allowance is such a benefit is a reading, because art. 6 does not name it. Whether the exclusion is extended to later rest days is UNKNOWN. No royal decree making the flexi-job agreement generally binding is archived: it binds the signatory organisations and their member employers (art. 19 of the Act of 5 December 1968); whether it also binds other PC 124 employers is an open question (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, row 9).","evidenceIds":["e42","e43","e44","e45","e46","e47","e4"]}],"timing":[{"text":"The main period begins on 24 December 2027 for 2027 and on 27 December 2028 for 2028.","evidenceIds":["e12","e13"]},{"text":"For 2027 rest days that differ between regimes A and B, Constructiv's management committee sets the rules for special cases such as a change of employer and for agency workers (art. 9 § 5).","evidenceIds":["e14"]},{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"60 days before the start of the main period (dismissal window).","evidenceIds":["e9"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passage: p-7bf155de1d511babb4a9e538 (art. 9 § 3). Art. 9 §§ 1, 2 and 5 (p-4ac674d93e127c7d50961746, p-e2a944e169d37944f68e92c7, p-810de7150d9e4e2934dbbe79) are context passages.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","Workers with at least 75 days of economic unemployment in the reference period receive a pro rata amount instead (arts. 13-15, separate proposition). The amounts of the unemployment benefit and of Constructiv's supplement are not in this agreement.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: a collective rest day that is not worked is not paid by the employer as wages; payroll exports should record it as a rest day (DmfA code 12 per art. 14, 2°), not as a paid-leave day. Hours worked on a rest day must be recorded as work, never replaced by a rest-day entry; where art. 7 allows the work, the compensatory rest of art. 8 is recorded with its period. Flie should not decide that a worked rest day is unpaid: arts. 7 to 9 do not state the pay for that day. Flie should not compute the allowance.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e17"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e17"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-f57c7b27-1a52-407c-95ed-b40401ed2c64

- inputSha256: `59051c1653ad577eb55b775d24440a275944e63123c86db0ead7e90bed6abca2`
- dependencyDigests: `{}`
- passages: pc124-rest-days-cao-binding-2023-01-08/p-6dbf8a6cb566fd52ddf2abdf (context), pc124-rest-days-cao-binding-2023-01-08/p-2cd41ea6651679bd205a73b9 (cited), pc124-rest-days-cao-binding-2023-01-08/p-e3c7890ddb4115af8cd290cf (context), pc124-rest-days-cao-binding-2023-01-08/p-58bdec29b8a4fd7e2f51dab1 (cited), pc124-rest-days-cao-binding-2023-01-08/p-558d216e861e8ce1106c92aa (context), pc124-rest-days-cao-binding-2023-01-08/p-a5301d39faeb2e6bc04fcb3a (cited), pc124-rest-days-cao-binding-2023-01-08/p-01a6df808098f09f4262bf61 (cited), pc124-rest-days-cao-binding-2023-01-08/p-42f807f7a2d75532492c81a0 (cited), pc124-rest-days-cao-binding-2023-01-08/p-72d14e79719655567263bf72 (cited), pc124-rest-days-cao-binding-2023-01-08/p-297db637ccc0df0b8babec5b (cited), pc124-rest-days-cao-binding-2023-01-08/p-7c740ec3080198cabd2441b1 (context), pc124-rest-days-cao-binding-2023-01-08/p-342bb18537113dcc2fb44b32 (context), pc124-rest-days-cao-binding-2023-01-08/p-07d9da8d6258c5e262f38e65 (cited), pc124-rest-days-cao-binding-2023-01-08/p-e695ef4865e27bd2e32724ae (cited), pc124-rest-days-cao-binding-2023-01-08/p-ae09644461bf83570ee8fc84 (cited), pc124-rest-days-cao-binding-2023-01-08/p-21bfdc48681caaa5b53b6484 (cited), pc124-rest-days-cao-binding-2023-01-08/p-49cec96c331f9804de8a421e (context), pc124-rest-days-cao-binding-2023-01-08/p-202b79592648a452fdb85218 (context), pc124-rest-days-cao-binding-2023-01-08/p-b1b22c0b2c2d435922c11db8 (cited), pc124-rest-days-cao-binding-2023-01-08/p-7e81e4218f917906475b0f05 (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-rest-days-cao-binding-2023-01-08/p-e16b59d5dbe20a8084be7849 (context), pc124-rest-days-cao-binding-2023-01-08/p-f690931e0c97c0c15ec3f688 (cited), pc124-rest-days-cao-binding-2026-03-05/p-36804b13844d9867194b24b0 (context), pc124-rest-days-cao-binding-2026-03-05/p-035ec41ab0312403a353a835 (cited), pc124-rest-days-cao-binding-2026-03-05/p-1a719c7fa7b86700863a2363 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f57c7b27-1a52-407c-95ed-b40401ed2c64","kind":"financial","title":"PC 124 collective rest days 2023-2026 (until 31 December 2026) (CAO 10 February 2022 art. 5 §§ 1-2, made binding 8 January 2023): rest days that are not worked suspend the contract and give a flat daily allowance (unemployment benefit plus Constructiv supplement) paid at Constructiv's expense, not by the employer; work on a rest day is allowed in three cases, with compensatory rest (arts. 3-4) (flexi-job workers excluded by a sector agreement from 1 July 2026, binding effect partly open, see exceptions)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-2cd41ea6651679bd205a73b9","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 10 februari 2022"},{"id":"e2","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-58bdec29b8a4fd7e2f51dab1","quote":"Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten"},{"id":"e3","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-01a6df808098f09f4262bf61","quote":"De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijkse forfaitaire vergoeding die gelijk is aan de werkloosheidsuitkering"},{"id":"e4","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-01a6df808098f09f4262bf61","quote":"vermeerderd met de aanvullende werkloosheidsuitkering die door Constructiv wordt toegekend."},{"id":"e5","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-42f807f7a2d75532492c81a0","quote":"Deze vergoeding valt ten laste van Constructiv"},{"id":"e6","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-42f807f7a2d75532492c81a0","quote":"wordt betaald door de organisaties die deze collectieve arbeidsovereenkomst ondertekenen en door de patronale dienst"},{"id":"e7","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-42f807f7a2d75532492c81a0","quote":"aan de arbeiders die op datum van de rustdag door een arbeidsovereenkomst gebonden zijn aan een bij artikel 1 bedoelde werkgever."},{"id":"e8","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-72d14e79719655567263bf72","quote":"In afwijking op § 2, heeft een arbeider recht op een vergoeding voor bepaalde rustdagen die zich situeren buiten de duurtijd van zijn arbeidsovereenkomst"},{"id":"e9","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-297db637ccc0df0b8babec5b","quote":"Deze vergoeding wordt pro rata temporis toegekend aan de arbeiders die verbonden zijn geweest voor een bepaalde tijd van minstens 3 maanden"},{"id":"e10","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-07d9da8d6258c5e262f38e65","quote":"In afwijking op artikel 5 bepaalt dit hoofdstuk :"},{"id":"e11","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-21bfdc48681caaa5b53b6484","quote":"Ze treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."},{"id":"e12","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-b1b22c0b2c2d435922c11db8","quote":"vordert Constructiv bij de werkgevers een forfaitair bedrag van 60 EUR terug voor elke rustdag waarvoor de arbeider de vergoeding heeft ontvangen"},{"id":"e13","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e14","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e15","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages\nsectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e16","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e17","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e18","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e20","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par\novereenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par"},{"id":"e21","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-f690931e0c97c0c15ec3f688","quote":"Het is verboden de bij artikel 1 bedoelde arbeiders gedurende de bij artikel 2 bepaalde rustdagen tewerk te stellen.\nIn afwijking van dit verbod mogen de arbeiders gedurende deze rustdagen worden tewerkgesteld :"},{"id":"e22","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-f690931e0c97c0c15ec3f688","quote":"1° Wanneer de ondernemingen waarin ze tewerkgesteld zijn, gewoonlijk een periode van intense activiteit kennen op het ogenblik van de toekenning van de rustdagen;"},{"id":"e23","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-f690931e0c97c0c15ec3f688","quote":"2° Wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen, met uitzondering van het vervoer;"},{"id":"e24","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-f690931e0c97c0c15ec3f688","quote":"3° In de gevallen waar arbeid op zondag is toegestaan bij artikel 12 van de arbeidswet van 16 maart 1971."},{"id":"e25","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-a5301d39faeb2e6bc04fcb3a","quote":"Art. 4. De arbeiders die gedurende de bij artikel 2 bedoelde rustdagen worden tewerkgesteld, hebben recht op inhaalrust."},{"id":"e26","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-a5301d39faeb2e6bc04fcb3a","quote":"1° Binnen 7 maanden die volgen op de dag waarop arbeid werd verricht, in het geval de tewerkstelling is gebeurd in toepassing van artikel 3, 2de lid, 1° ;"},{"id":"e27","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-a5301d39faeb2e6bc04fcb3a","quote":"2° Binnen 6 weken die volgen op de dag waarop arbeid werd verricht, in het geval de tewerkstelling is gebeurd in toepassing van artikel 3, 2de lid, 2° en 3°."},{"id":"e28","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-a5301d39faeb2e6bc04fcb3a","quote":"moet de werkgever het aantal niet-toegekende inhaalrustdagen vermelden op het bewijs van volledige werkloosheid C4."},{"id":"e29","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-e695ef4865e27bd2e32724ae","quote":"Voor de terugvordering bij de werkgever is de referteperiode het kalenderjaar waarvoor de rustdagen zijn toegekend;"},{"id":"e30","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-ae09644461bf83570ee8fc84","quote":"wordt er enkel overgegaan tot terugvordering bij die werkgever(s) bij wie er een overmatig gebruik van economische werkloosheid geweest is"},{"id":"e31","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"Artikel 2, laatste lid van de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering, wordt vervangen door de volgende bepaling :\n\"Voor 2026 :\nRegime A :"}],"actor":{"text":"PC 124 manual workers (including agency workers placed with a PC 124 undertaking) on the collective rest days of art. 2 of the CAO of 10 February 2022, and their employers.","evidenceIds":["e2","e3"]},"action":{"text":"Rest days that are not worked suspend the performance of the employment contract; instead of wages the worker receives, for each such day, a flat daily allowance equal to the unemployment benefit plus the supplementary unemployment allowance granted by Constructiv. The allowance is charged to Constructiv and paid by the signatory (union) organisations and Constructiv's employers' service.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"Paid to workers who, on the date of the rest day, are bound by an employment contract to a PC 124 employer.","evidenceIds":["e7"]},{"text":"The CAO was declared generally binding by royal decree of 8 January 2023, so it applies to all PC 124 employers, not only members of the signatory organisations.","evidenceIds":["e1"]}],"exceptions":[{"text":"Work allowed on a rest day (arts. 3 and 4): art. 3 prohibits employing the workers on the rest days, but allows it (1°) when the undertaking in which they are employed usually has a period of intense activity at the time the rest days are granted, (2°) when they are in charge of customer service at traders in building materials, transport excluded, and (3°) in the cases where art. 12 of the Labour Act of 16 March 1971 allows Sunday work. Workers employed on a rest day are entitled to compensatory rest, to be granted within 7 months after the day worked in case 1° and within 6 weeks in cases 2° and 3°; when the contract ends, the employer states the number of compensatory rest days not granted on the unemployment certificate C4. The suspension and the allowance instead of wages stated in this record are for a rest day that is not worked. Art. 5 § 1 is worded for all rest days and does not say how it applies to a rest day that is worked or to the compensatory rest day (see lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d and lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8).","evidenceIds":["e21","e22","e23","e24","e25","e26","e27","e28","e3"]},{"text":"Art. 5 § 3: a worker dismissed (other than for urgent reasons) within 60 days before the main period and still fully unemployed at its start is paid for certain rest days outside the contract (see proposition lk-91adaa61-07cf-4029-bf50-627f393d7fb1).","evidenceIds":["e8"]},{"text":"Art. 5 § 4: pro rata allowance for former fixed-term workers of at least 3 months who are involuntarily fully unemployed (see proposition lk-e4935b41-bd25-46f4-a681-9963ef3d87ff).","evidenceIds":["e9"]},{"text":"Chapter IV (arts. 9-14) derogates from art. 5 for workers with at least 75 days of economic temporary unemployment in the reference period (pro rata amount) and provides recovery of EUR 60 per paid rest day from employers when the worker had at least 50 such days in the calendar year for which the rest days are granted; with several employers only from those with excessive use of economic unemployment for that worker (see propositions lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a and lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1).","evidenceIds":["e10","e12","e29","e30"]},{"text":"Flexi-job workers, from 1 July 2026: workers employed by a PC 124 undertaking under a flexi-job contract are excluded from all sectoral subsistence-security benefits (art. 6, second paragraph, of the PC 124 agreement of 15 October 2026 on flexi-jobs, 202768/CO/124, in force from 1 July 2026 to 30 June 2027 under its art. 8; it replaces the agreement of 16 July 2026, whose art. 6 had the same clause). The rest-day allowance is charged to Constructiv, the sector's subsistence-security fund, so under that agreement they do not receive it for the rest days of December 2026; that the allowance is such a benefit is a reading, because art. 6 does not name it. The flexi-job agreement does not say what applies to these workers on the rest days instead. No royal decree making it generally binding is archived: it binds the signatory organisations and their member employers (art. 19 of the Act of 5 December 1968); whether it also binds other PC 124 employers is an open question (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, row 9; see lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab).","evidenceIds":["e13","e14","e20","e15","e16","e17","e18","e19","e5"]}],"timing":[{"text":"Fixed-term CAO in force from 1 January 2023 to 31 December 2026.","evidenceIds":["e11"]},{"text":"The rest days are those of art. 2. The 2026 dates in art. 2 were replaced by regimes A and B by the agreement of 28 October 2025 (dates in lk-ef4f5403-e1af-454e-9e3e-3148464036c2 and lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6).","evidenceIds":["e31"]}],"limitations":["Research package rq-85207679932cbb5027e63c9c3b131fda (assigned passage p-297db637ccc0df0b8babec5b, art. 5 § 4, cited here only as an exception). Art. 5 §§ 1-3 (p-01a6df808098f09f4262bf61, p-42f807f7a2d75532492c81a0, p-72d14e79719655567263bf72), arts. 1, 3, 4, 9, 10, 12, 14 and 15 of the annexed CAO and art. 1 of the royal decree are context passages of the same archived Gazette text.","Source: royal decree of 8 January 2023 declaring generally binding the PC 124 CAO of 10 February 2022 on working-time reduction (172954/CO/124), Official Gazette of 30 March 2023 (Numac 2022034349), with the CAO annexed. The royal decree is legislation; the annexed CAO remains a collective agreement whose generally binding effect comes from the decree. The decree's text states no start date of its own; under art. 32 of the Act of 5 December 1968 the binding effect follows the agreement's entry into force, at most one year before publication. As the decree was published on 30 March 2023, that limit (30 March 2022) lies before the start of the agreement, so the binding effect covers the whole term (general rule in lk-3c96b801-afdb-44a2-b792-8c48a0704b56). The deposited CAO (pc124-cao-2022-02-10-rest-days) has the same wording for art. 5 §§ 1-2; no existing proposition covered these two paragraphs.","Art. 5 § 5 (added by the CAO of 28 October 2025, made binding by royal decree of 5 March 2026, archived as pc124-rest-days-cao-binding-2026-03-05) lets Constructiv's management committee set the allowance modalities for special cases (change of employer, agency workers) where the 2026 regime A and B days differ.","The amount of the allowance depends on the unemployment benefit and on Constructiv's supplementary allowance scales (for 2025-2027 see the CAO of 5 February 2026 on supplementary unemployment allowances, art. 7); no amount is stated in this article. The statutory rest days under royal decree no. 213 are paid on the same model (royal decree no. 213 art. 5, context only).","For Flie: on a PC 124 collective rest day that is not worked the employer pays no wage; time records should show it as a sector rest day (suspension), not as paid leave or absence. Hours worked on a rest day must be recorded as work, never replaced by a rest-day entry; where art. 3 allows the work, the compensatory rest of art. 4 is recorded with its period. Flie should not decide that a worked rest day is unpaid: arts. 3 to 5 do not state the pay for that day. Payroll codes (DmfA code 12 for the rest days per art. 10, 2°) should come from the payroll provider.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For the rest days of 2027 and 2028 see the agreement of 2 July 2026 (lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426); its allowance rules are not stated here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Art. 15 of the agreement: in force on 1 January 2023."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2026-07-02-rest-days p-4b8091147951353753ffdd62 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,
moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de
inhaalrustdagen vermelden op het bewijs van chômage complet C4 le nombre de jours de
volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2026-07-02-rest-days p-4ac674d93e127c7d50961746 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 9. § 1. De rustdagen bepaald bij de Article 9. § 1. Les jours de repos visés aux
artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat
arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité
dagelijkse forfaitaire vergoeding die gelijk is aan forfaitaire quotidienne égale à l'allocation de
de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation
aanvullende werkloosheidsuitkering die door complémentaire de chômage octroyée par
Constructiv wordt toegekend. Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-e2a944e169d37944f68e92c7 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 2. Deze vergoeding valt ten laste van § 2. Cette indemnité est à charge de Constructiv
Constructiv en wordt betaald door de et est payée par les organisations signataires de
organisaties die deze collectieve arbeids­ cette convention collective de travail et par
overeenkomst ondertekenen en door de l'Office patronal visé à l'article 12 des statuts de
Patronale Dienst bedoeld bij artikel 12 van de Constructiv, aux ouvriers qui, à la date du jour de
statuten van Constructiv, aan de arbeiders die repos, sont liés par un contrat de travail à un
op datum van de rustdag door een arbeids­ employeur visé à l'article 1er.
overeenkomst gebonden zijn aan een bij artikel 1
bedoelde werkgever.
```

### pc124-cao-2026-07-02-rest-days p-7bf155de1d511babb4a9e538 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 3. In afwijking op § 2, heeft een arbeider recht § 3. Par dérogation au § 2, un ouvrier a droit à une
op een vergoeding voor bepaalde rustdagen die indemnité pour certains jours de repos qui se
zich situeren buiten de duurtijd van zijn situent en dehors de la durée de son contrat de
arbeidsovereenkomst, op voorwaarde dat hij travail, à condition qu'il ait été licencié, sauf
ontslagen is, behalve omwille van dringende pour motif grave, par un employeur visé à
redenen, door een werkgever bedoeld bij l'article 1er dans les 60 jours précédant le début
artikel l in de 60 dagen voorafgaand aan het de la période principale et qu'il soit encore en
begin van de hoofdperiode en dat hij nogvolledig chômage complet au début de la période
werkloos is bij het begin van de hoofdperiode. principale.
Het recht op een vergoeding in toepassing van Le droit à une indemnité en application de
vorig lid geldt vanaf de eerste rustdag van de l'alinéa précédent vaut à partir du premier jour
hoofdperiode tot en met de laatste rustdag de repos de la période principale jusqu'au
toegekend voor het kalenderjaar waarin de dernier jour de repos, inclus, octroyé pour
arbeidsovereenkomst een einde heeft genomen. l'année calendrier dans laquelle le contrat a pris
fin.
De hoofdperiode bedoeld in deze paragraaf La période principale visée par ce paragraphe
neemt een aanvang op 24 december 2027 in débute le 24 décembre 2027 en 2027 et le 27
2027 en op 27 december 2028 in 2028. décembre 2028 en 2028.
```

### pc124-cao-2026-07-02-rest-days p-540370a5781371c6cb256050 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 4. Deze vergoeding wordt pro rata temporis § 4. Cette indemnité est octroyée pro rata
toegekend aan de arbeiders die verbonden zijn temporis aux ouvriers qui ont été liés par un
geweest voor een bepaalde tijd van minstens 3 contrat de travail à durée déterminée d'au moins
maanden en in volledige onvrijwillige 3 mois et qui sont en chômage involontaire
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 5
werkloosheid zijn tijdens de periode van de complet au moment de la période des jours de
rustdagen. repos.
```

### pc124-cao-2026-07-02-rest-days p-810de7150d9e4e2934dbbe79 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
§ 5. Voordetoekenning van de vergoeding van de § 5. Pour l'octroi de l'indemnité des jours de
rustdagen in 2027 die verschillend zijn in het repos en 2027 qui diffèrent selon le régime A et
regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des
bedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités
Constructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels
qu'en cas de changement d'employeur, ainsi
de bijzondere gevallen, zoals bij wijziging van
que pour les intérimaires.
werkgever, en voor de uitzendkrachten.
Hoofdstuk 3 - Bijzondere bepalingen Chapitre 3 - Dispositions particulières
```

### pc124-cao-2026-07-02-rest-days p-1b77037521bf22e20af40105 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 10. De Patronale Dienst bedoeld bij Article 10. L'Office patronal visé à l'article 12
```

### pc124-cao-2026-07-02-rest-days p-8e796c9308e33012be9f24c4 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 18. Indien de arbeider in de Article 18. Si au cours de la période de
referteperiode bij meerdere werkgevers was référence, l'ouvrier a été occupé chez plusieurs
tewerkgesteld, wordt er enkel overgegaan tot employeurs, la récupération se fait uniquement
terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu
overmatig gebruik van economische une utilisation excessive du chômage
werkloosheid geweest is voor de betrokken économique pour l'ouvrier concerné dans la
arbeider in de referteperiode. période de référence.
Er is een overmatig gebruik van economische Il y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent
resultaat van de volgende formule groter of gelijk lorsque le résultat de la formule suivante est
is aan 0,2185: égal ou supérieur à 0,2185 :
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal dagen DmfA bij WG -vakantiedagen - rustdagen Nombre de jours Dmfa EMPL-jours vacances -jours repos
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 8
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit :
berekend:
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal vergoede dagen € 60 x---------------------- —------------------------------ Nombre de jours indemnisés € 60 x —------- ---------------------- ------------- ----- —
Aantal dagen eco in referteperiode Nombre de jours eco dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2026-07-02-rest-days p-df0c2846f757a89324db3862 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 19. Deze collectieve arbeidsovereen­ Article 19. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le
verstrijkt op 31 december 2028. 31 décembre 2028.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 9
```

### pc124-cao-2026-07-02-rest-days p-be7941f28631eaec1b8d4ceb (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 12. De opzeggingstermijn betekend door Article 12. Le préavis notifié par l'employeur est
de werkgever wordt geschorst tijdens de suspendu pendant les jours de repos octroyés
rustdagen die krachtens deze collectieve en vertu de cette convention collective de travail
arbeidsovereenkomst en het voormeld et de l'arrêté royal n° 213 précité :
koninklijk besluit nr. 213 worden toegekend:
In de periode van 24 december 2027 tot en Dans la période allant du 24 décembre 2027
met 7 januari 2028; jusqu'au 7 janvier 2028 ;
In de periode van 27 december 2028 tot en Dans la période allant du 27 décembre 2028
met 29 december 2028. jusqu'au 29 décembre 2028.
Hoofdstuk 4 — Strijd tegen de sociale Chapitre 4 — Lutte contre la fraude sociale
fraude
```

### pc124-cao-2026-07-02-rest-days p-5d019273b4502c41c5e01d68 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce
hoofdstuk: chapitre fixe :
1° Specifieke regels voor de berekening van de 1° Des règles spécifiques de calcul de
dagelijkse forfaitaire vergoeding voor de l'indemnité forfaitaire quotidienne pour les
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 6
arbeiders die tijdens de referteperiode ouvriers qui, pendant la période de
gedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage
werkloos werden gesteld bij gebrek aan werk temporaire pour manque de travail résultant
wegens economische oorzaken; des causes économiques pendant au moins
75 jours ;
2° De modaliteiten van terugvordering van een 2° Les modalités de récupération d'un montant
forfaitair bedrag bij de werkgevers indien de forfaitaire auprès des employeurs si les
arbeiders tijdens de referteperiode ouvriers, pendant la période de référence,
gedurende tenminste 50 dagen tijdelijk ont été mis en chômage temporaire pour
werkloos werden gesteld bij gebrek aan werk manque de travail résultant des causes
wegens economische oorzaken. économiques pendant au moins 50 jours.
Afdeling 1 — Definities Section 1 - Définitions
```

### pc124-cao-2026-07-02-rest-days p-4d0dd4d632b9d618a503e4f4 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 14. Voor de toepassing van dit hoofdstuk Article 14. Pour l'application de ce chapitre, on
wordt verstaan onder: entend par:
1° Referteperiode: voor de pro rata berekening 1° Période de référence: pour le calcul au
van de vergoeding is de referteperiode, de prorata de l'indemnité, la période de
periode van 4 kwartalen die voorafgaat aan référence est la période de 4 trimestres qui
het kwartaal waarin de hoofdperiode van de précède le trimestre au cours duquel la
rustdagen een aanvang neemt. Voor de période principale des jours de repos
terugvordering bij de werkgever is de débute. Pour la récupération auprès de
referteperiode het kalenderjaar waarvoor de l'employeur, la période de référence est
rustdagen zijn toegekend; l'année calendrier pour laquelle les jours de
repos sont octroyés ;
2° Gepresteerde dagen: alle dagen die 2° Jours prestés : l'ensemble des jours
aangegeven zijn via de DmfA-aangifte déclarés via la déclaration DmfA diminué
verminderd met de rustdagen (code 12), de des jours de repos (code 12), des jours de
vakantiedagen (codes 2 en 3) en de dagen vacances (codes 2 et 3) et des jours de
economische werkloosheid (code 71); chômage économique (code 71);
3° Dagen economische werkloosheid: de 3° Jours de chômage économique: les jours
dagen die zijn aangegeven via de DmfA- qui sont déclarés via la déclaration DmfA
aangifte onder code 71; sous le code 71 ;
4° Baremiek dagbedrag: het dagbedrag dat 4° Montant journalier barémique : le montant
```

### pc124-cao-2026-07-02-rest-days p-28ca13532709006a4eee1ff3 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
volgens de barema's van Constructiv wordt journalier octroyé conformément aux
toegekend aan de arbeider die minder dan barèmes de Constructiv à l'ouvrier qui a
75 dagen economische werkloosheid kende connu moins de 75 jours de chômage
in de referteperiode; économique au cours de la période de
référence ;
5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant
rustdagen berekend volgens de formule journalier pour les jours de repos calculé
bepaald bij artikel l+l). selon la formule prévue par l'article 1+.
IG
Afdeling 2 — Berekeningsformule van de Section 2 — Formule de calcul de l'indemnité
vergoeding voor de rustdagen pour les jours de repos
```

### pc124-cao-2026-07-02-rest-days p-cc21ec9d2c481c6a4295132d (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 15. Als de arbeider tijdens de Article 15. Si l'ouvrier a été mis en chômage
referteperiode minstens 75 dagen economisch économique pendant au moins 75 jours au
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 7
werkloos werd gesteld, wordt hetdagbedragvan cours de la période de référence, le montant
de rustdagen pro rata berekend volgens de journalier des jours de repos est calculé au
volgende formule: prorata selon la formule suivante :
Gepresteerde dagen in referteperiode Jours prestés dans période de réf.
Baremiek dagbedrag x-------------------------------------------------------- Montant journalier barémique x -----------------------------------------------
229 229
Het pro rata dagbedrag kan niet lager zijn dan het Le montant journalier au prorata ne peut pas
bedrag van de werkloosheidsvergoeding die être inférieur au montant de l'indemnité de
wordt toegekend aan een werknemer met chômage qui est octroyée à un travailleur avec
gezinslast - code 59, dat geldig is op 1 oktober charge de famille - code 59, valable au 1er
van het jaar waarin de hoofdperiode van de octobre de l'année au cours de laquelle débute
rustdagen een aanvang neemt. Indien het la période principale des jours de repos. Si le
resultaat van de voormelde berekening kleiner is résultat du calcul précité est inférieur à ce
dan dit minimumbedrag, wordt een pro rata montant minimum, un montant journalier au
dagbedrag toegekend gelijk aan dit prorata égal à ce montant minimum est octroyé.
minimumbedrag.
Afdeling 3 - Terugvorderingsmodaliteiten van Section 3 - Modalités de récupération d'un
```

### pc124-cao-2026-07-02-rest-days p-3bd71be70e2db8797a71390b (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
een forfaitair bedrag bij de werkgevers montant forfaitaire auprès des employeurs
```

### pc124-cao-2026-07-02-rest-days p-cbe1b8ae40c4ec86349a2d3b (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 16. Indien de arbeider tijdens de Article 16. Si l'ouvrier a été mis en chômage
referteperiode ten minste 50 dagen économique pendant au moins 50 jours au
economische werkloosheid heeft gekend, cours de la période de référence, Constructiv
vordert Constructiv bij de werkgevers een récupère auprès des employeurs un montant
forfaitair bedrag van €60 terug voor elke rustdag forfaitaire de € 60 pour chaque jour de repos qui
waarvoor de arbeider de vergoeding heeft a donné lieu à l'octroi de l'indemnité visée par
ontvangen bedoeld bij de artikelen 9 en 13 van les articles 9 et 13 de cette convention collective
deze collectieve arbeidsovereenkomst. de travail.
```

### pc124-cao-2026-07-02-rest-days p-e8be9542b1ff959dc7b5a215 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 17. Indien de arbeider in de Article 17. Si au cours de la période de
referteperiode bij slechts één werkgever was référence, l'ouvrier a été occupé chez un seul
tewerkgesteld, wordt bij deze werkgever het employeur, le montant forfaitaire de € 60 est
forfaitaire bedrag van € 60 teruggevorderd voor récupéré auprès de cet employeur pour chaque
elke vergoede rustdag. jour de repos qui a donné lieu à l'octroi d'une
indemnité.
```

### pc124-cao-2026-07-02-rest-days p-484d43d3114f13e8a1ad6189 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 6. Voor 2028 moeten de rustdagen Article 6. Pour 2028, les jours de repos visés à
bedoeld in artikel 2 genomen worden op de l'article 2 doivent être pris aux dates suivantes :
volgende data:
Dinsdag 31 oktober 2028; Le mardi 31 octobre 2028 ;
Donderdag 2 november 2028; Le jeudi 2 novembre 2028 ;
Vrijdag 3 november 2028; Le vendredi 3 novembre 2028 ;
Woensdag 27 december 2028; Le mercredi 27 décembre 2028 ;
Donderdag 28 december 2028; Le jeudi 28 décembre 2028 ;
Vrijdag 29 december 2028. Le vendredi 29 décembre 2028.
```

### pc124-cao-2026-07-02-rest-days p-dbaf41ad8bc31479443fefae (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 7. Het is verboden de bij artikel 1 Article 7. Il est interdit d'occuper des ouvriers
bedoelde arbeiders gedurende de rustdagen visés à l'article 1er pendant les jours de repos
bepaald bij de artikelen 3 en 6 tewerk te stellen. prévus par les articles 3 et 6.
In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers
gedurende deze rustdagen worden peuvent être occupés pendant ces jours de
tewerkgesteld: repos :
1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils
tewerkgesteld zijn, gewoonlijk een periode sont occupés connaissent habituellement
van intense activiteit kennen op het ogenblik une période d'intense activité à l'époque de
van de toekenning van de rustdagen; l'octroi des jours de repos ;
2° Wanneer zij belast zijn met de klantendienst 2° Lorsqu'ils sont chargés du service à la
bij handelaars in bouwmaterialen, met clientèle des négociants en matériaux de
uitzondering van het vervoer; construction, à l'exclusion du transport ;
3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le
toegestaan bij artikel 12 van de Arbeidswet dimanche en vertu de l'article 12 de la loi du
van 16 maart 1971. 16 mars 1971 sur le travail.
```

### pc124-cao-2026-07-02-rest-days p-a94bf975356e4547e441caec (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
Artikel 8. De arbeiders die gedurende de Article 8. Les ouvriers occupés au travail
rustdagen bepaald bij de artikelen 3 en 6 worden pendant les jours de repos prévus aux articles 3
tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours
inhaalrustdagen moeten worden toegekend: de repos compensatoire doivent être octroyés :
1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours
waarop arbeid werd verricht, in het geval de duquel il a été travaillé, dans le cas où
tewerkstelling is gebeurd in toepassing van l'occupation au travail s'est faite en
artikel9,tweede lid, 1°; application de l'article @, alinéa 2, 1°;
7 1
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 4
2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au
arbeid werd verricht, in het geval de cours duquel il a été travaillé, dans les cas
tewerkstelling is gebeurd in toepassing van où l'occupation au travail s'est faite en
```

### pc124-cao-2026-07-02-rest-days p-ee08ed2f68b95b4bcaf935f1 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
FEDERALE OVERHEIDSDIENST SERVICE PUBLIC FEDERAL
Werkgelegenheid, Arbeid Emploi, Travail et
en Sociaal Overleg Concertation sociale
Algemene Directie Collectieve Arbeidsbetrekkingen Direction générale Relations collectives de travail
Afdeling van het sectoraal overleg Division de la concertation sectorielle
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n° 200903/CO/124 CAO nr. 200903/CO/124
du 02/07/2026 van 02/07/2026
Correction dans les deux langues : Verbetering in beide talen :
- A l'article 8 points 1° et 2°, la référence à l'ar­ - In artikel 8, punten 1° en 2° moet de verwij­
ticle 3, (...)" doit être remplacé par "article 7, zing naar "artikel 3,(...)" worden vervangen
(...)". door "artikel 7,(...)".
- A l'article 14, point 5, la référence à l'"article 11" - In artikel 14, punt 5 moet volgens de verwij­
doit être remplacé par "article 15". zing naar "artikel 11" worden vervangen door
"artikel 15".
Décision du Beslissing van
24NOV.2026
Neerlegging-Dépôt: 09/07/2026
Regist-Enregistr.: 16/07/2026
```

### pc124-cao-2026-07-02-rest-days p-3083ccfa31ebbd64494e812b (context by lk-577ae462-a20c-410c-817e-be20f4f4774e)

```text
N°: 200903/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 2juli 2026 2 juillet 2026
Arbeidsduurvermindering Réduction de la durée du travail
Hoofdstuk 1-Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Neerlegging-Dépôt: 15/10/2026
Regist.-Enregistr.: 05/11/2026
N°: 202768/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 15 oktober 2026 15 octobre 2026
Flexi-jobs Flexi-jobs
Hoofdstuk 1 -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder arbeiders: de arbeiders en entend par ouvrier : les ouvriers et les ouvrières.
arbeidsters.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
```

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (context by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst heeft tot doel om de flexi-job travail a pour objectif de limiter l'occupation
tewerkstelling te beperken voor de dans le cadre de flexi-jobs pour les entreprises
ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf en stelt Construction et fixe à cet effet des critères
daartoe criteria van gedeeltelijke uitsluiting vast. d'exclusion partielle.
In overeenstemming met artikel2 van de wet van Conformément à l'article 2 de la loi du 16
16 november 2015 houdende diverse novembre 2015 portant des dispositions
bepalingen inzake sociale zaken, zoals gewijzigd diverses en matière sociale, telle que modifiée
door de wet van 28juni 2026 houdende diverse par la loi du 28 juin 2026 portant des dispositions
bepalingen inzake flexi-jobs, wordt een diverses en matière de flexi-jobs, une exclusion
(gedeeltelijke) uitsluiting in principe opgenomen (partielle) est en principe reprise dans un arrêté
in een koninklijk besluit. royal.
Indien, om welke reden ook, de in deze Si, pour quelque raison que ce soit, les critères
overeenkomst bepaalde criteria niet zouden prévus par la présente convention ne
voldoen om de gedeeltelijke uitsluiting op te permettaient pas de prévoir l'exclusion partielle
nemen in een in het vorig lid bedoeld koninklijk dans un arrêté royal visé à l'alinéa précédent,
besluit, belet dit niet dat de beperkingen cela n'empêcherait pas que les limitations
bepaald in deze overeenkomst van toepassing prévues par la présente convention soient
zijn en kunnen afgedwongen worden door de applicables et puissent être imposées par la
```

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/00/ CO/1240000).
1240000).
```

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30
30juni 2027. juin 2027.
Zij kan voor het verstrijken van de Elle peut toutefois être dénoncée par l'une des
geldigheidsduur evenwel door één der partijen parties avant l'expiration de sa durée de validité,
worden opgezegd met in achtneming van een moyennant le respect d'un délai de préavis d'un
opzeggingstermijn van één maand. De opzegging mois. La dénonciation est notifiée par lettre
wordt betekend bij aangetekend schrijven, recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la Construction.
voor het Bouwbedrijf.
De ondertekenende partijen evalueren uiterlijk Les parties signataires évaluent au plus tard au
in de maand mei 2027 de toepassing van deze cours du mois de mai 2027 l'application de cette
collectieve arbeidsovereenkomst met het oog convention collective de travail en vue de
op het sluiten van een nieuwe collectieve conclure une nouvelle convention collective de
arbeidsovereenkomst ten einde de in deze travail afin de confirmer, d'adapter ou de
overeenkomst bepaalde uitsluitingen te supprimer les exclusions prévues par la
bevestigen, aan te passen of op te heffen. présente convention.
Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de
arbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente
```

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-577ae462-a20c-410c-817e-be20f4f4774e, lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-rest-days-cao-binding-2023-01-08 p-6dbf8a6cb566fd52ddf2abdf (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
8 JANUARI 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 10 februari 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsduurvermindering (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-cao-binding-2023-01-08 p-2cd41ea6651679bd205a73b9 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 10 februari 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsduurvermindering.
```

### pc124-rest-days-cao-binding-2023-01-08 p-e3c7890ddb4115af8cd290cf (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 8 januari 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 10 februari 2022
Arbeidsduurvermindering (Overeenkomst geregistreerd op 24 mei 2022 onder het nummer 172954/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-rest-days-cao-binding-2023-01-08 p-58bdec29b8a4fd7e2f51dab1 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
HOOFDSTUK II. - Arbeidsduurvermindering
```

### pc124-rest-days-cao-binding-2023-01-08 p-558d216e861e8ce1106c92aa (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 2. Onverminderd het aantal rustdagen vastgesteld in toepassing van artikel 2 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, hebben de bij artikel 1 bedoelde arbeiders recht op 6 rustdagen voor elk jaar in de periode 2023-2026.
Deze rustdagen moeten genomen worden op de volgende data :
Voor 2023 :
- Maandag 30 oktober 2023;
- Dinsdag 31 oktober 2023;
- Dinsdag 26 december 2023;
- Woensdag 27 december 2023;
- Donderdag 28 december 2023;
- Vrijdag 29 december 2023.
Voor 2024 :
- Maandag 23 december 2024;
- Dinsdag 24 december 2024;
- Donderdag 26 december 2024;
- Vrijdag 27 december 2024;
- Maandag 30 december 2024;
- Dinsdag 31 december 2024.
Voor 2025 :
- Dinsdag 23 december 2025;
- Woensdag 24 december 2025;
- Vrijdag 26 december 2025;
```

### pc124-rest-days-cao-binding-2023-01-08 p-a5301d39faeb2e6bc04fcb3a (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 4. De arbeiders die gedurende de bij artikel 2 bedoelde rustdagen worden tewerkgesteld, hebben recht op inhaalrust. Deze inhaalrustdagen moeten worden toegekend :
1° Binnen 7 maanden die volgen op de dag waarop arbeid werd verricht, in het geval de tewerkstelling is gebeurd in toepassing van artikel 3, 2de lid, 1° ;
2° Binnen 6 weken die volgen op de dag waarop arbeid werd verricht, in het geval de tewerkstelling is gebeurd in toepassing van artikel 3, 2de lid, 2° en 3°.
Bij beëindiging van de arbeidsovereenkomst, moet de werkgever het aantal niet-toegekende inhaalrustdagen vermelden op het bewijs van volledige werkloosheid C4.
```

### pc124-rest-days-cao-binding-2023-01-08 p-01a6df808098f09f4262bf61 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 5. § 1. De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijkse forfaitaire vergoeding die gelijk is aan de werkloosheidsuitkering, vermeerderd met de aanvullende werkloosheidsuitkering die door Constructiv wordt toegekend.
```

### pc124-rest-days-cao-binding-2023-01-08 p-42f807f7a2d75532492c81a0 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
§ 2. Deze vergoeding valt ten laste van Constructiv en wordt betaald door de organisaties die deze collectieve arbeidsovereenkomst ondertekenen en door de patronale dienst bedoeld bij artikel 12 van de statuten van Constructiv, aan de arbeiders die op datum van de rustdag door een arbeidsovereenkomst gebonden zijn aan een bij artikel 1 bedoelde werkgever.
```

### pc124-rest-days-cao-binding-2023-01-08 p-72d14e79719655567263bf72 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
§ 3. In afwijking op § 2, heeft een arbeider recht op een vergoeding voor bepaalde rustdagen die zich situeren buiten de duurtijd van zijn arbeidsovereenkomst, op voorwaarde dat hij ontslagen is, behalve omwille van dringende redenen, door een werkgever bedoeld bij artikel 1 in de 60 dagen voorafgaand aan het begin van de hoofdperiode en dat hij nog volledig werkloos is bij het begin van de hoofdperiode.
Het recht op een vergoeding in toepassing van vorig lid geldt vanaf de eerste rustdag van de hoofdperiode tot en met de laatste rustdag toegekend voor het kalenderjaar waarin de arbeidsovereenkomst een einde heeft genomen.
De hoofdperiode bedoeld in deze paragraaf neemt een aanvang op 26 december 2023 in 2023, op 23 december 2024 in 2024, op 22 december 2025 in 2025 en op 21 december 2026 in 2026.
```

### pc124-rest-days-cao-binding-2023-01-08 p-297db637ccc0df0b8babec5b (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
§ 4. Deze vergoeding wordt pro rata temporis toegekend aan de arbeiders die verbonden zijn geweest voor een bepaalde tijd van minstens 3 maanden en in volledige onvrijwillige werkloosheid zijn tijdens de periode van de rustdagen.
HOOFDSTUK III. - Bijzondere bepalingen
```

### pc124-rest-days-cao-binding-2023-01-08 p-7c740ec3080198cabd2441b1 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 6. De patronale dienst bedoeld bij artikel 12 van de statuten van Constructiv is belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen welke voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
```

### pc124-rest-days-cao-binding-2023-01-08 p-342bb18537113dcc2fb44b32 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 8. De opzeggingstermijn betekend door de werkgever wordt geschorst tijdens de rustdagen die krachtens deze collectieve arbeidsovereenkomst en het voormeld koninklijk besluit nr. 213 worden toegekend :
- In de periode van 3 januari 2023 tot en met 6 januari 2023;
- In de periode van 26 december 2023 tot en met 5 januari 2024;
- In de periode van 23 december 2024 tot en met 3 januari 2025;
- In de periode van 22 december 2025 tot en met 2 januari 2026;
- In de periode van 21 december 2026 tot en met 31 december 2026.
HOOFDSTUK IV. - Strijd tegen de sociale fraude
```

### pc124-rest-days-cao-binding-2023-01-08 p-07d9da8d6258c5e262f38e65 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 9. In afwijking op artikel 5 bepaalt dit hoofdstuk :
1° specifieke regels voor de berekening van de dagelijkse forfaitaire vergoeding voor de arbeiders die tijdens de referteperiode gedurende tenminste 75 dagen tijdelijk werkloos werden gesteld bij gebrek aan werk wegens economische oorzaken;
2° de modaliteiten van terugvordering van een forfaitair bedrag bij de werkgevers indien de arbeiders tijdens de referteperiode gedurende tenminste 50 dagen tijdelijk werkloos werden gesteld bij gebrek aan werk wegens economische oorzaken.
Afdeling 1. - Definities
```

### pc124-rest-days-cao-binding-2023-01-08 p-e695ef4865e27bd2e32724ae (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 10. Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° "Referteperiode" : voor de pro rata berekening van de vergoeding is de referteperiode, de periode van 4 kwartalen die voorafgaat aan het kwartaal waarin de hoofdperiode van de rustdagen een aanvang neemt. Voor de terugvordering bij de werkgever is de referteperiode het kalenderjaar waarvoor de rustdagen zijn toegekend;
2° "Gepresteerde dagen" : alle dagen die aangegeven zijn via de DmfA-aangifte verminderd met de rustdagen (code 12), de vakantiedagen (codes 2 en 3) en de dagen economische werkloosheid (code 71);
3° "Dagen economische werkloosheid" : de dagen die zijn aangegeven via de DmfA-aangifte onder code 71;
4° "Baremiek dagbedrag" : het dagbedrag dat volgens de barema's van Constructiv wordt toegekend aan de arbeider die minder dan 75 dagen economische werkloosheid kende in de referteperiode;
5° "Pro rata dagbedrag" : het dagbedrag voor de rustdagen berekend volgens de formule bepaald bij artikel 11.
Afdeling 2. - Berekeningsformule van de vergoeding voor de rustdagen
```

### pc124-rest-days-cao-binding-2023-01-08 p-ae09644461bf83570ee8fc84 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 14. Indien de arbeider in de referteperiode bij meerdere werkgevers was tewerkgesteld, wordt er enkel overgegaan tot terugvordering bij die werkgever(s) bij wie er een overmatig gebruik van economische werkloosheid geweest is voor de betrokken arbeider in de referteperiode.
Er is een overmatig gebruik van economische werkloosheid in de zin van vorig lid wanneer het resultaat van de volgende formule groter of gelijk is aan 0,2185 :
Aantal dagen eco bij WG
Aantal dagen DmfA bij WG - vakantiedagen - rustdagen
Het terug te vorderen bedrag wordt als volgt berekend :
Aantal vergoede dagen 60 EUR x Aantal dagen eco bij WG/ Aantal dagen eco in referteperiode
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-rest-days-cao-binding-2023-01-08 p-21bfdc48681caaa5b53b6484 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 15. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 8 januari 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-rest-days-cao-binding-2023-01-08 p-49cec96c331f9804de8a421e (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2023-03-30&lg_txt=N&numac_search=2022034349 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 30 maart 2023
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-rest-days-cao-binding-2023-01-08 p-202b79592648a452fdb85218 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 11. Als de arbeider tijdens de referteperiode minstens 75 dagen economisch werkloos werd gesteld, wordt het dagbedrag van de rustdagen pro rata berekend volgens de volgende formule :
Baremiek dagbedrag x Gepresteerde dagen in refererteperiode/229
Het pro rata dagbedrag kan niet lager zijn dan het bedrag van de werkloosheidsvergoeding die wordt toegekend aan een werknemer met gezinslast - code 59, dat geldig is op 1 oktober van het jaar waarin de hoofdperiode van de rustdagen een aanvang neemt. Indien het resultaat van de voormelde berekening kleiner is dan dit minimumbedrag, wordt een pro rata dagbedrag toegekend gelijk aan dit minimumbedrag.
Afdeling 3. - Terugvorderingsmodaliteiten van een forfaitair bedrag bij de werkgevers
```

### pc124-rest-days-cao-binding-2023-01-08 p-b1b22c0b2c2d435922c11db8 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 12. Indien de arbeider tijdens de referteperiode ten minste 50 dagen economische werkloosheid heeft gekend, vordert Constructiv bij de werkgevers een forfaitair bedrag van 60 EUR terug voor elke rustdag waarvoor de arbeider de vergoeding heeft ontvangen bedoeld bij artikel 5 en artikel 9 van deze collectieve arbeidsovereenkomst.
```

### pc124-rest-days-cao-binding-2023-01-08 p-7e81e4218f917906475b0f05 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 13. Indien de arbeider in de referteperiode bij slechts één werkgever was tewerkgesteld, wordt bij deze werkgever het forfaitaire bedrag van 60 EUR teruggevorderd voor elke vergoede rustdag.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### pc124-cao-2026-07-16-flexi-jobs p-21bf352c5b2fae000b3f8bb1 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/CO/ CO/1240000).
1240000).
```

### pc124-cao-2026-07-16-flexi-jobs p-d0887930aeafcb8e61b6de9f (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
CAO flexi-jobs -16/07/2026 - CCT flexi-jobs - 4
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomstdooreen ondernemingbedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-07-16-flexi-jobs p-a039de929563cba248f2d3cd (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
artikel 1 zijn bijgevolg uitgesloten van aile conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
```

### pc124-rest-days-cao-binding-2023-01-08 p-e16b59d5dbe20a8084be7849 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
- Maandag 29 december 2025;
- Dinsdag 30 december 2025;
- Woensdag 31 december 2025.
Voor 2026 :
- Woensdag 23 december 2026;
- Donderdag 24 december 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
```

### pc124-rest-days-cao-binding-2023-01-08 p-f690931e0c97c0c15ec3f688 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde arbeiders gedurende de bij artikel 2 bepaalde rustdagen tewerk te stellen.
In afwijking van dit verbod mogen de arbeiders gedurende deze rustdagen worden tewerkgesteld :
1° Wanneer de ondernemingen waarin ze tewerkgesteld zijn, gewoonlijk een periode van intense activiteit kennen op het ogenblik van de toekenning van de rustdagen;
2° Wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen, met uitzondering van het vervoer;
3° In de gevallen waar arbeid op zondag is toegestaan bij artikel 12 van de arbeidswet van 16 maart 1971.
```

### pc124-rest-days-cao-binding-2026-03-05 p-36804b13844d9867194b24b0 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (registratienummer : 172954/CO/124) te wijzigen wat betreft de rustdagen voor 2026.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-rest-days-cao-binding-2026-03-05 p-035ec41ab0312403a353a835 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 3. Artikel 2, laatste lid van de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering, wordt vervangen door de volgende bepaling :
"Voor 2026 :
Regime A :
- Dinsdag 7 april 2026;
- Woensdag 8 april 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
Regime B :
- Woensdag 29 april 2026;
- Donderdag 30 april 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
Het regime A is van toepassing op de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Vlaamse Gewest en in de gemeenten die behoren tot de Duitstalige Gemeenschap, van de ondernemingen bedoeld in artikel 1, behoudens afwijking bepaald op ondernemingsvlak overeenkomstig artikel 2/1 van deze collectieve arbeidsovereenkomst.
Het regime B is van toepassing op de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Waalse Gewest (met uitzondering van de gemeenten die behoren tot de Duitstalige Gemeenschap), van de ondernemingen bedoeld in artikel 1, behoudens afwijking bepaald op ondernemingsvlak overeenkomstig artikel 2/1 van deze collectieve arbeidsovereenkomst.
Voor de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Brusselse Hoofdstedelijk Gewest, van de ondernemingen bedoeld in artikel 1, wordt het toepasselijke regime (A of B) bepaald op ondernemingsvlak overeenkomstig artikel 2/2 van deze collectieve overeenkomst.".
```

### pc124-rest-days-cao-binding-2026-03-05 p-1a719c7fa7b86700863a2363 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 4. In de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 wordt een artikel 2/1 ingevoegd dat als volgt luidt :
"Art. 2/1. Wanneer voor de rustdagen voor 2026 regime A of B van toepassing is volgens artikel 2 van deze collectieve arbeidsovereenkomst, kan op ondernemingsvlak gekozen worden voor de toepassing van het andere regime mits toepassing van de volgende modaliteiten :
- Indien er een syndicale afvaardiging aanwezig is in de onderneming, wordt dit samen in een schriftelijk akkoord met de syndicale afvaardiging beslist tegen 1 december 2025;
- Is er geen syndicale afvaardiging, dan moet de werkgever, indien hij het andere regime wenst toe te passen, daartoe een beslissing nemen vóór 1 december 2025 en een bericht met deze beslissing aanplakken in de lokalen van de onderneming vóór 15 december 2025;
- De werkgever stelt Constructiv in kennis van het akkoord of de beslissing om het andere regime toe te passen, volgens de modaliteiten bepaald door het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv;
- Bij gebrek aan akkoord of beslissing om het andere regime toe te passen tegen de voormelde data, is het regime zoals bepaald in artikel 2 van deze collectieve arbeidsovereenkomst van toepassing.".
```

